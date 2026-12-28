import { defineLevel } from "../types"

const form = (more = "") => `type Form = {
  name: string
  email: string${more}
}`

const EVENTS = `type AppEvent =
  | { kind: "paid"; amount: number }
  | { kind: "sent"; days: number }`

const ANIMALS = `type Animal = { name: string }
type Cat = {
  name: string
  indoor: boolean
}`

// What the learner's type tests are held against: the right function and broken ones.
const first = (body: string) => `${body}

const names = ["Ana", "Budi"]`
const FIRST = `function first<T>(list: readonly T[]): T | undefined {
  return list[0]
}`

// The checkpoint's shop, and what the learner adds to it step by step.
const api = (more = "") => `type Api = {
  "/orders": { id: string; total: number }[]
  "/orders/:id": { id: string; total: number }
  "/users/:user/orders/:id": { total: number }${more}
}`
const API = api()
const PARAMS = `type Params<P> =
  P extends \`\${string}:\${infer Name}/\${infer Rest}\`
    ? Name | Params<Rest>
    : P extends \`\${string}:\${infer Name}\`
      ? Name
      : never`
const SERVER = `const answers: Record<string, unknown> = {
  "/orders": [{ id: "o-7", total: 40 }],
  "/orders/o-7": { id: "o-7", total: 40 },
  "/users/u-1/orders/o-7": { total: 40 },
}`
const BODY = `  let url: string = path
  for (const [name, value] of Object.entries(params)) {
    url = url.replace(\`:\${name}\`, encodeURIComponent(String(value)))
  }
  return answers[url] as Api[P]
}`
const GET = `function get<P extends keyof Api>(
  path: P,
  params: Record<Params<P>, string>
): Api[P] {
${BODY}`

const ONE_ORDER = `const one = get("/orders/:id", { id: "o-7" })
console.log(one.total)`

const BROKEN_ANY = GET.replace("): Api[P] {", "): any {")
const BROKEN_PARAMS = GET.replace(
  "Record<Params<P>, string>",
  "Record<string, string>"
)
// Forgetting a name is still an error here, but one too many isn't.
const BROKEN_EXTRA = GET.replace(
  "Record<Params<P>, string>",
  "Record<Params<P>, string> & Record<string, string>"
)

export const advanced = defineLevel({
  id: "advanced",
  goal: "type a library so the people who use it never have to write a type",
  needs: "TypeScript Intermediate",
  lessons: [
    {
      slug: "mapped-types",
      title: "Every field at once",
      summary: "Make one shape follow another, field by field",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "A stamp for every drawer",
          body: "`[K in keyof T]` walks past every field of T, and you say what the new one holds. `T[K]` is what was in there. After `in` goes a list of names, any union will do. If a field was optional or `readonly`, the new one is too, unless you take it off: `-?`. You've used this before: `Partial` is one line of it.",
          code: {
            lang: "tsx",
            src: "type Flags<T> = {\n  [K in keyof T]: boolean\n}\n\ntype Form = {\n  name: string\n  age: number\n}\ntype Touched = Flags<Form>\n// { name: boolean; age: boolean }\n\ntype MyPartial<T> = {\n  [K in keyof T]?: T[K]\n}",
          },
        },
        {
          kind: "write",
          title: "What's wrong with the form",
          prompt:
            "The form got a new field, and its error never showed: `Errors` was written by hand. Write `Errors<T>` for any form. Every field may have a message, which is text, and a field that isn't in the form is an error",
          lang: "ts",
          before: form(),
          after:
            'const errors: Errors<Form> = { email: "No @ in it" }\nconsole.log(errors.name, errors.email)',
          solution: "type Errors<T> = {\n  [K in keyof T]?: string\n}",
          expected: "undefined No @ in it",
          types: {
            probes: [
              {
                code: "const e: Errors<{ age: number }> = { age: 5 }",
                bad: true,
                say: "A message can still be a number",
              },
              {
                code: "const e: Errors<Form> = { name: true }",
                bad: true,
                say: "A message can still be true or false",
              },
              {
                code: 'const e: Errors<{ age: number }> = { age: "Too young" }',
                say: "It should work for any form, also with a field that holds a number",
              },
              {
                code: 'const e: Errors<Form> = { emial: "No @ in it" }',
                bad: true,
                say: "A field that isn't in the form still gets in",
              },
            ],
            again: [
              {
                before: form("\n  phone: string"),
                after:
                  'const errors: Errors<Form> = { phone: "Too short" }\nconsole.log(errors.phone)',
                say: "The form got a phone, and Errors doesn't know it",
              },
            ],
          },
          hints: [
            "Walk past every field of T. What does the new shape have under each name?",
            "Two things change: what's in it, and that it may be missing",
            "Between the braces goes [K in keyof T] with a ? behind it, then a colon and the type of a message",
          ],
        },
        {
          kind: "quiz",
          title: "Read-only, it says",
          question: "Readonly puts readonly on every field. What happens here?",
          code: {
            lang: "tsx",
            src: 'type Config = {\n  retries: number\n  hosts: string[]\n}\n\nconst config: Readonly<Config> = {\n  retries: 3,\n  hosts: ["a.com"],\n}\nconfig.hosts.push("b.com")\nconsole.log(config.hosts.length)',
          },
          options: [
            "Error: hosts is read-only",
            "It prints 2, and TypeScript says nothing",
            "It prints 1, the push does nothing",
          ],
          answer: 1,
          why: "readonly is about the drawer: you can't put another list in it. What's in the list can still change. And it's gone when the code runs, so JavaScript that uses your library can change everything. Object.freeze works while it runs, but only one level deep too",
        },
        {
          kind: "write",
          title: "A rule for every field",
          prompt:
            "`failed` lists the fields that don't pass. Its `for...in` goes over the names in an object. Write `Rules<T>`: for every field a function that gets what's in that field and says yes or no. Whoever uses it shouldn't have to write the type of `name` or `age` again",
          lang: "ts",
          before:
            "function failed<T extends object>(form: T, rules: Rules<T>) {\n  const names: string[] = []\n  for (const name in form) {\n    if (!rules[name](form[name])) names.push(name)\n  }\n  return names\n}",
          after:
            'const person = { name: "Ana", age: 12 }\nconsole.log(\n  failed(person, {\n    name: (name) => name.length > 0,\n    age: (age) => age >= 18,\n  })\n)',
          solution:
            "type Rules<T> = {\n  [K in keyof T]: (value: T[K]) => boolean\n}",
          expected: '["age"]',
          types: {
            probes: [
              {
                code: 'failed({ name: "Ana", age: 1 }, { name: (n) => true })',
                bad: true,
                say: "A field without a rule still gets through",
              },
              {
                code: "failed({ age: 1 }, { age: (a) => a.length > 0 })",
                bad: true,
                say: "The rule for age doesn't know that it gets a number",
              },
              {
                code: 'failed({ name: "Ana" }, { name: (n) => n.toUpperCase() })',
                bad: true,
                say: "A rule can still give back something else than yes or no",
              },
            ],
          },
          hints: [
            "One function for every field. Its input differs from field to field",
            "What was in the field is T[K]. That's the type of the function's input, and in a function type an input needs a name too",
            "After [K in keyof T] and a colon comes a function type: value, which is a T[K], goes in and a boolean comes out",
          ],
        },
        {
          kind: "sort",
          title: "Is it worth it",
          question:
            "A mapped type ties two shapes together. For which of these would you want that?",
          groups: ["Map it", "Write it out"],
          items: [
            {
              text: "The loading state of every field in a form that changes each month",
              group: 0,
              why: "They have to stay the same, and someone will forget",
            },
            {
              text: "Two shapes in different parts of the app that happen to share three fields",
              group: 1,
              why: "They don't belong together. Tie them, and a change for one breaks the other",
            },
            {
              text: "A library that takes any config and gives it back with every field filled in",
              group: 0,
              why: "Nobody knows the fields up front, so there's nothing to type by hand",
            },
            {
              text: "A shape with two fields, used once, right below",
              group: 1,
              why: "Two lines are read in a second. A clever type takes a minute, every time",
            },
            {
              text: "One translation for every text key, where a missing one has to be an error",
              group: 0,
              why: "The list grows all the time, and nobody can check it by eye",
            },
          ],
          hint: "If one of the two changes, should the other one have to change too?",
        },
      ],
    },
    {
      slug: "conditional-types",
      title: "A type with an if",
      summary: "Pick one of two types, and know when not to",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "One question at the gate",
          body: "`T extends string ? A : B` asks one question: does T fit in string? Yes gives A, no gives B. The `?` and `:` do the same for values: `age >= 18 ? 1 : 0` is an if that gives something back. When a bare T is a union, each member goes through the gate alone. And whoever becomes `never` is gone.",
          figure: "gate",
          code: {
            lang: "tsx",
            src: 'type Kind<T> = T extends string\n  ? "text"\n  : "other"\n\ntype A = Kind<"Ana"> // "text"\ntype B = Kind<5> // "other"\ntype C = Kind<"Ana" | 5>\n// "text" | "other"\n\ntype Item<T> = T extends unknown[]\n  ? T[number]\n  : T\ntype D = Item<number[]> // number',
          },
        },
        {
          kind: "quiz",
          title: "One at a time",
          question: "What is Rest?",
          code: {
            lang: "tsx",
            src: "type NoText<T> = T extends string\n  ? never\n  : T\n\ntype Rest = NoText<\n  string | number | boolean\n>",
          },
          options: [
            "never, because there's a string in it",
            "string | number | boolean, the union isn't a string",
            "number | boolean",
          ],
          answer: 2,
          why: "Each one goes through alone: string becomes never, number and boolean come out as they are. Put together again, never adds nothing. Exclude and NonNullable are one line, just like this. Only a bare T before extends gets split. Write [T] extends [string], and the union stays in one piece",
        },
        {
          kind: "write",
          title: "The right event",
          prompt:
            "In `on`, whoever listens to paid should get an event with an `amount`, without writing a type. Write `EventOf<E, K>`: out of the union `E`, only the event whose `kind` is `K`",
          lang: "ts",
          before: `${EVENTS}\n\nfunction on<K extends AppEvent["kind"]>(\n  kind: K,\n  run: (event: EventOf<AppEvent, K>) => void\n) {\n  const all: AppEvent[] = [\n    { kind: "paid", amount: 40 },\n    { kind: "sent", days: 2 },\n  ]\n  for (const event of all) {\n    if (event.kind === kind) run(event as EventOf<AppEvent, K>)\n  }\n}`,
          after:
            'on("paid", (event) => console.log(event.amount))\non("sent", (event) => console.log(event.days))',
          solution: "type EventOf<E, K> = E extends { kind: K } ? E : never",
          expected: "40\n2",
          types: {
            probes: [
              {
                code: 'on("paid", (event) => event.days)',
                bad: true,
                say: "Whoever listens to paid can still read days",
              },
              {
                code: 'const e: EventOf<{ kind: "a"; x: number } | { kind: "b" }, "a"> = { kind: "a", x: 1 }',
                say: "It should work for any union of events, not only AppEvent",
              },
              {
                code: 'const e: EventOf<AppEvent, "paid"> = 5 as unknown as EventOf<AppEvent, "sent">',
                bad: true,
                say: "The event for paid and the one for sent are still the same type",
              },
            ],
          },
          hints: [
            "Every event goes through the gate alone. Which question lets only one of them through?",
            "Ask if the event fits in a shape that only says { kind: K }",
            "E extends { kind: K }, then E itself, or never",
          ],
        },
        {
          kind: "quiz",
          title: "Right, but refused",
          question: "Both returns are right. Why does TypeScript refuse them?",
          code: {
            lang: "tsx",
            src: 'function load<T extends boolean>(\n  all: T\n): T extends true ? string[] : string {\n  if (all) return ["Ana", "Budi"]\n  return "Ana"\n}',
          },
          options: [
            "Inside, T isn't filled in yet, so the question has no answer",
            "A function can't give back a list one time and text the next",
            "if (all) doesn't work, because T may not be a boolean",
          ],
          answer: 0,
          why: "Only a call fills in T. In here the gate stays closed, and nothing fits in an open question. So people write as, and then nobody checks the body anymore. That's the price of a conditional return type: nice for who calls it, blind for who writes it",
        },
        {
          kind: "read",
          title: "Plain ways out",
          body: "Often you don't need a gate. Two functions with two names say it best, and their bodies get checked. When it has to be one, write overloads: a first line for each way to call it, then the real function. The caller sees only the first lines. TypeScript barely checks the body against them, and a value that's only known as `boolean` fits neither.",
          code: {
            lang: "tsx",
            src: 'function load(all: true): string[]\nfunction load(all: false): string\nfunction load(\n  all: boolean\n): string | string[] {\n  return all ? ["Ana", "Budi"] : "Ana"\n}\n\nload(true).length // a list\nload(false).toUpperCase() // text',
          },
        },
        {
          kind: "essay",
          title: "The clever option",
          question:
            "A teammate wrote `loadOrder(id, options)` for a shared library. With `{ full: true }` it gives an order with its items, otherwise one without. The return type is a conditional type, and there are three `as` in the body to make it compile. There will only ever be these two ways. What do you suggest, and why?",
          points: [
            "Inside the function the conditional type isn't resolved, so the body needs as, and then TypeScript no longer catches a wrong return",
            "With only two known ways, two functions are simpler to read and their bodies get checked (overloads also read better, but are barely checked), and a conditional type is for when the possible types aren't known up front",
          ],
          sample:
            "I'd make it two functions, loadOrder and loadFullOrder. In the body the type parameter isn't known yet, so TypeScript can't tell which side of the condition applies. That's why the three as are there, and they mean a mistake in the body goes unnoticed. With two functions each has a plain return type, the body gets checked, and the name says what you get. If it really has to be one function, two overloads read better than a condition, but the body is still barely checked. A conditional type is worth it when the types come from whoever uses the library, and you can't list them.",
        },
      ],
    },
    {
      slug: "infer",
      title: "Pull a type out",
      summary: "Name a part of a type with infer",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "A mold with a hole",
          body: "Sometimes the type you want sits inside another one. `T extends Promise<infer V> ? V : T` holds a mold against T: is it a promise? Then call what's in it V, and give me V. `infer` only works after `extends`, in a type like this. TypeScript comes with a few: `ReturnType` and `Parameters` for functions, `Awaited` for promises.",
          code: {
            lang: "tsx",
            src: "type Opened<T> =\n  T extends Promise<infer V> ? V : T\n\ntype A = Opened<Promise<string>> // string\ntype B = Opened<number> // number\n\nconst add = (a: number, b: number) =>\n  a + b\ntype C = ReturnType<typeof add> // number",
          },
        },
        {
          kind: "quiz",
          title: "Twice in the box",
          question: "What is Name?",
          code: {
            lang: "tsx",
            src: "type Opened<T> =\n  T extends Promise<infer V> ? V : T\n\ntype Name = Opened<\n  Promise<Promise<string>>\n>",
          },
          options: ["string", "Promise<string>", "never, it doesn't fit"],
          answer: 1,
          why: "The mold fits once, and what's inside is a promise again. await opens all of them, so for a real await use Awaited, which goes on until there's no promise left. Before you write your own, see if TypeScript has it. A mold that doesn't fit gives never, and nobody can tell from never what went wrong",
        },
        {
          kind: "write",
          title: "What's on the page",
          prompt:
            "A library gives lists in a `Page`, and you need the type of one item. Write `ItemOf<P>`. For something that isn't a page it gives `never`",
          lang: "ts",
          before: "type Page<T> = { items: T[]; total: number }",
          after:
            'type Names = Page<{ name: string }>\n\nconst ana: ItemOf<Names> = { name: "Ana" }\nconsole.log(ana.name)',
          solution: "type ItemOf<P> = P extends Page<infer T> ? T : never",
          expected: "Ana",
          types: {
            probes: [
              {
                code: "const n: ItemOf<Page<number>> = 5",
                say: "The item of a page of numbers should be a number",
              },
              {
                code: "const n: ItemOf<Page<number>> = true",
                bad: true,
                say: "The item of a page of numbers can still be something else",
              },
              {
                code: "const n: ItemOf<string> = 5 as unknown",
                bad: true,
                say: "Something that isn't a page should give never",
              },
              {
                code: "const n: never = null as unknown as ItemOf<string>",
                say: "Something that isn't a page should give never",
              },
            ],
          },
          hints: [
            "Hold a mold against P. What does a page look like, with a hole in it?",
            "The hole is where Page has its T. Give it a name there",
            "Ask if P extends Page<infer T>. Yes gives T, no gives never",
          ],
        },
        {
          kind: "write",
          title: "They forgot to export it",
          prompt:
            "This library doesn't export the type of an order, only `loadOrder`. Write the type `Order`: what you have after waiting for `loadOrder`. When the library adds a field, yours has to have it too",
          lang: "ts",
          before:
            'async function loadOrder(id: number) {\n  return { id: id, name: "Ana", total: 40 }\n}',
          after:
            "function line(order: Order) {\n  return `${order.name}: ${order.total}`\n}\n\nconsole.log(line(await loadOrder(7)))",
          solution: "type Order = Awaited<ReturnType<typeof loadOrder>>",
          expected: "Ana: 40",
          types: {
            probes: [
              {
                code: 'const o: Order = { id: 1, name: "a" }',
                bad: true,
                say: "An order without a total still fits",
              },
              {
                code: 'const o: Order = { id: 1, name: "a", total: "1" }',
                bad: true,
                say: "A total can still be text",
              },
            ],
            again: [
              {
                before:
                  'async function loadOrder(id: number) {\n  return { id: id, name: "Ana", total: 40, paid: true }\n}',
                after:
                  "const isPaid = (order: Order) => order.paid\nconsole.log(isPaid)",
                say: "The library added paid, and Order doesn't have it",
              },
            ],
          },
          hints: [
            "loadOrder is a value. You need the type of it first",
            "Then two steps: what the function gives back, and what's in that promise. The reading step names a tool for each",
            "Awaited around ReturnType around typeof loadOrder",
          ],
        },
        {
          kind: "write",
          title: "Wrap it, keep it",
          prompt:
            "`logged` wraps any function and says when it's called. The wrapped one must keep the types of the old one, as long as that has one way to call it. Write the first line, up to its `{`. `...args: A` collects all inputs in one list, and `A extends unknown[]` says it is one",
          lang: "ts",
          after:
            "  return (...args: A): R => {\n    console.log(`called with ${args.length}`)\n    return run(...args)\n  }\n}\n\nconst add = logged((a: number, b: number) => a + b)\nconsole.log(add(2, 3))",
          solution:
            "function logged<A extends unknown[], R>(run: (...args: A) => R) {",
          expected: "called with 2\n5",
          types: {
            probes: [
              {
                code: "const n: number = logged((a: number) => a * 2)(4)",
                say: "The wrapped function should give back what the old one gives",
              },
              {
                code: 'logged((a: number) => a * 2)("4")',
                bad: true,
                say: "The wrapped function takes anything, the old one wanted a number",
              },
              {
                code: "logged((a: number) => a * 2)()",
                bad: true,
                say: "The wrapped function can be called with nothing",
              },
              {
                code: "const t: string = logged((a: number) => a * 2)(4)",
                bad: true,
                say: "What comes out of the wrapped function can be anything",
              },
            ],
          },
          cases: [
            {
              when: "the function takes nothing",
              after:
                '  return (...args: A): R => {\n    console.log(`called with ${args.length}`)\n    return run(...args)\n  }\n}\n\nconst hello = logged(() => "Hello")\nconsole.log(hello())',
              expected: "called with 0\nHello",
            },
          ],
          hints: [
            "Two things have to be remembered: what goes in and what comes out. So two blanks",
            "No infer needed. TypeScript fills in a blank from the function you hand over",
            "logged<A extends unknown[], R>, and run is (...args: A) => R",
          ],
        },
      ],
    },
    {
      slug: "template-types",
      title: "Names made of names",
      summary: "Build text types out of other types",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "A stamp set",
          body: "A template works in a type too. `cup-${Size}` in backticks stamps out one name for every size, and with two unions in it, one for every pair. So a few short lists make many names, and a typo in any of them is an error.",
          code: {
            lang: "tsx",
            src: 'type Size = "small" | "large"\n\ntype Cup = `cup-${Size}`\n// "cup-small" | "cup-large"\n\nconst mine: Cup = "cup-small" // fine\nconst oops: Cup = "cup-smal" // error',
          },
        },
        {
          kind: "write",
          title: "No more typos in spacing",
          prompt:
            "A design library takes `m-2` or `p-4` as text, and typos do nothing at all. Write `Space`: an m or a p, a dash, and then 1, 2 or 4. Everything else is an error",
          lang: "ts",
          after:
            'function box(...space: Space[]) {\n  return space.join(" ")\n}\nconsole.log(box("m-2", "p-4"))',
          solution: 'type Space = `${"m" | "p"}-${1 | 2 | 4}`',
          expected: "m-2 p-4",
          types: {
            probes: [
              {
                code: 'const all: Space[] = ["m-1", "m-2", "m-4", "p-1", "p-2", "p-4"]',
                say: "All six should fit",
              },
              {
                code: 'const s: Space = "m-3"',
                bad: true,
                say: "m-3 still gets in",
              },
              {
                code: 'const s: Space = "x-2"',
                bad: true,
                say: "x-2 still gets in",
              },
              {
                code: 'const s: Space = "m2"',
                bad: true,
                say: "m2, without a dash, still gets in",
              },
            ],
          },
          hints: [
            "Two choices with a dash between them. You could write all six, but the next number makes eight",
            "In a template, each blank can hold a union",
            'Backticks, then ${"m" | "p"}, a dash, and ${1 | 2 | 4}',
          ],
        },
        {
          kind: "quiz",
          title: "Every pin code",
          question: "Someone types a pin code of five digits. What happens?",
          code: {
            lang: "tsx",
            src: "type D =\n  0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9\n\ntype Pin = `${D}${D}${D}${D}${D}`",
          },
          options: [
            "Error: the union gets too big",
            "It works, a type costs nothing",
            "It works, but the page gets slower",
          ],
          answer: 0,
          why: "TypeScript writes out every combination, and 100,000 is too many. Four digits still work, with 10,000 types that your editor drags along. The page doesn't notice, types are gone by then. For text like this, check it once while the code runs",
        },
        {
          kind: "read",
          title: "A new name on the drawer",
          body: "In a mapped type, `as` gives each field a new name. `Capitalize` makes the first letter big. And `&` joins two types: what's left has to be both. A key can also be a number, and a number has no first letter, so `keyof T & string` keeps only the names that are text.",
          code: {
            lang: "tsx",
            src: "type Getters<T> = {\n  [K in keyof T & string as\n    `get${Capitalize<K>}`]: () => T[K]\n}\n\ntype User = { name: string }\ntype Read = Getters<User>\n// { getName: () => string }",
          },
        },
        {
          kind: "write",
          title: "Tell me when it changes",
          prompt:
            "For every field of a form there's a function to call when it changes: `name` gets `onNameChange`, and it's given the new value. Write `Listeners<T>`. Nobody has to listen to all of them. That's why the last lines call them with `?.`, which does nothing when there's no function",
          lang: "ts",
          after:
            'type Form = { name: string; age: number }\n\nconst listeners: Listeners<Form> = {\n  onAgeChange: (age) => console.log(age + 1),\n}\nlisteners.onAgeChange?.(30)\nlisteners.onNameChange?.("Ana")',
          solution:
            "type Listeners<T> = {\n  [K in keyof T & string as `on${Capitalize<K>}Change`]?: (value: T[K]) => void\n}",
          expected: "31",
          types: {
            probes: [
              {
                code: "const l: Listeners<Form> = { onAgeChanged: () => {} }",
                bad: true,
                say: "A name that isn't there still gets in",
              },
              {
                code: "const l: Listeners<Form> = { onNameChange: (name) => name.toFixed(2) }",
                bad: true,
                say: "The function for name doesn't know that it gets text",
              },
              {
                code: "const l: Listeners<{ city: string }> = { onCityChange: (city) => city.toUpperCase() }",
                say: "It should work for any form",
              },
              {
                code: "const l: Listeners<Form> = { name: () => {} }",
                bad: true,
                say: "The old names still get in",
              },
            ],
          },
          hints: [
            "Three things change: the name, what's in it, and that it may be left out",
            "Getters has the same bones. Its function takes nothing and gives the value back, yours gets the value",
            "[K in keyof T & string as `on${Capitalize<K>}Change`]?: and then a function that takes a T[K]",
          ],
        },
        {
          kind: "sort",
          title: "Nobody can find it",
          question:
            "A teammate searches the project for `onNameChange` and finds only calls, because no line says that name. When is that worth it?",
          groups: ["Stamp them", "By hand", "Check at run"],
          items: [
            {
              text: "Functions for every field, in a form library that doesn't know the forms",
              group: 0,
              why: "You can't write down names you don't know yet",
            },
            {
              text: "Three functions on one settings page",
              group: 1,
              why: "Three lines, and whoever searches for a name finds where it's made",
            },
            {
              text: "A phone number with a country code",
              group: 2,
              why: "Too many to write out. One look at the text is enough",
            },
            {
              text: "Spacing like `m-2`: two letters, eight sizes",
              group: 0,
              why: "Two short lists make sixteen names, and nobody types them all without a typo",
            },
            {
              text: "An email address. Someone suggests `${string}@${string}`",
              group: 2,
              why: "That type also takes a lone @. It looks safe and says almost nothing",
            },
            {
              text: "Two events, `saved` and `deleted`, that half the code listens to",
              group: 1,
              why: "Everyone reads and searches these, and the list hardly grows",
            },
          ],
          hint: "Do you know all the names, and will someone want to find them?",
        },
      ],
    },
    {
      slug: "recursive-types",
      title: "A type inside itself",
      summary: "Type things that go on and on, and stop in time",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "A comment under a comment",
          body: "A comment has replies, and every reply is a comment. So its type may use its own name. That goes for a type with an if too: it can call itself on what's left, until nothing is. Every round has to get smaller, or it never ends. And `infer` works inside text: it splits at the first place that fits.",
          code: {
            lang: "tsx",
            src: 'type Comment = {\n  text: string\n  replies: Comment[]\n}\n\ntype Words<T> =\n  T extends `${infer First} ${infer Rest}`\n    ? First | Words<Rest>\n    : T\n\ntype A = Words<"tea and cake">\n// "tea" | "and" | "cake"',
          },
        },
        {
          kind: "write",
          title: "Folders in folders",
          prompt:
            "Write `Folder`. It has a `name` and `inside`, a list of files and folders. A file is only text, its name. Folders can go as deep as they like",
          lang: "ts",
          after:
            'function count(folder: Folder): number {\n  let files = 0\n  for (const item of folder.inside) {\n    files = files + (typeof item === "string" ? 1 : count(item))\n  }\n  return files\n}\n\nconst docs: Folder = {\n  name: "docs",\n  inside: ["a.txt", { name: "old", inside: ["b.txt", "c.txt"] }],\n}\nconsole.log(count(docs))',
          solution:
            "type Folder = {\n  name: string\n  inside: (string | Folder)[]\n}",
          expected: "3",
          types: {
            probes: [
              {
                code: 'const f: Folder = { name: "a", inside: [{ name: "b", inside: [{ name: "c", inside: ["x"] }] }] }',
                say: "A folder in a folder in a folder should fit",
              },
              {
                code: 'const f: Folder = { name: "a", inside: [{ name: "b", inside: [{ name: "c", inside: [5] }] }] }',
                bad: true,
                say: "Three folders deep, a number still gets in",
              },
              {
                code: 'const f: Folder = { name: "a", inside: [{ name: "b" }] }',
                bad: true,
                say: "A folder in a folder can still leave out inside",
              },
              {
                code: "const f: Folder = { name: 5, inside: [] }",
                bad: true,
                say: "The name of a folder can still be a number",
              },
              {
                code: "const f: Folder = { inside: [] }",
                bad: true,
                say: "A folder without a name still gets in",
              },
            ],
          },
          hints: [
            "What can be in the list? Two kinds of things, and one of them is what you're writing",
            "A list of one or the other needs parentheses before the [ ]",
            "inside holds (string | Folder)[]",
          ],
        },
        {
          kind: "write",
          title: "Every part of a key",
          prompt:
            "Translations have keys like `cart.empty.title`. Write `Parts<K>`: a union of the parts between the dots. A key without a dot is one part",
          lang: "ts",
          after:
            'const part: Parts<"cart.empty.title"> = "empty"\nconst single: Parts<"cart"> = "cart"\nconsole.log(part, single)',
          solution:
            "type Parts<K> =\n  K extends `${infer First}.${infer Rest}`\n    ? First | Parts<Rest>\n    : K",
          expected: "empty cart",
          types: {
            probes: [
              {
                code: 'const all: Parts<"a.b.c.d">[] = ["a", "b", "c", "d"]',
                say: "Of a.b.c.d, all four parts should fit",
              },
              {
                code: 'const p: Parts<"a.b.c"> = "b.c"',
                bad: true,
                say: "b.c still counts as one part. What's left has to be split again",
              },
              {
                code: 'const p: Parts<"a.b"> = "x"',
                bad: true,
                say: "Something that isn't in the key still fits",
              },
            ],
          },
          hints: [
            "Take off the first part. What do you do with the rest?",
            "Words in the reading step splits at a space",
            "K extends `${infer First}.${infer Rest}`, then First | Parts<Rest>, or else K",
          ],
        },
        {
          kind: "quiz",
          title: "It got too deep",
          question:
            "Repeat makes the type of a list with N items. It starts with an empty list, `All = []`, and adds one item each round. The last line fails: excessively deep and possibly infinite. What went wrong?",
          code: {
            lang: "tsx",
            src: 'type Repeat<\n  T,\n  N extends number,\n  All extends T[] = [],\n> = All["length"] extends N\n  ? All\n  : Repeat<T, N, [...All, T]>\n\ntype Year = Repeat<string, 365> // fine\ntype Rows = Repeat<string, 5000>',
          },
          options: [
            "A list in TypeScript can't have more than 1,000 items",
            "Every item is a round, and TypeScript stops after about 1,000",
            "Repeat never reaches N, so it goes on forever",
          ],
          answer: 1,
          why: "Repeat is right, only too long. TypeScript can't see if a type ever ends, so it gives up at some point. Parts from before still has to add First after every round, so it already stops at about 50. Your users get that message in their code, not in yours. A plain string[] and a check on its length works for 5 and for 5,000",
        },
        {
          kind: "sort",
          title: "Where to stop",
          question:
            "Should a library's types follow this all the way down, or keep it simple?",
          groups: ["Go all the way", "Keep it simple"],
          items: [
            {
              text: "A menu with menus in it, as deep as people like",
              group: 0,
              why: "The data is like that itself, and the type is three lines",
            },
            {
              text: "Working out which columns a query has, by reading the query's text",
              group: 1,
              why: "One comma more and it breaks, with an error nobody understands. A tool that writes the types out does it better",
            },
            {
              text: "The names in an address like `/users/:id`, a few at most",
              group: 0,
              why: "Short text, a few rounds, and a mistake shows up right at the call",
            },
            {
              text: "A list of exactly 5,000 items",
              group: 1,
              why: "Thousands of rounds for something one if can check while the code runs",
            },
            {
              text: "Every path into an object of any size, like `a.b.c.d`",
              group: 1,
              why: "It works in the demo. With a big object the editor crawls, because every path gets written out",
            },
          ],
          hint: "How many rounds could it be, and what does someone see when it goes wrong?",
        },
      ],
    },
    {
      slug: "inference",
      title: "Let them write less",
      summary: "Give every blank a reason to be there",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "Who fills in the blank",
          body: "A good library knows the types from what you give it. That only works when a blank links things: what goes in with what comes out, or two inputs with each other. So count: a blank that's there only once links nothing. Then a plain type does the same, or something is being hidden.",
          code: {
            lang: "tsx",
            src: "// T links the list to the result\nfunction last<T>(\n  list: T[]\n): T | undefined {\n  return list.at(-1)\n}\n\n// T is there once, it links nothing\nfunction count<T>(list: T[]): number {\n  return list.length\n}\n\n// The same, and easier to read\nfunction size(list: unknown[]): number {\n  return list.length\n}",
          },
        },
        {
          kind: "quiz",
          title: "It looks so typed",
          question: "In parse, T is there only once. What does it do?",
          code: {
            lang: "tsx",
            src: "type Order = { total: number }\n\nfunction parse<T>(text: string): T {\n  return JSON.parse(text)\n}\n\nconst order = parse<Order>(\n  '{\"totl\":40}'\n)\nconsole.log(order.total.toFixed(2))",
          },
          options: [
            "It checks that the text holds an Order",
            "Nothing, TypeScript refuses this code",
            "It's an as in disguise, and this crashes",
          ],
          answer: 2,
          why: "Nothing links T to the text, so it's whatever the caller says. JSON.parse gives any, and any fits in T without a word. as would at least be visible. Plenty of real libraries have this, so look for a T that only comes out",
        },
        {
          kind: "write",
          title: "Make it honest",
          prompt:
            "Now write `parse` so the T means something. Next to the text it takes `check`, a guard for T, like `isOrder` is one for Order. It gives back the T, or `undefined` when the check says no",
          lang: "ts",
          before:
            'type Order = { total: number }\n\nfunction isOrder(data: unknown): data is Order {\n  return (\n    typeof data === "object" &&\n    data !== null &&\n    "total" in data &&\n    typeof data.total === "number"\n  )\n}',
          after:
            "console.log(parse('{\"total\":40}', isOrder)?.total)\nconsole.log(parse('{\"totl\":40}', isOrder)?.total)",
          solution:
            "function parse<T>(\n  text: string,\n  check: (data: unknown) => data is T\n): T | undefined {\n  const data: unknown = JSON.parse(text)\n  return check(data) ? data : undefined\n}",
          expected: "40\nundefined",
          types: {
            probes: [
              {
                code: 'parse("5", isOrder)?.total.toFixed(2)',
                say: "TypeScript should know it's an Order, without anyone writing it",
              },
              {
                code: 'parse("5", (data: unknown): data is number => true)?.toFixed(2)',
                say: "It should take a guard for any type, not only for an Order",
              },
              {
                code: 'parse("5", isOrder).total',
                bad: true,
                say: "Nothing warns that the check can say no",
              },
              {
                code: 'const t: string | undefined = parse("5", isOrder)',
                bad: true,
                say: "What comes out isn't linked to the check",
              },
              {
                code: 'parse<Order>("5")',
                bad: true,
                say: "It still works without a check",
              },
              {
                code: 'parse("5", (data: unknown) => true)',
                bad: true,
                say: "A function that only gives back true or false still gets in. It has to be a guard",
              },
            ],
          },
          cases: [
            {
              when: "it's a list of numbers",
              after:
                "const isList = (data: unknown): data is number[] =>\n  Array.isArray(data)\nconsole.log(parse('[1,2,3]', isList)?.length)\nconsole.log(parse('5', isList))",
              expected: "3\nundefined",
            },
          ],
          hints: [
            "Now T has to be there twice: in what check says, and in what comes out",
            "The type of a guard looks like a function type, with data is T where the result goes",
            "check is (data: unknown) => data is T. Parse the text into an unknown, and give it back only when check says yes",
          ],
        },
        {
          kind: "write",
          title: "The start that wasn't there",
          prompt:
            'In a shop\'s library, `select(["small", "large"], "huge")` was fine: TypeScript just added huge to T. Write the first line of `select`, up to its `{`. It takes `options`, a list of T, and `start`, one of those. With `T extends string` TypeScript remembers the exact words, and not only that it\'s text. `NoInfer<T>` means: this must fit, but don\'t learn from it',
          lang: "ts",
          after:
            '  const others = options.filter((option) => option !== start)\n  return { start, others }\n}\n\nconst size = select(["small", "large"], "large")\nconsole.log(size.start, size.others)',
          solution:
            "function select<T extends string>(options: T[], start: NoInfer<T>) {",
          expected: 'large ["small"]',
          types: {
            probes: [
              {
                code: 'select(["small", "large"], "huge")',
                bad: true,
                say: "huge still gets in as the start",
              },
              {
                code: 'const s: "small" | "large" = select(["small", "large"], "large").start',
                say: "What comes back forgot which options there were",
              },
              {
                code: 'const n: number = select(["small"], "small").start',
                bad: true,
                say: "What comes back can still be anything",
              },
              {
                code: "select([1, 2], 1)",
                bad: true,
                say: "It still takes options that aren't text",
              },
            ],
          },
          cases: [
            {
              when: "the options are colors",
              after:
                '  const others = options.filter((option) => option !== start)\n  return { start, others }\n}\n\nconst color = select(["red", "blue", "green"], "red")\nconsole.log(color.start, color.others)',
              expected: 'red ["blue","green"]',
            },
          ],
          hints: [
            "TypeScript looks at both inputs to fill in T. It should only look at the list",
            "The task names both pieces. One goes with T itself, the other with start",
            "select<T extends string>, options is a T[], start is a NoInfer<T>",
          ],
        },
        {
          kind: "quiz",
          title: "It forgot the words",
          question:
            "focus should only take the name of a field. Why does the typo get through?",
          code: {
            lang: "tsx",
            src: 'function form<\n  T extends { name: string }[],\n>(fields: T) {\n  return {\n    focus: (name: T[number]["name"]) =>\n      name,\n  }\n}\n\nform([{ name: "email" }]).focus("emial")',
          },
          options: [
            "In an object, TypeScript only keeps that name is text",
            "T[number] only looks at how long the list is",
            "The rule says name is a string, so that's all it can be",
          ],
          answer: 0,
          why: "You could change the object later, so TypeScript doesn't pin its words down. Write <const T extends readonly { name: string }[]>, and it reads what comes in as if as const stood behind it. Then emial is an error, and nobody who uses your library has to do a thing",
        },
        {
          kind: "sort",
          title: "Does it earn its place",
          question: "Does the blank do something here?",
          groups: ["It links", "Drop it"],
          items: [
            {
              text: "`<T>(list: T[], item: T) => boolean`",
              group: 0,
              why: "You can't look for text in a list of numbers",
            },
            {
              text: "`<T extends string>(name: T) => void`",
              group: 1,
              why: "It's there once. Plain string takes and refuses exactly the same",
            },
            {
              text: "`<T, K extends keyof T>(thing: T, key: K) => T[K]`",
              group: 0,
              why: "The thing decides which keys fit, and the key decides what comes out",
            },
            {
              text: "`<T>(key: string) => T`",
              group: 1,
              why: "Only the caller fills it in, so it checks nothing. unknown says the same, honestly",
            },
            {
              text: "`<T>(run: () => T) => T`",
              group: 0,
              why: "What the function gives back is what you get",
            },
            {
              text: "`<T>(items: T[]) => void`",
              group: 1,
              why: "Nothing comes out and nothing else goes in. unknown[] is enough",
            },
          ],
          hint: "Count how often it's there. Do two of them have to match?",
        },
      ],
    },
    {
      slug: "variance",
      title: "When it fits, when it doesn't",
      summary: "See why a function's input goes the other way",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "The vet for cats",
          body: "Every cat is an animal, so where an animal is asked, a cat will do. For what a function takes in, it's the other way around. Ask for a vet for any animal, and someone who only knows cats won't do: tomorrow a dog walks in. But a vet for any animal can stand in for the vet for cats. This is called variance.",
          figure: "vet",
          code: {
            lang: "tsx",
            src: `${ANIMALS}

type Vet<T> = (patient: T) => void

function hire(
  cats: Vet<Cat>,
  all: Vet<Animal>
) {
  const a: Vet<Cat> = all // fine
  const b: Vet<Animal> = cats // error
}`,
          },
        },
        {
          kind: "sort",
          title: "Will it do",
          question:
            "Every Cat is an Animal. Does the first one fit where the second is asked?",
          code: { lang: "tsx", src: ANIMALS },
          groups: ["Fits", "Error"],
          items: [
            {
              text: "A `() => Cat`, where a `() => Animal` is asked",
              group: 0,
              why: "You wanted some animal out of it, and a cat is one",
            },
            {
              text: "A `(cat: Cat) => void`, where an `(animal: Animal) => void` is asked",
              group: 1,
              why: "It will be handed a dog one day, and reads indoor from it",
            },
            {
              text: "A `Promise<Cat>`, where a `Promise<Animal>` is asked",
              group: 0,
              why: "A promise only gives something out, like a function that returns",
            },
            {
              text: "An `(animal: Animal) => void`, where a `(cat: Cat) => void` is asked",
              group: 0,
              why: "It only gets cats now, and it can handle every animal",
            },
            {
              text: "A `() => Animal`, where a `() => Cat` is asked",
              group: 1,
              why: "Someone will ask if it lives indoors, and a dog has no answer",
            },
          ],
          hint: "Who gets something they can't handle: the one who calls it, or the function itself?",
        },
        {
          kind: "quiz",
          title: "The dog in the cat list",
          question: "What does TypeScript say?",
          code: {
            lang: "tsx",
            src: `${ANIMALS}

const cats: Cat[] = []
const animals: Animal[] = cats
animals.push({ name: "Rex" })

console.log(cats[0].indoor)`,
          },
          options: [
            "Nothing, and there's a dog in the cat list",
            "Error: a Cat[] isn't an Animal[]",
            "Error: Rex has no indoor",
          ],
          answer: 0,
          why: "A list gives out and takes in, so strictly neither fits. TypeScript lets it go, because it's handy and mostly fine. In your library, ask for readonly Animal[] when you only read. Then nobody can push through it, and lists with as const fit too",
        },
        {
          kind: "write",
          title: "The method that lets it through",
          prompt:
            "This type was `{ handle(event: T): void }`, and a listener for paid events got every event. TypeScript is loose with methods written that way, but strict with a field that holds a function. Write `Listener<T>` with `handle` as such a field",
          lang: "ts",
          before: EVENTS,
          after:
            'function send(listener: Listener<AppEvent>) {\n  listener.handle({ kind: "sent", days: 2 })\n}\nsend({ handle: (event) => console.log(event.kind) })',
          solution: "type Listener<T> = {\n  handle: (event: T) => void\n}",
          expected: "sent",
          types: {
            probes: [
              {
                code: 'type Paid = { kind: "paid"; amount: number }; const only: Listener<Paid> = { handle: (e) => e.amount }; const all: Listener<AppEvent> = only',
                bad: true,
                say: "A listener that only knows paid events still fits where every event is sent",
              },
              {
                code: "const n: Listener<number> = { handle: (n) => n.toFixed(2) }",
                say: "It should work for any type, not only for an AppEvent",
              },
              {
                code: 'type Paid = { kind: "paid"; amount: number }; const all: Listener<AppEvent> = { handle: (e) => e.kind }; const only: Listener<Paid> = all',
                say: "A listener for every event should fit where only paid ones are sent",
              },
            ],
          },
          hints: [
            "The two look almost the same. One is written like a function in an object, the other like a field with a type",
            "A field has a colon after its name. After that comes the type of a function",
            "handle, a colon, and a function type that takes an event, which is a T, and gives back nothing",
          ],
        },
        {
          kind: "essay",
          title: "It works with any",
          question:
            "A library calls every listener with every event. A teammate has `(event: PaidEvent) => showTotal(event.amount)` and hands it over. TypeScript refuses it, so they wrote `as any`, and in their test it works. Why is it refused, what will go wrong, and what should they write?",
          points: [
            "The library can hand over any event, so the listener will also get events without an amount that it can't handle, and any only hides that",
            "Take every event and check its kind first, before using the amount, or let the library offer a way to listen to one kind",
          ],
          sample:
            "It's refused because the library doesn't only send paid events. It promises to call your function with every event, and yours says it can only take one kind. In the test there was only a paid event, so it looked fine. With the first sent event, event.amount is undefined and the page shows a wrong total. Take an AppEvent and check event.kind first: only when it's paid, show the total. Even better if the library lets you say which kind you want, like on(\"paid\", ...), because then the function only gets those.",
        },
      ],
    },
    {
      slug: "branding",
      title: "Two ids that look the same",
      summary: "Keep a user id from being an order id",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "A tag on the key",
          body: "TypeScript looks at the shape, not at the name. A user id and an order id are both text, so they fit in each other's place, like two keys that look the same. A brand is a tag on the key: `&` adds a field that only exists in the type. Plain text doesn't have it, so there's one place that hands out tags.",
          figure: "tags",
          code: {
            lang: "tsx",
            src: 'type Meters = number & {\n  readonly brand: "Meters"\n}\n\n// The one place where as is fine\nconst meters = (n: number) =>\n  n as Meters\n\nfunction run(distance: Meters) {\n  console.log(distance * 2)\n}\nrun(meters(5)) // 10\nrun(5) // error',
          },
        },
        {
          kind: "quiz",
          title: "The wrong order canceled",
          question: "What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'type UserId = string\ntype OrderId = string\n\nfunction cancel(\n  user: UserId,\n  order: OrderId\n) {\n  // Cancels the order\n}\n\nconst user: UserId = "u-1"\nconst order: OrderId = "o-7"\ncancel(order, user)',
          },
          options: [
            "Error: an OrderId isn't a UserId",
            "Nothing, both are just string",
            "Error: the names don't match",
          ],
          answer: 1,
          why: "type gives a shape a second name, it doesn't make a new kind. To TypeScript all of this is string. The names only help people who read them",
        },
        {
          kind: "write",
          title: "Tags for everyone",
          prompt:
            "Write `Brand<T, Name>` once, so both lines below it work: a T with a tag that holds its name. An id is still text, so you can use it as text",
          lang: "ts",
          after:
            'type UserId = Brand<string, "UserId">\ntype OrderId = Brand<string, "OrderId">\n\nconst userId = (text: string) => text as UserId\nconst orderId = (text: string) => text as OrderId\nconst user = userId("u-1")\nconst order = orderId("o-7")\n\nfunction cancel(by: UserId, id: OrderId) {\n  console.log(`${by} cancels ${id.toUpperCase()}`)\n}\ncancel(user, order)',
          solution: "type Brand<T, Name> = T & { readonly brand: Name }",
          expected: "u-1 cancels O-7",
          types: {
            probes: [
              {
                code: "cancel(order, user)",
                bad: true,
                say: "The two ids can still be swapped",
              },
              {
                code: 'cancel("u-1", "o-7")',
                bad: true,
                say: "Plain text still passes for an id",
              },
              {
                code: 'const u: UserId = "UserId"',
                bad: true,
                say: "The word UserId itself passes for an id now. The name belongs in a field",
              },
              {
                code: "const t: string = user",
                say: "An id should still fit where text is asked",
              },
              {
                code: 'const n: Brand<number, "Meters"> = 5 as Brand<number, "Meters">; n * 2',
                say: "It should work for numbers too",
              },
            ],
          },
          hints: [
            "It has to be all of T, plus something extra that plain text doesn't have",
            "& joins two shapes into one that has both. Meters does it for one name",
            "T, then &, then an object with one read-only field that holds Name",
          ],
        },
        {
          kind: "write",
          title: "The one who hands out tags",
          prompt:
            "Every user id starts with u and a dash. Write `toUserId`: it takes any text, and gives back a `UserId`, or `undefined` when it isn't one. `startsWith` tells you how a text begins",
          lang: "ts",
          before:
            'type UserId = string & { readonly brand: "UserId" }\n\nfunction show(id: UserId) {\n  return `User ${id}`\n}',
          after:
            'const good = toUserId("u-1")\nconst bad = toUserId("o-7")\nconsole.log(good ? show(good) : "Not a user")\nconsole.log(bad ? show(bad) : "Not a user")',
          solution:
            'function toUserId(text: string): UserId | undefined {\n  return text.startsWith("u-") ? (text as UserId) : undefined\n}',
          expected: "User u-1\nNot a user",
          types: {
            probes: [
              {
                code: 'show(toUserId("u-1"))',
                bad: true,
                say: "Nothing warns that it may not be a user id",
              },
              {
                code: 'const n: number | undefined = toUserId("u-1")',
                bad: true,
                say: "What comes back can still be anything",
              },
            ],
          },
          cases: [
            {
              when: "the text is empty, has u- in the middle, or no dash",
              after:
                'console.log(toUserId(""), toUserId("o-u-7"), toUserId("ux-1"))\nconsole.log(toUserId("u-99"))',
              expected: "undefined undefined undefined\nu-99",
            },
          ],
          hints: [
            "Look first, then hand out the tag. What comes back when the text is something else?",
            "Here as is right, because you've just checked it",
            'When text.startsWith("u-"), give back text as UserId, otherwise undefined',
          ],
        },
        {
          kind: "quiz",
          title: "Where's the tag",
          question: "The server gets this as JSON. What's in it?",
          code: {
            lang: "tsx",
            src: 'type UserId = string & {\n  readonly brand: "UserId"\n}\n\nconst id = "u-1" as UserId\nconsole.log(JSON.stringify({ id: id }))',
          },
          options: [
            '{"id":{"brand":"UserId"}}',
            '{"id":"u-1","brand":"UserId"}',
            '{"id":"u-1"}',
          ],
          answer: 2,
          why: "The tag is only in the type. While the code runs it's plain text, so it costs nothing. But it also means that an id that comes back from the server has no tag. Check it where it comes in, and hand out a new one. Libraries use a unique symbol as the name of the tag, so nobody can even try to read it",
        },
        {
          kind: "sort",
          title: "Tags on everything",
          question:
            "After one swapped id, a teammate wants to tag every piece of text. Each tag costs: every value has to pass the one who hands them out, in tests too. Where is it worth it?",
          groups: ["Tag it", "Leave it plain"],
          items: [
            {
              text: "The account money comes from and the customer's id, next to each other in one call",
              group: 0,
              why: "Both are text, and a mix-up moves real money",
            },
            {
              text: "The city on a profile page",
              group: 1,
              why: "Nothing stands next to it that it could be swapped with, and a mistake is there to see",
            },
            {
              text: "Prices in cents, next to code that counts in euros",
              group: 0,
              why: "Both are numbers, and off by a hundred looks like any other number",
            },
            {
              text: "Two inputs of one function, `width` and `height`, called from three places",
              group: 1,
              why: "Take one object with both names in it. Then a swap is hard to write, and nobody hands out anything",
            },
            {
              text: "Text that was cleaned, and may go on the page as HTML",
              group: 0,
              why: "Raw text looks the same and lets an attacker in. Only the cleaner may say it's fine",
            },
          ],
          hint: "Does something else fit in its place, and would a swap do harm that nobody sees?",
        },
      ],
    },
    {
      slug: "type-tests",
      title: "Test what they see",
      summary: "Notice when your types quietly stop working",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The alarm you test",
          body: "You press the button on a smoke alarm to hear it beep. Types need that too: if one turns into `any`, nothing beeps anymore. So write down what should be an error. `// @ts-expect-error` says: the next line must be wrong. If it's suddenly fine, the comment itself becomes the error. That only beeps when `tsc` runs, so let it run on every change.",
          code: {
            lang: "tsx",
            src: 'function add(a: number, b: number) {\n  return a + b\n}\n\n// Must work\nconst sum: number = add(2, 3)\n\n// @ts-expect-error text is no number\nadd("2", 3)',
          },
        },
        {
          kind: "quiz",
          title: "All green",
          question:
            "Someone changed first so it gives back any. The tests below still pass. Which line would have caught it?",
          code: {
            lang: "tsx",
            src: 'function first(list: any[]): any {\n  return list[0]\n}\n\nconst a: string = first(["Ana"])\nconst b: number = first([5])',
          },
          options: [
            'const c: string = first(["Budi"])',
            '@ts-expect-error above const c: number = first(["Budi"])',
            'if (first(["Ana"]) !== "Ana") throw new Error("wrong")',
          ],
          answer: 1,
          why: "any fits everywhere, so a line that should work always works. It only shows when something should be refused and isn't. That's why type tests need lines that must fail. Write them for the few functions people lean on, because every test is one more thing to keep up",
        },
        {
          kind: "write",
          title: "Press the button",
          prompt:
            "Write type tests for `first`. They have to notice when it gives back `any`, and when it stops saying that a list can be empty. One or two lines that must be an error are enough, each with its comment. They run too, so put the result in a variable instead of calling something on it",
          lang: "ts",
          before: first(FIRST),
          after: 'console.log("tested")',
          solution:
            "// @ts-expect-error a list of text has no number in it\nconst wrong: number | undefined = first(names)\n\n// @ts-expect-error it may be empty\nconst sure: string = first(names)",
          expected: "tested",
          types: {
            again: [
              {
                before: first(
                  "function first(list: any[]): any {\n  return list[0]\n}"
                ),
                bad: true,
                say: "first gives back any now, and your tests are still fine with it",
              },
              {
                before: first(
                  "function first<T>(list: readonly T[]): T {\n  return list[0]\n}"
                ),
                bad: true,
                say: "first doesn't say anymore that a list can be empty, and your tests are still fine with it",
              },
            ],
          },
          hints: [
            "What should nobody be able to do with what first gives back? Name two things",
            "names is a list of text. Put the result somewhere it doesn't belong, and somewhere that can't be undefined",
            "Above each line write // @ts-expect-error. One puts first(names) in a number | undefined, the other in a string",
          ],
        },
        {
          kind: "sort",
          title: "Which kind of test",
          question: "What would catch this mistake?",
          groups: ["A type test", "Running it"],
          items: [
            {
              text: "`last` gives back the first item instead of the last one",
              group: 1,
              why: "Both have the same type. You only see it by looking at the value",
            },
            {
              text: "`get` lets a field name with a typo compile",
              group: 0,
              why: "A line with a typo must be refused, and you can write that down",
            },
            {
              text: "After an update, everyone's editor stops suggesting the options",
              group: 0,
              why: "The options became plain text somewhere. The values are still right",
            },
            {
              text: "`parse` crashes on text that isn't JSON",
              group: 1,
              why: "Its input is text either way. What's in it only counts once the code goes",
            },
            {
              text: "`isOrder` says yes to an order without a total",
              group: 1,
              why: "TypeScript believes a guard. Only trying it with wrong data shows the mistake",
            },
          ],
          hint: "Is the value wrong, or only what TypeScript knows about it?",
        },
        {
          kind: "quiz",
          title: "The wrong reason",
          question: "This test passes. Does it show that total can't be text?",
          code: {
            lang: "tsx",
            src: 'type Order = {\n  id: number\n  total: number\n}\n\n// @ts-expect-error total is a number\nconst order: Order = { total: "40" }',
          },
          options: [
            "No, the line is also wrong because id is missing",
            "Yes, there's an error and that's all it needs",
            "No, @ts-expect-error switches the check off",
          ],
          answer: 0,
          why: "The comment takes any error on the next line, also one you didn't mean. If total became text one day, this would still pass, because of the id. Make a line that's right except for one thing. Tools for type tests, like tsd or Vitest, can check the exact type",
        },
      ],
    },
    {
      slug: "public-types",
      title: "Types are a promise",
      summary: "Change a library without breaking who uses it",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The menu on the wall",
          body: "Once people order from a menu, you can add a dish, but not quietly drop one. Types you publish are like that: other code compiles against them. Ask for less or give back more, and nobody notices. Ask for more or promise less, and their build breaks, even when the code would still run. So a change in types can need a new major version.",
          code: {
            lang: "tsx",
            src: "type Order = {\n  id: string\n  total: number\n}\n\n// Version 1\ntype Load1 = (id: string) => Order\n\n// Version 2 gives more, nobody notices\ntype Paid = Order & { paid: boolean }\ntype Load2 = (id: string) => Paid",
          },
        },
        {
          kind: "sort",
          title: "Whose build breaks",
          question:
            "You change one thing in a library. Can code that compiled before be an error now?",
          groups: ["Still fine", "Can break"],
          items: [
            {
              text: "`save(order)` now also takes a list of orders",
              group: 0,
              why: "It asks for less than before. Every old call still fits",
            },
            {
              text: "`find` gave an order, and now an order or `undefined`",
              group: 1,
              why: "It promises less. Everyone who used the result right away has to check now",
            },
            {
              text: "What `load` gives back gets one more field",
              group: 0,
              why: "Whoever reads the old fields finds them where they were",
            },
            {
              text: "The options of `connect` get a field that has to be there",
              group: 1,
              why: "Nobody who calls it today has that field",
            },
            {
              text: "The status that `load` gives back can now also be `lost`",
              group: 1,
              why: "Whoever handles every status with never gets an error. That's what they asked for, but it's still their build",
            },
            {
              text: "The options of `connect` get a field that may be left out",
              group: 0,
              why: "Old calls don't have it, and they don't need to",
            },
          ],
          hint: "Does it ask for more than before, or promise less?",
        },
        {
          kind: "write",
          title: "More options, same calls",
          prompt:
            'Hundreds of projects call `connect("a.com")`. Now some want to say how often to retry, with `{ host: "b.com", retries: 1 }`. Write the first line of `connect`, up to its `{`, so both work. The one input is called `to`, and `retries` can be left out',
          lang: "ts",
          after:
            '  const host = typeof to === "string" ? to : to.host\n  const retries = typeof to === "string" ? 3 : (to.retries ?? 3)\n  return `${host}, ${retries} tries`\n}\n\nconsole.log(connect("a.com"))\nconsole.log(connect({ host: "b.com", retries: 1 }))\nconsole.log(connect({ host: "c.com" }))',
          solution:
            "function connect(to: string | { host: string; retries?: number }) {",
          expected: "a.com, 3 tries\nb.com, 1 tries\nc.com, 3 tries",
          types: {
            typed: ["to"],
            probes: [
              {
                code: "connect({ retries: 1 })",
                bad: true,
                say: "Someone can still leave out the host",
              },
              {
                code: 'connect({ host: "a.com", retry: 1 })',
                bad: true,
                say: "A typo in the options still gets in",
              },
              {
                code: 'connect({ host: "a.com", retries: "1" })',
                bad: true,
                say: "retries can still be text",
              },
              {
                code: "connect(5)",
                bad: true,
                say: "connect still takes things that are neither",
              },
            ],
          },
          cases: [
            {
              when: "someone wants no retries at all",
              after:
                '  const host = typeof to === "string" ? to : to.host\n  const retries = typeof to === "string" ? 3 : (to.retries ?? 3)\n  return `${host}, ${retries} tries`\n}\n\nconsole.log(connect({ host: "d.com", retries: 0 }))',
              expected: "d.com, 0 tries",
            },
          ],
          hints: [
            "Ask for less than before: what was fine stays fine, and something new is fine too",
            "The input is one of two things. One is plain text, the other an object",
            "to is string | { host: string; retries?: number }",
          ],
        },
        {
          kind: "quiz",
          title: "Fine on my machine",
          question:
            "A library ships a .d.ts file: its types without the code. In the author's editor load gives a Row. For everyone else it's any, and nothing says so. What happened?",
          code: {
            lang: "tsx",
            src: '// index.d.ts\nimport { Row } from "internal-types"\n\nexport declare function load(): Row',
          },
          options: [
            "A .d.ts file can't hold imported types",
            "Types are gone when the code runs, so load is any",
            "internal-types isn't installed there, so Row became any",
          ],
          answer: 2,
          why: "The author has that package, the others don't. Most projects turn on skipLibCheck, which hides errors in the types of packages, and a type that can't be found is any. So install your own package in an empty project before you publish, and hover over what people will use. And export the types they'll need a name for",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The typed API client",
      summary: "Write a client that knows every address and its answer",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Undefined in the address",
          body: "Three teams use the shop's API through one small client. Last month someone wrote `/order/7` instead of `/orders/7`, and someone else forgot the id, so the server was asked for `/orders/undefined`. Both compiled. You'll write the client's types again. The people who use it shouldn't have to write a single one.",
        },
        {
          kind: "write",
          title: "What's in the address",
          prompt:
            "In an address, a colon starts a name that has to be filled in, up to the next slash or the end. Write `Params<P>`: a union of those names. An address without any gives `never`",
          lang: "ts",
          after:
            'const one: Params<"/orders/:id"> = "id"\nconst two: Params<"/users/:user/orders/:id">[] = ["user", "id"]\nconsole.log(one, two)',
          solution: PARAMS,
          expected: 'id ["user","id"]',
          types: {
            probes: [
              {
                code: 'const p: Params<"/orders/:id"> = "orders"',
                bad: true,
                say: "orders isn't a name to fill in, and it still fits",
              },
              {
                code: 'const p: Params<"/users/:user/orders/:id"> = "user/orders/:id"',
                bad: true,
                say: "Everything after the first colon counts as one name",
              },
              {
                code: 'const p: never = null as unknown as Params<"/orders">',
                say: "An address without a colon should give never",
              },
              {
                code: 'const p: Params<"/a/:b/c">[] = ["b"]',
                say: "In /a/:b/c the name is b",
              },
              {
                code: 'const p: Params<"/a/:b/c"> = "c"',
                bad: true,
                say: "In /a/:b/c, c isn't a name to fill in",
              },
              {
                code: 'const p: Params<"/:a/:b/:c">[] = ["a", "b", "c"]',
                say: "Three names in a row should all be found",
              },
            ],
          },
          hints: [
            "A name can end at a slash, with more after it, or at the end of the address",
            "Ask for the slash first. When it fits, keep the name and look at the rest again",
            "P extends `${string}:${infer Name}/${infer Rest}`, then Name | Params<Rest>. Else ask the same without the slash, and else never",
          ],
        },
        {
          kind: "write",
          title: "One line for three teams",
          prompt:
            "`Api` says what each address answers. Write the first line of `get`, up to its `{`. It takes a `path` from Api, and `params`, an object with text for each name in that path. It gives back the answer for that path",
          lang: "ts",
          before: `${PARAMS}\n\n${API}`,
          fold: PARAMS,
          after: `${BODY}\n\n${SERVER}\n\n${ONE_ORDER}\nconst all = get("/orders", {})\nconsole.log(all.length)`,
          solution:
            "function get<P extends keyof Api>(\n  path: P,\n  params: Record<Params<P>, string>\n): Api[P] {",
          expected: "40\n1",
          types: {
            probes: [
              {
                code: 'get("/order/:id", { id: "o-7" })',
                bad: true,
                say: "An address that doesn't exist still gets in",
              },
              {
                code: 'get("/orders/:id", {})',
                bad: true,
                say: "Someone can still forget the id",
              },
              {
                code: 'get("/orders/:id", { idd: "o-7" })',
                bad: true,
                say: "A typo in the name of an id still gets in",
              },
              {
                code: 'get("/orders/:id", { id: 7 })',
                bad: true,
                say: "An id can still be a number",
              },
              {
                code: 'get("/orders/:id", { id: undefined })',
                bad: true,
                say: "The id can still be undefined",
              },
              {
                code: 'get("/orders", {})[0].total.toFixed(2); get("/users/:user/orders/:id", { user: "u-1", id: "o-7" }).total',
                say: "TypeScript doesn't know what each address answers",
              },
              {
                code: 'get("/orders/:id", { id: "o-7" }).length',
                bad: true,
                say: "One order still passes for a list",
              },
            ],
            again: [
              {
                before: `${PARAMS}\n\n${api('\n  "/cities": string[]')}`,
                after: `${BODY}\n\n${SERVER}\n\nget("/cities", {})[0].toUpperCase()`,
                say: "The API got a new address, and get doesn't know it",
              },
            ],
          },
          cases: [
            {
              when: "there are two names in the address",
              after: `${BODY}\n\n${SERVER}\n\nconst path = "/users/:user/orders/:id"\nconsole.log(get(path, { user: "u-1", id: "o-7" }).total)`,
              expected: "40",
            },
          ],
          hints: [
            "One blank is enough: the path. Everything else follows from it",
            "The path is one of the names in Api. What's a type for an object with one value for every name in a union?",
            "get<P extends keyof Api>, params is a Record<Params<P>, string>, and Api[P] comes back",
          ],
        },
        {
          kind: "write",
          title: "Remember the answers",
          prompt:
            "The client keeps what it got, so it doesn't ask twice. Write `Cache`: for every address in `Api` a function that gives the last answer, called `last` and then the address, like `last/orders`. Not every address has one yet",
          lang: "ts",
          before: API,
          fold: API,
          after:
            'const cache: Cache = {\n  "last/orders": () => [{ id: "o-7", total: 40 }],\n}\nconst orders = cache["last/orders"]?.() ?? []\nconsole.log(orders[0].total)\nconsole.log(cache["last/orders/:id"]?.().total)',
          solution:
            "type Cache = {\n  [P in keyof Api as `last${P}`]?: () => Api[P]\n}",
          expected: "40\nundefined",
          types: {
            probes: [
              {
                code: 'const c: Cache = { "/orders": () => [] }',
                bad: true,
                say: "The old names still get in",
              },
              {
                code: 'const c: Cache = { "last/order": () => [] }',
                bad: true,
                say: "An address that doesn't exist still gets in",
              },
              {
                code: 'const c: Cache = { "last/orders": () => 5 }',
                bad: true,
                say: "The answer can still be anything",
              },
            ],
            again: [
              {
                before: api('\n  "/cities": string[]'),
                after:
                  'const cache: Cache = { "last/cities": () => ["Solo"] }\nconsole.log(cache)',
                say: "The API got a new address, and Cache doesn't know it",
              },
            ],
          },
          hints: [
            "Walk past every address. The name, what's in it, and if it has to be there all change",
            "A new name goes after as, in backticks",
            "[P in keyof Api as `last${P}`]?: and then a function that gives back Api[P]",
          ],
        },
        {
          kind: "write",
          title: "Keep it that way",
          prompt:
            "Next month someone else works on `get`. Write type tests that notice when it gives back `any`, and when it lets a wrong name in `params` through next to the right ones. Two lines that must be an error, each with its comment. They run too, so put a result in a variable instead of calling something on it",
          lang: "ts",
          before: `${API}\n\n${PARAMS}\n\n${SERVER}\n\n${GET}`,
          fold: `${API}\n\n${PARAMS}\n\n${SERVER}\n\n${GET}`,
          after: 'console.log("tested")',
          solution:
            '// @ts-expect-error the answer is an order, not text\nconst wrong: string = get("/orders/:id", { id: "o-7" })\n\n// @ts-expect-error the name is id\nget("/orders/:id", { id: "o-7", idd: "o-8" })',
          expected: "tested",
          types: {
            again: [
              {
                before: `${API}\n\n${PARAMS}\n\n${SERVER}\n\n${BROKEN_ANY}`,
                bad: true,
                say: "get gives back any now, and your tests are still fine with it",
              },
              {
                before: `${API}\n\n${PARAMS}\n\n${SERVER}\n\n${BROKEN_PARAMS}`,
                bad: true,
                say: "get takes any name in params now, and your tests are still fine with it",
              },
              {
                before: `${API}\n\n${PARAMS}\n\n${SERVER}\n\n${BROKEN_EXTRA}`,
                bad: true,
                say: "get lets a wrong name through next to the right one now, and your tests are still fine with it",
              },
            ],
          },
          hints: [
            "What must nobody be able to do? Put it down as code that's wrong for only that reason",
            "One line uses the answer as something it isn't. The other gives params a name that isn't in the address",
            "// @ts-expect-error above each: one puts an order in a string, the other calls get with the right id and one name too many, so it's wrong for one reason only",
          ],
        },
        {
          kind: "essay",
          title: "So now it's safe",
          question:
            "The client ships. A teammate says: now the types know every answer, so we can drop all other checks, and next we'll do the same for query strings, by parsing them in the types. What's true about that and what isn't? What would you do?",
          points: [
            "The types only claim what the server answers, because the body uses as and types are gone when the code runs, so the answer still has to be checked where it comes in",
            "More type tricks have a price, like slow editors and errors nobody can read, so for something open-ended a plain type or a check while the code runs is better",
          ],
          sample:
            "It's true that wrong addresses and forgotten ids don't compile anymore, and that nobody has to write a type. But what the server answers is only a promise: inside get there's an as, and when the code runs no type is left. If the server changes, we find out on the page. So I'd check the answer once in the client, with a guard for each address. And I wouldn't parse query strings in types. They can hold anything in any order, so the types get long, the editor gets slow, and whoever makes a typo sees an error they can't read. A plain object with optional fields does it, and everyone understands it.",
        },
      ],
    },
  ],
})
