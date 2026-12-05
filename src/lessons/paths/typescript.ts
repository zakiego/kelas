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
          body: "A type after a colon says what a value can hold. `string` is text, `number` is a number.",
          analogy: "Like labeled boxes: a box marked number won't take text.",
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
  ],
}
