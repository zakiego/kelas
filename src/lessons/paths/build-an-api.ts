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
  summary:
    "Write the code on a server that answers requests from apps and pages",
  levels: [
    {
      id: "basic",
      goal: "write an API that gives the right answer, and a clear error when a request is wrong",
      needs: "JavaScript Intermediate, and how the web works",
      lessons: [
        {
          slug: "request-response",
          title: "Answer a request with a response",
          summary:
            "Write the function that runs on a server and answers every request",
          blocks: [
            {
              kind: "read",
              title: "A server runs a function for every request",
              body: 'An API is a way for one program to ask another program for something. For example, a page sends a request to a server to get the opening hours, and gets a response back. The code that makes this response can be one function, here `handle`.\n\n`handle` gets a `Request`, an object with everything that was asked. It returns a `Response`, an object with the answer. `new Response("Hi, we sell tea")` makes one with that text in it. Cloudflare Workers, Deno and Bun all run a function like this.\n\nIn the drawing, the octopus is your function. The capsule that comes out of the tube is a request, and what goes back up is the response.',
              figure: "tube",
              code: {
                lang: "js",
                src: 'function handle(request) {\n  return new Response("Hi, we sell tea")\n}',
              },
            },
            {
              kind: "write",
              title: "Answer with the closing time",
              prompt:
                "Customers ask until when the tea shop is open. Write the inside of `handle`: return a response with a text like the one below, with the hour from `shop`. The 200 in the result is the status, a number that says how it went. 200 means it worked, and you get it when you don't set another one",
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
                "handle gets a request and has to return a response. What should that response have in it?",
                "new Response makes a response out of a text. The hour is in the field closes of shop",
                'Return a new Response, with "Open until " and shop.closes added together as its text',
              ],
            },
            {
              kind: "quiz",
              title: "What handle knows about a visitor",
              question:
                "Ana and Budi both send a request. While `handle` works on Budi's request, what does it know about Budi?",
              options: [
                "Only what's in his request",
                "What he sees on his screen right now",
                "Everything he clicked on before",
              ],
              answer: 0,
              why: "A request has a method, an address, headers and sometimes a body, and that's all your function gets. What Budi sees or clicked before isn't in there, so your code has to look up anything else. You could keep things in a variable, but it's empty again when the server restarts. That's fine in these lessons, but real orders go in a database",
            },
            {
              kind: "write",
              title: "Send a list as JSON",
              prompt:
                "A page wants to show the teas in a table, so it needs the data and not a sentence. Write the inside of `handle`: return `teas` as JSON, with a header `Content-Type` that says it's JSON. `Response.json(value)` makes a response with both",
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
                "An array only exists inside your code. To send it, you need a text, and a header that says what kind of text it is",
                "The prompt names a function that makes the text and the header together. You only give it the value",
                "Return what Response.json gives you for teas",
              ],
            },
            {
              kind: "quiz",
              title: "A page that doesn't get the teas",
              question:
                "Your editor finds no mistake in this code. But the page shows an error, and not the teas. Why?",
              code: {
                lang: "js",
                src: "function handle(request) {\n  Response.json(teas)\n}",
              },
              options: [
                "The page has to send the request a second time",
                "The response is made, but it never leaves the function",
                "The list has to be turned into text first",
              ],
              answer: 1,
              why: "`Response.json(teas)` makes the response, and it also turns the list into text. But there's no `return` in front of it, so `handle` gives back `undefined` and the server has nothing to send. Most hosts then answer with a 500, which means that something broke on the server. When you see one, look for a missing `return` first",
            },
          ],
        },
        {
          slug: "routes",
          title: "Choose an answer with routes",
          summary:
            "Look at the method and the path to know what a request wants",
          blocks: [
            {
              kind: "read",
              title: "A route is a method and a path",
              body: "All requests for the shop come in at the same function, so your code has to find out what each one wants. The method says what to do: `GET` reads something, and `POST` sends something new. The path says what it's about, like `/teas`. Together they're a route: `GET /teas`.\n\n`request.url` is the whole address as text. `new URL(...)` splits it into parts, and `pathname` is the path. The `if` checks both parts of the route, and answers with the list when they fit.\n\nThe last line runs when no route fits. It sets the status to 404, which means not found. Without it, someone with a typo in the address gets a 500, as if your server is broken.",
              code: {
                lang: "js",
                src: 'function handle(request) {\n  // Only the path, without the site\n  const { pathname } = new URL(request.url)\n\n  if (request.method === "GET" && pathname === "/teas") {\n    return Response.json(teas)\n  }\n  return new Response("Not here", { status: 404 })\n}',
              },
            },
            {
              kind: "write",
              title: "Answer two paths and refuse the others",
              prompt:
                "Write the rest of `handle`. `GET /teas` gets the list in `teas` as JSON, and `GET /hours` gets the text in `hours`. Any other path gets a response with status 404",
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
                  when: "the address has a question mark with something behind it, or the path only starts the same",
                  web: 'const asks = ["GET /teas?sort=price", "GET /teaspoons", "GET /"]',
                  expected:
                    'GET /teas?sort=price: 200 ["Sencha","Oolong"]\nGET /teaspoons: 404\nGET /: 404',
                },
              ],
              hints: [
                "There are three possible answers. The path decides which one a request gets, and the third is for all paths you don't know",
                "pathname is the path as text, without the question mark and what's behind it. Compare it with ===",
                'One if for "/teas", one if for "/hours", each with its own return. After those, return a Response with { status: 404 }',
              ],
            },
            {
              kind: "quiz",
              title: "A link that saves an order",
              question:
                "The shop saves an order at `GET /buy?tea=2`, so that customers can buy with a normal link. Ana opens the link and buys a tea. The next morning, her browser opens yesterday's tabs again. How many orders are saved now?",
              options: [
                "One, because the browser knows it's the same request",
                "None, because a GET can't save anything",
                "Two, so she pays twice",
              ],
              answer: 2,
              why: "Opening the tab again sends the same GET again, so your code runs a second time and saves a second order. Nothing stops a GET from saving something. But everyone expects that it only reads, so browsers, chat apps and programs that check emails open links again whenever they like. So never change anything with a GET. Use POST here",
            },
            {
              kind: "write",
              title: "Read and add likes on one path",
              prompt:
                "The path `/likes` answers two methods. A `GET` gets the number in `likes`. A `POST` adds 1 to `likes`, and gets the new number. For all other methods the code is there already: a 405, which means that this path exists but doesn't take this method. The header `Allow` says which methods it does take",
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
                  when: "nobody liked it yet, and two requests in a row ask for the number",
                  web: 'const asks = ["GET /likes", "GET /likes", "POST /likes"]',
                  before: "let likes = 0\n\nfunction handle(request) {",
                  expected:
                    "GET /likes: 200 0\nGET /likes: 200 0\nPOST /likes: 200 1",
                },
              ],
              hints: [
                "The path is always the same here, so look at the other half of the route",
                "request.method is the method as text, in capitals. Only one of the two methods changes the number",
                'If the method is "GET", return Response.json(likes). If it\'s "POST", add 1 to likes first, then return the same',
              ],
            },
            {
              kind: "write",
              title: "Find one tea by its id",
              prompt:
                '`GET /teas/7` gets the tea that has `id` 7, as JSON. When no tea has that `id`, the answer is a 404. `pathname.split("/")` cuts `/teas/7` into `["", "teas", "7"]`. These parts are texts, but an `id` in the list is a number. `Number("5")` turns a text into the number 5',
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
                  when: "someone asks for tea 3, or types letters where the number goes",
                  web: 'const asks = ["GET /teas/3", "GET /teas/green"]',
                  expected:
                    'GET /teas/3: 200 {"id":3,"name":"Sencha"}\nGET /teas/green: 404',
                },
              ],
              hints: [
                "First get the number out of the path, then look for that tea. What do you answer when it isn't there?",
                "The part you need has index 2, and Number(...) turns it into a number. find gives undefined when no tea fits",
                "Keep teas.find((t) => t.id === id) in a variable. If that's undefined, return a 404. Otherwise return the tea with Response.json",
              ],
            },
            {
              kind: "quiz",
              title: "The answer that helps to find a mistake",
              question:
                "A teammate sends a `PUT` to `/likes` on another server, which only takes GET and POST there. The server answers with a 404, so your teammate looks for a typo in the address for an hour. Which answer would have helped them?",
              options: [
                "A 405, with a list of the methods it takes",
                "A 500, so they know it isn't their fault",
                "A 200 without a body, because the address was right",
              ],
              answer: 0,
              why: "A 404 says that there's nothing at this address, so your teammate looked in the wrong place. A 405 says that the address is right but the method isn't, and `Allow` lists the methods that work. A 500 would be wrong too, because nothing broke on the server",
            },
          ],
        },
        {
          slug: "check-the-body",
          title: "Check the body of a request",
          summary: "Make sure the data is right before your code uses it",
          blocks: [
            {
              kind: "read",
              title: "The server has to check the data itself",
              body: "The shop's page has a form where you can only pick 1 to 10 packs. That helps people who make a typo. But anyone can send a request without that page: an old app, a script, or someone who wants to cheat. So your server has to check everything again. It's the only check that nobody can get around.\n\nIn the code, `request.json()` reads the body and turns it into an object. The body arrives later than the rest, so you need `await`. Then `order.count` is whatever they sent, even -3 or a text.\n\nIn the drawing, orders reach the kitchen through a tube, and its open end is the way in without the form.",
              figure: "side-door",
              code: {
                lang: "js",
                src: "async function handle(request) {\n  // The body arrives later, so it needs an await\n  const order = await request.json()\n  console.log(order.count) // whatever they sent\n}",
              },
            },
            {
              kind: "quiz",
              title: "Who can get around the form",
              question:
                "The form only sends 1 to 10 packs. So a teammate says that checking the number on the server too is double work. Who can still order 5000 packs when the server doesn't check?",
              options: [
                "Someone who types 5000 in the form",
                "Someone with a slow connection",
                "Someone who sends the request without the page",
              ],
              answer: 2,
              why: "The form refuses someone who types 5000, because that's what it's for. But it runs in the visitor's browser, where anyone can change it or leave it out. One line of `fetch` with a count of 5000 is enough. So the form helps people to fill in the right number, and the server makes sure that it is right",
            },
            {
              kind: "write",
              title: "Refuse a wrong count",
              prompt:
                "Someone ordered -3 packs, and the shop had to pay them. Write the check: `count` has to be a whole number from 1 to 10. For anything else, return a 400, which means that something in the request is wrong. Its text says what's wrong, and has the word count in it.\n\n`Number.isInteger(count)` is true for a whole number, and false for 2.5, for `\"2\"` and when there's no count. The code below saves a good order, and answers with a 201: something new was made",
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
                  when: "the count is 0, 1, 10 or 11, so right at the edge",
                  web: 'const bodies = [0, 1, 10, 11].map((count) => ({ tea: "Chai", count }))',
                  expected:
                    "0: 400, and it names count\n1: 201\n10: 201\n11: 400, and it names count\nSaved: 2",
                },
                {
                  when: "it's half a pack, or there's no count",
                  web: 'const bodies = [{ tea: "Chai", count: 2.5 }, { tea: "Chai" }]',
                  expected:
                    "2.5: 400, and it names count\nundefined: 400, and it names count\nSaved: 0",
                },
              ],
              hints: [
                "A count can be wrong in several ways. Write them down first. When do you have to refuse the order?",
                "It's wrong when it isn't a whole number, when it's below 1, or when it's above 10. One of these is enough, and || means or",
                "If !Number.isInteger(count) || count < 1 || count > 10, return a new Response with a text about count and { status: 400 }",
              ],
            },
            {
              kind: "write",
              title: "Handle a body that isn't JSON",
              prompt:
                "A phone lost its connection while it was sending, so only half of the JSON arrived. Then `request.json()` throws an error, and the visitor gets a 500, as if your server is broken. Put the body in `order`. When it isn't JSON, return a 400. Do the same when the body is only `null`: that's valid JSON, but there's no order in it",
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
                  when: "the first body is empty and the second one is fine",
                  web: `const bodies = ["", '{"tea":"Chai"}']`,
                  expected:
                    'nothing\n  400\n{"tea":"Chai"}\n  201 {"tea":"Chai"}',
                },
              ],
              hints: [
                "You can catch an error that's thrown. Then your own code decides what the visitor gets",
                "The await has to be inside the try. Otherwise the error comes when the code has already left it",
                "In the try, write order = await request.json(). In the catch, return a new Response with { status: 400 }. Below that, return a 400 too when there's nothing in order",
              ],
            },
            {
              kind: "sort",
              title: "What you can take from an order",
              question:
                "An order comes in as JSON. Which of these may the server take from the body, after a check? And which does it have to find out itself?",
              groups: ["From the body", "Find out itself"],
              items: [
                {
                  text: "Which of your teas the customer wants",
                  group: 0,
                  why: "Only the customer can choose that. You check that the tea is really on your list",
                },
                {
                  text: "What one pack costs today",
                  group: 1,
                  why: "Your own list has the price. If you used the one they send, someone would pay one cent",
                },
                {
                  text: "The street where the parcel has to go",
                  group: 0,
                  why: "Only the customer knows where they want to get it",
                },
                {
                  text: "Whether the order is paid",
                  group: 1,
                  why: "Anyone can send `true` here. The company that handles the payment tells you if the money came in",
                },
                {
                  text: "Whose account the order belongs to",
                  group: 1,
                  why: "Anyone can send another person's name. The login tells the server who's really asking",
                },
                {
                  text: "A note for the driver: the bell is broken",
                  group: 0,
                  why: "It's only a message to the driver, and nothing else depends on it. Just check that it isn't too long",
                },
              ],
              hint: "Imagine the customer sends something that isn't true. Could they win something with it, or act as someone else?",
            },
            {
              kind: "write",
              title: "Save an order with the right price",
              prompt:
                "The old code saved the whole `body`. Then someone sent an order with a `price` of their own, and with `paid: true`. Add an order to `orders` that has only these four fields: `tea` and `count` from the body, `price` from your own list, and `paid`, which is `false` for now",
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
                  when: "it's a normal order for one Sencha",
                  web: 'const json = { tea: "Sencha", count: 1 }',
                  expected: 'count: 1\npaid: false\nprice: 4\ntea: "Sencha"',
                },
              ],
              hints: [
                "Don't save the body and repair it afterwards. Make a new object, with only the fields you want",
                "The variable tea comes from your own list, so its price is the right one. body only has what the customer sent",
                "Push an object with four fields: tea: tea.name, count: body.count, price: tea.price and paid: false",
              ],
            },
          ],
        },
        {
          slug: "say-what-went-wrong",
          title: "Answer with a clear error",
          summary: "Give every error the right status and the same fields",
          blocks: [
            {
              kind: "read",
              title: "An error needs a status and a message",
              body: "When something goes wrong, the answer has to tell the other side what to do next. The status says who has to act. A 4xx, like 400 or 404, means that the one who asked has to change something. A 5xx, like 500, means that something is wrong on your side.\n\nThe body says what exactly happened. In the code, `error` is a short code that a page can check, and `message` is a sentence for people. The status 409 means that it isn't possible the way things are now, because the Oolong is sold out.\n\nUse the same two fields for every error. Then a page needs only one piece of code to show any error it gets.",
              code: {
                lang: "js",
                src: '// error: a short code for the page to check\n// message: a sentence for whoever reads it\n// 409: not possible the way things are now\nreturn Response.json(\n  { error: "sold_out", message: "No Oolong left" },\n  { status: 409 }\n)',
              },
            },
            {
              kind: "quiz",
              title: "What the customer reads when the tea is gone",
              question:
                "The Oolong is sold out, and this is how the server answers. The page checks `response.ok`, which is true for every status from 200 to 299. What does the customer read?",
              code: {
                lang: "js",
                src: '// The server\nreturn Response.json({ error: "sold_out" })\n\n// The page\nif (response.ok) show("Thanks for your order!")\nelse show("Something went wrong")',
              },
              options: [
                "That something went wrong",
                "That the order worked",
                "Nothing, because the page can't read this answer",
              ],
              answer: 1,
              why: "The server doesn't set a status here, so it's 200, and `response.ok` is true. The page shows the thank you, and the customer waits for tea that never comes. Caches and tools that watch your site look at the status too, and they think everything is fine. So an error always needs its own status",
            },
            {
              kind: "sort",
              title: "Choose the status for an error",
              question: "Which status fits each of these situations?",
              groups: ["400", "404", "500"],
              items: [
                {
                  text: "The body stops in the middle of a word",
                  group: 0,
                  why: "Half a body can't be read as JSON. The one who sent it has to send it again, complete this time",
                },
                {
                  text: "They ask for a tea you stopped selling, with its old id",
                  group: 1,
                  why: "The request is written the right way. But there's no tea with that id anymore",
                },
                {
                  text: "Your code reads a field of something that's `undefined`",
                  group: 2,
                  why: "The request was fine. This is a mistake in your code, so it doesn't help when they change something",
                },
                {
                  text: "The birthday in the body is the 31st of February",
                  group: 0,
                  why: "The JSON is fine, but this date doesn't exist, so they have to correct it. Some APIs use 422 for this",
                },
                {
                  text: "The database says that its disk is full",
                  group: 2,
                  why: "The visitor can't make room on your disk. Your own team has to do something",
                },
                {
                  text: "Someone asks for `/taes` instead of `/teas`",
                  group: 1,
                  why: "No route fits this path. It's their typo, but your server can only say that there's nothing here",
                },
              ],
              hint: "Who has to act, you or the one who asked? If it's them: is something in the request wrong, or is there just nothing to find?",
            },
            {
              kind: "write",
              title: "Write one function for every error",
              prompt:
                "`handle` calls `problem` in three places, each time with a status, a short code and a message. Write the inside of `problem`: return a response with that status, and with `error` and `message` in it as JSON. In `const [, first, id]`, the comma skips the first part of the path, which is always empty. `Number.isNaN` is true when the id isn't a number",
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
                "The function gets three values. Two of them go in the body. Where does the third one go?",
                "Response.json takes the value for the body first, and after that an object with the status",
                "Return Response.json with two objects: one with error and message, and behind it { status: status }",
              ],
            },
            {
              kind: "read",
              title: "Keep the details of a 500 inside",
              body: "When your own code breaks, the error message often names tables, files and servers. Your team needs that to find the mistake. But someone who wants to break in can use it too.\n\nSo the visitor and your team get different things. The visitor gets a 500 with a general message and a number, like 8c1f in the code. The details go in the log, a list of messages that only your team reads, under the same number. When a visitor tells you the number, you can find the right line. Never write passwords in the log.\n\nIn the drawing, the wall stands between your server and the visitors. The broken pipe is the mistake, and the open hatch is an answer with all the details.",
              figure: "open-wall",
              code: {
                lang: "json",
                src: '{\n  "error": "server_error",\n  "message": "Something broke on our side. Number 8c1f"\n}',
              },
            },
            {
              kind: "write",
              title: "Log the details and send a number",
              prompt:
                "`work` can throw an error, and `error.message` then has details that visitors shouldn't read. Write the inside of the `catch`. `writeLog(id, text)` adds one line to the log: put the number in `id` there, and what went wrong. The visitor gets a 500 from `problem`, with the same number in its message, so your team can find the line",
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
                  when: "the connection to the database breaks",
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
                "There are two texts here for two readers. Which one is for your team, and which one is for the visitor?",
                "First call writeLog with the id and error.message. Then return a problem with a general message, and the id in it",
                'Call writeLog(id, error.message). Then return problem(500, "server_error", ...), and add id to the end of the message',
              ],
            },
          ],
        },
        {
          slug: "whose-is-it",
          title: "Check who owns something",
          summary:
            "See why a login alone isn't enough to show someone an invoice",
          blocks: [
            {
              kind: "read",
              title: "A login doesn't say what someone may see",
              body: "Budi logs in and opens his invoice at `/invoices/42`. Then he changes the 42 in the address to 41, and gets Ana's invoice, with her street on it. The server checked that Budi is logged in, but not that this invoice is his.\n\nSo the server has to check two things. The first is authentication: who is this? Without a valid login, the answer is a 401. The second is authorization: may this person have this? When the server knows who it is but the answer is no, it's a 403.\n\nIn the drawing, blue belongs to Ana and green to Budi. The signs on the wall are the checks that the server does.",
              figure: "wrong-invoice",
            },
            {
              kind: "write",
              title: "Give an invoice only to its owner",
              prompt:
                "This code already checks the login and finds the invoice. Write the rest of `handle`. When the user is the `owner` of the invoice, the answer is the invoice as JSON. Any other user gets a 403",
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
                "The server knows who's asking, and it knows whose invoice this is. What do you have to compare?",
                "invoice.owner and user are both names. When they're different, the function has to stop before it returns the invoice",
                'If invoice.owner !== user, return problem(403, "not_yours", ...). After that, return Response.json(invoice)',
              ],
              cases: [
                {
                  when: "invoice 41 belongs to Siti",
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
              title: "Decide who gets an answer",
              question: "What does the server do with each of these requests?",
              groups: ["401", "403", "Let them in"],
              items: [
                {
                  text: "Budi's login expired an hour ago, and he opens his orders",
                  group: 0,
                  why: "The server can't tell anymore who this is, so Budi has to log in again. The header `WWW-Authenticate` says how",
                },
                {
                  text: "Siti is logged in, and wants to cancel an order that Ana made",
                  group: 1,
                  why: "The server knows it's Siti, but the order is Ana's. Logging in again won't change that",
                },
                {
                  text: "Someone without an account opens the list of teas",
                  group: 2,
                  why: "The list of teas is for everyone, so this doesn't need a login",
                },
                {
                  text: "A driver is logged in, and opens the page with everyone's salary",
                  group: 1,
                  why: "The login shows that this is a real driver. But drivers aren't allowed to see what others earn",
                },
                {
                  text: "A script asks for order 12, and doesn't send a login",
                  group: 0,
                  why: "This could be the owner or anyone else. The server has to know who's asking before it can decide more",
                },
                {
                  text: "Ana is logged in, and opens an invoice she paid three years ago",
                  group: 2,
                  why: "The invoice belongs to Ana, and the server knows it's her. It doesn't matter how old it is",
                },
              ],
              hint: "Ask this in order: does it need a login, does the server know who this is, and may this person have it?",
            },
            {
              kind: "write",
              title: "Show people only their own orders",
              prompt:
                "The app asks for `/orders?user=budi`, and the old code used the name in that address. But anyone can type another name there. Write the rest of `handle`: answer with only the orders of the person who's logged in, as JSON",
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
                "There's a name in the address and a name from the login. Which of the two can't be made up?",
                "The name from the login is in user already. Now keep only the orders with that name as the owner",
                "Return Response.json with orders.filter, and keep the ones where o.owner === user",
              ],
            },
            {
              kind: "write",
              title: "Check who may cancel an order",
              prompt:
                "The `GET` for an order checks the owner, but someone forgot that check for `DELETE`. Now anyone who's logged in can cancel any order. Here `user` is an object with a `name` and a `role`. The owner may cancel an order, and anyone with the role `staff` may too. All others get a 403. Write what has to happen before `cancel`",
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
                  when: "Siti is a customer and not staff",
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
                "When do you have to refuse someone? Two things have to be true about them at the same time",
                "They aren't the owner, and they aren't staff. && means and. The name is in user.name this time",
                'If order.owner !== user.name && user.role !== "staff", return problem(403, "not_yours", ...)',
              ],
            },
            {
              kind: "quiz",
              title: "Refuse with a 403 or with a 404",
              question:
                "Budi asks for `/invoices/41`, which belongs to Ana. One teammate wants to answer with a 403, and another one with a 404. What can Budi learn from the 403, but not from the 404?",
              options: [
                "Nothing, both only say that he can't have it",
                "Who the invoice belongs to",
                "That invoice 41 exists",
              ],
              answer: 2,
              why: "Budi doesn't get the invoice either way. But a 403 says that it's there and he may not see it, and a 404 says that nothing was found. For an invoice number that hardly matters. For a page called `/projects/buying-acme` it does, because the address already tells a secret. So some sites answer with a 404 in both cases, and the standard allows that. Choose one and use it everywhere",
            },
          ],
        },
        {
          slug: "a-page-at-a-time",
          title: "Send a long list in pages",
          summary:
            "Send part of a list, and tell the app where the next part starts",
          blocks: [
            {
              kind: "read",
              title: "Pagination sends a list in parts",
              body: "When you test with ten orders, sending the whole list is quick. Two years later there are 40,000, and every visit sends all of them. So an API sends only one part at a time. This is called pagination, and each part is a page.\n\nThe code shows a request and its response. What's behind the question mark are values for your server. `limit=2` asks for at most two orders, and `after=8` asks for the ones that come after the order with `id` 8.\n\nThe response has orders 9 and 15. `next` is the `id` of the last one, so the app knows where to go on. For the next page it sends `after=15`.",
              code: {
                lang: "http",
                src: 'GET /orders?limit=2&after=8 HTTP/1.1\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{ "orders": [{ "id": 9 }, { "id": 15 }],\n  "next": 15 }',
              },
            },
            {
              kind: "write",
              title: "Set a limit on the number of orders",
              prompt:
                "`asked` is the number behind `limit=` in the address. Make a variable `limit`, with the number of orders to send. It's the number they asked for, but never more than 100. When that number is below 1, or when there isn't one, it's 20. Without a limit in the address, `asked` is `Number(null)`, and that's 0. For a text it's `Number(\"abc\")`, and that's `NaN`. A comparison with `NaN`, like > or <, is always false",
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
                "Start with the number that people get when they don't ask for one. Then change it only when asked is a number you can use",
                "Write let limit = 20 first. After that there are two things to check: is asked 1 or more, and is it over 100?",
                "Make limit 20. If asked >= 1, it becomes asked. If asked > 100, it becomes 100",
              ],
            },
            {
              kind: "quiz",
              title: "A new order between page 1 and page 2",
              question:
                "The newest orders come first, with ten on a page. Siti reads page 1. Then a new order comes in, and Siti asks for page 2. The server skips the first ten orders of the list, and sends the ten after that. Which order is at the top of page 2?",
              options: [
                "The new order",
                "The last order of page 1, a second time",
                "The order right after the last one of page 1",
              ],
              answer: 1,
              why: "The new order goes to the top, so all the others move down one place. Number ten becomes number eleven, and that's the first one after the ten that are skipped. This can't happen when you ask for what comes after a certain order, like with `after`. When the orders are in a database, put the limit in the query too, so it doesn't read more than you send",
            },
            {
              kind: "write",
              title: "Make a page and say if there's more",
              prompt:
                "`rest` has all orders that come after the `id` in `after`. Make two variables from it. `page` has the first orders of `rest`, at most `limit` of them. `next` is the `id` of the last order on this page, or `null` when no order comes after it. The result shows an app that keeps asking for the next page until `next` is `null`",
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
                "How do you know that there's more after this page? Look at how many orders are in rest, and not at how full the page is",
                "rest.slice(0, limit) gives the orders for this page. There's a next page only when rest has more than limit orders",
                "Make page with slice. Let next start as null, and when rest.length > limit it becomes page[limit - 1].id",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The server for a chores app",
          summary: "Write an API that shows, adds and removes chores",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "The app is ready, but its server isn't",
              body: "Ana, Budi and Siti live in one house, and they have an app for their chores. The app sends requests to `/chores`, but there's no server yet that answers them.\n\nYou write that server in four parts. The first shows people their own chores, the second adds one, and the third removes one. The last part sends every request to the right place. Anyone on the internet can send a request here, not only the three of them.\n\nTwo functions are there already. `whoIs(request)` gives the name of the one who's logged in, or `undefined` without a login. `problem(status, error, message)` makes the response for an error.",
            },
            {
              kind: "write",
              title: "Show people their own chores",
              prompt:
                "Write the inside of `list`. `user` is the name of the one who's logged in. The answer is JSON with `chores` and `next`. In `chores` are only the chores of this user that have an `id` bigger than `after`, and at most two of them. `next` is the `id` of the last one you send, or `null` when this user has no more after it",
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
                  when: "Ana has only two chores",
                  before: `${CHORES.replace('  { id: 9, owner: "ana", text: "Call the landlord", done: false },\n', "")}\nfunction list(request, user) {\n  const { searchParams } = new URL(request.url)\n  const after = Number(searchParams.get("after"))\n`,
                  expected:
                    "ana, /chores: Water the plants, Buy soap\nbudi, /chores: Take out the glass\nsiti, /chores: none",
                },
              ],
              hints: [
                "First pick out the chores that belong to this user and come after the last page. Then take the first two, and see if any are left",
                "Filter on the owner and on the id. When that gives more than two, there's a next page",
                "Keep the filtered ones in rest. next is rest[1].id when rest.length > 2, else null. Answer with rest.slice(0, 2)",
              ],
            },
            {
              kind: "write",
              title: "Add a new chore",
              prompt:
                'Write the inside of `add`. The body has a `text`, for example "Fix the lamp". Return a 400 when the body isn\'t JSON or is only `null`, and also when `text` isn\'t a text of 1 to 100 characters. `typeof text` is `"string"` for a text. Save a good chore with `save({ owner, text, done })`, with the user as `owner` and with `done` as `false`. `save` returns the new chore. Send that as JSON, with a 201',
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
                  when: "the body has an owner and says that the chore is done already",
                  web: `${HELPERS}
const saved = []
const save = (chore) => { saved.push(chore); return { id: 10 + saved.length, ...chore } }
const bodies = ['{"text":"Clean","owner":"budi","done":true,"id":1}', '{"text":"' + "b".repeat(100) + '"}', "{}"]`,
                  expected: `{"text":"Cle...: 201\n{"text":"bbb...: 201\n{}: 400\nSaved: done false, owner ana, text Clean\nSaved: done false, owner ana, text ${"b".repeat(100)}`,
                },
              ],
              hints: [
                "There are three parts, in this order: read the body, check it, and only then save the chore",
                "Read the body inside a try, with the await in it. Then refuse null, and a text that isn't a string, is empty or is over 100. Make the object you save yourself, and don't copy the body",
                "After the checks, give save an object with owner: user, text and done: false. Send what it returns with Response.json and { status: 201 }",
              ],
            },
            {
              kind: "write",
              title: "Remove a chore",
              prompt:
                "Write the inside of `remove`, for a request like `DELETE /chores/5`. When there's no chore with that `id`, the answer is a 404. When the chore belongs to someone else, it's a 403. For the owner, `drop(chore)` takes the chore off the list, and the answer is a 204 with `null` as its body",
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
                  when: "Budi removes his own chore, and then tries one of Ana's",
                  web: `${HELPERS}
const drop = (chore) => { chores.splice(chores.indexOf(chore), 1) }
const tries = [["budi", "/chores/2"], ["budi", "/chores/1"]]`,
                  expected:
                    "budi, /chores/2: gone\nbudi, /chores/1: refused\nLeft: 1, 5, 9",
                },
              ],
              hints: [
                "Find the chore first. Then check two things before you remove it: is it there, and does it belong to this user?",
                "Split the path. The id is the part with index 2, and it has to be a number. Look for the chore with find",
                "Write two ifs that return problem(...), one for a chore that isn't there and one for another owner. Below them, call drop(chore) and return new Response(null, { status: 204 })",
              ],
            },
            {
              kind: "write",
              title: "Send every request to the right part",
              prompt:
                "Write the rest of `handle`. Without a login, every request gets a 401. `GET /chores` goes to `list`, `POST /chores` to `add`, and a `DELETE` of one chore, like `DELETE /chores/5`, to `remove`. All three take the request and the user, and they're async now. `startsWith` is true when a text begins with another text. Any other path gets a 404. When only the method is wrong, a 404 and a 405 are both fine.\n\nWhen one of the three throws an error, use `writeLog` and `newId()` like in the lessons: the visitor gets a 500 with the number, and what went wrong goes in the log",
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
                  when: "the parts for showing and removing throw an error",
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
                  when: "nothing goes wrong",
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
                "Check the login first, then pick the part by its route. All of the parts can throw an error, so what goes around them?",
                'route is a text like "GET /chores". startsWith("DELETE /chores/") is true when there\'s an id behind it. And without an await inside the try, the catch doesn\'t get the errors that come later',
                "After the 401, write one try with an if for each route: return await list(...), and the same for add and remove. End it with a 404. In the catch, make a number with newId, call writeLog, and return a problem with 500 and the number",
              ],
            },
            {
              kind: "essay",
              title: "Answer two wishes from the app's author",
              question:
                "The person who wrote the app asks you for two things. First: always answer with a 200, and put an `error` field in the body when something is wrong, because that's easier to read. Second: leave out the check for 100 characters, because the app checks that already. What do you say to each of them, and why?",
              points: [
                "The status says if it worked. With a 200, code that looks at the number (the page, caches, monitoring) treats a failed request as a success",
                "The check in the app only covers people who use the app as it is. Anyone can send a request without it, so the server has to check as well",
              ],
              sample:
                "I'd keep the statuses. A 200 means that it worked, and your app isn't the only one that looks at it. If saving fails and we send a 200, response.ok is true, so the app tells people their chore is saved when it isn't. Our monitoring sees nothing wrong either. You still get error and message in every body, only with the right status. I'd keep the check for 100 characters too. The one in the app is useful, because people see right away what's wrong. But it runs on their phone, and anyone can send a request without the app, or with an old version of it. Every request goes through the server, so that's where the check has to be.",
            },
          ],
        },
      ],
    },
  ],
})
