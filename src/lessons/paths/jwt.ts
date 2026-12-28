import { definePath } from "../types"

const HEADER = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
const PAYLOAD = "eyJuYW1lIjoiQW5hIiwiYWRtaW4iOmZhbHNlfQ"
const SIGNATURE = "W-Ug4nnQ7P9HV2kPVqQWaOSXqTo2VYb0X9Kd7V6Rz70"
const TOKEN = `${HEADER}.${PAYLOAD}.${SIGNATURE}`

export const jwt = definePath({
  slug: "jwt",
  title: "How JWTs work",
  summary: "How a site remembers you're logged in, and why it can't be faked",
  levels: [
    {
      id: "basic",
      goal: "read a token, check it and say why it can't be faked",
      needs: "JavaScript Basic, and what a hash is",
      lessons: [
        {
          slug: "what",
          title: "What a token is",
          summary: "Proof you already logged in",
          blocks: [
            {
              kind: "read",
              title: "A wristband for the web",
              body: "At a festival you show your ticket once and get a wristband, then the guards just glance at it. A JWT is that wristband: you log in once, the site hands you a token, and your browser shows it on every request.",
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "When does the site give you a token?",
              options: [
                "Before you log in",
                "After you log in",
                "Every time you open a page",
              ],
              answer: 1,
              why: "You prove who you are once, then the token stands in for your password",
            },
            {
              kind: "quiz",
              title: "Why bother",
              question: "What does the token save you from?",
              options: [
                "Typing your password on every page",
                "Making an account",
                "Loading images",
              ],
              answer: 0,
              why: "Like a wristband, it shows you're already in",
            },
          ],
        },
        {
          slug: "parts",
          title: "Three parts",
          summary: "Header, payload, signature",
          blocks: [
            {
              kind: "read",
              title: "Split at the dots",
              body: "A JWT is three parts joined by dots, like an official letter: the heading, the note, and a wax seal. The header says how it was sealed, the payload says who you are, and the signature is the seal.",
              figure: "token",
              code: { lang: "text", src: TOKEN },
            },
            {
              kind: "write",
              title: "Find the signature",
              prompt:
                "Print only the signature. `split` cuts a text into a list at the character you give it",
              lang: "js",
              before: `const token = "${TOKEN}"`,
              solution: 'console.log(token.split(".")[2])',
              expected: SIGNATURE,
              cases: [
                {
                  when: "the token is aa.bb.cc",
                  before: 'const token = "aa.bb.cc"',
                  expected: "cc",
                },
              ],
              hints: [
                "The token is three parts in one text. Which character sits between them?",
                "split gives you a list, and slots start at 0. The signature is the third part",
                'Split the token at "." and print the item in slot 2',
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "Which part says who you are?",
              options: ["The header", "The signature", "The payload"],
              answer: 2,
              why: "The payload is the note: your name and other facts",
            },
          ],
        },
        {
          slug: "payload",
          title: "Read the payload",
          summary: "Anyone can read it",
          blocks: [
            {
              kind: "read",
              title: "Encoded, not hidden",
              body: "The payload is written in base64url, which is like writing a note in a code everyone has the key to. `atob` turns a simple one like this back into text, so anyone holding the token can read it.",
              code: {
                lang: "js",
                src: `atob("${PAYLOAD}")\n// {"name":"Ana","admin":false}`,
              },
            },
            {
              kind: "write",
              title: "Read who it is",
              prompt: "Print the payload of this token as text people can read",
              lang: "js",
              before: `const token = "${TOKEN}"`,
              solution: 'console.log(atob(token.split(".")[1]))',
              expected: '{"name":"Ana","admin":false}',
              cases: [
                {
                  when: "Budi logs in",
                  before:
                    'const token = "eyJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoiQnVkaSJ9.c2VhbA"',
                  expected: '{"name":"Budi"}',
                },
              ],
              hints: [
                "Two moves: get the right part out of the token, then turn it into readable text",
                "You split a token in the last lesson. The payload is the middle part",
                "Take slot 1 of the split token, and give it to atob",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "Should you put a password in the payload?",
              options: [
                "Yes, it's encrypted",
                "No, anyone with the token can read it",
                "Only a short one",
              ],
              answer: 1,
              why: "base64url is not a lock. One line of code reads it",
            },
          ],
        },
        {
          slug: "signature",
          title: "The seal",
          summary: "Why nobody can fake a token",
          blocks: [
            {
              kind: "read",
              title: "A seal only the server can make",
              body: "The server hashes the header and payload together with a secret only it knows. That's the wax seal: anyone can read the letter, but only the server owns the stamp, and after any change to the letter the seal no longer matches.",
              figure: "change",
            },
            {
              kind: "hash-lab",
              title: "Change the letter",
              goal: "change",
              word: "admin:false",
            },
            {
              kind: "essay",
              title: "Ana's trick",
              question:
                "Ana changes admin false to admin true in her token's payload and sends it back with the old signature. Why doesn't the server let her in as an admin, and why can't she just fix the signature herself?",
              points: [
                "The signature was made from the original payload, so it no longer matches the changed one and the server can tell",
                "Making a matching signature needs the secret, and only the server has it",
              ],
              sample:
                "The signature is a hash of the header, the original payload and a secret. Once she changes the payload, the old signature doesn't fit it anymore, so the server sees the token was changed and refuses it. She can't make a new signature that fits, because that takes the secret and only the server knows it.",
            },
          ],
        },
        {
          slug: "check",
          title: "Checking a token",
          summary: "Re-seal, compare, check the time",
          blocks: [
            {
              kind: "read",
              title: "How the server checks",
              body: "When a token comes back, the server seals the header and payload again with its secret. It's like a gatekeeper with the only stamp, who puts a fresh seal next to yours: same pattern, it's real. Then it checks `exp`, the time the token stops working. On a real site a library does all this.",
              figure: "check-token",
              code: {
                lang: "js",
                src: '{ "name": "Ana", "exp": 1767225600 }\n// exp is a time in seconds. From then on, the token is refused',
              },
            },
            {
              kind: "quiz",
              title: "Comparing",
              question:
                "The server re-signs a token and gets a different signature. What does it do?",
              options: [
                "Lets you in anyway",
                "Asks for a new secret",
                "Refuses the token",
              ],
              answer: 2,
              why: "A different signature means the token was changed or faked. The header says which way of sealing was used, but the server only takes the one it chose itself, or a faker could write down an easier one",
            },
            {
              kind: "write",
              title: "Still valid?",
              prompt:
                "Write the inside of `check`. It gives back ok while the token still works, and expired from the second in `exp` on",
              lang: "js",
              before: "function check(payload, now) {",
              after:
                "}\n\nconsole.log(check({ exp: 500 }, 200))\nconsole.log(check({ exp: 500 }, 900))",
              solution:
                '  if (payload.exp > now) return "ok"\n  return "expired"',
              expected: "ok\nexpired",
              cases: [
                {
                  when: "it runs out one second from now",
                  after: "}\n\nconsole.log(check({ exp: 101 }, 100))",
                  expected: "ok",
                },
                {
                  when: "it runs out this very second",
                  after: "}\n\nconsole.log(check({ exp: 100 }, 100))",
                  expected: "expired",
                },
              ],
              hints: [
                "exp is the moment the token stops working, and now is the current moment",
                "While the token works, is exp ahead of now or behind it?",
                'If payload.exp is bigger than now, return "ok". After that, return "expired"',
              ],
            },
            {
              kind: "quiz",
              title: "Who holds the secret",
              question: "Who needs to know the secret?",
              options: [
                "Only the server",
                "Every user",
                "Anyone who reads the token",
              ],
              answer: 0,
              why: "If users had the secret, they could seal their own fake tokens. So it's also long and random: with one token in hand, a short secret can be guessed at home",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The festival gate",
          summary: "Scan a token and decide who comes in",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "You run the gate",
              body: "A festival swaps its wristbands for tokens on people's phones. Each one is a JWT that says who it's for, which area they may enter and when it ends. You write the scanner at the gate, and there will be people who try things.",
            },
            {
              kind: "write",
              title: "Read the pass",
              prompt:
                "Write the inside of `read`. It takes a token and gives back its payload as text people can read",
              lang: "js",
              before: "function read(token) {",
              after:
                '}\n\nconsole.log(read("eyJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoiQW5hIiwiYXJlYSI6ImNhbXAifQ.c2VhbA"))',
              solution: '  return atob(token.split(".")[1])',
              expected: '{"name":"Ana","area":"camp"}',
              cases: [
                {
                  when: "Budi has a pass for the stage",
                  after:
                    '}\n\nconsole.log(read("eyJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoiQnVkaSIsImFyZWEiOiJzdGFnZSJ9.c2VhbA"))',
                  expected: '{"name":"Budi","area":"stage"}',
                },
              ],
              hints: [
                "Two moves: take the right part, then make it readable",
                "The parts sit between dots, and slots start at 0. And one function turns base64url back into text",
                "Return atob of slot 1 of the token, split at the dots",
              ],
            },
            {
              kind: "write",
              title: "Open or stay shut",
              prompt:
                "The scanner sealed the token again and got `seal`. Write the inside of `gate`: give back fake when the token's own signature is another one, expired from the second in `exp` on, and come in for the rest",
              lang: "js",
              before: "function gate(token, seal, exp, now) {",
              after:
                '}\n\nconsole.log(gate("aa.bb.cc", "cc", 500, 200))\nconsole.log(gate("aa.bb.zz", "cc", 500, 200))\nconsole.log(gate("aa.bb.cc", "cc", 500, 900))',
              solution:
                '  if (token.split(".")[2] !== seal) return "fake"\n  if (exp <= now) return "expired"\n  return "come in"',
              expected: "come in\nfake\nexpired",
              cases: [
                {
                  when: "a fake one has expired too",
                  after: '}\n\nconsole.log(gate("aa.bb.zz", "cc", 500, 900))',
                  expected: "fake",
                },
                {
                  when: "it ends this very second",
                  after: '}\n\nconsole.log(gate("aa.bb.cc", "cc", 100, 100))',
                  expected: "expired",
                },
                {
                  when: "it ends one second from now",
                  after: '}\n\nconsole.log(gate("aa.bb.cc", "cc", 101, 100))',
                  expected: "come in",
                },
              ],
              hints: [
                "There are three answers, and the seal comes first. Can you trust the time on a fake token?",
                "The signature is the third part of the token. !== means not the same",
                'If slot 2 of the split token !== seal, return "fake". If exp <= now, return "expired". After that, return "come in"',
              ],
            },
            {
              kind: "quiz",
              title: "Camp to stage",
              question:
                "A guest turns camp into stage in the payload of their own token and keeps the signature. What does the scanner say?",
              options: ["Fake", "Come in, to the stage", "Expired"],
              answer: 0,
              why: "The seal was made from the old payload. Sealed again, the changed one gives another signature",
            },
            {
              kind: "essay",
              title: "Card numbers",
              question:
                "The organizer wants to put everyone's bank card number in the token, so people can pay for food with it. The token is sealed, they say, so it's safe. What do you tell them?",
              points: [
                "The seal stops people from changing the token, but it doesn't hide what's in it",
                "Anyone who gets the token can read the payload, so the card number would be out in the open",
              ],
              sample:
                "The seal only shows if someone changed the token. It doesn't hide anything, because the payload is base64url and anyone can turn that back into text. So whoever gets hold of a token can read the card number. Keep it on the server, and put only a name or a number for the guest in the token.",
            },
          ],
        },
      ],
    },
  ],
})
