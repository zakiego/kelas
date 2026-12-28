import { definePath } from "../types"

const HEADER = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
const PAYLOAD = "eyJuYW1lIjoiQW5hIiwiYWRtaW4iOmZhbHNlfQ"
const SIGNATURE = "W-Ug4nnQ7P9HV2kPVqQWaOSXqTo2VYb0X9Kd7V6Rz70"
const TOKEN = `${HEADER}.${PAYLOAD}.${SIGNATURE}`

export const jwt = definePath({
  slug: "jwt",
  title: "How JWTs work",
  summary: "How a site knows you're logged in, and why nobody can fake that",
  levels: [
    {
      id: "basic",
      goal: "read a token, check it and say why it can't be faked",
      needs: "JavaScript Basic, and what a hash is",
      lessons: [
        {
          slug: "what",
          title: "What a token is",
          summary: "See how a site knows that you already logged in",
          blocks: [
            {
              kind: "read",
              title: "A token shows that you logged in",
              body: "Every page you open is a request from your browser to the site's server. The server doesn't know by itself who sent it. So after you log in, your browser needs to show with each request that it's you.\n\nThat's what a token is for. You log in once with your password, and the server gives your browser a token: a piece of text that says who you are. The browser sends it along with every request after that, and the server checks it.\n\nA JWT (JSON Web Token) is a common kind of token. It works like a wristband at a concert. You show your ticket once and get the wristband, and after that the guards only look at your wrist.",
            },
            {
              kind: "quiz",
              title: "When you get a token",
              question: "When does the site give you a token?",
              options: [
                "Before you log in",
                "After you log in",
                "Every time you open a page",
              ],
              answer: 1,
              why: "The site first has to know who you are, and you show that with your password. After that the token shows it for you, so you don't get a new one for every page",
            },
            {
              kind: "quiz",
              title: "What a token saves you from",
              question:
                "What would you have to do all the time if there were no token?",
              options: [
                "Type your password on every page",
                "Make a new account",
                "Load every image twice",
              ],
              answer: 0,
              why: "Without a token, each request would have to show in another way that it's you, so you'd type your password again and again. Your account and the images have nothing to do with it",
            },
          ],
        },
        {
          slug: "parts",
          title: "The three parts of a JWT",
          summary: "Header, payload and signature, and what each one is for",
          blocks: [
            {
              kind: "read",
              title: "Two dots split a JWT into three parts",
              body: "A JWT looks like one long text, but it has three parts with a dot between them: `header.payload.signature`. The header says how the token was sealed. The payload has the facts about you, like your name. The signature is the seal, and with it the server can see if someone changed the token.\n\nIn the drawing the token becomes a letter. The heading at the top is the header, the note is the payload, and the wax seal is the signature. Anyone can read the letter, but the seal only fits the text it was made for.\n\nThe box under the drawing has a whole token. Look for the two dots.",
              figure: "token",
              code: { lang: "text", src: TOKEN },
            },
            {
              kind: "write",
              title: "Print the signature of a token",
              prompt:
                "Print only the signature of `token`. `split` cuts a text at the character you give it, and returns the pieces as a list. For example, the text a-b split at the - gives a list with a and b",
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
                "The token has three parts in one text. Which character is between them?",
                "split gives you a list, and the slots of a list start at 0. The signature is the third part",
                'Split the token at "." and print the item in slot 2',
              ],
            },
            {
              kind: "quiz",
              title: "Where your name is",
              question:
                "In which part of the token does the server read who you are?",
              options: ["The header", "The signature", "The payload"],
              answer: 2,
              why: "The payload has the facts about you, like your name and whether you're an admin. The header only says how the token was sealed, and the signature is the seal",
            },
          ],
        },
        {
          slug: "payload",
          title: "Read the payload",
          summary: "Turn the payload back into text, like anyone else can",
          blocks: [
            {
              kind: "read",
              title: "Anyone can read a payload",
              body: "The payload of a JWT is written in base64url. That's a way to write any text with only letters, numbers, `-` and `_`, so it fits in an address or a header. Writing it like that is called encoding.\n\nEncoding isn't encryption. There's no key, and everybody knows how to turn it back. So whoever has the token can read what's in it.\n\nJavaScript has `atob`, which turns base64 back into text. It works for a simple payload like the one in the code. The comment shows what comes out: the name is Ana, and `admin` is false, so she isn't an admin.",
              code: {
                lang: "js",
                src: `atob("${PAYLOAD}")\n// {"name":"Ana","admin":false}`,
              },
            },
            {
              kind: "write",
              title: "Read the payload of a token",
              prompt:
                "Print the payload of `token` as text that people can read",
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
                "There are two things to do: get the right part out of the token, then turn it into readable text",
                "You split a token in the last lesson. The payload is the middle part",
                "Take slot 1 of the split token, and give it to atob",
              ],
            },
            {
              kind: "quiz",
              title: "Should a password go in the payload?",
              question:
                "A teammate wants to put the user's password in the payload. Is that a good idea?",
              options: [
                "Yes, because the payload is encrypted",
                "No, because anyone with the token can read it",
                "Only when the password is short",
              ],
              answer: 1,
              why: "base64url only writes the text in another way and doesn't protect it. You just read a payload with one line of code, and anyone who gets the token can do the same. The length makes no difference",
            },
          ],
        },
        {
          slug: "signature",
          title: "How the signature works",
          summary:
            "See why nobody can change a token without the server noticing",
          blocks: [
            {
              kind: "read",
              title: "Only the server can make the signature",
              body: "To make the signature, the server hashes three things together: the header, the payload and a secret. The secret is a long random text that only the server knows.\n\nThis gives the token two useful properties. If someone changes even one letter of the payload, the hash comes out different, so the old signature doesn't fit anymore. You can try that in the drawing, where each fingerprint is the hash of the note next to it. And without the secret, nobody can calculate a new signature that does fit.\n\nThink of a letter with a wax seal. Anyone can read the letter, but only the server owns the stamp for the seal. The signature doesn't hide the payload. It only shows if the token was changed.",
              figure: "change",
            },
            {
              kind: "hash-lab",
              title: "Change the text and watch the hash",
              goal: "change",
              word: "admin:false",
            },
            {
              kind: "essay",
              title: "Why Ana can't make herself an admin",
              question:
                "In the payload of her own token, Ana changes admin from false to true. She sends the token back with the old signature. Why doesn't the server let her in as an admin? And why can't she make the signature right herself?",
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
          title: "How a server checks a token",
          summary: "Compare the signature, then look at the time",
          blocks: [
            {
              kind: "read",
              title: "The server makes the signature again",
              body: "When a token comes in, the server takes its header and payload and calculates the signature again with its own secret. If the result is the same as the signature in the token, nobody changed it. If it's different, the server refuses the token.\n\nThen the server looks at `exp` in the payload, the time when the token stops working. `exp` counts the seconds since the start of 1970. The one in the code is the first second of 2026, in UTC. From that second on, the token is refused.\n\nIn the drawing, the gatekeeper is the server and his stamp is the secret. He makes a fresh seal and compares it with the one on the letter. On a real site, a library does all of this.",
              figure: "check-token",
              code: {
                lang: "js",
                src: '{ "name": "Ana", "exp": 1767225600 }\n// exp is a time in seconds. From then on, the token is refused',
              },
            },
            {
              kind: "quiz",
              title: "When the signatures are different",
              question:
                "The server calculates the signature of a token again and gets a different one. What does it do?",
              options: [
                "It lets you in anyway",
                "It asks for a new secret",
                "It refuses the token",
              ],
              answer: 2,
              why: "A different signature means that someone changed the token or made it without the secret. The header names the way of sealing, but the server only accepts the way it chose itself. Otherwise a faker could write a weaker one in the header",
            },
            {
              kind: "write",
              title: "Check if a token has expired",
              prompt:
                "Write the inside of `check`. `payload.exp` is the second when the token stops working, and `now` is the current second. Return `ok` while the token still works, and `expired` from the second in `exp` on",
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
                "exp is the moment the token stops working, and now is the current moment. Compare the two",
                "While the token still works, is exp the bigger number or the smaller one?",
                'If payload.exp is bigger than now, return "ok". After that, return "expired"',
              ],
            },
            {
              kind: "quiz",
              title: "Who knows the secret",
              question:
                "Who should know the secret that the signature is made with?",
              options: [
                "Only the server",
                "Every user",
                "Anyone who reads the token",
              ],
              answer: 0,
              why: "With the secret, a user could make a valid signature for any payload, also for one that says they're an admin. The secret must also be long and random. Someone with just one token can try secrets on their own computer until the signature fits, and a short one is found that way",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The scanner at the festival gate",
          summary: "Read the token of a guest and decide if they can come in",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Tokens instead of wristbands",
              body: "A festival stops using wristbands. Every guest gets a token on their phone instead, and shows it at the gate. The token is a JWT, and its payload says who the guest is, which area they may enter and when the token ends.\n\nThe gate has no scanner program yet, so nobody can tell a real token from a fake one. Some guests will try to get in with an old token, or with one they changed themselves.\n\nYou write the program for the scanner. First it reads the payload, then it decides who may come in. After that, the organizer has a new idea for the tokens and wants to know what you think of it.",
            },
            {
              kind: "write",
              title: "Read a guest's token",
              prompt:
                "Write the inside of `read`. It gets a token, and returns the payload as text that people can read",
              lang: "js",
              before: "function read(token) {",
              after:
                '}\n\nconsole.log(read("eyJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoiQW5hIiwiYXJlYSI6ImNhbXAifQ.c2VhbA"))',
              solution: '  return atob(token.split(".")[1])',
              expected: '{"name":"Ana","area":"camp"}',
              cases: [
                {
                  when: "Budi has a token for the stage",
                  after:
                    '}\n\nconsole.log(read("eyJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoiQnVkaSIsImFyZWEiOiJzdGFnZSJ9.c2VhbA"))',
                  expected: '{"name":"Budi","area":"stage"}',
                },
              ],
              hints: [
                "There are two things to do: take the right part of the token, then make it readable",
                "There's a dot between the parts, and the slots of a list start at 0. One function turns base64url back into text",
                "Return atob of slot 1 of the token, split at the dots",
              ],
            },
            {
              kind: "write",
              title: "Decide who may come in",
              prompt:
                "The scanner calculated the signature of the token again, and the result is in `seal`. Write the inside of `gate`. Return `fake` when the signature in the token is a different one, also when that token has expired. Return `expired` from the second in `exp` on. For all other tokens, return `come in`",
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
                "There are three answers, and the signature comes first. Can you trust the time in a token that someone changed?",
                "The signature is the third part of the token. !== means not the same",
                'If slot 2 of the split token !== seal, return "fake". If exp <= now, return "expired". After that, return "come in"',
              ],
            },
            {
              kind: "quiz",
              title: "A guest changes their own token",
              question:
                "A guest changes `camp` into `stage` in the payload of their own token, and keeps the old signature. What does the scanner say?",
              options: ["Fake", "Come in, to the stage", "Expired"],
              answer: 0,
              why: "The old signature was made from the payload with `camp`. When the scanner calculates the signature for the payload with `stage`, it gets a different one. The scanner stops there and doesn't look at the area or the time anymore",
            },
            {
              kind: "essay",
              title: "Card numbers in the token",
              question:
                "The organizer wants to put every guest's bank card number in the token, so they can pay for food with it. They say the token is sealed, so it's safe. What do you tell them?",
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
