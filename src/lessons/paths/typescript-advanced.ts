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
  goal: "write the types of a library so that the people who use it don't have to write any",
  needs: "TypeScript Intermediate",
  lessons: [
    {
      slug: "mapped-types",
      title: "Mapped types",
      summary: "Make a type that follows the fields of another type",
      blocks: [
        {
          kind: "read",
          title: "A mapped type makes a field for every name",
          body: "You know `Partial`, which makes every field of a type optional. It's a mapped type: a type that goes through a list of names, and makes one field for each. You can write these yourself.\n\n`[K in keyof T]` goes through the names of the fields in `T`. In each round, `K` is one name. After the colon comes the type of the new field. In `Flags` that's always `boolean`. In `MyPartial` it's `T[K]`, the type the field had before, and the `?` makes it optional.\n\nAfter `in` you can use any union of names. With `keyof T`, a field that was optional or `readonly` (you can't replace its value) stays that way. To make optional fields required, you write `-?`.",
          code: {
            lang: "tsx",
            src: "type Flags<T> = {\n  [K in keyof T]: boolean\n}\n\ntype Form = {\n  name: string\n  age: number\n}\ntype Touched = Flags<Form>\n// { name: boolean; age: boolean }\n\ntype MyPartial<T> = {\n  [K in keyof T]?: T[K]\n}",
          },
        },
        {
          kind: "write",
          title: "Write a type for the errors of a form",
          prompt:
            "Someone added a field to a form, but its error message never showed up, because the type `Errors` was written by hand. Write `Errors<T>`, which works for any form. Every field of the form can have an error message, which is text. A field without a mistake is left out, and a field that isn't in the form is an error",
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
                say: "An error message can still be a number",
              },
              {
                code: "const e: Errors<Form> = { name: true }",
                bad: true,
                say: "An error message can still be true or false",
              },
              {
                code: 'const e: Errors<{ age: number }> = { age: "Too young" }',
                say: "It should work for any form, also when a field holds a number. The message is always text",
              },
              {
                code: 'const e: Errors<Form> = { emial: "No @ in it" }',
                bad: true,
                say: "A field that isn't in the form is still accepted",
              },
            ],
            again: [
              {
                before: form("\n  phone: string"),
                after:
                  'const errors: Errors<Form> = { phone: "Too short" }\nconsole.log(errors.phone)',
                say: "The form got the field phone, and Errors doesn't have it",
              },
            ],
          },
          hints: [
            "Go through the names of the fields in T. What does the new type have for each name?",
            "Two things are different from the form: every value is a message, and every field can be missing",
            "Between the curly braces comes [K in keyof T], with a ? behind it. Then a colon, and the type of a message",
          ],
        },
        {
          kind: "quiz",
          title: "Push to an array in a Readonly object",
          question:
            "`Readonly` puts `readonly` on every field. What happens here?",
          code: {
            lang: "tsx",
            src: 'type Config = {\n  retries: number\n  hosts: string[]\n}\n\nconst config: Readonly<Config> = {\n  retries: 3,\n  hosts: ["a.com"],\n}\nconfig.hosts.push("b.com")\nconsole.log(config.hosts.length)',
          },
          options: [
            "TypeScript reports an error, because hosts is read-only",
            "It prints 2, and TypeScript reports nothing",
            "It prints 1, because the push does nothing",
          ],
          answer: 1,
          why: "`readonly` only protects the field itself: you can't put another array in `hosts`. What's inside the array can still change. And types are gone when the code runs, so JavaScript code that uses your library can replace every field. `Object.freeze` does work while the code runs, but it also only protects the fields of the object itself",
        },
        {
          kind: "write",
          title: "Write the type of a rule for every field",
          prompt:
            "`failed` returns the names of the fields that break their rule. It uses `for...in`, a loop over the names in an object. Write `Rules<T>`: for every field of `T` it has a function that gets the value of that field, and returns `true` or `false`. People who use it shouldn't have to write the type of `name` or `age` again",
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
                say: "A field without a rule is still accepted",
              },
              {
                code: "failed({ age: 1 }, { age: (a) => a.length > 0 })",
                bad: true,
                say: "The rule for age doesn't know that it gets a number",
              },
              {
                code: 'failed({ name: "Ana" }, { name: (n) => n.toUpperCase() })',
                bad: true,
                say: "A rule can still return text. It has to return true or false",
              },
            ],
          },
          hints: [
            "Every field gets one function. The type of its parameter is different for each field",
            "T[K] is the type of the value in a field, and that's what the function gets. In a function type, the parameter needs a name too",
            "After [K in keyof T] and a colon comes a function type. Its parameter is value, a T[K], and it returns a boolean",
          ],
        },
        {
          kind: "sort",
          title: "When to use a mapped type",
          question:
            "A mapped type connects two types: when one gets a new field, the other gets it too. For which of these do you want that?",
          groups: ["Map it", "Write it out"],
          items: [
            {
              text: "The loading state of every field in a form that changes each month",
              group: 0,
              why: "The two always need the same fields, and sooner or later someone forgets to change one",
            },
            {
              text: "Two types in different parts of the app that happen to share three fields",
              group: 1,
              why: "They don't belong together. If you connect them, a change for one part breaks the other",
            },
            {
              text: "A library that takes any config and gives it back with every field filled in",
              group: 0,
              why: "You don't know the fields in advance, so you can't list them yourself",
            },
            {
              text: "A type with two fields, used once, right below it",
              group: 1,
              why: "Everyone understands two lines right away. A clever type takes longer to read, every time",
            },
            {
              text: "One translation for every text key, where a missing one has to be an error",
              group: 0,
              why: "The list keeps growing, and nobody can see by eye which one is missing",
            },
          ],
          hint: "If one of the two changes, does the other one always have to change too?",
        },
      ],
    },
    {
      slug: "conditional-types",
      title: "Conditional types",
      summary:
        "Choose between two types, and know when something simpler is better",
      blocks: [
        {
          kind: "read",
          title: "A conditional type chooses between two types",
          body: "A conditional type asks a question about a type. `T extends string ? A : B` asks if `T` fits in `string`. If it does, you get `A`, and otherwise `B`. The signs `?` and `:` work with values too: `age >= 18 ? 1 : 0` gives 1 or 0.\n\nWhen `T` is a union, TypeScript asks the question for every option, and makes a new union of the answers. An option that becomes `never` disappears.\n\nIn the code, `Item` asks if `T` is an array. If so, `T[number]` gives the type of one item.\n\nIn the drawing, the gate is the question of the type `T extends string ? never : T`, and each crate is one option of the union.",
          figure: "gate",
          code: {
            lang: "tsx",
            src: 'type Kind<T> = T extends string\n  ? "text"\n  : "other"\n\ntype A = Kind<"Ana"> // "text"\ntype B = Kind<5> // "other"\ntype C = Kind<"Ana" | 5>\n// "text" | "other"\n\ntype Item<T> = T extends unknown[]\n  ? T[number]\n  : T\ntype D = Item<number[]> // number',
          },
        },
        {
          kind: "quiz",
          title: "A union in a conditional type",
          question: "What is Menu?",
          code: {
            lang: "tsx",
            src: 'type Words<T> = T extends string\n  ? T\n  : never\n\ntype Menu = Words<\n  "tea" | 5 | "cake" | true\n>',
          },
          options: [
            "never, because 5 and true don't fit in string",
            "string, because that's the type in the question",
            '`"tea" | "cake"`',
          ],
          answer: 2,
          why: 'TypeScript asks the question for each option. `"tea"` and `"cake"` fit in `string`, so they stay what they are. `5` and `true` don\'t fit, so they become `never`. In a union, `never` adds nothing, so only the two texts are left. The built-in type `Extract` works like this too, and `Exclude` does the opposite. A union is only split when `T` stands alone before `extends`. With `[T] extends [string]`, TypeScript asks the question once, for the whole union',
        },
        {
          kind: "write",
          title: "Pick one event out of a union",
          prompt:
            "`on` calls your function for every event of one kind. People who listen to paid should get an event with an `amount`, without writing a type for it. Write `EventOf<E, K>`: out of the union `E`, it keeps only the event whose `kind` is `K`",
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
                say: "Someone who listens to paid can still read days, but a paid event doesn't have that",
              },
              {
                code: 'const e: EventOf<{ kind: "a"; x: number } | { kind: "b" }, "a"> = { kind: "a", x: 1 }',
                say: "It should work for any union of events, not only for AppEvent",
              },
              {
                code: 'const e: EventOf<AppEvent, "paid"> = 5 as unknown as EventOf<AppEvent, "sent">',
                bad: true,
                say: "The event for paid and the event for sent still have the same type",
              },
            ],
          },
          hints: [
            "TypeScript asks your question for every event in the union. Which question gets a yes from only one of them?",
            "Ask if the event fits in an object type that only has the field kind, with K in it",
            "Ask if E extends { kind: K }. If it does, you want E itself, and otherwise never",
          ],
        },
        {
          kind: "quiz",
          title: "Return a value for a conditional type",
          question:
            "Both returns give the right value. Why does TypeScript report an error for them?",
          code: {
            lang: "tsx",
            src: 'function load<T extends boolean>(\n  all: T\n): T extends true ? string[] : string {\n  if (all) return ["Ana", "Budi"]\n  return "Ana"\n}',
          },
          options: [
            "Inside the function T isn't known yet, so TypeScript can't choose",
            "A function can't return an array one time and text the next",
            "if (all) doesn't work, because T may not be a boolean",
          ],
          answer: 0,
          why: "`T` is only filled in when someone calls `load`. Inside the function, TypeScript doesn't know yet if the result has to be `string[]` or `string`, so it accepts neither. People then add `as`, and after that nobody checks what's returned. So a conditional return type helps the people who call the function, but it hides mistakes from the people who write it",
        },
        {
          kind: "read",
          title: "Two functions or overloads are often enough",
          body: "Often you don't need a conditional type. Two functions with names of their own are easier to read, and TypeScript checks what each one returns.\n\nWhen it has to be one function, you can use overloads. In the code, the first two lines are the overloads: each says one way to call `load`, and what you get then. Below them comes the real function. People who call it only see the overloads. So `load(true)` gives an array and `load(false)` gives text.\n\nOverloads have two weak points. TypeScript hardly checks if the real function does what they say. And a value that's only known as `boolean` fits neither line, so that call is an error.",
          code: {
            lang: "tsx",
            src: 'function load(all: true): string[]\nfunction load(all: false): string\nfunction load(\n  all: boolean\n): string | string[] {\n  return all ? ["Ana", "Budi"] : "Ana"\n}\n\nload(true).length // a list\nload(false).toUpperCase() // text',
          },
        },
        {
          kind: "essay",
          title: "Review the return type of loadOrder",
          question:
            "A teammate wrote `loadOrder(id, options)` for a library that several teams share. With `{ full: true }` it returns an order with its items, and otherwise an order without them. The return type is a conditional type, and the function needs three `as` before TypeScript accepts it. There will never be more than these two ways to call it. What do you suggest, and why?",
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
      title: "Take a type apart with infer",
      summary: "Give a part of a type a name, and use it",
      blocks: [
        {
          kind: "read",
          title: "infer gets a type out of another type",
          body: "Sometimes the type you need is inside another one, like the `string` in `Promise<string>`. You can get it out with `infer`, which only works after the `extends` of a conditional type.\n\nIn the code, `Opened` asks if `T` fits in `Promise<infer V>`. Here `infer V` means: whatever type is in this place, call it `V`. For `Promise<string>` the answer is yes and `V` is `string`, so that's the result. `number` isn't a promise, so there you get `T` itself.\n\nTypeScript comes with a few types like this. `ReturnType` gives what a function returns, and `Parameters` what it gets. `Awaited` gives what's in a promise. For the type of the function `add` itself, you write `typeof add`.",
          code: {
            lang: "tsx",
            src: "type Opened<T> =\n  T extends Promise<infer V> ? V : T\n\ntype A = Opened<Promise<string>> // string\ntype B = Opened<number> // number\n\nconst add = (a: number, b: number) =>\n  a + b\ntype C = ReturnType<typeof add> // number",
          },
        },
        {
          kind: "quiz",
          title: "Open a promise inside a promise",
          question: "What is Name?",
          code: {
            lang: "tsx",
            src: "type Opened<T> =\n  T extends Promise<infer V> ? V : T\n\ntype Name = Opened<\n  Promise<Promise<string>>\n>",
          },
          options: [
            "string",
            "Promise<string>",
            "never, because it doesn't fit",
          ],
          answer: 1,
          why: "`Opened` asks its question only once. The outer promise fits, and `V` is what's in it: `Promise<string>`. A real `await` goes on until there's no promise left, and the built-in type `Awaited` does the same. So look if TypeScript already has a type before you write your own. `never` can't come out here, because for a type that doesn't fit, `Opened` gives `T`",
        },
        {
          kind: "write",
          title: "Get the type of one item on a page",
          prompt:
            "A library returns every list as a `Page`, and you need the type of one item in it. Write `ItemOf<P>`. When `P` is a `Page`, it gives the type of its items. For any other type it gives `never`",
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
                say: "For a page of numbers, one item should be a number",
              },
              {
                code: "const n: ItemOf<Page<number>> = true",
                bad: true,
                say: "For a page of numbers, an item can still be something else, like true",
              },
              {
                code: "const n: ItemOf<string> = 5 as unknown",
                bad: true,
                say: "For a type that isn't a page, the result should be never",
              },
              {
                code: "const n: never = null as unknown as ItemOf<string>",
                say: "For a type that isn't a page, the result should be never",
              },
            ],
          },
          hints: [
            "Use a conditional type that asks if P fits in Page. Which part of Page do you want to know?",
            "In the place where Page has its T, give the type a name with infer",
            "Ask if P extends Page<infer T>. Yes gives T, no gives never",
          ],
        },
        {
          kind: "write",
          title: "Get a type from a function",
          prompt:
            "This library exports the function `loadOrder`, but not the type of an order. Write the type `Order`: it's what you have after waiting for `loadOrder`. When the library adds a field to its orders, your type has to get that field too",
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
                say: "An order without a total is still accepted",
              },
              {
                code: 'const o: Order = { id: 1, name: "a", total: "1" }',
                bad: true,
                say: "total still accepts text",
              },
            ],
            again: [
              {
                before:
                  'async function loadOrder(id: number) {\n  return { id: id, name: "Ana", total: 40, paid: true }\n}',
                after:
                  "const isPaid = (order: Order) => order.paid\nconsole.log(isPaid)",
                say: "The library added the field paid, and Order doesn't have it",
              },
            ],
          },
          hints: [
            "loadOrder is a value, so first you need its type. You know the word for that",
            "From that type you go two steps further: what the function returns, and what's in that promise. The reading step names a type for each step",
            "Write Awaited around ReturnType, and ReturnType around typeof loadOrder",
          ],
        },
        {
          kind: "write",
          title: "Wrap a function and keep its types",
          prompt:
            "`logged` gets a function and returns a new one, which also prints how many values it was called with. The new function has to take the same types as the old one, and return the same type. Functions with overloads don't have to work.\n\nWrite the first line of `logged`, up to and including its `{`. In a function type, `...args: A` collects all values of a call in one array, and `A extends unknown[]` says that `A` is an array",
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
                say: "The new function should return the same type as the old one",
              },
              {
                code: 'logged((a: number) => a * 2)("4")',
                bad: true,
                say: "The new function accepts text, but the old one needs a number",
              },
              {
                code: "logged((a: number) => a * 2)()",
                bad: true,
                say: "The new function can be called without a value, but the old one needs one",
              },
              {
                code: "const t: string = logged((a: number) => a * 2)(4)",
                bad: true,
                say: "The new function's result can be used as text, but the old one returns a number",
              },
            ],
          },
          cases: [
            {
              when: "the function has no parameters",
              after:
                '  return (...args: A): R => {\n    console.log(`called with ${args.length}`)\n    return run(...args)\n  }\n}\n\nconst hello = logged(() => "Hello")\nconsole.log(hello())',
              expected: "called with 0\nHello",
            },
          ],
          hints: [
            "TypeScript has to remember two things about the old function: what goes in and what comes out. So you need two type parameters, the blanks between < and >",
            "You don't need infer for this. TypeScript fills in both from the function you pass",
            "After logged comes <A extends unknown[], R>. The parameter run has the type (...args: A) => R",
          ],
        },
      ],
    },
    {
      slug: "template-types",
      title: "Template literal types",
      summary: "Make a union of exact names out of shorter lists",
      blocks: [
        {
          kind: "read",
          title: "A template can make a union of names",
          body: 'You know template strings: text between backticks, with a place for a value in it. You can write a type like that too. It\'s called a template literal type, and in the open place goes another type.\n\nIn the code, `Size` has two options. The template for `Cup` puts each of them behind `cup-`, so `Cup` is the union `"cup-small" | "cup-large"`. With two unions in one template you get every combination. For example, 2 sizes and 3 colors give 2 × 3 = 6 names.\n\nSo you don\'t have to write the whole list yourself, and TypeScript still knows every name exactly. That\'s why the typing mistake `"cup-smal"` is an error.',
          code: {
            lang: "tsx",
            src: 'type Size = "small" | "large"\n\ntype Cup = `cup-${Size}`\n// "cup-small" | "cup-large"\n\nconst mine: Cup = "cup-small" // fine\nconst oops: Cup = "cup-smal" // error',
          },
        },
        {
          kind: "write",
          title: "Write a type for spacing names",
          prompt:
            "A design library takes names like `m-2` and `p-4` as text. A name with a typing mistake does nothing, and nobody gets an error. Write the type `Space`: first an m or a p, then a dash, and then 1, 2 or 4. Any other text has to be an error",
          lang: "ts",
          after:
            'function box(...space: Space[]) {\n  return space.join(" ")\n}\nconsole.log(box("m-2", "p-4"))',
          solution: 'type Space = `${"m" | "p"}-${1 | 2 | 4}`',
          expected: "m-2 p-4",
          types: {
            probes: [
              {
                code: 'const all: Space[] = ["m-1", "m-2", "m-4", "p-1", "p-2", "p-4"]',
                say: "All six names should be accepted, from m-1 to p-4",
              },
              {
                code: 'const s: Space = "m-3"',
                bad: true,
                say: "m-3 is still accepted, but 3 isn't one of the numbers",
              },
              {
                code: 'const s: Space = "x-2"',
                bad: true,
                say: "x-2 is still accepted, but it has to start with m or p",
              },
              {
                code: 'const s: Space = "m2"',
                bad: true,
                say: "m2 is still accepted, without a dash",
              },
            ],
          },
          hints: [
            "There are two choices, with a dash between them. You could write all six names, but with one more number it's eight",
            "In a template literal type, every open place can hold a union",
            'Between backticks, write ${"m" | "p"}, then a dash, and then ${1 | 2 | 4}',
          ],
        },
        {
          kind: "quiz",
          title: "A type for every pin code",
          question:
            "Someone writes this type for pin codes of five digits. What happens?",
          code: {
            lang: "tsx",
            src: "type D =\n  0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9\n\ntype Pin = `${D}${D}${D}${D}${D}`",
          },
          options: [
            "Error: the union gets too big",
            "It works, because types cost nothing",
            "It works, but the page gets slower",
          ],
          answer: 0,
          why: "TypeScript writes out every combination. For five digits that's 10 × 10 × 10 × 10 × 10 = 100,000 texts, and that's too many for one union. Four digits still work, but those 10,000 texts slow down your editor. The page doesn't get slower, because types are gone when the code runs. For text like this, check it once while the code runs",
        },
        {
          kind: "read",
          title: "Give fields a new name in a mapped type",
          body: "In a mapped type, you can give every field a new name. You write `as` after the names, and then the new name, often as a template. `Capitalize` makes the first letter of a text a capital, so `name` becomes `Name`, and the template makes `getName` of that.\n\nAfter the colon comes the type of the new field: a function without parameters that returns `T[K]`. For `name` that's a string.\n\nThere's one problem: the name of a field can also be a number, and `Capitalize` only accepts text. `&` joins two types, and a value has to fit both of them. So `keyof T & string` keeps only the names that are text.",
          code: {
            lang: "tsx",
            src: "type Getters<T> = {\n  [K in keyof T & string as\n    `get${Capitalize<K>}`]: () => T[K]\n}\n\ntype User = { name: string }\ntype Read = Getters<User>\n// { getName: () => string }",
          },
        },
        {
          kind: "write",
          title: "Write the listeners of a form",
          prompt:
            "When a field of a form changes, a function gets called with the new value. For the field `name`, that function is called `onNameChange`. Write `Listeners<T>`, with such a function for every field of `T`. People can leave out the ones they don't need. That's why the last lines call them with `?.`, which does nothing when there's no function",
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
                say: "A name that doesn't exist, onAgeChanged, is still accepted",
              },
              {
                code: "const l: Listeners<Form> = { onNameChange: (name) => name.toFixed(2) }",
                bad: true,
                say: "The function for name doesn't know that it gets text",
              },
              {
                code: "const l: Listeners<{ city: string }> = { onCityChange: (city) => city.toUpperCase() }",
                say: "It should work for any form, also for one with only a city",
              },
              {
                code: "const l: Listeners<Form> = { name: () => {} }",
                bad: true,
                say: "The old names are still accepted, like name instead of onNameChange",
              },
            ],
          },
          hints: [
            "Three things are different from the form: the name of each field, the type of its value, and that it can be left out",
            "Getters in the reading step is built the same way. Its functions return the value, and yours get the value as a parameter",
            "[K in keyof T & string as `on${Capitalize<K>}Change`]?: and then a function that takes a T[K]",
          ],
        },
        {
          kind: "sort",
          title: "When to make names with a template",
          question:
            "A template makes names that aren't written anywhere. When a teammate searches the project for `onNameChange`, they only find where it's called, and not where it's made. What do you choose for each of these?",
          groups: ["Use a template", "Write by hand", "Check at run"],
          items: [
            {
              text: "A function for every field, in a form library that doesn't know the forms",
              group: 0,
              why: "You don't know the fields in advance, so you can't list their names",
            },
            {
              text: "Three functions on one settings page",
              group: 1,
              why: "That's only three lines, and whoever searches for a name finds the place where it's made",
            },
            {
              text: "A phone number with a country code",
              group: 2,
              why: "There are far too many to list. Look at the text once, when it comes in",
            },
            {
              text: "Spacing names like `m-2`, with two letters and eight sizes",
              group: 0,
              why: "Two short lists make 2 × 8 = 16 names, and a typing mistake in any of them is an error",
            },
            {
              text: "An email address. Someone suggests the type `${string}@${string}`",
              group: 2,
              why: "That type also accepts a lone `@`. It looks safe, but it says almost nothing",
            },
            {
              text: "Two events, `saved` and `deleted`, that half the code listens to",
              group: 1,
              why: "There are only two, and many people read them and search for them",
            },
          ],
          hint: "Can you list all the names, how many are there, and will someone want to search for them?",
        },
      ],
    },
    {
      slug: "recursive-types",
      title: "Recursive types",
      summary: "Write types for things inside things, and know when to stop",
      blocks: [
        {
          kind: "read",
          title: "A type can use its own name",
          body: 'A comment has replies, and every reply is a comment too. So in the type `Comment`, the field `replies` is a `Comment[]`. A type that uses its own name is called a recursive type.\n\nA conditional type can do that too. `Words` splits a text with `infer`: `First` is what\'s before the first space, and `Rest` is everything behind it. Then it uses `Words` again for `Rest`. For `"tea and cake"`, the first round finds `"tea"` and the second finds `"and"`. Then only `"cake"` is left, without a space, so it stops.\n\nEvery round has to leave less text than the one before. Otherwise it never ends, and TypeScript reports an error.',
          code: {
            lang: "tsx",
            src: 'type Comment = {\n  text: string\n  replies: Comment[]\n}\n\ntype Words<T> =\n  T extends `${infer First} ${infer Rest}`\n    ? First | Words<Rest>\n    : T\n\ntype A = Words<"tea and cake">\n// "tea" | "and" | "cake"',
          },
        },
        {
          kind: "write",
          title: "Write the type of a folder",
          prompt:
            "Write the type `Folder`. A folder has a `name`, and `inside`, an array of files and other folders in any order. A file is only text: its name. Folders can go as deep as people like",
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
                say: "A folder in a folder in a folder should be accepted",
              },
              {
                code: 'const f: Folder = { name: "a", inside: [{ name: "b", inside: [{ name: "c", inside: [5] }] }] }',
                bad: true,
                say: "Three folders deep, a number is still accepted as a file",
              },
              {
                code: 'const f: Folder = { name: "a", inside: [{ name: "b" }] }',
                bad: true,
                say: "A folder inside another folder is still accepted without inside",
              },
              {
                code: "const f: Folder = { name: 5, inside: [] }",
                bad: true,
                say: "The name of a folder can still be a number",
              },
              {
                code: "const f: Folder = { inside: [] }",
                bad: true,
                say: "A folder without a name is still accepted",
              },
            ],
          },
          hints: [
            "Two kinds of things can be in the array. One is text, and the other is the type you're writing now",
            "For an array of a union, put parentheses around the union, and the square brackets behind them",
            "inside holds (string | Folder)[]",
          ],
        },
        {
          kind: "write",
          title: "Split a key into its parts",
          prompt:
            "Translations have keys like `cart.empty.title`. Write `Parts<K>`, a union of all the parts between the dots, however many there are. A key without a dot is one part",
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
                say: "For a.b.c.d, all four parts should be accepted",
              },
              {
                code: 'const p: Parts<"a.b.c"> = "b.c"',
                bad: true,
                say: "b.c is still one part. What's behind the first dot has to be split again",
              },
              {
                code: 'const p: Parts<"a.b"> = "x"',
                bad: true,
                say: "Text that isn't in the key is still accepted",
              },
            ],
          },
          hints: [
            "Take off the part before the first dot. Then the same has to happen with everything behind it",
            "Words in the reading step does this for spaces. What do you have to change for dots?",
            "Ask if K extends `${infer First}.${infer Rest}`. If it does, you want First | Parts<Rest>, and otherwise K",
          ],
        },
        {
          kind: "quiz",
          title: "An array type with 5,000 items",
          question:
            '`Repeat` makes the type of an array with exactly `N` items. It starts with an empty array, `All = []`, and adds one item in every round. The last line gives the error "excessively deep and possibly infinite". What went wrong?',
          code: {
            lang: "tsx",
            src: 'type Repeat<\n  T,\n  N extends number,\n  All extends T[] = [],\n> = All["length"] extends N\n  ? All\n  : Repeat<T, N, [...All, T]>\n\ntype Year = Repeat<string, 365> // fine\ntype Rows = Repeat<string, 5000>',
          },
          options: [
            "An array type can't have more than 1,000 items",
            "Every item takes a round, and TypeScript stops after about 1,000",
            "Repeat never gets to N, so it goes on forever",
          ],
          answer: 1,
          why: "`Repeat` is right, but 5,000 rounds are too many. TypeScript can't know if a recursive type ever ends, so it stops at a limit. For `Parts` that limit is lower, about 50, because it still has to add `First` after every round. People who use your library get this error in their own code. Often a normal `string[]` is better, with a check of its `length` while the code runs",
        },
        {
          kind: "sort",
          title: "How far should a type go",
          question:
            "Should the types of a library describe this completely, or is something simpler better?",
          groups: ["Go all the way", "Keep it simple"],
          items: [
            {
              text: "A menu that can have other menus in it, as deep as people like",
              group: 0,
              why: "The menu itself is built this way, and the type is only three lines",
            },
            {
              text: "Finding out which columns a query gives, by reading its text in a type",
              group: 1,
              why: "One extra comma breaks it, with an error nobody understands. A tool that writes the types for you works better",
            },
            {
              text: "The names in an address like `/users/:id`, a few at most",
              group: 0,
              why: "The text is short, so there are only a few rounds. And a mistake shows up right at the call",
            },
            {
              text: "An array that has to have exactly 5,000 items",
              group: 1,
              why: "That takes 5,000 rounds, and one `if` can check it while the code runs",
            },
            {
              text: "Every path into an object of any size, like `a.b.c.d`",
              group: 1,
              why: "It works for a small example. For a big object, TypeScript writes out every path, and the editor gets slow",
            },
          ],
          hint: "How many rounds can it take, and which error do people see when something is wrong?",
        },
      ],
    },
    {
      slug: "inference",
      title: "Let TypeScript fill in the types",
      summary: "Write generics that work out their types from what people pass",
      blocks: [
        {
          kind: "read",
          title: "A type parameter has to connect two things",
          body: "In a good library, TypeScript works out the types from what people pass. That's called inference. For that, a type parameter (a blank between `<` and `>`, like `T`) has to connect two things, for example what goes in with what comes out.\n\nIn `last`, `T` is in the type of the array and also in the return type. So an array of strings gives you a string. (`list.at(-1)` reads the last item, and gives `undefined` for an empty array.)\n\nIn `count`, `T` is only in one place, so it connects nothing. `size` does the same without `T`, and it's easier to read. When you see a `T` like that, take it out, or find out what it's hiding.",
          code: {
            lang: "tsx",
            src: "// T links the list to the result\nfunction last<T>(\n  list: T[]\n): T | undefined {\n  return list.at(-1)\n}\n\n// T is there once, it links nothing\nfunction count<T>(list: T[]): number {\n  return list.length\n}\n\n// The same, and easier to read\nfunction size(list: unknown[]): number {\n  return list.length\n}",
          },
        },
        {
          kind: "quiz",
          title: "A T that's only in the result",
          question:
            "In `parse`, `T` is only in one place: the return type. What does it do?",
          code: {
            lang: "tsx",
            src: "type Order = { total: number }\n\nfunction parse<T>(text: string): T {\n  return JSON.parse(text)\n}\n\nconst order = parse<Order>(\n  '{\"totl\":40}'\n)\nconsole.log(order.total.toFixed(2))",
          },
          options: [
            "It checks that the text holds an Order",
            "Nothing, because TypeScript doesn't accept this code",
            "It works like an as that you don't see, and this code crashes",
          ],
          answer: 2,
          why: "Nothing connects `T` with the text, so `T` is whatever the caller writes. `JSON.parse` returns `any`, and TypeScript accepts that for every type. But the text has a field `totl`, so `order.total` is `undefined`, and that has no `toFixed`. With an `as`, you'd at least see that nobody checked it. Real libraries have functions like this too, so look out for a `T` that's only in the result",
        },
        {
          kind: "write",
          title: "Connect T to a check",
          prompt:
            "Write a `parse` where `T` does connect two things. It gets a text in JSON, and `check`, a type guard for `T`, like `isOrder` is one for an `Order`. When the check returns `true`, it returns the data as a `T`. Otherwise it returns `undefined`",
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
                say: "TypeScript should work out by itself that the result is an Order",
              },
              {
                code: 'parse("5", (data: unknown): data is number => true)?.toFixed(2)',
                say: "parse should accept a guard for any type, not only for an Order",
              },
              {
                code: 'parse("5", isOrder).total',
                bad: true,
                say: "TypeScript doesn't warn that the result can be undefined",
              },
              {
                code: 'const t: string | undefined = parse("5", isOrder)',
                bad: true,
                say: "The type of the result isn't connected to the check",
              },
              {
                code: 'parse<Order>("5")',
                bad: true,
                say: "parse can still be called without a check",
              },
              {
                code: 'parse("5", (data: unknown) => true)',
                bad: true,
                say: "A function that only returns true or false is still accepted. It has to be a type guard",
              },
            ],
          },
          cases: [
            {
              when: "the text holds an array of numbers",
              after:
                "const isList = (data: unknown): data is number[] =>\n  Array.isArray(data)\nconsole.log(parse('[1,2,3]', isList)?.length)\nconsole.log(parse('5', isList))",
              expected: "3\nundefined",
            },
          ],
          hints: [
            "T has to be in two places now: in the type of check, and in the return type",
            "The type of a guard looks like a function type. Where the return type goes, it says data is T",
            "The type of check is (data: unknown) => data is T. Put the result of JSON.parse in an unknown, and only return it when check says yes",
          ],
        },
        {
          kind: "write",
          title: "Accept only a start that's in the list",
          prompt:
            'In a shop\'s library, TypeScript accepted `select(["small", "large"], "huge")`, because it used huge to fill in `T` too.\n\nWrite the first line of `select`, up to and including its `{`. It gets `options`, an array of `T`, and `start`, one of those options. You need two new things. With `T extends string`, TypeScript remembers the exact texts, and not only that they\'re text. And with `NoInfer<T>`, a value has to fit `T`, but TypeScript doesn\'t use it to fill in `T`',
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
                say: "huge is still accepted as the start, but it isn't one of the options",
              },
              {
                code: 'const s: "small" | "large" = select(["small", "large"], "large").start',
                say: "The result doesn't know anymore which options there were",
              },
              {
                code: 'const n: number = select(["small"], "small").start',
                bad: true,
                say: "The start in the result can be used as a number, so its type allows too much",
              },
              {
                code: "select([1, 2], 1)",
                bad: true,
                say: "select still accepts options that aren't text",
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
            "TypeScript fills in T from both parameters now. It should only look at the options",
            "The prompt names two new things. One belongs right after the name of the function, and the other is the type of start",
            "After select comes <T extends string>. options is a T[], and start is a NoInfer<T>",
          ],
        },
        {
          kind: "quiz",
          title: "Focus a field that doesn't exist",
          question:
            '`focus` should only accept the name of a field in the form. Why does TypeScript accept `"emial"`?',
          code: {
            lang: "tsx",
            src: 'function form<\n  T extends { name: string }[],\n>(fields: T) {\n  return {\n    focus: (name: T[number]["name"]) =>\n      name,\n  }\n}\n\nform([{ name: "email" }]).focus("emial")',
          },
          options: [
            "Inside an object, TypeScript only remembers that name is a string",
            "T[number] only looks at how long the array is",
            "The constraint says that name is a string, so it can't be more exact than that",
          ],
          answer: 0,
          why: 'The text in an object can change later, so TypeScript gives `name` the type `string`. When you write `<const T extends readonly { name: string }[]>`, TypeScript reads what people pass as if `as const` was written behind it. Then the only name is `"email"`, and `"emial"` is an error. The people who use your library don\'t have to change anything',
        },
        {
          kind: "sort",
          title: "Which type parameters are useful",
          question:
            "Does the type parameter connect two things in this function type, or can you leave it out?",
          groups: ["It connects", "Leave it out"],
          items: [
            {
              text: "`<T>(list: T[], item: T) => boolean`",
              group: 0,
              why: "`list` and `item` have to match. With an array of numbers, you can't look for text",
            },
            {
              text: "`<T extends string>(name: T) => void`",
              group: 1,
              why: "`T` is only in one place. With `string` there, the same calls are accepted and refused",
            },
            {
              text: "`<T, K extends keyof T>(thing: T, key: K) => T[K]`",
              group: 0,
              why: "`thing` decides which keys you can use, and `key` decides which type comes out",
            },
            {
              text: "`<T>(key: string) => T`",
              group: 1,
              why: "`T` is only in the result, so nobody checks it. With `unknown` there, people can see that",
            },
            {
              text: "`<T>(run: () => T) => T`",
              group: 0,
              why: "What `run` returns is also what you get back",
            },
            {
              text: "`<T>(items: T[]) => void`",
              group: 1,
              why: "`T` is only in one place, and nothing comes out. `unknown[]` accepts the same arrays",
            },
          ],
          hint: "In how many places is each type parameter used, not counting the part between `<` and `>`?",
        },
      ],
    },
    {
      slug: "variance",
      title: "Variance",
      summary: "Find out when one function type fits in the place of another",
      blocks: [
        {
          kind: "read",
          title: "For parameters, types fit the other way around",
          body: "Every `Cat` is an `Animal`, because it has a `name` too. So where an `Animal` is needed, a `Cat` fits. For the parameter of a function it's the other way around.\n\n`Vet<T>` is a function that gets a patient of type `T`. A `Vet<Cat>` can read `indoor`, which only cats have. So it doesn't fit where a `Vet<Animal>` is needed: there it could also get a dog. A `Vet<Animal>` only uses what every animal has, so it does fit where a `Vet<Cat>` is needed. These rules are called variance.\n\nIn the drawing, the sign is the type that's needed. Budi is a `Vet<Cat>`, and Citra is a `Vet<Animal>`.",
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
          title: "Does the first type fit in the place of the second",
          question:
            "Every `Cat` is an `Animal`. You have the first type, and the second one is needed. Does TypeScript accept that?",
          code: { lang: "tsx", src: ANIMALS },
          groups: ["Fits", "Error"],
          items: [
            {
              text: "A `() => Cat`, where a `() => Animal` is needed",
              group: 0,
              why: "It returns a cat, and every cat is an animal",
            },
            {
              text: "A `(cat: Cat) => void`, where an `(animal: Animal) => void` is needed",
              group: 1,
              why: "It can get a dog here, and then it reads `indoor` from it",
            },
            {
              text: "A `Promise<Cat>`, where a `Promise<Animal>` is needed",
              group: 0,
              why: "A promise only gives you a value, like the return of a function. And that value is a cat",
            },
            {
              text: "An `(animal: Animal) => void`, where a `(cat: Cat) => void` is needed",
              group: 0,
              why: "Here it only gets cats, and it can handle every animal",
            },
            {
              text: "A `() => Animal`, where a `() => Cat` is needed",
              group: 1,
              why: "It can return a dog, and then someone reads `indoor` from it",
            },
          ],
          hint: "Think of a dog. Can it end up with a function or a person that expects a cat?",
        },
        {
          kind: "quiz",
          title: "An array of cats used as an array of animals",
          question: "What does TypeScript say about this code?",
          code: {
            lang: "tsx",
            src: `${ANIMALS}

const cats: Cat[] = []
const animals: Animal[] = cats
animals.push({ name: "Rex" })

console.log(cats[0].indoor)`,
          },
          options: [
            "Nothing, and now there's a dog in the array of cats",
            "Error: a Cat[] isn't an Animal[]",
            "Error: Rex has no indoor",
          ],
          answer: 0,
          why: "`animals` and `cats` are the same array. When you only take animals out, that's safe, because every cat is an animal. But you can also put a dog in. TypeScript allows this anyway, because it's handy and usually goes well. When your library only reads an array, ask for `readonly Animal[]`. Then your code can't push to it, and people can also pass an array with `as const`",
        },
        {
          kind: "write",
          title: "Write a listener with a strict type",
          prompt:
            "This type used to be `{ handle(event: T): void }`. Because of that, TypeScript accepted a listener that only knows paid events in a place where every event is sent. For methods written like this, it doesn't check the parameters strictly. For a field that holds a function, it does. Write `Listener<T>` with `handle` as such a field. The function gets an event of type `T`, and nobody uses its result",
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
                say: "A listener that only knows paid events is still accepted where every event is sent",
              },
              {
                code: "const n: Listener<number> = { handle: (n) => n.toFixed(2) }",
                say: "It should work for any type, not only for an AppEvent",
              },
              {
                code: 'type Paid = { kind: "paid"; amount: number }; const all: Listener<AppEvent> = { handle: (e) => e.kind }; const only: Listener<Paid> = all',
                say: "A listener for every event should be accepted where only paid events are sent",
              },
            ],
          },
          hints: [
            "The old type writes handle like a method. You want a normal field, with a function type as its type",
            "In a field, there's a colon right after the name. Behind it comes the function type, with an arrow",
            "Write handle, a colon, and then a function type. Its parameter is event, a T, and its result is void",
          ],
        },
        {
          kind: "essay",
          title: "A listener that only knows paid events",
          question:
            "A library calls every listener with every event. A teammate passes `(event: PaidEvent) => showTotal(event.amount)` to it. TypeScript refuses that, so they wrote `as any` behind it, and in their test it works. Why does TypeScript refuse it, what will go wrong, and what should they write?",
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
      title: "Branded types",
      summary: "Keep ids apart, even when they're all text",
      blocks: [
        {
          kind: "read",
          title: "A brand makes two equal types different",
          body: "TypeScript compares types by their shape, and not by their name. A user id and an order id are both text, so it accepts one in the place of the other. A branded type prevents that. With `&` you add a field that only exists in the type.\n\nIn the code, `Meters` is a number with an extra field `brand`. A normal number doesn't have that field, so `run(5)` is an error. The function `meters` is the only place that makes a `Meters`, with `as`.\n\nIn the drawing, the keys are ids. They look the same, so the wrong key opens the locker. The tag on a key is the brand.",
          figure: "tags",
          code: {
            lang: "tsx",
            src: 'type Meters = number & {\n  readonly brand: "Meters"\n}\n\n// The one place where as is fine\nconst meters = (n: number) =>\n  n as Meters\n\nfunction run(distance: Meters) {\n  console.log(distance * 2)\n}\nrun(meters(5)) // 10\nrun(5) // error',
          },
        },
        {
          kind: "quiz",
          title: "Call cancel with two ids",
          question: "What does TypeScript say about the last line?",
          code: {
            lang: "tsx",
            src: 'type UserId = string\ntype OrderId = string\n\nfunction cancel(\n  user: UserId,\n  order: OrderId\n) {\n  // Cancels the order\n}\n\nconst user: UserId = "u-1"\nconst order: OrderId = "o-7"\ncancel(order, user)',
          },
          options: [
            "Error: an OrderId isn't a UserId",
            "Nothing, because both are just string",
            "Error: the names of the variables don't match",
          ],
          answer: 1,
          why: "`type UserId = string` only gives `string` a second name. It doesn't make a new type. So for TypeScript, both ids and both parameters are `string`, and it accepts them in any order. The names only help the people who read the code",
        },
        {
          kind: "write",
          title: "Write one type for every brand",
          prompt:
            "Write `Brand<T, Name>`, so that the two types below it work. It's a `T` with one extra field, and `Name` is in that field. You can still use an id as normal text, but normal text isn't accepted as an id",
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
                say: "Normal text is still accepted as an id",
              },
              {
                code: 'const u: UserId = "UserId"',
                bad: true,
                say: "The text UserId is accepted as an id now. The name has to be inside a field",
              },
              {
                code: "const t: string = user",
                say: "An id should be accepted where text is needed",
              },
              {
                code: 'const n: Brand<number, "Meters"> = 5 as Brand<number, "Meters">; n * 2',
                say: "It should also work for numbers, not only for text",
              },
            ],
          },
          hints: [
            "The new type needs everything T has, and something extra that normal text doesn't have",
            "With & you join two types into one that has both. Meters in the reading step does this for one name",
            "Write T, then &, then an object type with one readonly field that holds Name",
          ],
        },
        {
          kind: "write",
          title: "Check a text before it becomes an id",
          prompt:
            "Every user id starts with the letter u and a dash. Write `toUserId`. It gets any text, and returns it as a `UserId` when it starts that way. Otherwise it returns `undefined`. The method `startsWith` tells you if a text begins with another text",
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
                say: "TypeScript doesn't warn that the result can be undefined",
              },
              {
                code: 'const n: number | undefined = toUserId("u-1")',
                bad: true,
                say: "The result can be used as a number, so its type allows too much",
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
            "First check the text, and only then make it a UserId. What do you return when the check fails?",
            "This is a good place for as, because you've just checked the text",
            'When text.startsWith("u-") is true, return text as UserId. Otherwise return undefined',
          ],
        },
        {
          kind: "quiz",
          title: "Send a branded id to a server",
          question:
            "The code turns an object with a branded id into JSON for a server. What's in it?",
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
          why: "The brand only exists in the type. When the code runs, `id` is normal text, so the brand costs nothing. It also means that an id that comes back from the server has no brand. Check it where it comes in, and give it the brand again. Libraries often use a `unique symbol` as the name of the field, so nobody can try to read it",
        },
        {
          kind: "sort",
          title: "When to use a branded type",
          question:
            "Two ids got swapped, and now a teammate wants to brand every text. But then every value has to go through a function that checks it and adds the brand, in tests too. Where is that worth it?",
          groups: ["Brand it", "Leave it plain"],
          items: [
            {
              text: "The account money comes from and the customer's id, next to each other in one call",
              group: 0,
              why: "Both are text, and when they get swapped, real money goes to the wrong place",
            },
            {
              text: "The city on a profile page",
              group: 1,
              why: "There's nothing next to it that it could be swapped with, and you'd see a mistake right away",
            },
            {
              text: "Prices in cents, next to code that counts in euros",
              group: 0,
              why: "Both are numbers, and a price that's 100 times too high still looks like a normal number",
            },
            {
              text: "Two parameters of one function, `width` and `height`, called from three places",
              group: 1,
              why: "Use one object with both names in it. Then it's hard to swap them, and you don't need anything else",
            },
            {
              text: "Text that was cleaned, and may go on the page as HTML",
              group: 0,
              why: "Text that wasn't cleaned looks the same, and lets an attacker in. Only the function that cleans it may call it safe",
            },
          ],
          hint: "Can another value take its place by mistake, and would that do harm without anyone noticing?",
        },
      ],
    },
    {
      slug: "type-tests",
      title: "Test your types",
      summary: "Notice it when your types stop refusing mistakes",
      blocks: [
        {
          kind: "read",
          title: "Test that wrong code is still an error",
          body: 'When a type in your library turns into `any` by accident, all code that uses it is accepted, also wrong code. Nobody gets an error, so nobody notices. That\'s why you test types too, with code that has to be an error.\n\nYou write `// @ts-expect-error` above a line that has to be wrong. In the code, `add("2", 3)` is wrong, so TypeScript reports nothing. If that line is suddenly accepted one day, TypeScript reports an error at the comment. The line with `sum` tests the opposite: correct code has to be accepted.\n\nThese tests only work when TypeScript checks your files, with the command `tsc`. So run it for every change.',
          code: {
            lang: "tsx",
            src: 'function add(a: number, b: number) {\n  return a + b\n}\n\n// Must work\nconst sum: number = add(2, 3)\n\n// @ts-expect-error text is no number\nadd("2", 3)',
          },
        },
        {
          kind: "quiz",
          title: "Find the test that notices any",
          question:
            "Someone changed `first`, and now it returns `any`. The two tests below it still pass. Which extra test would have found this mistake?",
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
          why: '`any` is accepted everywhere, so a line that has to work still works. You only notice `any` with a line that has to be refused. Here `first(["Budi"])` is text, so putting it in a `number` should be an error. With `any` it\'s accepted, and then the comment above it becomes the error. Write tests like this for the functions that many people use, because you also have to maintain every test',
        },
        {
          kind: "write",
          title: "Write type tests for first",
          prompt:
            "Write type tests that find two mistakes in `first`. The first mistake: it returns `any`. The second: its return type doesn't say anymore that an array can be empty. One or two lines that have to be an error are enough, each with its comment above it. These lines also run, so only put the result in a variable, and don't call anything on it",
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
                say: "first returns any now, and your tests don't notice it",
              },
              {
                before: first(
                  "function first<T>(list: readonly T[]): T {\n  return list[0]\n}"
                ),
                bad: true,
                say: "The return type of first doesn't say anymore that an array can be empty, and your tests don't notice it",
              },
            ],
          },
          hints: [
            "What should TypeScript refuse to do with the result of first? Think of one line for each mistake",
            "names is an array of text. Put the result in a variable with the wrong type, and in one that doesn't accept undefined",
            "Write // @ts-expect-error above both lines. One puts first(names) in a number | undefined, and the other in a string",
          ],
        },
        {
          kind: "sort",
          title: "Choose between a type test and running the code",
          question:
            "Which test finds this mistake: one that checks the types, or one that runs the code?",
          groups: ["A type test", "Running it"],
          items: [
            {
              text: "`last` returns the first item instead of the last one",
              group: 1,
              why: "Both items have the same type. You only see the mistake in the value that comes out",
            },
            {
              text: "`get` accepts the name of a field with a typing mistake",
              group: 0,
              why: "Write a line with a typing mistake that has to be refused",
            },
            {
              text: "After an update, everyone's editor stops suggesting the options",
              group: 0,
              why: "Somewhere, the exact options became normal text. All values are still right",
            },
            {
              text: "`parse` crashes on text that isn't JSON",
              group: 1,
              why: "For TypeScript, both are just text. What's in it only matters when the code is used",
            },
            {
              text: "`isOrder` says yes to an order without a total",
              group: 1,
              why: "TypeScript believes every type guard. You have to try it with wrong data",
            },
          ],
          hint: "Is the value wrong, or only what TypeScript knows about the value?",
        },
        {
          kind: "quiz",
          title: "What a passing type test proves",
          question:
            "This test passes. Does that prove that `total` can't be text?",
          code: {
            lang: "tsx",
            src: 'type Order = {\n  id: number\n  total: number\n}\n\n// @ts-expect-error total is a number\nconst order: Order = { total: "40" }',
          },
          options: [
            "No, the line is also wrong because id is missing",
            "Yes, there's an error, and that's all the comment asks for",
            "No, @ts-expect-error switches the check off",
          ],
          answer: 0,
          why: 'The comment accepts any error in the next line, also one you didn\'t mean. If `total` accepts text one day, this test still passes, because `id` is missing. So write a line with only one mistake, like `{ id: 1, total: "40" }`. Tools for type tests, like tsd and Vitest, can also check if a type is exactly right',
        },
      ],
    },
    {
      slug: "public-types",
      title: "Change types without breaking projects",
      summary: "Know which changes to a library's types are safe",
      blocks: [
        {
          kind: "read",
          title: "Other projects depend on your types",
          body: "When you publish a library, TypeScript checks other projects against its types. So when you change a type, their code can suddenly have errors, even when it would still run.\n\nTwo kinds of changes are safe. Your function can ask for less than before, or give back more. In the code, version 2 also gives back `paid`. Existing projects don't read that field, so nothing changes for them.\n\nThe opposite breaks projects. When your function asks for more, their calls are incomplete. When it promises less, their code uses something that may not be there. A change like that needs a new major version. That's the first number, so 1.4 becomes 2.0.",
          code: {
            lang: "tsx",
            src: "type Order = {\n  id: string\n  total: number\n}\n\n// Version 1\ntype Load1 = (id: string) => Order\n\n// Version 2 gives more, nobody notices\ntype Paid = Order & { paid: boolean }\ntype Load2 = (id: string) => Paid",
          },
        },
        {
          kind: "sort",
          title: "Which changes break other projects",
          question:
            "You change one thing in a library. Can code that had no errors before get an error now?",
          groups: ["Still fine", "Can break"],
          items: [
            {
              text: "`save(order)` now also accepts an array of orders",
              group: 0,
              why: "It's less strict about what it gets. Every old call is still allowed",
            },
            {
              text: "`find` always returned an order, and now it returns an order or `undefined`",
              group: 1,
              why: "It promises less. Everyone who used the result right away has to check it now",
            },
            {
              text: "The object that `load` returns gets one more field",
              group: 0,
              why: "It gives more. Code that reads the old fields still finds them",
            },
            {
              text: "The options of `connect` get a new field that's required",
              group: 1,
              why: "It asks for more. No existing call has that field yet",
            },
            {
              text: "The status that `load` returns can now also be `lost`",
              group: 1,
              why: "Code that checks every status with `never` gets an error. That's what `never` is for, but their project has to change",
            },
            {
              text: "The options of `connect` get a new field that's optional",
              group: 0,
              why: "Old calls don't have the field, and they don't need it",
            },
          ],
          hint: "Does the library ask for more than before, or promise less?",
        },
        {
          kind: "write",
          title: "Add an option and keep the old calls working",
          prompt:
            'Hundreds of projects call `connect("a.com")`. Now some of them also want to say how often it should try again, with `{ host: "b.com", retries: 1 }`. Write the first line of `connect`, up to and including its `{`, so that both calls work. Its only parameter is called `to`. In the object, `retries` can be left out',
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
                say: "An object without a host is still accepted",
              },
              {
                code: 'connect({ host: "a.com", retry: 1 })',
                bad: true,
                say: "An option with a typing mistake is still accepted, like retry",
              },
              {
                code: 'connect({ host: "a.com", retries: "1" })',
                bad: true,
                say: "retries still accepts text",
              },
              {
                code: "connect(5)",
                bad: true,
                say: "connect still accepts a number, but it needs text or an object",
              },
            ],
          },
          cases: [
            {
              when: "someone doesn't want to try again at all",
              after:
                '  const host = typeof to === "string" ? to : to.host\n  const retries = typeof to === "string" ? 3 : (to.retries ?? 3)\n  return `${host}, ${retries} tries`\n}\n\nconsole.log(connect({ host: "d.com", retries: 0 }))',
              expected: "d.com, 0 tries",
            },
          ],
          hints: [
            "What was accepted before has to stay accepted. The object is a second possibility",
            "So the type of to is a union. One option is normal text, and the other is an object type",
            "The type of to is string | { host: string; retries?: number }",
          ],
        },
        {
          kind: "quiz",
          title: "A type that only works for the author",
          question:
            "A library comes with a `.d.ts` file, which has its types without the code. In the author's editor, `load` returns a `Row`. For everyone else it returns `any`, and there's no warning. What happened?",
          code: {
            lang: "tsx",
            src: '// index.d.ts\nimport { Row } from "internal-types"\n\nexport declare function load(): Row',
          },
          options: [
            "A .d.ts file can't use types from another package",
            "Types are gone when the code runs, so load returns any",
            "internal-types isn't installed there, so Row became any",
          ],
          answer: 2,
          why: "The author has the package `internal-types`, and the others don't. When TypeScript can't find a type, it becomes `any`. Most projects turn on the setting `skipLibCheck`, which hides errors in the types of packages, so nobody sees a warning. Before you publish, install your package in an empty project and look at the types there. Also export the types that people will need by name",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The typed API client",
      summary:
        "Write the types of a client that knows the answer for every address",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Two wrong addresses and no error",
          body: "Three teams use the API of a shop through one small client. Last month, someone wrote `/order/7` instead of `/orders/7`. Someone else forgot the id, so the client asked the server for `/orders/undefined`. TypeScript reported nothing in both cases.\n\nYou write the types of this client again, so that both mistakes become errors. The teams shouldn't have to write any types to use it.\n\nFirst you take the names out of an address, and use them in the first line of the function `get`. Then you write a type for saved answers, and tests for your types. At the end you answer a teammate who thinks that no other checks are needed now.",
        },
        {
          kind: "write",
          title: "Find the names in an address",
          prompt:
            "In an address like `/orders/:id`, a colon starts a name that has to be filled in. The name ends at the next slash, or at the end of the address. Write `Params<P>`, a union of all these names in the address `P`. For an address without a colon, it gives `never`",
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
                say: "orders isn't a name that has to be filled in, but it's accepted",
              },
              {
                code: 'const p: Params<"/users/:user/orders/:id"> = "user/orders/:id"',
                bad: true,
                say: "Everything behind the first colon is still one name. A name ends at the next slash",
              },
              {
                code: 'const p: never = null as unknown as Params<"/orders">',
                say: "For an address without a colon, the result should be never",
              },
              {
                code: 'const p: Params<"/a/:b/c">[] = ["b"]',
                say: "In /a/:b/c, the name b should be found",
              },
              {
                code: 'const p: Params<"/a/:b/c"> = "c"',
                bad: true,
                say: "In /a/:b/c, c is accepted, but there's no colon in front of it",
              },
              {
                code: 'const p: Params<"/:a/:b/:c">[] = ["a", "b", "c"]',
                say: "In /:a/:b/:c, all three names should be found",
              },
            ],
          },
          hints: [
            "A name can end in two ways: at a slash with more text behind it, or at the end of the address. So you need two questions",
            "First ask if there's a slash behind the name. If so, keep the name and look at the rest in the same way",
            "Ask if P extends `${string}:${infer Name}/${infer Rest}`. If so, you want Name | Params<Rest>. Otherwise ask the same without the slash and the rest, and end with never",
          ],
        },
        {
          kind: "write",
          title: "Write the first line of get",
          prompt:
            "`Api` lists every address with the type of its answer. Write the first line of `get`, up to and including its `{`. It gets a `path`, one of the addresses in `Api`, and `params`, an object with a text for every name in that address. It returns the answer for that address. People who call `get` don't write any types",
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
                say: "An address that isn't in Api is still accepted",
              },
              {
                code: 'get("/orders/:id", {})',
                bad: true,
                say: "You can still forget the id",
              },
              {
                code: 'get("/orders/:id", { idd: "o-7" })',
                bad: true,
                say: "A typing mistake in the name of the id is still accepted",
              },
              {
                code: 'get("/orders/:id", { id: 7 })',
                bad: true,
                say: "The id still accepts a number",
              },
              {
                code: 'get("/orders/:id", { id: undefined })',
                bad: true,
                say: "The id still accepts undefined",
              },
              {
                code: 'get("/orders", {})[0].total.toFixed(2); get("/users/:user/orders/:id", { user: "u-1", id: "o-7" }).total',
                say: "TypeScript doesn't know the type of the answer for each address",
              },
              {
                code: 'get("/orders/:id", { id: "o-7" }).length',
                bad: true,
                say: "The answer for one order can still be used as an array",
              },
            ],
            again: [
              {
                before: `${PARAMS}\n\n${api('\n  "/cities": string[]')}`,
                after: `${BODY}\n\n${SERVER}\n\nget("/cities", {})[0].toUpperCase()`,
                say: "Api got a new address, and get doesn't accept it",
              },
            ],
          },
          cases: [
            {
              when: "the address has two names",
              after: `${BODY}\n\n${SERVER}\n\nconst path = "/users/:user/orders/:id"\nconsole.log(get(path, { user: "u-1", id: "o-7" }).total)`,
              expected: "40",
            },
          ],
          hints: [
            "You only need one type parameter, for the path. The other types follow from it",
            "The path is one of the names in Api. And you know a type for an object with one value for every name in a union",
            "After get comes <P extends keyof Api>. params is a Record<Params<P>, string>, and the return type is Api[P]",
          ],
        },
        {
          kind: "write",
          title: "Write a type for the saved answers",
          prompt:
            "The client saves the answers it got, so it doesn't have to ask twice. Write the type `Cache`. For every address in `Api`, it has a function that returns the last answer. The name of the field is `last` with the address right behind it, like `last/orders`. Not every address has an answer yet, so each field can be missing",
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
                say: "The old names are still accepted, like /orders without last",
              },
              {
                code: 'const c: Cache = { "last/order": () => [] }',
                bad: true,
                say: "An address that isn't in Api is still accepted, like last/order",
              },
              {
                code: 'const c: Cache = { "last/orders": () => 5 }',
                bad: true,
                say: "The function for last/orders can still return a number",
              },
            ],
            again: [
              {
                before: api('\n  "/cities": string[]'),
                after:
                  'const cache: Cache = { "last/cities": () => ["Solo"] }\nconsole.log(cache)',
                say: "Api got a new address, and Cache doesn't have it",
              },
            ],
          },
          hints: [
            "Go through all addresses in Api. Each field gets a new name and a new type, and it can be missing",
            "In a mapped type, the new name comes after as, in a template with backticks",
            "[P in keyof Api as `last${P}`]?: and then a function that gives back Api[P]",
          ],
        },
        {
          kind: "write",
          title: "Write type tests for get",
          prompt:
            "Next month, someone else works on `get`. Write type tests that find two mistakes. The first mistake: it returns `any`. The second: `params` accepts a wrong name next to the right ones. You need two lines that have to be an error, each with its comment above it. These lines also run, so only put a result in a variable, and don't call anything on it",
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
                say: "get returns any now, and your tests don't notice it",
              },
              {
                before: `${API}\n\n${PARAMS}\n\n${SERVER}\n\n${BROKEN_PARAMS}`,
                bad: true,
                say: "get accepts any name in params now, and your tests don't notice it",
              },
              {
                before: `${API}\n\n${PARAMS}\n\n${SERVER}\n\n${BROKEN_EXTRA}`,
                bad: true,
                say: "get accepts a wrong name next to the right one now, and your tests don't notice it",
              },
            ],
          },
          hints: [
            "What should TypeScript always refuse here? Write each of those as a line with only that one mistake",
            "One line puts the answer in a variable with the wrong type. The other gives params a name that isn't in the address",
            "Write // @ts-expect-error above both. One puts an order in a string. The other calls get with the right id and one extra name, so that name is the only mistake",
          ],
        },
        {
          kind: "essay",
          title: "Answer a teammate about the new types",
          question:
            "The client is in use now. A teammate says: \"The types know every answer, so we can remove all other checks. Next, let's do the same for query strings, the part of an address behind the `?`, and take them apart in the types.\" What's true about that, and what isn't? What would you do?",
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
