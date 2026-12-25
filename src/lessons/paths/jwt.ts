import type { Path } from "../types"

const HEADER = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
const PAYLOAD = "eyJuYW1lIjoiQW5hIiwiYWRtaW4iOmZhbHNlfQ"
const SIGNATURE = "W-Ug4nnQ7P9HV2kPVqQWaOSXqTo2VYb0X9Kd7V6Rz70"
const TOKEN = `${HEADER}.${PAYLOAD}.${SIGNATURE}`

export const jwt: Path = {
  slug: "jwt",
  title: "How JWTs work",
  summary: "How a site remembers you're logged in, and why it can't be faked",
  lang: "Beginner",
  lessons: [
    {
      slug: "what",
      title: "What a token is",
      summary: "Proof you already logged in",
      minutes: 2,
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
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "Split at the dots",
          body: "A JWT is three parts joined by dots, like a letter with an envelope, the note inside, and a wax seal. The header says how it was sealed, the payload says who you are, and the signature is the seal.",
          figure: "token",
          code: { lang: "text", src: TOKEN },
        },
        {
          kind: "run",
          title: "Count the parts",
          prompt: "Split the token at each dot so it prints 3",
          lang: "js",
          starter: `const token = "${TOKEN}"\nconst parts = token.split(",")\nconsole.log(parts.length)`,
          solution: `const token = "${TOKEN}"\nconst parts = token.split(".")\nconsole.log(parts.length)`,
          expected: "3",
          hint: 'The parts are joined by dots: split(".")',
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "Which part says who you are?",
          options: ["The header", "The signature", "The payload"],
          answer: 2,
          why: "The payload is the note inside: your name and other facts",
        },
      ],
    },
    {
      slug: "payload",
      title: "Read the payload",
      summary: "Anyone can read it",
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "Encoded, not hidden",
          body: "The payload is written in base64, which is like writing a note in a code everyone has the key to. `atob` turns it back into text, so anyone holding the token can read it.",
          code: {
            lang: "js",
            src: `atob("${PAYLOAD}")\n// {"name":"Ana","admin":false}`,
          },
        },
        {
          kind: "run",
          title: "Decode it",
          prompt:
            "This prints the header. Change the index so it prints the payload",
          lang: "js",
          starter: `const token = "${TOKEN}"\nconst part = token.split(".")[0]\nconsole.log(atob(part))`,
          solution: `const token = "${TOKEN}"\nconst part = token.split(".")[1]\nconsole.log(atob(part))`,
          expected: '{"name":"Ana","admin":false}',
          hint: "Parts count from 0: header 0, payload 1, signature 2",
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
          why: "base64 is not a lock. One call to atob reads it",
        },
      ],
    },
    {
      slug: "signature",
      title: "The seal",
      summary: "Why nobody can fake a token",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "A seal only the server can make",
          body: "The server hashes the header and payload together with a secret only it knows. That's the wax seal: anyone can read the letter, but only the server owns the stamp, and any change to the letter breaks the seal.",
          figure: "change",
        },
        {
          kind: "hash-lab",
          title: "Break the seal",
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
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "How the server checks",
          body: "When a token comes back, the server seals the header and payload again with its secret and compares. It's like a bouncer holding your wristband up to the real one: same pattern, you're in. Then it checks `exp`, the time the wristband stops working.",
          code: {
            lang: "js",
            src: '{ "name": "Ana", "exp": 1767225600 }\n// exp is a time in seconds. After it, the token is refused',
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
          why: "A different signature means the token was changed or faked",
        },
        {
          kind: "fill",
          title: "Still valid?",
          prompt:
            "A token works while exp is later than now. Fill the comparison",
          lang: "javascript",
          before: "if (payload.exp ",
          after: " now) {\n  // still valid\n}",
          answers: [">"],
          hint: "exp must be bigger than now: >",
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
          why: "If users had the secret, they could seal their own fake tokens",
        },
      ],
    },
  ],
}
