import { definePath } from "../types"
import { advanced } from "./typescript-advanced"
import { intermediate } from "./typescript-intermediate"

export const typescript = definePath({
  slug: "typescript",
  title: "Learn TypeScript",
  summary: "Add types to JavaScript and run every example right here",
  levels: [
    {
      id: "basic",
      goal: "put types on data and functions, and handle a value that can be two things",
      needs: "JavaScript Basic",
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
              kind: "write",
              title: "Two typed boxes",
              prompt:
                "Make the two variables the last line needs, each with its type written on it. The city is Bogor, and it has 5 rivers",
              lang: "ts",
              after: "console.log(`${city} has ${rivers} rivers`)",
              solution:
                'const city: string = "Bogor"\nconst rivers: number = 5',
              expected: "Bogor has 5 rivers",
              types: {
                typed: ["city", "rivers"],
                probes: [
                  {
                    code: "const t: string = city; const n: number = rivers",
                    say: "One of the types doesn't match its value",
                  },
                  {
                    code: "const n: number = city",
                    bad: true,
                    say: "The type on city lets anything in",
                  },
                  {
                    code: "const t: string = rivers",
                    bad: true,
                    say: "The type on rivers lets anything in",
                  },
                ],
              },
              hints: [
                "One of these holds text and the other holds a number",
                "The type goes between the name and the equals sign, after a colon",
                "Write const, the name, a colon, the type, an equals sign and the value. Do it twice",
              ],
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
              kind: "write",
              title: "Type the first line",
              prompt:
                "Write the first line of `echo`, up to its `{`. It takes `word`, some text, and `times`, a number, and gives back text",
              lang: "ts",
              after:
                '  return word.repeat(times)\n}\n\nconsole.log(echo("ha", 3))',
              solution: "function echo(word: string, times: number): string {",
              expected: "hahaha",
              types: {
                typed: ["word", "times", "echo"],
                probes: [
                  {
                    code: 'echo("a", 2).toUpperCase()',
                    say: "echo should give back text",
                  },
                  {
                    code: "echo(1 as number, 2)",
                    bad: true,
                    say: "word still lets a number in",
                  },
                  {
                    code: 'echo("a", "b" as string)',
                    bad: true,
                    say: "times still lets text in",
                  },
                  {
                    code: 'const n: number = echo("a", 2)',
                    bad: true,
                    say: "echo should give back text, nothing else",
                  },
                ],
              },
              cases: [
                {
                  when: "it's called with go and 2",
                  after:
                    '  return word.repeat(times)\n}\n\nconsole.log(echo("go", 2))',
                  expected: "gogo",
                },
              ],
              hints: [
                "Three things need a type here: both inputs and what comes back",
                "Each input gets its type right after its name. The result gets its type after the closing )",
                "It has the same order as add in the reading step, but the types aren't all number",
              ],
            },
            {
              kind: "write",
              title: "Keep the promise",
              prompt:
                "The first line promises a number, but both inputs are text. Give back how many letters they have together",
              lang: "ts",
              before: "function letters(a: string, b: string): number {",
              after: '}\n\nconsole.log(letters("Ana", "Budi"))',
              solution: "  return a.length + b.length",
              expected: "7",
              cases: [
                {
                  when: "it's called with hi and you",
                  after: '}\n\nconsole.log(letters("hi", "you"))',
                  expected: "5",
                },
              ],
              hints: [
                "What would a + b give you when both are text? TypeScript won't accept that here",
                "Each text can tell you its own letter count",
                "Return the length of a plus the length of b",
              ],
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
              kind: "write",
              title: "Start with an empty list",
              prompt:
                "Make `names`, a list that starts empty and only ever takes text",
              lang: "ts",
              after:
                'names.push("Ana")\nnames.push("Budi")\nconsole.log(names.length)',
              solution: "const names: string[] = []",
              expected: "2",
              types: {
                probes: [
                  {
                    code: 'names.push("Citra")',
                    say: "names should take text",
                  },
                  {
                    code: "names.push(5)",
                    bad: true,
                    say: "names still lets a number in. Write its type",
                  },
                ],
              },
              cases: [
                {
                  when: "one more name goes in",
                  after:
                    'names.push("Ana")\nnames.push("Budi")\nnames.push("Citra")\nconsole.log(names.length)',
                  expected: "3",
                },
              ],
              hints: [
                "An empty list doesn't show what goes in it, so TypeScript needs you to say it",
                "The type of a list is the type of one item, plus a mark that means many",
                "After names comes a colon, the list type for text, an equals sign and empty square brackets",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "What does TypeScript say about this line?",
              code: { lang: "tsx", src: 'const names: string[] = ["Ana", 42]' },
              options: [
                "Nothing, it runs",
                "It's an error",
                "names drops the 42",
              ],
              answer: 1,
              why: "42 is a number, and every item must be a string",
            },
            {
              kind: "write",
              title: "Find the longest",
              prompt:
                "Go through `words` and leave the letter count of the longest one in `max`",
              lang: "ts",
              before:
                "function longest(words: string[]): number {\n  let max = 0",
              after:
                '  return max\n}\n\nconsole.log(longest(["hi", "kelas", "go"]))',
              solution:
                "  for (const word of words) {\n    if (word.length > max) {\n      max = word.length\n    }\n  }",
              expected: "5",
              cases: [
                {
                  when: "the longest word comes first",
                  after:
                    '  return max\n}\n\nconsole.log(longest(["banana", "fig"]))',
                  expected: "6",
                },
                {
                  when: "the list is empty",
                  after: "  return max\n}\n\nconsole.log(longest([]))",
                  expected: "0",
                },
              ],
              hints: [
                "max starts at 0. When you look at a word, when should max change?",
                "Loop over the words, and compare each word's letter count with max",
                "When a word has more letters than max, its count becomes the new max",
              ],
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
              kind: "write",
              title: "Write the shape",
              prompt:
                "`dune` says it's a Book, but nobody wrote down what a Book is. Write its shape",
              lang: "ts",
              after:
                'const dune: Book = { title: "Dune", pages: 412 }\nconsole.log(dune.title, dune.pages)',
              solution: "type Book = {\n  title: string\n  pages: number\n}",
              expected: "Dune 412",
              types: {
                probes: [
                  {
                    code: 'const b: Book = { title: "Emma", pages: 1 }',
                    say: "Another book with a title and pages should fit too",
                  },
                  {
                    code: "const b: Book = { pages: 1 }",
                    bad: true,
                    say: "A Book without a title still gets in",
                  },
                  {
                    code: 'const b: Book = { title: "Emma" }',
                    bad: true,
                    say: "A Book without pages still gets in",
                  },
                  {
                    code: 'const b: Book = { title: "Emma", pages: "1" }',
                    bad: true,
                    say: "pages still lets text in",
                  },
                  {
                    code: "const b: Book = { title: 5, pages: 1 }",
                    bad: true,
                    say: "title still lets a number in",
                  },
                ],
              },
              hints: [
                "Look at what dune holds. The shape is the list of its fields",
                "Every field in dune needs a line in the shape, with a type instead of a value",
                "It starts with type Book = { and has one line for title and one for pages",
              ],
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
              kind: "write",
              title: "Use the fields",
              prompt:
                "Give back a sentence like the one below, for whichever user comes in",
              lang: "ts",
              before:
                "type User = {\n  name: string\n  age: number\n}\n\nfunction intro(user: User): string {",
              after: '}\n\nconsole.log(intro({ name: "Ana", age: 31 }))',
              solution: "  return `${user.name} is ${user.age}`",
              expected: "Ana is 31",
              cases: [
                {
                  when: "Budi, 9, comes in",
                  after: '}\n\nconsole.log(intro({ name: "Budi", age: 9 }))',
                  expected: "Budi is 9",
                },
              ],
              hints: [
                "Only the name and the age change. Both live inside user",
                "The Book step read a title with dune.title. A user's fields work the same way",
                "Return a template string with user.name in one blank and user.age in the other",
              ],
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
              kind: "write",
              title: "Allow a missing field",
              prompt:
                "Both pets below are fine, even though Tom's age is unknown. Write the Pet type that allows them",
              lang: "ts",
              after:
                'const rex: Pet = { name: "Rex", age: 3 }\nconst tom: Pet = { name: "Tom" }\nconsole.log(rex.age, tom.age)',
              solution: "type Pet = {\n  name: string\n  age?: number\n}",
              expected: "3 undefined",
              types: {
                probes: [
                  {
                    code: "const p: Pet = { age: 3 }",
                    bad: true,
                    say: "A Pet without a name still gets in",
                  },
                  {
                    code: 'const p: Pet = { name: "Bo", age: "3" }',
                    bad: true,
                    say: "age still lets text in",
                  },
                  {
                    code: "const p: Pet = { name: 5 }",
                    bad: true,
                    say: "name still lets a number in",
                  },
                ],
              },
              hints: [
                "Compare the two pets. Which field do both have, and which one can be missing?",
                "The reading step has a nickname you can leave out. What did it add to the field's name?",
                "name is a normal text field. age holds a number, with a ? right after its name",
              ],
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
              kind: "write",
              title: "Fall back",
              prompt:
                "Greet people by their nickname. When someone has none, use their name",
              lang: "ts",
              before:
                "type User = {\n  name: string\n  nickname?: string\n}\n\nfunction hello(user: User): string {",
              after:
                '}\n\nconsole.log(hello({ name: "Ana", nickname: "Nana" }))\nconsole.log(hello({ name: "Budi" }))',
              solution: "  return `Hi, ${user.nickname ?? user.name}`",
              expected: "Hi, Nana\nHi, Budi",
              cases: [
                {
                  when: "Citra has no nickname",
                  after: '}\n\nconsole.log(hello({ name: "Citra" }))',
                  expected: "Hi, Citra",
                },
              ],
              hints: [
                "Budi has no nickname, so user.nickname is undefined for him",
                "The reading step has a mark that means use this one, or else that one",
                "Return a greeting whose blank tries user.nickname first and falls back to user.name with ??",
              ],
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
              options: [
                "It's an error",
                "cup becomes huge",
                "cup becomes large",
              ],
              answer: 0,
              why: "huge isn't one of the sizes",
            },
            {
              kind: "write",
              title: "Text or a number",
              prompt:
                "`id` starts as text and turns into a number later. Declare it so both lines are fine, but nothing else fits",
              lang: "ts",
              after: 'id = "a1"\nid = 42\nconsole.log(id)',
              solution: "let id: string | number",
              expected: "42",
              types: {
                probes: [
                  {
                    code: "id = true",
                    bad: true,
                    say: "id still lets true and false in. Say which two types it can hold",
                  },
                  {
                    code: 'id = "b2"; id = 7',
                    say: "id should take any text and any number",
                  },
                ],
              },
              hints: [
                "id changes, so think about which word makes the box. Its type has to allow two kinds of value",
                "The menu in the reading step lists its choices with a mark that means or. It works for whole types too",
                "Write let id, a colon, then the two types with | between them",
              ],
            },
            {
              kind: "write",
              title: "Write the menu",
              prompt:
                "A traffic light is red, yellow or green, never anything else. Write the `Light` type, then make `now`, a Light that's red",
              lang: "ts",
              after: "console.log(now)",
              solution:
                'type Light = "red" | "yellow" | "green"\n\nconst now: Light = "red"',
              expected: "red",
              types: {
                typed: ["now"],
                probes: [
                  {
                    code: 'const a: Light = "yellow"; const b: Light = "green"; const c: Light = "red"',
                    say: "Light should allow red, yellow and green",
                  },
                  {
                    code: 'const f = (l: Light): "red" | "yellow" | "green" => l',
                    say: "Light still lets something else in, like blue",
                  },
                  {
                    code: 'const a: Light = "blue"',
                    bad: true,
                    say: "Light still lets blue in",
                  },
                  {
                    code: "const a: Light = now",
                    say: "now should be a Light",
                  },
                  {
                    code: "const a: 5 = now",
                    bad: true,
                    say: "The type on now lets anything in",
                  },
                ],
              },
              hints: [
                "string would let any text in. You want only three exact words",
                "A type can list exact values, like the cup sizes in the reading step",
                "First type Light = and the three words in quotes with | between them. Then now, with Light as its type",
              ],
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
              kind: "write",
              title: "Check, then use",
              prompt:
                "Text gives back its letter count. A number gives back itself. Write the inside of `size`",
              lang: "ts",
              before: "function size(x: string | number): number {",
              after: '}\n\nconsole.log(size("kelas"))\nconsole.log(size(7))',
              solution:
                '  if (typeof x === "string") return x.length\n  return x',
              expected: "5\n7",
              cases: [
                {
                  when: "x is hi, or 100",
                  after: '}\n\nconsole.log(size("hi"))\nconsole.log(size(100))',
                  expected: "2\n100",
                },
              ],
              hints: [
                "Only text has a length, so TypeScript wants you to find out what x is first",
                "typeof x tells you the kind as a word. Use it in an if",
                'If typeof x is "string", return its length. After that if, x can only be a number',
              ],
            },
            {
              kind: "write",
              title: "Two kinds, two answers",
              prompt:
                "A number comes back doubled. Text comes back in capitals with a ! on the end. Write the inside of `boost`",
              lang: "ts",
              before: "function boost(x: string | number): string | number {",
              after: '}\n\nconsole.log(boost("hey"))\nconsole.log(boost(7))',
              solution:
                '  if (typeof x === "number") return x * 2\n  return `${x.toUpperCase()}!`',
              expected: "HEY!\n14",
              cases: [
                {
                  when: "x is 50, or go",
                  after:
                    '}\n\nconsole.log(boost(50))\nconsole.log(boost("go"))',
                  expected: "100\nGO!",
                },
              ],
              hints: [
                "Doubling only makes sense for one kind, and capitals only for the other",
                "Split the two kinds with typeof. The reading step also shows how text becomes capitals",
                'For a number return x * 2. For text return x.toUpperCase() with "!" added to it',
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The delivery label",
          summary: "Type a parcel and handle every kind that comes in",
          minutes: 11,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "The parcel that weighed nothing",
              body: "A courier prints a label for every parcel. Last week one had no city, and another had a speed nobody offers, and the program printed them anyway. Give the parcels types, so a wrong one never gets that far.",
            },
            {
              kind: "write",
              title: "Write the shape",
              prompt:
                "Write the `Parcel` type. Every parcel has a city, a weight in kilos and a speed, which is normal or fast and nothing else. A note can be missing",
              lang: "ts",
              after:
                'const first: Parcel = { city: "Bogor", weight: 2, speed: "fast" }\nconst second: Parcel = {\n  city: "Solo",\n  weight: 5,\n  speed: "normal",\n  note: "Fragile",\n}\nconsole.log(first.city, second.note)',
              solution:
                'type Parcel = {\n  city: string\n  weight: number\n  speed: "normal" | "fast"\n  note?: string\n}',
              expected: "Bogor Fragile",
              types: {
                probes: [
                  {
                    code: 'const p: Parcel = { weight: 1, speed: "fast" }',
                    bad: true,
                    say: "A parcel without a city still gets in",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", speed: "fast" }',
                    bad: true,
                    say: "A parcel without a weight still gets in",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", weight: "1", speed: "fast" }',
                    bad: true,
                    say: "weight still lets text in",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", weight: 1, speed: "slow" }',
                    bad: true,
                    say: "speed still lets slow in",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", weight: 1, speed: "fast", note: 5 }',
                    bad: true,
                    say: "note still lets a number in",
                  },
                  {
                    code: 'const p: Parcel = { city: 5, weight: 1, speed: "fast" }',
                    bad: true,
                    say: "city still lets a number in",
                  },
                ],
              },
              hints: [
                "There are four fields, and two of them are special: one has only two possible values, one can be left out",
                "A menu of exact words uses |, and a field you can leave out has a mark after its name",
                'speed is "normal" | "fast", and note gets a ? before its colon. city and weight are plain types',
              ],
            },
            {
              kind: "write",
              title: "Weigh the van",
              prompt:
                "Write the whole function `loadWeight`, with a type for what goes in and one for what comes out. It takes a list of parcels and gives back how many kilos they weigh together",
              lang: "ts",
              before:
                'type Parcel = {\n  city: string\n  weight: number\n  speed: "normal" | "fast"\n  note?: string\n}',
              after:
                '\nconsole.log(\n  loadWeight([\n    { city: "Bogor", weight: 2, speed: "fast" },\n    { city: "Solo", weight: 5, speed: "normal" },\n  ])\n)',
              solution:
                "function loadWeight(parcels: Parcel[]): number {\n  let sum = 0\n  for (const parcel of parcels) {\n    sum = sum + parcel.weight\n  }\n  return sum\n}",
              expected: "7",
              types: {
                typed: ["loadWeight"],
                probes: [
                  {
                    code: "const n: number = loadWeight([])",
                    say: "loadWeight should give back a number",
                  },
                  {
                    code: "const t: string = loadWeight([])",
                    bad: true,
                    say: "loadWeight should give back a number, nothing else",
                  },
                  {
                    code: 'loadWeight([{ city: "Solo" }])',
                    bad: true,
                    say: "loadWeight still takes things that aren't parcels",
                  },
                ],
              },
              cases: [
                {
                  when: "the van is empty",
                  after: "\nconsole.log(loadWeight([]))",
                  expected: "0",
                },
              ],
              hints: [
                "The first line needs two types: what comes in and what goes out",
                "One parcel has the type Parcel. What do you add for a list of them?",
                "It starts with function loadWeight(parcels: Parcel[]): number {. Inside, loop and add up each parcel.weight",
              ],
            },
            {
              kind: "write",
              title: "Old orders",
              prompt:
                "Old orders have the weight as text, like 2 kg, and new ones have a number. Write the inside of `showWeight`, so both come out the same way",
              lang: "ts",
              before: "function showWeight(weight: string | number): string {",
              after:
                '}\n\nconsole.log(showWeight("2 kg"))\nconsole.log(showWeight(5))',
              solution:
                '  if (typeof weight === "number") return `${weight} kg`\n  return weight',
              expected: "2 kg\n5 kg",
              cases: [
                {
                  when: "an old order weighs 12 kg",
                  after: '}\n\nconsole.log(showWeight("12 kg"))',
                  expected: "12 kg",
                },
                {
                  when: "the parcel is half a kilo",
                  after: "}\n\nconsole.log(showWeight(0.5))",
                  expected: "0.5 kg",
                },
              ],
              hints: [
                "One of the two kinds is already right. Which one still needs work?",
                "Find out which kind you have before you change anything",
                'If typeof weight is "number", return it in a template string with kg after it. After the if, return weight',
              ],
            },
            {
              kind: "write",
              title: "Print the label",
              prompt:
                "Write the inside of `label`. It gives back the city and the note, or No note when the parcel has none",
              lang: "ts",
              before:
                'type Parcel = {\n  city: string\n  weight: number\n  speed: "normal" | "fast"\n  note?: string\n}\n\nfunction label(parcel: Parcel): string {',
              after:
                '}\n\nconsole.log(\n  label({ city: "Solo", weight: 5, speed: "normal", note: "Fragile" })\n)\nconsole.log(label({ city: "Bogor", weight: 2, speed: "fast" }))',
              solution:
                '  return `${parcel.city}: ${parcel.note ?? "No note"}`',
              expected: "Solo: Fragile\nBogor: No note",
              cases: [
                {
                  when: "the note is Keep cold",
                  after:
                    '}\n\nconsole.log(label({ city: "Solo", weight: 1, speed: "fast", note: "Keep cold" }))',
                  expected: "Solo: Keep cold",
                },
                {
                  when: "a parcel goes to Malang without a note",
                  after:
                    '}\n\nconsole.log(label({ city: "Malang", weight: 1, speed: "fast" }))',
                  expected: "Malang: No note",
                },
              ],
              hints: [
                "The city is always there. What is parcel.note when nobody wrote one?",
                "There's a mark that means use this, or else that",
                'Return a template string with parcel.city, a colon, and parcel.note ?? "No note"',
              ],
            },
          ],
        },
      ],
    },
    intermediate,
    advanced,
  ],
})
