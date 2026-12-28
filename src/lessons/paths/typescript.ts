import { definePath } from "../types"
import { advanced } from "./typescript-advanced"
import { intermediate } from "./typescript-intermediate"

export const typescript = definePath({
  slug: "typescript",
  title: "Learn TypeScript",
  summary: "Add types to JavaScript, so mistakes show up before your code runs",
  levels: [
    {
      id: "basic",
      goal: "write types for variables, functions and objects, and handle a value that can be text or a number",
      needs: "JavaScript Basic",
      lessons: [
        {
          slug: "types",
          title: "Types for variables",
          summary: "Say which kind of value a variable can hold",
          blocks: [
            {
              kind: "read",
              title: "A type says which values are allowed",
              body: "TypeScript is JavaScript with types. A type says which kind of value is allowed in a certain place. The type `string` is for text, and `number` is for numbers. You write it after the name of the variable, with a colon in between: `const age: number = 30`.\n\nTypeScript checks the types before your code runs. When a value doesn't fit its type, you see an error right away. In JavaScript, you'd only find out later, when the program does something strange.\n\nIn the drawing, each box is a variable, and the type on it says what fits. Also try to put a value in the wrong box. The code below makes the same two variables, and the last line prints both.",
              figure: "box",
              code: {
                lang: "tsx",
                src: 'const name: string = "Ana"\nconst age: number = 30\nconsole.log(name, age)',
              },
            },
            {
              kind: "write",
              title: "Make two variables with a type",
              prompt:
                "The last line prints a sentence with `city` and `rivers`. Make those two variables, and write the type of each one after its name. The city is Bogor, and it has 5 rivers",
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
                    say: "city should be usable as text and rivers as a number. One of the two types doesn't allow that",
                  },
                  {
                    code: "const n: number = city",
                    bad: true,
                    say: "You can use city as a number now, so its type allows too much",
                  },
                  {
                    code: "const t: string = rivers",
                    bad: true,
                    say: "You can use rivers as text now, so its type allows too much",
                  },
                ],
              },
              hints: [
                "Look at the two values. One of them is text and the other is a number",
                "In the reading step, the type comes after the name of the variable and before the equals sign",
                "Write const, the name, a colon, the type, an equals sign and the value. Do that once for each variable",
              ],
            },
            {
              kind: "quiz",
              title: "Check a value against its type",
              question: "What does TypeScript say about this line?",
              code: { lang: "tsx", src: 'const age: number = "30"' },
              options: [
                "It's an error",
                "It's fine, and age becomes the number 30",
                "It's fine, and age holds the text 30",
              ],
              answer: 0,
              why: 'The quotes make "30" a string, and `age` only accepts a number. TypeScript doesn\'t turn text into a number for you, even when the text only has digits. It reports the mistake, and you fix it by removing the quotes',
            },
          ],
        },
        {
          slug: "functions",
          title: "Types for functions",
          summary: "Say what goes into a function and what comes out",
          blocks: [
            {
              kind: "read",
              title: "Give the parameters and the result a type",
              body: 'Every parameter of a function gets a type, written the same way as with a variable: the name, a colon and the type. After the closing `)` comes one more type. That\'s the return type, and it says which kind of value the function gives back.\n\nIn the code, `add` takes two numbers, `a` and `b`, and returns a number. TypeScript checks this in two places. Inside the function, the value after `return` has to be a number. And wherever you call `add`, both values have to be numbers. So `add(2, 3)` is fine, and `add("2", 3)` is an error.\n\nThis also helps the people who use your function. The first line tells them what to pass and what they get back.',
              code: {
                lang: "tsx",
                src: "function add(a: number, b: number): number {\n  return a + b\n}\n\nconsole.log(add(2, 3)) // 5",
              },
            },
            {
              kind: "write",
              title: "Write the first line of a function",
              prompt:
                "`echo` repeats a word: `word.repeat(times)` gives that text as many times in a row as you ask. Write the first line of the function, up to and including its `{`. It takes `word`, which is text, and `times`, which is a number, and it returns text",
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
                    say: "The result of echo should be usable as text",
                  },
                  {
                    code: "echo(1 as number, 2)",
                    bad: true,
                    say: "word still accepts a number",
                  },
                  {
                    code: 'echo("a", "b" as string)',
                    bad: true,
                    say: "times still accepts text",
                  },
                  {
                    code: 'const n: number = echo("a", 2)',
                    bad: true,
                    say: "The result of echo can be used as a number, so its return type allows too much",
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
                "Three things need a type here: the two parameters, and the value that comes back",
                "Each parameter gets its type right after its name. The return type comes after the closing )",
                "The line looks like the first line of add in the reading step. Only the names are different, and not every type is number",
              ],
            },
            {
              kind: "write",
              title: "Return what the return type asks for",
              prompt:
                "`letters` takes two texts, and its return type is `number`. Write the inside of the function: return how many letters the two texts have together",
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
                "When a and b are both text, a + b joins them into one longer text. The return type doesn't allow text here",
                "You need the number of letters in each text. In JavaScript Basic you got that with something you write after the text",
                "Return the length of a plus the length of b",
              ],
            },
          ],
        },
        {
          slug: "arrays",
          title: "Types for arrays",
          summary: "Say which kind of items an array holds",
          blocks: [
            {
              kind: "read",
              title: "An array type names the type of its items",
              body: "The type of an array says which kind of item is in it. You write the type of one item, with `[]` after it. So `number[]` is an array of numbers, and `string[]` is an array of strings. How many items there are doesn't matter, and the array can also be empty.\n\nIn the code, `scores` holds three numbers and `names` holds two strings. TypeScript compares every item with the type, and it does the same when you add one later with `push`.\n\nIt also helps when you take an item out. In `for (const name of names)`, TypeScript knows that `name` is a string, so you can use `name.length` without writing a type for it.",
              code: {
                lang: "tsx",
                src: 'const scores: number[] = [90, 75, 100]\nconst names: string[] = ["Ana", "Bo"]',
              },
            },
            {
              kind: "write",
              title: "Give an empty array a type",
              prompt:
                "Make `names`, an array that's empty at the start. The type has to make sure that only text can be added to it",
              lang: "ts",
              after:
                'names.push("Ana")\nnames.push("Budi")\nconsole.log(names.length)',
              solution: "const names: string[] = []",
              expected: "2",
              types: {
                probes: [
                  {
                    code: 'names.push("Citra")',
                    say: "names doesn't accept text yet",
                  },
                  {
                    code: "names.push(5)",
                    bad: true,
                    say: "names still accepts a number. Write a type for it",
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
                "TypeScript can't look at the items of an empty array. So you have to say which kind of items will come",
                "The type of an array is the type of one item, with two square brackets after it",
                "Write const names, a colon, the type for an array of text, an equals sign and an empty array",
              ],
            },
            {
              kind: "quiz",
              title: "Check the items of an array",
              question: "What does TypeScript say about this line?",
              code: { lang: "tsx", src: 'const names: string[] = ["Ana", 42]' },
              options: [
                "Nothing, an array can hold anything",
                "It's an error",
                "Nothing, but the 42 is left out of names",
              ],
              answer: 1,
              why: "`string[]` means that every item has to be a string, and 42 is a number. In JavaScript you can mix them in one array, so there this line is fine. TypeScript reports the item that doesn't fit, and it never leaves one out for you",
            },
            {
              kind: "write",
              title: "Find the length of the longest word",
              prompt:
                "`longest` gets an array of words and returns how many letters the longest one has. Write the part in the middle, so that `max` holds that number at the end. For an empty array it stays 0",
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
                "max starts at 0. Think about one word at a time: when does max have to change?",
                "Go through words with a loop, and compare the number of letters in each word with max",
                "When a word has more letters than max, set max to the number of letters in that word",
              ],
            },
          ],
        },
        {
          slug: "objects",
          title: "Types for objects",
          summary:
            "Write down which fields an object has, and use that type again",
          blocks: [
            {
              kind: "read",
              title: "Describe an object with your own type",
              body: "With the word `type` you make a type of your own and give it a name. For an object, you list its fields between curly braces, and after each colon comes a type instead of a value. This list is called the shape of the object.\n\nIn the code, `User` is a type with two fields: `name` is a string and `age` is a number. By habit, the name of a type starts with a capital letter. `const ana: User` says that `ana` has to have this shape, so TypeScript compares the object with the list, field by field.\n\nYou write the shape once and use it for every user in your program. When you mistype a field, like `ana.nmae`, that's an error too.",
              code: {
                lang: "tsx",
                src: 'type User = {\n  name: string\n  age: number\n}\n\nconst ana: User = { name: "Ana", age: 30 }',
              },
            },
            {
              kind: "write",
              title: "Write the type of a book",
              prompt:
                "`dune` says it's a `Book`, but that type doesn't exist yet. Write it. Every book has to have a title and a number of pages",
              lang: "ts",
              after:
                'const dune: Book = { title: "Dune", pages: 412 }\nconsole.log(dune.title, dune.pages)',
              solution: "type Book = {\n  title: string\n  pages: number\n}",
              expected: "Dune 412",
              types: {
                probes: [
                  {
                    code: 'const b: Book = { title: "Emma", pages: 1 }',
                    say: "Another book with a title and pages should fit too, not only dune",
                  },
                  {
                    code: "const b: Book = { pages: 1 }",
                    bad: true,
                    say: "A Book without a title is still accepted",
                  },
                  {
                    code: 'const b: Book = { title: "Emma" }',
                    bad: true,
                    say: "A Book without pages is still accepted",
                  },
                  {
                    code: 'const b: Book = { title: "Emma", pages: "1" }',
                    bad: true,
                    say: "pages still accepts text",
                  },
                  {
                    code: "const b: Book = { title: 5, pages: 1 }",
                    bad: true,
                    say: "title still accepts a number",
                  },
                ],
              },
              hints: [
                "Look at the object in dune. Which fields does it have, and which kind of value is in each one?",
                "Every field of dune gets its own line in the type. After the colon you write a type, where dune has a value",
                "Start with type Book = and an opening curly brace. Then write one line for title and one for pages, and close the brace",
              ],
            },
            {
              kind: "quiz",
              title: "Check an object against its type",
              question: "What does TypeScript say about bo?",
              code: {
                lang: "tsx",
                src: 'type User = {\n  name: string\n  age: number\n}\n\nconst bo: User = { name: "Bo" }',
              },
              options: [
                "Nothing, and age becomes 0",
                "Nothing, and age is undefined",
                "It's an error",
              ],
              answer: 2,
              why: "`User` lists two fields, and an object has to have both. `bo` has no `age`, so TypeScript reports it. In JavaScript, `bo.age` would be `undefined` and nobody would tell you. TypeScript doesn't fill in a value for you either",
            },
            {
              kind: "write",
              title: "Use the fields of any user",
              prompt:
                "Write the inside of `intro`: return a sentence with the name and the age of the user, like `Ana is 31`. It has to work for any user",
              lang: "ts",
              before:
                "type User = {\n  name: string\n  age: number\n}\n\nfunction intro(user: User): string {",
              after: '}\n\nconsole.log(intro({ name: "Ana", age: 31 }))',
              solution: "  return `${user.name} is ${user.age}`",
              expected: "Ana is 31",
              cases: [
                {
                  when: "the user is Budi, who is 9",
                  after: '}\n\nconsole.log(intro({ name: "Budi", age: 9 }))',
                  expected: "Budi is 9",
                },
              ],
              hints: [
                "Only the name and the age are different for each user. Both are fields of user",
                "In the exercise with the book, dune.title read the title. The fields of user work the same way",
                "Return a template string, with user.name in the first place and user.age in the second",
              ],
            },
          ],
        },
        {
          slug: "optional",
          title: "Optional fields",
          summary: "Allow a field to be missing, and choose what to use then",
          blocks: [
            {
              kind: "read",
              title: "A question mark makes a field optional",
              body: 'Sometimes a field isn\'t always there. One user has a nickname and another doesn\'t. With a `?` after the name of a field you make it optional, so an object may leave it out. In the code, `ana` has no `nickname`, and TypeScript accepts that. Without the `?` it would be an error.\n\nWhen you use an optional field, you have to think about both situations. The operator `??` helps with that. It gives the value on its left when there is one, and otherwise the value on its right. For example, `ana.nickname ?? "none"` gives the nickname of `ana`, or the text `"none"` when she doesn\'t have one.',
              code: {
                lang: "tsx",
                src: 'type User = {\n  name: string\n  nickname?: string\n}\n\nconst ana: User = { name: "Ana" } // fine',
              },
            },
            {
              kind: "write",
              title: "Allow a pet without an age",
              prompt:
                "Nobody knows how old Tom is, so `tom` has no `age`. Write the `Pet` type so that both pets are accepted. Every pet has to have a name",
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
                    say: "A Pet without a name is still accepted",
                  },
                  {
                    code: 'const p: Pet = { name: "Bo", age: "3" }',
                    bad: true,
                    say: "age still accepts text",
                  },
                  {
                    code: "const p: Pet = { name: 5 }",
                    bad: true,
                    say: "name still accepts a number",
                  },
                ],
              },
              hints: [
                "Compare rex and tom. Which field do both have, and which one is missing in one of them?",
                "In the reading step, a user can leave out the nickname. Look at what's behind the name of that field",
                "name is a normal field with text. age is a number, and there's a question mark right after its name",
              ],
            },
            {
              kind: "quiz",
              title: "Read a field that was left out",
              question:
                "In the reading step, `ana` has no nickname. What do you get when you read `ana.nickname`?",
              options: ["An empty string", "undefined", "An error"],
              answer: 1,
              why: "Reading a field that isn't there gives `undefined`, just like in JavaScript. The `?` makes TypeScript accept that, but it doesn't put a value in the field. `??` takes the value on its right when the left side is `undefined` or `null`. An empty string is a real value, so `??` keeps it",
            },
            {
              kind: "write",
              title: "Greet people by their nickname",
              prompt:
                "Write the inside of `hello`: return a greeting with the nickname, like `Hi, Nana`. When the user has no nickname, use the name",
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
                "Budi has no nickname, so for him user.nickname is undefined",
                "The reading step has an operator that takes a second value when the first one is missing",
                "Return a template string with Hi and a comma. In its open place, write user.nickname, then ?? and then user.name",
              ],
            },
          ],
        },
        {
          slug: "unions",
          title: "Union types",
          summary: "List exactly what a value is allowed to be",
          blocks: [
            {
              kind: "read",
              title: "A union lists everything a value can be",
              body: 'A union type is a list of options, with a `|` between them. You read `|` as "or". The options can be exact values. In the code, `Size` is a union of three texts, so a `Size` is `"small"`, `"medium"` or `"large"`. The variable `cup` starts as one of them and changes to another.\n\nYou could also give `cup` the type `string`, but then every text is allowed. A typing mistake like `"smal"` would be accepted too, and you\'d only notice it later.\n\nThe options can also be whole types. `number | boolean` accepts any number, and also `true` and `false`, because `boolean` is the type of those two values.',
              code: {
                lang: "tsx",
                src: 'type Size = "small" | "medium" | "large"\n\nlet cup: Size = "small"\ncup = "large" // fine',
              },
            },
            {
              kind: "quiz",
              title: "Give cup a new value",
              question: "What does TypeScript say about the last line?",
              code: {
                lang: "tsx",
                src: 'type Size = "small" | "medium" | "large"\n\nlet cup: Size = "small"\ncup = "huge"',
              },
              options: [
                "It's an error",
                "It's fine, and cup becomes huge",
                "It's fine, and cup becomes large, the closest size",
              ],
              answer: 0,
              why: "`\"huge\"` isn't one of the three options in `Size`, so TypeScript reports an error. It's text, just like the others, but a union of exact values only accepts the texts in the list",
            },
            {
              kind: "write",
              title: "Make a variable for text or a number",
              prompt:
                "The given lines first put text in `id`, and then a number. Make the variable `id` before that, without a value. Its type accepts any text and any number, and nothing else",
              lang: "ts",
              after: 'id = "a1"\nid = 42\nconsole.log(id)',
              solution: "let id: string | number",
              expected: "42",
              types: {
                probes: [
                  {
                    code: "id = true",
                    bad: true,
                    say: "id still accepts true and false, so its type allows too much",
                  },
                  {
                    code: 'id = "b2"; id = 7',
                    say: "id should accept any text and any number, not only the two values below",
                  },
                ],
              },
              hints: [
                "id gets a new value later, so think about const and let. And its type needs two options",
                "In the reading step, number | boolean is a union of two whole types. Which two do you need here?",
                "Write let id, a colon, and then the type for text and the type for numbers with | between them. Leave out the equals sign and the value",
              ],
            },
            {
              kind: "write",
              title: "Write the type of a traffic light",
              prompt:
                "A traffic light is `red`, `yellow` or `green`, and nothing else. Write the type `Light` for that. Then make `now`, a variable of type `Light` with the value `red`",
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
                    say: "Light should accept red, yellow and green",
                  },
                  {
                    code: 'const f = (l: Light): "red" | "yellow" | "green" => l',
                    say: "Light still accepts something else, like blue",
                  },
                  {
                    code: 'const a: Light = "blue"',
                    bad: true,
                    say: "Light still accepts blue",
                  },
                  {
                    code: "const a: Light = now",
                    say: "now should be a Light",
                  },
                  {
                    code: "const a: 5 = now",
                    bad: true,
                    say: "The type of now allows too much. Give it the type you just made",
                  },
                ],
              },
              hints: [
                "The type string would accept any text. Here only three exact texts are allowed",
                "Look at Size in the reading step. It's also a union of three exact texts",
                "First write type Light = and the three words, each in quotes, with | between them. Then make now, with Light after its colon",
              ],
            },
          ],
        },
        {
          slug: "narrowing",
          title: "Narrowing",
          summary: "Find out which type of a union you have before you use it",
          blocks: [
            {
              kind: "read",
              title: "Check the type of a value with typeof",
              body: 'A `string | number` can be text or a number, and some things only work for one of them. `toFixed(2)` writes a number with two decimals, and `toUpperCase()` turns text into capitals. So first you find out which one you have.\n\n`typeof id` gives the kind of value as text, like `"number"` or `"string"`. In the code, the `if` compares it with `"number"`. TypeScript understands that check: inside the `if`, it knows that `id` is a number.\n\nThe `return` in the `if` ends the function for every number. So the code can only get below the `if` with a string, and TypeScript knows that too. Going from a union to a smaller type like this is called narrowing.',
              code: {
                lang: "tsx",
                src: 'function show(id: string | number) {\n  if (typeof id === "number") {\n    return id.toFixed(2) // a number here\n  }\n  return id.toUpperCase() // a string here\n}',
              },
            },
            {
              kind: "quiz",
              title: "Use a value without a check",
              question: "What does TypeScript say about this function?",
              code: {
                lang: "tsx",
                src: "function shout(x: string | number) {\n  return x.toUpperCase()\n}",
              },
              options: [
                "Nothing, the function is fine",
                "Nothing, because x is turned into a string first",
                "Error: x might be a number",
              ],
              answer: 2,
              why: "`x` can also be a number, and a number has no `toUpperCase`. On a union, TypeScript only allows what works for every type in it. So you first need an `if` with `typeof x`, and then you can use `toUpperCase` where `x` is a string",
            },
            {
              kind: "write",
              title: "Return a size for text and for numbers",
              prompt:
                "`size` gets text or a number, and always returns a number. For text, that's how many letters it has. For a number, it's the number itself. Write the inside of the function",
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
                "Only text has a length. So before you use it, you have to know what x is",
                "typeof x gives the kind of value as text. Compare it in an if, like in the reading step",
                'If typeof x is "string", return the length of x. Below that if, x can only be a number, so return x',
              ],
            },
            {
              kind: "write",
              title: "Change text and numbers in a different way",
              prompt:
                "`boost` gets text or a number. A number comes back times two. Text comes back in capitals, with a `!` at the end. Write the inside of the function",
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
                "You can only multiply a number, and only text can be turned into capitals. So the two kinds need different code",
                "Tell the two kinds apart with typeof. The reading step also shows how to turn text into capitals",
                'If x is a number, return x * 2. Below the if, return x.toUpperCase() with "!" joined to it',
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The delivery label",
          summary:
            "Write the types and functions that print labels for a courier",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A courier prints labels with mistakes",
              body: "A courier prints a label for every parcel. Last week one parcel had no city, and another had a speed that the courier doesn't offer. The program printed both labels anyway.\n\nYou write a type for the parcels, so TypeScript finds mistakes like these before the program runs. Then you write three small functions. The first adds up the weight of all parcels in the van. The second writes every weight in the same way, for old and new orders. The third makes the text of the label.",
            },
            {
              kind: "write",
              title: "Write the type of a parcel",
              prompt:
                "Write the type `Parcel`, with the fields `city`, `weight`, `speed` and `note`. The weight is a number of kilos. The speed is `normal` or `fast`, and nothing else. A parcel can be without a note, but it always has the other three fields",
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
                    say: "A parcel without a city is still accepted",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", speed: "fast" }',
                    bad: true,
                    say: "A parcel without a weight is still accepted",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", weight: "1", speed: "fast" }',
                    bad: true,
                    say: "weight still accepts text",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", weight: 1, speed: "slow" }',
                    bad: true,
                    say: "speed still accepts slow, which the courier doesn't offer",
                  },
                  {
                    code: 'const p: Parcel = { city: "Solo", weight: 1, speed: "fast", note: 5 }',
                    bad: true,
                    say: "note still accepts a number",
                  },
                  {
                    code: 'const p: Parcel = { city: 5, weight: 1, speed: "fast" }',
                    bad: true,
                    say: "city still accepts a number",
                  },
                ],
              },
              hints: [
                "There are four fields, and two of them need something extra. One only allows two exact texts, and one can be left out",
                "Exact texts are listed with | between them. A field that can be left out has a sign right after its name",
                'speed is "normal" | "fast", and note gets a ? before its colon. city and weight are plain types',
              ],
            },
            {
              kind: "write",
              title: "Add up the weight in the van",
              prompt:
                "Write the whole function `loadWeight`, with a type for what goes in and for what comes out. It takes an array of parcels and returns how many kilos they weigh together. For an empty van that's 0",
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
                    say: "The result of loadWeight should be usable as a number",
                  },
                  {
                    code: "const t: string = loadWeight([])",
                    bad: true,
                    say: "The result of loadWeight can be used as text, so its return type allows too much",
                  },
                  {
                    code: 'loadWeight([{ city: "Solo" }])',
                    bad: true,
                    say: "loadWeight still accepts things that aren't parcels",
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
                "The first line needs two types: one for the parameter and one for the result",
                "One parcel has the type Parcel. What do you add to that for an array of them?",
                "It starts with function loadWeight(parcels: Parcel[]): number {. Inside, start a sum at 0 and add parcel.weight in every round of a loop",
              ],
            },
            {
              kind: "write",
              title: "Write every weight in the same way",
              prompt:
                "In old orders the weight is text, like `2 kg`. In new orders it's a number of kilos, like `5`. Write the inside of `showWeight`: it always returns text that looks like the weight of an old order",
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
                "One of the two kinds already looks right. Which one do you still have to change?",
                "Before you change anything, check which kind of value weight is",
                'If typeof weight is "number", return a template string with the weight, a space and kg. Below the if, return weight',
              ],
            },
            {
              kind: "write",
              title: "Make the text of the label",
              prompt:
                "Write the inside of `label`: return the city, a colon and the note, like `Solo: Fragile`. When the parcel has no note, `No note` takes its place",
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
                "The city is always there, but the note can be missing. What do you get when you read parcel.note then?",
                "You know an operator that takes a second value when the first one is missing",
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
