import { definePath } from "../types"

// What a status means and which headers belong to it is in RFC 9110. Check that before
// changing one.

// Hidden, for every step: sends the requests in `asks` and prints what comes back.
const SEND = `
for (const ask of asks) {
  const { status, text, type } = await $web.call(handle, ask)
  const plain = /^[[{]/.test(text) && type !== "application/json" ? ", but it says it's " + (type || "nothing") : ""
  console.log(ask + ": " + status + (status === 200 ? " " + text + plain : ""))
}`

// Hidden, but named in the lessons that use them: who is logged in, and the one form for
// every error.
const HELPERS = `
const problem = (status, error, message) =>
  Response.json({ error, message }, { status, headers: status === 401 ? { "WWW-Authenticate": "Bearer" } : {} })
const whoIs = (request) => (request.headers.get("Authorization") ?? "").slice(7) || undefined
const kept = (status) => (status === 403 || status === 404 ? "refused" : status)
`

const PATHNAME = "  const { pathname } = new URL(request.url)\n"

const INVOICES = `// whoIs(request) reads the login in the headers: "ana", "budi" or undefined
// problem(status, error, message) makes the answer for an error
const invoices = [
  { id: 41, owner: "ana", total: 12 },
  { id: 42, owner: "budi", total: 8 },
]
`

const CHORES = `// whoIs(request) and problem(status, error, message) are here
const chores = [
  { id: 1, owner: "ana", text: "Water the plants", done: false },
  { id: 2, owner: "budi", text: "Take out the glass", done: true },
  { id: 5, owner: "ana", text: "Buy soap", done: false },
  { id: 9, owner: "ana", text: "Call the landlord", done: false },
]
`

export const buildAnApi = definePath({
  slug: "build-an-api",
  title: "Build an API",
  summary: "The code that answers when an app or a page asks for something",
  levels: [
    {
      id: "basic",
      goal: "write an API that answers right, also when the question is wrong",
      needs: "JavaScript Intermediate, and how the web works",
      lessons: [
        {
          slug: "request-response",
          title: "A request in, a response out",
          summary: "A server is a function that answers",
          minutes: 7,
          blocks: [
            {
              kind: "read",
              title: "A clerk at the end of a tube",
              body: "A server sounds like a big machine, but your part is one function. Think of a clerk at the end of a tube. A capsule drops in with a question, the `Request`. It goes back up with an answer, the `Response`. The clerk never sees who sent it, only what's inside. Cloudflare Workers, Deno and Bun run a function like this one.",
              figure: "tube",
              code: {
                lang: "js",
                src: 'function handle(request) {\n  return new Response("Hi, we sell tea")\n}',
              },
            },
            {
              kind: "write",
              title: "Until when",
              prompt:
                "People keep asking the tea shop until when it's open. Write the inside of `handle`, so everyone gets a text like the one below, with the hour from `shop`",
              lang: "js",
              web: 'const asks = ["GET /hours"]',
              before:
                'const shop = { name: "Kelp Tea", closes: "18:00" }\n\nfunction handle(request) {',
              after: "}",
              solution: '  return new Response("Open until " + shop.closes)',
              sim: SEND,
              expected: "GET /hours: 200 Open until 18:00",
              cases: [
                {
                  when: "it's a Friday, and the shop closes at 21:30",
                  before:
                    'const shop = { name: "Kelp Tea", closes: "21:30" }\n\nfunction handle(request) {',
                  expected: "GET /hours: 200 Open until 21:30",
                },
              ],
              hints: [
                "The function gets a question and has to give something back",
                "What goes back is a new Response with the text in it. The hour is a field of shop",
                'Return new Response, with "Open until " and shop.closes glued together',
              ],
            },
            {
              kind: "quiz",
              title: "Two at once",
              question:
                "Ana and Budi both ask for something. While `handle` works on Budi's request, what does it know about Budi?",
              options: [
                "Only what's written in his request",
                "What he sees on his screen right now",
                "Everything he clicked on before this",
              ],
              answer: 0,
              why: "A method, an address, headers and maybe a body: that's all a request carries. Anything else your code has to look up. And what it keeps in a variable is gone when the server restarts. That's fine in these lessons, but real orders go in a database",
            },
            {
              kind: "write",
              title: "Data, not a sentence",
              prompt:
                "A page wants the list of teas, to make its own table of it. Write the inside of `handle`, so the answer is `teas` as JSON, and its `Content-Type` says so. `Response.json(value)` does both at once",
              lang: "js",
              web: "",
              before:
                'const teas = [\n  { name: "Sencha", price: 4 },\n  { name: "Oolong", price: 6 },\n]\n\nfunction handle(request) {',
              after: "}",
              solution: "  return Response.json(teas)",
              sim: `
const { type, text, json } = await $web.call(handle, "GET /teas")
console.log("Content-Type: " + type)
console.log(json ? JSON.stringify(json) : text)`,
              expected:
                'Content-Type: application/json\n[{"name":"Sencha","price":4},{"name":"Oolong","price":6}]',
              cases: [
                {
                  when: "there's one tea left",
                  before:
                    'const teas = [{ name: "Chai", price: 5 }]\n\nfunction handle(request) {',
                  expected:
                    'Content-Type: application/json\n[{"name":"Chai","price":5}]',
                },
              ],
              hints: [
                "A page can't use a list that's only an array in your code. It has to travel as text, with a note that says which kind",
                "The prompt names something that makes the text and the note. It takes the value",
                "Return what Response.json gives for teas",
              ],
            },
            {
              kind: "quiz",
              title: "An empty tube",
              question:
                "This runs without a red line anywhere. But the page shows an error instead of the teas. Why?",
              code: {
                lang: "js",
                src: "function handle(request) {\n  Response.json(teas)\n}",
              },
              options: [
                "The page has to ask a second time",
                "The answer is made, but never given back",
                "A list needs a page of its own",
              ],
              answer: 1,
              why: "Without `return` the function gives back nothing, and there's nothing to put in the tube. Most hosts then send a 500 themselves. When you see one, look for a missing `return` first",
            },
          ],
        },
        {
          slug: "routes",
          title: "Which door",
          summary: "The method and the path pick the code",
          minutes: 12,
          blocks: [
            {
              kind: "read",
              title: "What to do, and with what",
              body: "Every request for the shop drops out of the same tube. So the clerk looks at two things first: the method, what to do, and the path, with what. Together they're a route, like `GET /teas`. When no route fits, the answer is a 404. Without that last line, somebody with a typo gets a 500, as if your server broke.",
              code: {
                lang: "js",
                src: 'function handle(request) {\n  // Only the path, without the site\n  const { pathname } = new URL(request.url)\n\n  if (request.method === "GET" && pathname === "/teas") {\n    return Response.json(teas)\n  }\n  return new Response("Not here", { status: 404 })\n}',
              },
            },
            {
              kind: "write",
              title: "Two doors and a wall",
              prompt:
                "`GET /teas` gives the list as JSON, `GET /hours` gives the text in `hours`. Every other path gets a 404",
              lang: "js",
              web: 'const asks = ["GET /teas", "GET /hours", "GET /cake"]',
              before:
                'const teas = ["Sencha", "Oolong"]\nconst hours = "Open until 18:00"\n\nfunction handle(request) {\n' +
                PATHNAME,
              after: "}",
              solution:
                '  if (pathname === "/teas") return Response.json(teas)\n  if (pathname === "/hours") return new Response(hours)\n  return new Response("Not here", { status: 404 })',
              sim: SEND,
              expected:
                'GET /teas: 200 ["Sencha","Oolong"]\nGET /hours: 200 Open until 18:00\nGET /cake: 404',
              cases: [
                {
                  when: "the address has something behind a question mark, or only starts the same",
                  web: 'const asks = ["GET /teas?sort=price", "GET /teaspoons", "GET /"]',
                  expected:
                    'GET /teas?sort=price: 200 ["Sencha","Oolong"]\nGET /teaspoons: 404\nGET /: 404',
                },
              ],
              hints: [
                "Three ways to answer. Look at the path to pick one, and don't forget everybody else",
                "pathname is the path as text, without what's behind a question mark. Compare it with ===",
                'One if for "/teas", one if for "/hours", each with its own return. After those, return a Response with { status: 404 }',
              ],
            },
            {
              kind: "quiz",
              title: "Yesterday's tabs",
              question:
                "The shop saves an order at `GET /buy?tea=2`, because a link is so easy. Ana buys a tea. The next morning her browser opens yesterday's tabs again. What's in the list of orders?",
              options: [
                "One order, because the browser knows it's the same",
                "One order, because a GET can't save anything",
                "Two orders, and she pays twice",
              ],
              answer: 2,
              why: "Your code saves whatever you tell it to, on a GET too. But browsers, mail scanners and chat apps open links again whenever they like, because a GET should only look. Whatever changes something never belongs behind a GET. Use POST here",
            },
            {
              kind: "write",
              title: "One path, two jobs",
              prompt:
                "At `/likes`, a `GET` gives the number in `likes`. A `POST` adds one, and gives the new number. What happens with any other method is written already: a 405, with the ones that do work in `Allow`",
              lang: "js",
              web: 'const asks = ["GET /likes", "POST /likes", "POST /likes", "GET /likes", "DELETE /likes"]',
              before: "let likes = 41\n\nfunction handle(request) {",
              after:
                '  return new Response("Not like this", {\n    status: 405,\n    headers: { Allow: "GET, POST" },\n  })\n}',
              solution:
                '  if (request.method === "GET") return Response.json(likes)\n  if (request.method === "POST") {\n    likes = likes + 1\n    return Response.json(likes)\n  }',
              sim: SEND,
              expected:
                "GET /likes: 200 41\nPOST /likes: 200 42\nPOST /likes: 200 43\nGET /likes: 200 43\nDELETE /likes: 405",
              cases: [
                {
                  when: "nobody liked it yet, and it's asked for twice",
                  web: 'const asks = ["GET /likes", "GET /likes", "POST /likes"]',
                  before: "let likes = 0\n\nfunction handle(request) {",
                  expected:
                    "GET /likes: 200 0\nGET /likes: 200 0\nPOST /likes: 200 1",
                },
              ],
              hints: [
                "Same path, so this time it's the other half of the route that tells you what to do",
                "request.method is the method as text, in capitals. Only one of the two may change the number",
                'If the method is "GET", return Response.json(likes). If it\'s "POST", add 1 to likes first, then return the same',
              ],
            },
            {
              kind: "write",
              title: "Tea number 7",
              prompt:
                '`GET /teas/7` gives the tea with that `id`, and a 404 when there\'s no such tea. `pathname.split("/")` cuts `/teas/7` into `["", "teas", "7"]`. Those are all texts, and an `id` is a number',
              lang: "js",
              web: 'const asks = ["GET /teas/7", "GET /teas/99"]',
              before:
                'const teas = [\n  { id: 3, name: "Sencha" },\n  { id: 7, name: "Oolong" },\n]\n\nfunction handle(request) {\n' +
                PATHNAME,
              after: "}",
              solution:
                '  const id = Number(pathname.split("/")[2])\n  const tea = teas.find((t) => t.id === id)\n  if (!tea) return new Response("No such tea", { status: 404 })\n  return Response.json(tea)',
              sim: SEND,
              expected:
                'GET /teas/7: 200 {"id":7,"name":"Oolong"}\nGET /teas/99: 404',
              cases: [
                {
                  when: "it's tea 3, or there are letters where the number goes",
                  web: 'const asks = ["GET /teas/3", "GET /teas/green"]',
                  expected:
                    'GET /teas/3: 200 {"id":3,"name":"Sencha"}\nGET /teas/green: 404',
                },
              ],
              hints: [
                "Get the number out of the path, look for that tea, and think of what to say when it isn't there",
                "The piece you need is at place 2. Number(...) turns it into a number. find gives undefined when nothing fits",
                "Keep teas.find((t) => t.id === id) in a variable. If it's missing, return a 404. Otherwise return it with Response.json",
              ],
            },
            {
              kind: "quiz",
              title: "An hour of looking",
              question:
                "A teammate sends a `PUT` to `/likes` on another server, and gets a 404. They spend an hour looking for a typo in the address. Which answer would have helped them?",
              options: [
                "A 405, with the methods that do work",
                "A 500, so they know that it isn't their fault",
                "A 200 with nothing in it, because the address was right",
              ],
              answer: 0,
              why: "A 404 says: nothing lives at this address. A 405 says: right door, wrong thing to do, and `Allow` lists what does work. The number is a message to whoever wrote the other side",
            },
          ],
        },
        {
          slug: "check-the-body",
          title: "Never trust the body",
          summary: "Check what comes in before you use it",
          minutes: 14,
          blocks: [
            {
              kind: "read",
              title: "A capsule nobody checked",
              body: "The shop's page has a form, and it only lets you pick 1 to 10 packs. That's friendly, it catches typos. But the tube is open to everybody: an old app, a script, somebody who's curious. Their capsule never went past your form. So the server checks everything again. It's the one check nobody can walk around.",
              figure: "side-door",
              code: {
                lang: "js",
                src: "async function handle(request) {\n  // The body arrives later, so it needs an await\n  const order = await request.json()\n  console.log(order.count) // whatever they sent\n}",
              },
            },
            {
              kind: "quiz",
              title: "It's checked already",
              question:
                "A teammate says: the form can't send more than 10, so checking again on the server is double work. Who gets past the form?",
              options: [
                "Someone who types 5000 in the field",
                "Someone with a slow connection",
                "Someone who sends the request without the page",
              ],
              answer: 2,
              why: "The form stops the first one, and that's its job. But it runs on the visitor's side, where anyone can change it or leave it out. One line of `fetch` with a count of 5000 does it. So the form is there to be nice, and the server to be sure",
            },
            {
              kind: "write",
              title: "One to ten",
              prompt:
                'Someone ordered -3 packs, and the shop owed them money. A good order gets a 201 here: something new was made. `count` has to be a whole number from 1 to 10. Anything else gets a 400, with a text that says what\'s wrong and names `count`. `Number.isInteger(count)` is false for 2.5, for `"2"` and for nothing at all',
              lang: "js",
              web: 'const bodies = [{ tea: "Sencha", count: 2 }, { tea: "Sencha", count: -3 }, { tea: "Sencha", count: 5000 }, { tea: "Sencha", count: "2" }]',
              before:
                "const orders = []\n\nasync function handle(request) {\n  const { tea, count } = await request.json()\n",
              after:
                "\n  orders.push({ tea, count })\n  return Response.json({ tea, count }, { status: 201 })\n}",
              solution:
                '  if (!Number.isInteger(count) || count < 1 || count > 10) {\n    return new Response("count has to be a whole number from 1 to 10", {\n      status: 400,\n    })\n  }',
              sim: `
for (const json of bodies) {
  const { status, text } = await $web.call(handle, "POST /orders", { json })
  const says = status === 400 ? (/count/i.test(text) ? ", and it names count" : ", but it doesn't say what's wrong") : ""
  console.log(JSON.stringify(json.count) + ": " + status + says)
}
console.log("Saved: " + orders.length)`,
              expected:
                '2: 201\n-3: 400, and it names count\n5000: 400, and it names count\n"2": 400, and it names count\nSaved: 1',
              cases: [
                {
                  when: "it's right on the edge: 0, 1, 10 or 11",
                  web: 'const bodies = [0, 1, 10, 11].map((count) => ({ tea: "Chai", count }))',
                  expected:
                    "0: 400, and it names count\n1: 201\n10: 201\n11: 400, and it names count\nSaved: 2",
                },
                {
                  when: "it's half a pack, or count is missing",
                  web: 'const bodies = [{ tea: "Chai", count: 2.5 }, { tea: "Chai" }]',
                  expected:
                    "2.5: 400, and it names count\nundefined: 400, and it names count\nSaved: 0",
                },
              ],
              hints: [
                "Say no as early as you can. What are all the ways a count can be wrong?",
                "Not a whole number, or below 1, or above 10. One of them is enough to refuse, and || means or",
                "If !Number.isInteger(count) || count < 1 || count > 10, return a new Response with a text about count and { status: 400 }",
              ],
            },
            {
              kind: "write",
              title: "Cut off halfway",
              prompt:
                "A phone lost its connection while sending, so only half of the JSON arrived. `request.json()` throws an error then, and the visitor gets a 500, as if the server broke. Put the body in `order`, and answer a 400 when it isn't JSON. Do the same for a body that's only `null`: that's JSON too, but it's no order",
              lang: "js",
              web: `const bodies = ['{"tea":"Sencha"}', '{"tea":"Sen', "null"]`,
              before: "async function handle(request) {\n  let order\n",
              after: "\n  return Response.json(order, { status: 201 })\n}",
              solution:
                '  try {\n    order = await request.json()\n  } catch (error) {\n    return new Response("The body is not JSON", { status: 400 })\n  }\n  if (!order) return new Response("No order in it", { status: 400 })',
              sim: `
for (const body of bodies) {
  const { status, text, broke } = await $web.call(handle, "POST /orders", { body, real: true })
  console.log((body || "nothing") + "\\n  " + status + (broke ? ", the server broke" : status === 201 ? " " + text : ""))
}`,
              expected:
                '{"tea":"Sencha"}\n  201 {"tea":"Sencha"}\n{"tea":"Sen\n  400\nnull\n  400',
              cases: [
                {
                  when: "the body is empty, and the one after it is fine",
                  web: `const bodies = ["", '{"tea":"Chai"}']`,
                  expected:
                    'nothing\n  400\n{"tea":"Chai"}\n  201 {"tea":"Chai"}',
                },
              ],
              hints: [
                "An error that's thrown can be caught. Then it's your code that decides what the visitor gets",
                "The waiting has to happen inside the try, or the error comes when you've already left it",
                "In the try, order = await request.json(). In the catch, return a new Response with { status: 400 }. After that, return the same when there's no order",
              ],
            },
            {
              kind: "sort",
              title: "Who decides",
              question:
                "An order comes in as JSON. Which of these may you take from it, once it's checked?",
              groups: ["Take it", "Work it out"],
              items: [
                {
                  text: "Which tea they want, out of the ones you sell",
                  group: 0,
                  why: "That's their choice. You only check that it's really on your list",
                },
                {
                  text: "What one pack costs today",
                  group: 1,
                  why: "It's on your own list. If you believe the order, somebody pays one cent",
                },
                {
                  text: "The street the parcel should go to",
                  group: 0,
                  why: "Only they know where they live",
                },
                {
                  text: "Whether it's been paid",
                  group: 1,
                  why: "Anyone can write true there. The company that handles the payment tells you if the money came",
                },
                {
                  text: "Whose account it belongs to",
                  group: 1,
                  why: "Any name fits in a body. The login says who's really asking",
                },
                {
                  text: "A note for the driver: the bell is broken",
                  group: 0,
                  why: "These are their own words, and nothing else depends on them. Keep an eye on how long it is",
                },
              ],
              hint: "If they lied about it, who would win something?",
            },
            {
              kind: "write",
              title: "A price of one cent",
              prompt:
                "The old code saved the whole `body`. Then an order came in with its own `price`, and `paid: true`. Add an order to `orders` with only what belongs there: `tea` and `count` from the body, `price` from your own list, and `paid`, which is `false` for now",
              lang: "js",
              web: 'const json = { tea: "Oolong", count: 2, price: 0.01, paid: true, discount: 100 }',
              before:
                'const teas = [\n  { name: "Sencha", price: 4 },\n  { name: "Oolong", price: 6 },\n]\nconst orders = []\n\nasync function handle(request) {\n  const body = await request.json()\n  const tea = teas.find((t) => t.name === body.tea)\n  if (!tea) return new Response("No such tea", { status: 400 })\n  // The check of count is here too\n',
              after: '\n  return new Response("Saved", { status: 201 })\n}',
              solution:
                "  orders.push({\n    tea: tea.name,\n    count: body.count,\n    price: tea.price,\n    paid: false,\n  })",
              sim: `
await $web.call(handle, "POST /orders", { json })
for (const order of orders) {
  for (const key of Object.keys(order).sort()) console.log(key + ": " + JSON.stringify(order[key]))
}`,
              expected: 'count: 2\npaid: false\nprice: 6\ntea: "Oolong"',
              cases: [
                {
                  when: "it's an honest order for one Sencha",
                  web: 'const json = { tea: "Sencha", count: 1 }',
                  expected: 'count: 1\npaid: false\nprice: 4\ntea: "Sencha"',
                },
              ],
              hints: [
                "Don't copy the body and repair it afterwards. Start with an empty object and put in what you know is right",
                "tea is the one from your own list, so its price is yours. body only knows what they typed",
                "Push an object with four fields: tea: tea.name, count: body.count, price: tea.price and paid: false",
              ],
            },
          ],
        },
        {
          slug: "say-what-went-wrong",
          title: "Say what went wrong",
          summary: "Every error has a number and the same form",
          minutes: 14,
          blocks: [
            {
              kind: "read",
              title: "An error is an answer too",
              body: "When something goes wrong, somebody has to know what to do next. The number says whose turn it is: a 4xx for whoever asked, a 5xx for your own side. The body says what exactly. Give it the same form every time, like the forms at one office. Then a page needs only one piece of code to show any error.",
              code: {
                lang: "js",
                src: '// A short code for the page to check,\n// a sentence for whoever reads it.\n// 409: not possible the way things are now\nreturn Response.json(\n  { error: "sold_out", message: "No Oolong left" },\n  { status: 409 }\n)',
              },
            },
            {
              kind: "quiz",
              title: "An error in a good mood",
              question:
                "The server answers like this, and the page checks `response.ok`, which is true for every number from 200 to 299. The Oolong is gone. What does the customer read?",
              code: {
                lang: "js",
                src: '// The server\nreturn Response.json({ error: "sold_out" })\n\n// The page\nif (response.ok) show("Thanks for your order!")\nelse show("Something went wrong")',
              },
              options: [
                "That something went wrong",
                "That the order worked",
                "Nothing, the page can't read it",
              ],
              answer: 1,
              why: "Without a status it's a 200, and that says: it worked. Pages, caches and the tools that watch your site go by the number. A 200 with an error inside fools all of them, and the customer waits for tea that never comes",
            },
            {
              kind: "sort",
              title: "Whose turn is it",
              question: "What number does each of these get?",
              groups: ["400", "404", "500"],
              items: [
                {
                  text: "The body stops in the middle of a word",
                  group: 0,
                  why: "Nobody can read this as JSON. Sending it once more, but whole, is up to them",
                },
                {
                  text: "They ask for a tea you stopped selling, by its old id",
                  group: 1,
                  why: "The question is fine and easy to read. There's only nothing there anymore",
                },
                {
                  text: "Your code reads a field of something that's undefined",
                  group: 2,
                  why: "The request was fine. This one is your bug, and nothing they change will help",
                },
                {
                  text: "The birthday is the 31st of February",
                  group: 0,
                  why: "You understood them, and it can't be right. They have to fix it. Some APIs use 422 for this one",
                },
                {
                  text: "The database says that its disk is full",
                  group: 2,
                  why: "The visitor can't clean up your disk. It's your side that has to act",
                },
                {
                  text: "Someone typed /taes instead of /teas",
                  group: 1,
                  why: "No route fits this path. It's their typo, but all your server can say is that nothing lives here",
                },
              ],
              hint: "Who can fix it? And if it's them: is the question wrong, or is there just nothing there?",
            },
            {
              kind: "write",
              title: "One form for all of them",
              prompt:
                "Three places in this code need an error. Write the inside of `problem`, so each one goes out as JSON with `error` and `message`, and with its own number",
              lang: "js",
              web: 'const asks = ["GET /teas/7", "GET /cake", "GET /teas/x"]',
              before: "function problem(status, error, message) {",
              after:
                '}\n\nfunction handle(request) {\n  const [, first, id] = new URL(request.url).pathname.split("/")\n  if (first !== "teas") {\n    return problem(404, "no_route", "Nothing lives here")\n  }\n  if (Number.isNaN(Number(id))) {\n    return problem(400, "bad_id", "An id is a number")\n  }\n  return problem(404, "no_tea", "No such tea")\n}',
              solution:
                "  return Response.json({ error: error, message: message }, { status: status })",
              sim: `
for (const ask of asks) {
  const { status, json, text } = await $web.call(handle, ask)
  console.log(ask + ": " + status)
  console.log("  " + (json && typeof json === "object" ? json.error + ", " + json.message : text))
}`,
              expected:
                "GET /teas/7: 404\n  no_tea, No such tea\nGET /cake: 404\n  no_route, Nothing lives here\nGET /teas/x: 400\n  bad_id, An id is a number",
              cases: [
                {
                  when: "the tea is sold out",
                  web: 'const asks = ["POST /orders"]',
                  after:
                    '}\n\nfunction handle(request) {\n  return problem(409, "sold_out", "No Oolong left")\n}',
                  expected: "POST /orders: 409\n  sold_out, No Oolong left",
                },
              ],
              hints: [
                "The function gets three things. Two of them go in the body, and one isn't part of the body",
                "Response.json takes the value first, and then an object with the status",
                "Return Response.json with an object that has error and message, and { status: status } behind it",
              ],
            },
            {
              kind: "read",
              title: "The page that says too much",
              body: "When your own code breaks, the error knows a lot: names of tables, files, servers. That helps you, and any stranger who's looking for a way in. So the visitor gets a plain 500 and a number, like the ticket at a repair shop. What happened goes in the log, a list only your team reads, under the same number. Passwords never go in there.",
              figure: "open-wall",
              code: {
                lang: "json",
                src: '{\n  "error": "server_error",\n  "message": "Something broke on our side. Number 8c1f"\n}',
              },
            },
            {
              kind: "write",
              title: "The visitor's half and yours",
              prompt:
                "`work` can break, and then `error.message` has things in it that nobody outside should read. Write what happens then. `writeLog(id, text)` puts one line in the log. The visitor gets a 500 from `problem`, with the number in `id` in its message, so your team can find the line",
              lang: "js",
              web: `${HELPERS}
let id = "8c1f", what = "no such column: totl in table customers", inside = ["totl", "table customers"]
const log = []
const writeLog = (...line) => { log.push(line.join(" ")) }
const newId = () => id
const work = async () => { throw new Error(what) }`,
              before:
                "async function handle(request) {\n  const id = newId()\n  try {\n    // Without this await, what breaks later isn't caught here\n    return await work(request)\n  } catch (error) {",
              after: "  }\n}",
              solution:
                '    writeLog(id, error.message)\n    return problem(500, "server_error", "Something broke on our side. Number " + id)',
              sim: `
const { status, text } = await $web.call(handle, "GET /orders", { real: true })
console.log("Visitor: " + status + (text.includes(id) ? ", with number " + id : ", without the number"))
if (inside.some((w) => text.includes(w)) || /:\\d+:\\d+/.test(text)) console.log("Visitor also reads what's inside")
console.log("Log: " + (log.some((l) => l.includes(id) && l.includes(what)) ? id + ", " + what : log.join(" / ") || "empty"))`,
              expected:
                "Visitor: 500, with number 8c1f\nLog: 8c1f, no such column: totl in table customers",
              cases: [
                {
                  when: "it's the connection to the database",
                  web: `${HELPERS}
let id = "77ab", what = "connect db.internal:5432 refused", inside = ["db.internal", "5432"]
const log = []
const writeLog = (...line) => { log.push(line.join(" ")) }
const newId = () => id
const work = async () => { throw new Error(what) }`,
                  expected:
                    "Visitor: 500, with number 77ab\nLog: 77ab, connect db.internal:5432 refused",
                },
              ],
              hints: [
                "Two readers, two texts. Which one goes to your team, and which one outside?",
                "First writeLog with the id and error.message. Then give back a problem that says nothing about the inside, only the id",
                'Call writeLog(id, error.message), then return problem(500, "server_error", ...) with a sentence that has id glued to it',
              ],
            },
          ],
        },
        {
          slug: "whose-is-it",
          title: "Whose is it",
          summary: "Logged in isn't enough, check the owner",
          minutes: 14,
          blocks: [
            {
              kind: "read",
              title: "Someone else's invoice",
              body: "Budi logs in and opens his invoice at `/invoices/42`. Then he changes the 42 in the address to 41, and there's Ana's, with her street on it. The server asked: who are you? It never asked: is this yours? Without a login the answer is a 401. With one, but for something that isn't theirs, it's a 403.",
              figure: "wrong-invoice",
            },
            {
              kind: "write",
              title: "The second question",
              prompt:
                "This code already asks for a login, and looks for the invoice. Write the rest. Only the `owner` gets it, as JSON, and everybody else is refused with a 403",
              lang: "js",
              web: HELPERS,
              before:
                INVOICES +
                '\nfunction handle(request) {\n  const user = whoIs(request)\n  if (!user) return problem(401, "no_login", "Log in first")\n\n  const id = Number(new URL(request.url).pathname.split("/")[2])\n  const invoice = invoices.find((i) => i.id === id)\n  if (!invoice) return problem(404, "no_invoice", "No such invoice")\n',
              after: "}",
              solution:
                '  if (invoice.owner !== user) {\n    return problem(403, "not_yours", "This invoice is not yours")\n  }\n  return Response.json(invoice)',
              sim: `
for (const [as, id] of [["budi", 42], ["budi", 41], ["ana", 41], [undefined, 41]]) {
  const { status, json, text } = await $web.call(handle, "GET /invoices/" + id, { as })
  console.log((as ?? "nobody") + " asks for " + id + ": " + (status === 200 ? "total " + json?.total : kept(status) + (/total/.test(text) ? ", but the invoice is in the answer" : "")))
}`,
              expected:
                "budi asks for 42: total 8\nbudi asks for 41: refused\nana asks for 41: total 12\nnobody asks for 41: 401",
              hints: [
                "The server knows who's asking and whose invoice it is. It only has to compare the two",
                "invoice.owner and user are both names. When they differ, stop before the invoice goes out",
                'If invoice.owner !== user, return problem(403, "not_yours", ...). After that, return Response.json(invoice)',
              ],
              cases: [
                {
                  when: "Siti has invoice 41 now",
                  before:
                    INVOICES.replace('"ana", total: 12', '"siti", total: 30') +
                    '\nfunction handle(request) {\n  const user = whoIs(request)\n  if (!user) return problem(401, "no_login", "Log in first")\n\n  const id = Number(new URL(request.url).pathname.split("/")[2])\n  const invoice = invoices.find((i) => i.id === id)\n  if (!invoice) return problem(404, "no_invoice", "No such invoice")\n',
                  expected:
                    "budi asks for 42: total 8\nbudi asks for 41: refused\nana asks for 41: refused\nnobody asks for 41: 401",
                },
              ],
            },
            {
              kind: "sort",
              title: "At the door",
              question: "What does each of them get?",
              groups: ["401", "403", "Let them in"],
              items: [
                {
                  text: "Budi's login ran out an hour ago, and he opens his orders",
                  group: 0,
                  why: "The server can't tell anymore who this is. Logging in again is all it takes, and the header `WWW-Authenticate` says how",
                },
                {
                  text: "Siti is logged in and wants to cancel an order Ana made",
                  group: 1,
                  why: "It's clear who she is, and it isn't hers. Logging in again won't change that",
                },
                {
                  text: "Somebody without an account looks at the list of teas",
                  group: 2,
                  why: "That list is for everyone. Not every door needs a login",
                },
                {
                  text: "A driver is logged in and opens the page with everyone's pay",
                  group: 1,
                  why: "He really works there, but not on that. A login says who you are, not what you may see",
                },
                {
                  text: "A script asks for order 12 and sends no login at all",
                  group: 0,
                  why: "It might be the owner, it might be anybody. First it has to say who it is",
                },
                {
                  text: "Ana is logged in and opens an invoice she paid three years ago",
                  group: 2,
                  why: "Old or not, it's hers, and the server knows it's her",
                },
              ],
              hint: "Two questions, in this order: do you know who it is? And may this person have it?",
            },
            {
              kind: "write",
              title: "My orders",
              prompt:
                "The app asks for `/orders?user=budi`, and the old code believed that name. Anyone could type another one. Give back only the orders of whoever is logged in, as JSON",
              lang: "js",
              web: HELPERS,
              before:
                '// whoIs(request) reads the login\nconst orders = [\n  { id: 1, owner: "ana", tea: "Sencha" },\n  { id: 2, owner: "budi", tea: "Oolong" },\n  { id: 3, owner: "ana", tea: "Chai" },\n]\n\nfunction handle(request) {\n  const user = whoIs(request)\n  if (!user) return problem(401, "no_login", "Log in first")\n',
              after: "}",
              solution:
                "  return Response.json(orders.filter((o) => o.owner === user))",
              sim: `
for (const [as, name] of [["ana", "ana"], ["budi", "ana"], ["siti", "budi"]]) {
  const { status, json } = await $web.call(handle, "GET /orders?user=" + name, { as })
  console.log(as + " asks for " + name + ": " + (Array.isArray(json) ? json.map((o) => o.tea).join(", ") || "none" : status))
}`,
              expected:
                "ana asks for ana: Sencha, Chai\nbudi asks for ana: Oolong\nsiti asks for budi: none",
              cases: [
                {
                  when: "Siti has an order too",
                  before:
                    '// whoIs(request) reads the login\nconst orders = [\n  { id: 8, owner: "siti", tea: "Mint" },\n  { id: 9, owner: "budi", tea: "Chai" },\n]\n\nfunction handle(request) {\n  const user = whoIs(request)\n  if (!user) return problem(401, "no_login", "Log in first")\n',
                  expected:
                    "ana asks for ana: none\nbudi asks for ana: Chai\nsiti asks for budi: Mint",
                },
              ],
              hints: [
                "The address says one name and the login says another. Which one can't be made up?",
                "You already have that name, in user. Now keep only the orders where it's the owner",
                "Return Response.json with orders.filter, and keep the ones where o.owner === user",
              ],
            },
            {
              kind: "write",
              title: "They forgot about DELETE",
              prompt:
                "Reading an order was safe, but canceling wasn't: only the `GET` had the check. Here `user` has a `name` and a `role`. The owner may cancel an order, and so may anyone with the role `staff`. Everybody else is refused. Write what has to happen before `cancel`",
              lang: "js",
              web: `${HELPERS.replace(
                /const whoIs = .*\n/,
                `const whoIs = (request) => {
  const [name, role] = (request.headers.get("Authorization") ?? "").slice(7).split("/")
  return name ? { name, role: role ?? "customer" } : undefined
}
`
              )}
const orders = [{ id: 1, owner: "ana" }, { id: 2, owner: "budi" }, { id: 3, owner: "ana" }]
const findOrder = (request) => orders.find((o) => o.id === Number(new URL(request.url).pathname.split("/")[2]))
const cancel = (order) => { orders.splice(orders.indexOf(order), 1) }`,
              before:
                'function remove(request) {\n  const user = whoIs(request)\n  if (!user) return problem(401, "no_login", "Log in first")\n\n  const order = findOrder(request)\n  if (!order) return problem(404, "no_order", "No such order")\n',
              after:
                "\n  cancel(order)\n  // 204: it worked, and there's nothing to say\n  return new Response(null, { status: 204 })\n}",
              solution:
                '  if (order.owner !== user.name && user.role !== "staff") {\n    return problem(403, "not_yours", "This order is not yours")\n  }',
              sim: `
for (const [who, id] of [["budi", 1], ["ana", 1], ["siti/staff", 2]]) {
  const { status } = await $web.call(remove, "DELETE /orders/" + id, { as: who })
  console.log(who.replace("/", ", ") + " cancels " + id + ": " + (status === 204 ? "done" : kept(status)))
}
console.log("Left: " + orders.map((o) => o.id).join(", "))`,
              expected:
                "budi cancels 1: refused\nana cancels 1: done\nsiti, staff cancels 2: done\nLeft: 3",
              cases: [
                {
                  when: "a customer calls themselves staff",
                  after:
                    "\n  cancel(order)\n  // 204: it worked, and there's nothing to say\n  return new Response(null, { status: 204 })\n}\n",
                  web: `${HELPERS.replace(
                    /const whoIs = .*\n/,
                    `const whoIs = (request) => {
  const [name] = (request.headers.get("Authorization") ?? "").slice(7).split("/")
  return name ? { name, role: "customer" } : undefined
}
`
                  )}
const orders = [{ id: 1, owner: "ana" }, { id: 2, owner: "budi" }, { id: 3, owner: "ana" }]
const findOrder = (request) => orders.find((o) => o.id === Number(new URL(request.url).pathname.split("/")[2]))
const cancel = (order) => { orders.splice(orders.indexOf(order), 1) }`,
                  expected:
                    "budi cancels 1: refused\nana cancels 1: done\nsiti, staff cancels 2: refused\nLeft: 2, 3",
                },
              ],
              hints: [
                "When do you say no? Only when two things are both true about this person",
                "They aren't the owner, and they aren't staff. && means and. This time the name is in user.name",
                'If order.owner !== user.name && user.role !== "staff", return problem(403, "not_yours", ...)',
              ],
            },
            {
              kind: "quiz",
              title: "Two ways to say no",
              question:
                "Budi asks for `/invoices/41`, which is Ana's. One teammate answers 403, another one answers 404. What does Budi learn from the 403 that the 404 doesn't tell him?",
              options: [
                "Nothing, both mean that he can't have it",
                "Who the invoice belongs to",
                "That there is an invoice 41",
              ],
              answer: 2,
              why: "Both keep him out. For an invoice number that hardly matters. For a page called `/projects/buying-acme` it does, so some sites answer 404 for both. The standard allows that. Pick one and do it everywhere",
            },
          ],
        },
        {
          slug: "a-page-at-a-time",
          title: "A page at a time",
          summary: "A list needs a limit and a way to go on",
          minutes: 11,
          blocks: [
            {
              kind: "read",
              title: "Forty thousand orders",
              body: "With ten orders in your test, a list is quick. Two years later there are forty thousand, and every visit sends all of them. It's like asking for one file and getting a whole truck at your door. So a list gives one page at a time, with a note that says where it stopped. Whoever wants more hands that note back.",
              code: {
                lang: "http",
                src: 'GET /orders?limit=2&after=8 HTTP/1.1\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{ "orders": [{ "id": 9 }, { "id": 15 }],\n  "next": 15 }',
              },
            },
            {
              kind: "write",
              title: "Ask for a million",
              prompt:
                "Make `limit` from what they `asked` for. Without a number, or with one below 1, it's 20. And it never gets over 100, whatever they ask. `Number(null)` is 0, and `Number(\"abc\")` is `NaN`, and with > or < that's always false",
              lang: "js",
              web: 'const orders = Array.from({ length: 250 }, (_, i) => ({ id: i + 1 }))\nconst asks = ["", "?limit=5", "?limit=1000000", "?limit=abc"]',
              before:
                'function handle(request) {\n  const { searchParams } = new URL(request.url)\n  const asked = Number(searchParams.get("limit"))\n',
              after: "\n  return Response.json(orders.slice(0, limit))\n}",
              solution:
                "  let limit = 20\n  if (asked >= 1) limit = asked\n  if (asked > 100) limit = 100",
              sim: `
for (const ask of asks) {
  const { json } = await $web.call(handle, "GET /orders" + ask)
  console.log("/orders" + ask + ": " + json.length + " orders")
}`,
              expected:
                "/orders: 20 orders\n/orders?limit=5: 5 orders\n/orders?limit=1000000: 100 orders\n/orders?limit=abc: 20 orders",
              cases: [
                {
                  when: "they ask for -5, 1, 100 or 101",
                  web: 'const orders = Array.from({ length: 250 }, (_, i) => ({ id: i + 1 }))\nconst asks = ["?limit=-5", "?limit=1", "?limit=100", "?limit=101"]',
                  expected:
                    "/orders?limit=-5: 20 orders\n/orders?limit=1: 1 orders\n/orders?limit=100: 100 orders\n/orders?limit=101: 100 orders",
                },
              ],
              hints: [
                "Start with what most people get. Then change it only when the number makes sense",
                "let limit = 20 first. After that, two questions: is it 1 or more, and is it too many?",
                "Make limit 20. If asked >= 1, it becomes asked. If asked > 100, it becomes 100",
              ],
            },
            {
              kind: "quiz",
              title: "On to page 2",
              question:
                "The newest orders come first, ten on a page. Siti reads page 1. Then a new order comes in, and she asks for page 2, so the server skips ten and gives the ten after that. What's at the top of page 2?",
              options: [
                "The new order",
                "The last one of page 1, once more",
                "The one right after the last of page 1",
              ],
              answer: 1,
              why: "The new order pushed everything down, so number ten became number eleven. Asking for what comes after a certain order can't slip like that. And in a database, the limit goes in the query, so it doesn't read more than it sends",
            },
            {
              kind: "write",
              title: "The note at the end",
              prompt:
                "`after` is the note they handed back, and `rest` has every order that comes after it. Make `page`, with at most `limit` of them. And make `next`: the `id` of the last one on this page, or `null` when nothing comes after it",
              lang: "js",
              web: "",
              before:
                'const ids = [3, 4, 8, 9, 15, 16, 23]\nconst orders = ids.map((id) => ({ id }))\nconst limit = 3\n\nfunction handle(request) {\n  const { searchParams } = new URL(request.url)\n  const after = Number(searchParams.get("after"))\n  const rest = orders.filter((o) => o.id > after)\n',
              after:
                "\n  return Response.json({ orders: page, next: next })\n}",
              solution:
                "  const page = rest.slice(0, limit)\n  let next = null\n  if (rest.length > limit) next = page[limit - 1].id",
              sim: `
let ask = "/orders"
for (let i = 0; i < 6 && ask; i++) {
  const { json } = await $web.call(handle, "GET " + ask)
  console.log(ask + ": " + (json.orders.map((o) => o.id).join(" ") || "empty"))
  ask = json.next === null ? "" : "/orders?after=" + json.next
}
console.log(ask ? "And it still goes on" : "That's all")`,
              expected:
                "/orders: 3 4 8\n/orders?after=8: 9 15 16\n/orders?after=16: 23\nThat's all",
              cases: [
                {
                  when: "the last page is exactly full",
                  before:
                    'const ids = [2, 5, 6, 30, 31, 40]\nconst orders = ids.map((id) => ({ id }))\nconst limit = 3\n\nfunction handle(request) {\n  const { searchParams } = new URL(request.url)\n  const after = Number(searchParams.get("after"))\n  const rest = orders.filter((o) => o.id > after)\n',
                  expected:
                    "/orders: 2 5 6\n/orders?after=6: 30 31 40\nThat's all",
                },
              ],
              hints: [
                "How do you know there's more? Look at how many are left, not at how full this page is",
                "rest.slice(0, limit) is the page. When rest has more than limit in it, the last one on the page has the id you need",
                "Make page with slice. Let next start as null, and when rest.length > limit it becomes page[limit - 1].id",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The chores list",
          summary: "Write the server for an app that's already waiting",
          minutes: 15,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "The app is done, the server isn't",
              body: "Ana, Budi and Siti share a house, and an app for their chores. It asks for `/chores`, and nothing answers yet. You write it in four pieces. `whoIs(request)` gives a name, or `undefined` without a login. `problem(status, error, message)` makes the answer for an error. The house is on the internet, so strangers will knock too.",
            },
            {
              kind: "write",
              title: "Show my chores",
              prompt:
                "Write the inside of `list`. `user` is the name of whoever is logged in. They get only their own chores, two at most, and only with an `id` bigger than `after`. The answer is JSON with `chores` and `next`, and `next` is `null` when there's nothing left",
              lang: "js",
              web: HELPERS,
              before: `${CHORES}\nfunction list(request, user) {\n  const { searchParams } = new URL(request.url)\n  const after = Number(searchParams.get("after"))\n`,
              after: "}",
              solution:
                "  const rest = chores.filter((c) => c.owner === user && c.id > after)\n  let next = null\n  if (rest.length > 2) next = rest[1].id\n  return Response.json({ chores: rest.slice(0, 2), next: next })",
              sim: `
for (const user of ["ana", "budi", "siti"]) {
  let ask = "/chores"
  for (let i = 0; i < 4 && ask; i++) {
    const { json } = await $web.call((request) => list(request, user), "GET " + ask)
    console.log(user + ", " + ask + ": " + (json.chores.map((c) => c.text).join(", ") || "none"))
    ask = json.next === null ? "" : "/chores?after=" + json.next
  }
}`,
              expected:
                "ana, /chores: Water the plants, Buy soap\nana, /chores?after=5: Call the landlord\nbudi, /chores: Take out the glass\nsiti, /chores: none",
              cases: [
                {
                  when: "Ana has only two",
                  before: `${CHORES.replace('  { id: 9, owner: "ana", text: "Call the landlord", done: false },\n', "")}\nfunction list(request, user) {\n  const { searchParams } = new URL(request.url)\n  const after = Number(searchParams.get("after"))\n`,
                  expected:
                    "ana, /chores: Water the plants, Buy soap\nbudi, /chores: Take out the glass\nsiti, /chores: none",
                },
              ],
              hints: [
                "First whose they are, then where to go on, then how many",
                "Filter on the owner and on the id. More than two left means there's a next page",
                "Keep the filtered ones in rest. next is rest[1].id when rest.length > 2, else null. Answer with rest.slice(0, 2)",
              ],
            },
            {
              kind: "write",
              title: "Add a chore",
              prompt:
                "Write the inside of `add`. A body that isn't JSON or is only `null` gets a 400, and so does a `text` that isn't a text of 1 to 100 characters. `typeof text` is `\"string\"` for a text. Everything else is saved with `save({ owner, text, done })`, with the user as `owner` and `done` as `false`. `save` gives back the new chore, and it goes out as JSON with a 201",
              lang: "js",
              web: `${HELPERS}
const saved = []
const save = (chore) => { saved.push(chore); return { id: 10 + saved.length, ...chore } }
const bodies = ['{"text":"Fix the lamp"}', '{"text":', '{"text":""}', '{"text":"' + "a".repeat(101) + '"}', '{"text":7}', "null"]`,
              before: "async function add(request, user) {",
              after: "}",
              solution:
                '  let body\n  try {\n    body = await request.json()\n  } catch (error) {\n    return problem(400, "not_json", "The body is not JSON")\n  }\n  if (!body) return problem(400, "empty", "There is no chore in it")\n  const { text } = body\n  if (typeof text !== "string" || text.length < 1 || text.length > 100) {\n    return problem(400, "bad_text", "text needs 1 to 100 characters")\n  }\n  return Response.json(save({ owner: user, text: text, done: false }), { status: 201 })',
              sim: `
for (const body of bodies) {
  const { status, broke, json } = await $web.call((request) => add(request, "ana"), "POST /chores", { body, real: true })
  console.log((body.length > 40 ? body.slice(0, 12) + "..." : body) + ": " + status + (broke ? ", the server broke" : status === 201 && !json?.id ? ", without the new chore" : ""))
}
for (const chore of saved) console.log("Saved: " + Object.keys(chore).sort().map((k) => k + " " + chore[k]).join(", "))`,
              expected:
                '{"text":"Fix the lamp"}: 201\n{"text":: 400\n{"text":""}: 400\n{"text":"aaa...: 400\n{"text":7}: 400\nnull: 400\nSaved: done false, owner ana, text Fix the lamp',
              cases: [
                {
                  when: "someone sends an owner of their own, and a chore that's done",
                  web: `${HELPERS}
const saved = []
const save = (chore) => { saved.push(chore); return { id: 10 + saved.length, ...chore } }
const bodies = ['{"text":"Clean","owner":"budi","done":true,"id":1}', '{"text":"' + "b".repeat(100) + '"}', "{}"]`,
                  expected: `{"text":"Cle...: 201\n{"text":"bbb...: 201\n{}: 400\nSaved: done false, owner ana, text Clean\nSaved: done false, owner ana, text ${"b".repeat(100)}`,
                },
              ],
              hints: [
                "Three parts, in this order: can you read it, is it right, and only then save it",
                "Reading goes in a try, with the await in it. null is no chore either. Then refuse a text that isn't a string, is empty, or is over 100. What you save, you put together yourself",
                "After the two checks, give save an object with owner: user, text and done: false. Send what comes back with Response.json and { status: 201 }",
              ],
            },
            {
              kind: "write",
              title: "Take one off the list",
              prompt:
                "Write the inside of `remove`, for `DELETE /chores/5`. No such chore gets a 404. Someone else's is refused. For the owner, `drop(chore)` takes it off the list, and the answer is a 204 with `null` as its body",
              lang: "js",
              web: `${HELPERS}
const drop = (chore) => { chores.splice(chores.indexOf(chore), 1) }
const tries = [["budi", "/chores/5"], ["ana", "/chores/77"], ["ana", "/chores/5"], ["ana", "/chores/5"]]`,
              before: `${CHORES}\nfunction remove(request, user) {\n  const { pathname } = new URL(request.url)\n`,
              after: "}",
              solution:
                '  const id = Number(pathname.split("/")[2])\n  const chore = chores.find((c) => c.id === id)\n  if (!chore) return problem(404, "no_chore", "No such chore")\n  if (chore.owner !== user) return problem(403, "not_yours", "Not your chore")\n  drop(chore)\n  return new Response(null, { status: 204 })',
              sim: `
for (const [user, path] of tries) {
  const there = chores.some((c) => path === "/chores/" + c.id)
  const { status } = await $web.call((request) => remove(request, user), "DELETE " + path)
  console.log(user + ", " + path + ": " + (status === 204 ? "gone" : there ? kept(status) : status))
}
console.log("Left: " + chores.map((c) => c.id).join(", "))`,
              expected:
                "budi, /chores/5: refused\nana, /chores/77: 404\nana, /chores/5: gone\nana, /chores/5: 404\nLeft: 1, 2, 9",
              cases: [
                {
                  when: "Budi takes his own, and then one of Ana's",
                  web: `${HELPERS}
const drop = (chore) => { chores.splice(chores.indexOf(chore), 1) }
const tries = [["budi", "/chores/2"], ["budi", "/chores/1"]]`,
                  expected:
                    "budi, /chores/2: gone\nbudi, /chores/1: refused\nLeft: 1, 5, 9",
                },
              ],
              hints: [
                "Which chore is it, does it exist, and is it theirs? Only then does it go",
                "The id is the piece at place 2 of the path, as a number. Look for the chore with find",
                "Two ifs with a return problem(...), one for a missing chore and one for another owner. Then drop(chore) and new Response(null, { status: 204 })",
              ],
            },
            {
              kind: "write",
              title: "Five strange requests",
              prompt:
                "Put it together in `handle`. Without a login everything gets a 401. `GET /chores` goes to `list`, `POST /chores` to `add`, and a `DELETE` on something under `/chores/` to `remove`. All three take the request and the user, and they're async now. `startsWith` says if a text begins with another one. Any other path is a 404. When only the method is wrong, a 404 or a 405 are both fine. When something breaks, use `writeLog` and `newId()` like before: the visitor gets a 500 with the number, and what happened goes in the log",
              lang: "js",
              web: `${HELPERS}
const log = []
const writeLog = (...line) => { log.push(line.join(" ")) }
const newId = () => "8c1f"
const breaks = ["add"]
const job = (what) => async (request, user) => {
  if (breaks.includes(what)) throw new Error("disk full on db.internal")
  return new Response(what + " for " + user)
}
const list = job("list"), add = job("add"), remove = job("remove")
const tries = [
  ["GET /chores"],
  ["GET /cake", "budi"],
  ["DELETE /chores", "budi"],
  ["POST /chores", "siti"],
  ["PUT /chores/5", "ana"],
  ["GET /chores", "ana"],
]`,
              before:
                "async function handle(request) {\n  const user = whoIs(request)\n  const { pathname } = new URL(request.url)\n  const route = `${request.method} ${pathname}`\n",
              after: "}",
              solution:
                '  if (!user) return problem(401, "no_login", "Log in first")\n  try {\n    if (route === "GET /chores") return await list(request, user)\n    if (route === "POST /chores") return await add(request, user)\n    if (route.startsWith("DELETE /chores/")) return await remove(request, user)\n    return problem(404, "no_route", "Nothing lives here")\n  } catch (error) {\n    const id = newId()\n    writeLog(id, error.message)\n    return problem(500, "server_error", "Something broke on our side. Number " + id)\n  }',
              sim: `
for (const [what, as] of tries) {
  const { status, text, broke } = await $web.call(handle, what, { as, real: true })
  const more = broke ? ", nobody caught it" : /disk full|db\\.internal/.test(text) ? ", and it tells about the inside" : status === 500 ? (text.includes("8c1f") ? ", with a number" : ", without a number") : status === 200 ? ", " + text : ""
  const here = what.includes(" /chores")
  console.log((as ?? "nobody") + ", " + what + ": " + (here && (status === 404 || status === 405) ? "not like this" : status + more))
}
console.log("Log: " + (log.map((l) => (/8c1f/.test(l) && /disk full/.test(l) ? "8c1f, what happened" : l)).join(" / ") || "empty"))`,
              expected:
                "nobody, GET /chores: 401\nbudi, GET /cake: 404\nbudi, DELETE /chores: not like this\nsiti, POST /chores: 500, with a number\nana, PUT /chores/5: not like this\nana, GET /chores: 200, list for ana\nLog: 8c1f, what happened",
              cases: [
                {
                  when: "the list and the removing break",
                  web: `${HELPERS}
const log = []
const writeLog = (...line) => { log.push(line.join(" ")) }
const newId = () => "8c1f"
const breaks = ["list", "remove"]
const job = (what) => async (request, user) => {
  if (breaks.includes(what)) throw new Error("disk full on db.internal")
  return new Response(what + " for " + user)
}
const list = job("list"), add = job("add"), remove = job("remove")
const tries = [
  ["POST /chores", "siti"], ["DELETE /chores/2", "budi"], ["GET /chores?after=5", "ana"],
]`,
                  expected:
                    "siti, POST /chores: 200, add for siti\nbudi, DELETE /chores/2: 500, with a number\nana, GET /chores?after=5: 500, with a number\nLog: 8c1f, what happened / 8c1f, what happened",
                },
                {
                  when: "nothing breaks",
                  web: `${HELPERS}
const log = []
const writeLog = (...line) => { log.push(line.join(" ")) }
const newId = () => "8c1f"
const breaks = []
const job = (what) => async (request, user) => {
  if (breaks.includes(what)) throw new Error("disk full on db.internal")
  return new Response(what + " for " + user)
}
const list = job("list"), add = job("add"), remove = job("remove")
const tries = [
  ["DELETE /chores/2", "budi"], ["GET /chores", "siti"],
]`,
                  expected:
                    "budi, DELETE /chores/2: 200, remove for budi\nsiti, GET /chores: 200, list for siti\nLog: empty",
                },
              ],
              hints: [
                "First who, then where. And all of it with something around it that catches what breaks",
                'route is a text like "GET /chores". startsWith("DELETE /chores/") is true for a path with something behind it. And without an await inside the try, what breaks later slips past the catch',
                "After the 401, one try with an if per route: return await list(...), and the same for add and remove, with a 404 at the end. In the catch: newId, writeLog, and a problem with 500 and the number",
              ],
            },
            {
              kind: "essay",
              title: "Two shortcuts",
              question:
                "The one who wrote the app has two wishes. Always answer 200, with an `error` field when something's wrong, because that's easier to read. And leave out the check for 100 characters, because the app does that already. What do you say to each?",
              points: [
                "The status says if it worked. With a 200, code that looks at the number (the page, caches, monitoring) treats a failed request as a success",
                "The check in the app only covers people who use the app as it is. Anyone can send a request without it, so the server has to check as well",
              ],
              sample:
                "A 200 means it worked, and more than your code looks at it. If saving fails with a 200, response.ok is true, so the app says it's saved when it isn't, and our monitoring sees nothing wrong. You still get the same error and message in every body, only with the right number. And the check stays. The one in the app is good, because people see right away what's wrong. But it runs on their phone, and anybody can send a request without the app, or with an old version of it. The server is the only place everyone has to pass.",
            },
          ],
        },
      ],
    },
  ],
})
