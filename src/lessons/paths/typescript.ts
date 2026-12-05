import type { Path } from "../types"

export const typescript: Path = {
  slug: "typescript",
  title: "Learn TypeScript",
  summary: "Add types to JavaScript and run every example right here",
  lang: "TypeScript",
  lessons: [
    {
      slug: "types",
      title: "Types you write",
      summary: "Say what a value can hold",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "JavaScript plus types",
          body: "A variable is a labeled box, and the type after the colon says what fits inside. A box marked `number` won't take text, and a box marked `string` only takes text.",
          figure: "box",
          code: {
            lang: "tsx",
            src: 'const name: string = "Ana"\nconst age: number = 30\nconsole.log(name, age)',
          },
        },
        {
          kind: "run",
          title: "Run your first line",
          prompt: "Press Run. Then change World to Ana and run it again",
          lang: "ts",
          starter:
            'const name: string = "World"\nconsole.log(`Hello, ${name}`)',
          solution: 'const name: string = "Ana"\nconsole.log(`Hello, ${name}`)',
          expected: "Hello, Ana",
          hint: 'It should print Hello, Ana. Change "World" to "Ana"',
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "What does TypeScript say about this line?",
          code: { lang: "tsx", src: 'const age: number = "30"' },
          options: ["It's an error", "age becomes 30", "Nothing"],
          answer: 0,
          why: '"30" is a string, and age only takes a number',
        },
      ],
    },
    {
      slug: "functions",
      title: "Typed functions",
      summary: "Type the inputs and the result",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "Inputs and output",
          body: "Type each parameter, and the return type after the `)`. TypeScript then checks every call.",
          code: {
            lang: "tsx",
            src: "function add(a: number, b: number): number {\n  return a + b\n}\n\nconsole.log(add(2, 3)) // 5",
          },
        },
        {
          kind: "fill",
          title: "Type a parameter",
          prompt: "name holds text. Fill in its type",
          lang: "tsx",
          before: "function greet(name: ",
          after: "): string {\n  return `Hi, ${name}`\n}",
          answers: ["string"],
          hint: "Text is a string",
        },
        {
          kind: "run",
          title: "Fix the function",
          prompt: "double should return twice its input. Make it print 8",
          lang: "ts",
          starter:
            "function double(n: number): number {\n  return n\n}\n\nconsole.log(double(4))",
          solution:
            "function double(n: number): number {\n  return n * 2\n}\n\nconsole.log(double(4))",
          expected: "8",
          hint: "Return n * 2",
        },
      ],
    },
    {
      slug: "arrays",
      title: "Typed lists",
      summary: "A list where every item has the same type",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "One kind of item",
          body: "An array type is like an egg carton: it holds many eggs, but only eggs. `number[]` is a list of numbers, and `string[]` is a list of text.",
          code: {
            lang: "tsx",
            src: 'const scores: number[] = [90, 75, 100]\nconst names: string[] = ["Ana", "Bo"]',
          },
        },
        {
          kind: "fill",
          title: "Type a list",
          prompt: "scores holds numbers. Fill in its type",
          lang: "tsx",
          before: "const scores: ",
          after: " = [90, 75, 100]",
          answers: ["number[]", "Array<number>"],
          hint: "A list of numbers is number followed by []",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "What does TypeScript say about this line?",
          code: { lang: "tsx", src: 'const names: string[] = ["Ana", 42]' },
          options: ["Nothing, it runs", "It's an error", "names drops the 42"],
          answer: 1,
          why: "42 is a number, and every item must be a string",
        },
        {
          kind: "run",
          title: "Add them up",
          prompt:
            "This prints only the last score. Make it print the total, 265",
          lang: "ts",
          starter:
            "const scores: number[] = [90, 75, 100]\nlet total = 0\nfor (const s of scores) {\n  total = s\n}\nconsole.log(total)",
          solution:
            "const scores: number[] = [90, 75, 100]\nlet total = 0\nfor (const s of scores) {\n  total += s\n}\nconsole.log(total)",
          expected: "265",
          hint: "Add each score to total: total += s",
        },
      ],
    },
    {
      slug: "objects",
      title: "Shapes of objects",
      summary: "Name an object's shape once with type",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "A form with fixed fields",
          body: "A `type` is like a sign-up form: every user fills in the same fields. Write the shape once, then every object marked with it must match.",
          code: {
            lang: "tsx",
            src: 'type User = {\n  name: string\n  age: number\n}\n\nconst ana: User = { name: "Ana", age: 30 }',
          },
        },
        {
          kind: "fill",
          title: "Finish the shape",
          prompt: "pages is a count. Fill in its type",
          lang: "tsx",
          before: "type Book = {\n  title: string\n  pages: ",
          after: '\n}\n\nconst dune: Book = { title: "Dune", pages: 412 }',
          answers: ["number"],
          hint: "412 is a number",
        },
        {
          kind: "quiz",
          title: "A missing field",
          question: "What does TypeScript say about bo?",
          code: {
            lang: "tsx",
            src: 'type User = {\n  name: string\n  age: number\n}\n\nconst bo: User = { name: "Bo" }',
          },
          options: ["age becomes 0", "Nothing", "It's an error"],
          answer: 2,
          why: "A User needs every field the type lists, and age is missing",
        },
        {
          kind: "run",
          title: "Use the fields",
          prompt: "Ana just had a birthday. Change her age to 31 and run it",
          lang: "ts",
          starter:
            'type User = {\n  name: string\n  age: number\n}\n\nconst ana: User = { name: "Ana", age: 30 }\nconsole.log(`${ana.name} is ${ana.age}`)',
          solution:
            'type User = {\n  name: string\n  age: number\n}\n\nconst ana: User = { name: "Ana", age: 31 }\nconsole.log(`${ana.name} is ${ana.age}`)',
          expected: "Ana is 31",
          hint: "Change age: 30 to age: 31",
        },
      ],
    },
    {
      slug: "optional",
      title: "Optional fields",
      summary: "Fields you can leave out",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Leave it blank",
          body: "Some form fields say optional, like a nickname. A `?` after the field name means you can leave it out, and then it's `undefined`. Use `??` to fall back to something else.",
          code: {
            lang: "tsx",
            src: 'type User = {\n  name: string\n  nickname?: string\n}\n\nconst ana: User = { name: "Ana" } // fine',
          },
        },
        {
          kind: "fill",
          title: "Make it optional",
          prompt: "rex has no age. Make age optional so rex is allowed",
          lang: "tsx",
          before: "type Pet = {\n  name: string\n  age",
          after: ': number\n}\n\nconst rex: Pet = { name: "Rex" }',
          answers: ["?"],
          hint: "One character after the field name: ?",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "ana has no nickname. What is ana.nickname?",
          options: ["An empty string", "undefined", "An error"],
          answer: 1,
          why: "A field you leave out is undefined",
        },
        {
          kind: "run",
          title: "Fall back",
          prompt:
            "This prints undefined. Add ?? ana.name so it prints Ana instead",
          lang: "ts",
          starter:
            'type User = {\n  name: string\n  nickname?: string\n}\n\nconst ana: User = { name: "Ana" }\nconsole.log(ana.nickname)',
          solution:
            'type User = {\n  name: string\n  nickname?: string\n}\n\nconst ana: User = { name: "Ana" }\nconsole.log(ana.nickname ?? ana.name)',
          expected: "Ana",
          hint: "Write console.log(ana.nickname ?? ana.name)",
        },
      ],
    },
    {
      slug: "unions",
      title: "One of a few",
      summary: "Allow only the values you list",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Pick from the menu",
          body: "A union is like a coffee menu: small, medium or large, nothing else. The `|` means or, so the type lists every value allowed.",
          code: {
            lang: "tsx",
            src: 'type Size = "small" | "medium" | "large"\n\nlet cup: Size = "small"\ncup = "large" // fine',
          },
        },
        {
          kind: "quiz",
          title: "Off the menu",
          question: "What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'type Size = "small" | "medium" | "large"\n\nlet cup: Size = "small"\ncup = "huge"',
          },
          options: ["It's an error", "cup becomes huge", "cup becomes large"],
          answer: 0,
          why: "huge isn't one of the sizes",
        },
        {
          kind: "fill",
          title: "Text or a number",
          prompt: "id can be text or a number. Fill the symbol that means or",
          lang: "tsx",
          before: "let id: string ",
          after: ' number\n\nid = "a1"\nid = 42',
          answers: ["|"],
          hint: "The or symbol is a straight bar: |",
        },
        {
          kind: "run",
          title: "Order a size",
          prompt: "Order a large instead. Make it print 5",
          lang: "ts",
          starter:
            'type Size = "small" | "large"\n\nfunction price(size: Size): number {\n  if (size === "small") return 3\n  return 5\n}\n\nconsole.log(price("small"))',
          solution:
            'type Size = "small" | "large"\n\nfunction price(size: Size): number {\n  if (size === "small") return 3\n  return 5\n}\n\nconsole.log(price("large"))',
          expected: "5",
          hint: 'Change price("small") to price("large")',
        },
      ],
    },
    {
      slug: "narrowing",
      title: "Check before you use",
      summary: "Find out which type you have",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "Open the box first",
          body: "A `string | number` is like a wrapped gift: you don't know what's inside yet. Check with `typeof` in an `if`, and inside that `if` TypeScript knows the type.",
          code: {
            lang: "tsx",
            src: 'function show(id: string | number) {\n  if (typeof id === "number") {\n    return id.toFixed(2) // a number here\n  }\n  return id.toUpperCase() // a string here\n}',
          },
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "What does TypeScript say about this function?",
          code: {
            lang: "tsx",
            src: "function shout(x: string | number) {\n  return x.toUpperCase()\n}",
          },
          options: [
            "Fine, it runs",
            "x becomes a string",
            "Error: x might be a number",
          ],
          answer: 2,
          why: "Numbers have no toUpperCase. Check typeof x first",
        },
        {
          kind: "fill",
          title: "Pick the check",
          prompt: "Only text has .length. Fill the type to check for",
          lang: "tsx",
          before:
            'function size(x: string | number): number {\n  if (typeof x === "',
          after: '") return x.length\n  return x\n}',
          answers: ["string"],
          hint: "Text is a string",
        },
        {
          kind: "run",
          title: "Label it",
          prompt: "Make numbers print with No. in front, like No. 7",
          lang: "ts",
          starter:
            'function label(x: string | number): string {\n  if (typeof x === "number") return `#${x}`\n  return x\n}\n\nconsole.log(label(7))\nconsole.log(label("Ana"))',
          solution:
            'function label(x: string | number): string {\n  if (typeof x === "number") return `No. ${x}`\n  return x\n}\n\nconsole.log(label(7))\nconsole.log(label("Ana"))',
          expected: "No. 7\nAna",
          hint: "Change `#${x}` to `No. ${x}`",
        },
      ],
    },
  ],
}
