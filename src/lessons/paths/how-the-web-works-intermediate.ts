import { defineLevel } from "../types"

// What a sim prints for where an answer came from.
const TOLD = `const told = {
  copy: "own copy, nothing sent",
  guess: "maybe an old copy, the browser has to guess",
  checked: "asked first, own copy still good",
  cdn: "from Jakarta",
  server: "all the way from Frankfurt",
}
`
const APP = "https://app.example"
const API = "https://api.example"

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "make a site quick for people far away, and call its API so nothing gets lost or done twice",
  needs: "JavaScript Intermediate",
  lessons: [
    {
      slug: "where-time-goes",
      title: "Where the time goes",
      summary: "Tell a long trip from a slow server and a big file",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "Three things to wait for",
          body: "You wait for the trip there and back, for the server to think, and for the download. The trip is distance: Jakarta to Frankfurt and back is about 200 ms, however fast the server is. A first visit makes it about three times: to say hello, to agree on the seal, and then to ask. Your browser's developer tools draw it like this, under Network.",
          code: {
            lang: "text",
            src: "/          ....====\nstyle.css          ..=\ncake.jpg           ..========\n\n.  waiting for the first byte\n=  downloading",
          },
        },
        {
          kind: "quiz",
          title: "A better machine",
          question:
            "A shop's server is in Frankfurt, its customers are in Jakarta. Every answer takes 210 ms: 200 for the trip and 10 for the server. The owner buys a server that's twice as fast. What does a customer win per answer?",
          options: ["About 5 ms", "About 100 ms", "About 105 ms"],
          answer: 0,
          why: "Only the 10 ms of thinking gets halved. The trip is as long as before, so find out where the time goes before you pay for something",
        },
        {
          kind: "sort",
          title: "What would help",
          question: "Six slow pages. Which part is the slow one?",
          groups: ["The trip", "The server", "Download"],
          items: [
            {
              text: "A 1 KB icon takes 220 ms in Sydney and 15 ms in Frankfurt, every time",
              group: 0,
              why: "It's tiny, and it's quick for whoever is close. Only the distance is different",
            },
            {
              text: "A 12 MB photo is there at once on wifi, and crawls in on a phone",
              group: 2,
              why: "It starts just as soon on both. After that it's how many bytes fit through",
            },
            {
              text: "The yearly report shows nothing for four seconds, even on a laptop in the same building",
              group: 1,
              why: "There's no distance here, and nothing is coming in yet. Somebody is still working it out",
            },
            {
              text: "The first page on a new site feels slow, the second one doesn't",
              group: 0,
              why: "Saying hello and agreeing on the seal happens once. After that the connection stays open",
            },
            {
              text: "Search got slower each month since there are more products",
              group: 1,
              why: "The question is as short as ever, and so is the answer. Finding it takes more work",
            },
            {
              text: "On a train, half of a video plays and then it stops to load more",
              group: 2,
              why: "It began, so it was reached and it answered. The rest doesn't come in fast enough",
            },
          ],
          hint: "What would help: standing closer, less work, or fewer bytes?",
        },
        {
          kind: "quiz",
          title: "One after the other",
          question:
            "The page loads style.css, and only inside style.css does it say which font to load. Each file is tiny, each trip takes 200 ms, and the connection is open. When can the browser ask for the font at the earliest?",
          options: [
            "Right away, with the page",
            "After about 200 ms",
            "After about 400 ms",
          ],
          answer: 2,
          why: "It can't ask for something it hasn't heard of. First the page, then style.css, then the font: a chain of trips. Naming the font in the page itself takes one link out",
        },
      ],
    },
    {
      slug: "dont-ask-twice",
      title: "Don't ask twice",
      summary: "Say how long an answer is good with Cache-Control",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Bread with a date on the bag",
          body: "The quickest request is the one you never send. With `Cache-Control: max-age=600` the server says: this answer is good for 600 seconds. Until then the browser takes its own copy and asks nobody, like bread with a date on the bag. That's also the catch. Once the bag is sold, the bakery can't change the date anymore.",
          figure: "kept-page",
          code: {
            lang: "text",
            src: "HTTP/1.1 200 OK\nContent-Type: text/html\nCache-Control: max-age=600",
          },
        },
        {
          kind: "write",
          title: "The logo never changes",
          prompt:
            "Every page of the shop shows this logo, and the file never changes. Write the line that lets a browser keep it for a year, which is 31536000 seconds",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: image/png",
          solution: "Cache-Control: max-age=31536000, immutable",
          sim: `${TOLD}$web.server().on("GET /logo.png", $web.answer())
const ana = $web.browser()
ana.open("/logo.png")
$web.wait("1 day")
console.log("The next day: " + told[ana.open("/logo.png").from])
$web.wait("330 days")
console.log("Eleven months later: " + told[ana.open("/logo.png").from])`,
          expected:
            "The next day: own copy, nothing sent\nEleven months later: own copy, nothing sent",
          hints: [
            "The browser may only keep it when the answer says for how long",
            "The reading step does this for 600 seconds. It's a header, so it needs its name, a colon and a value",
            "Write Cache-Control, a colon, then max-age= with the number of seconds in a year",
          ],
        },
        {
          kind: "quiz",
          title: "The new logo",
          question:
            "A month later the shop gets a new logo after all. The new picture takes the place of the old one at /logo.png. Ana was in the shop last week. What does she see today?",
          options: [
            "The new logo, because the server tells her browser",
            "The old logo, because her browser doesn't ask",
            "No logo, because the old file is gone",
          ],
          answer: 1,
          why: "Her copy is good for another eleven months. So a file that's kept for long gets a new address when it changes, like /logo-2.png. The page asks for that one, and nobody has it yet",
        },
        {
          kind: "write",
          title: "A price that's too old",
          prompt:
            "This page was good for a day, so a price that went from 20 to 15 at noon stayed 20 for hours. Write the line again: a price may be five minutes old, not more. In those five minutes nobody should have to ask",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: text/html",
          solution: "Cache-Control: max-age=300",
          sim: `let price = 20
$web.server().on("GET /cake", () => ({ ...$web.answer(), body: price }))
const ana = $web.browser()
ana.open("/cake")
price = 15
const look = (when) => {
  const { from, body } = ana.open("/cake")
  console.log(when + ": " + body + (from === "copy" ? ", nothing sent" : ", asked"))
}
$web.wait("4 minutes")
look("After 4 minutes")
$web.wait("61 seconds")
look("After 5 minutes")`,
          expected:
            "After 4 minutes: 20, nothing sent\nAfter 5 minutes: 15, asked",
          hints: [
            "It's the same header as for the logo, only good for a lot shorter",
            "max-age counts in seconds. How many are there in five minutes?",
            "Write Cache-Control: max-age= and then 5 times 60",
          ],
        },
        {
          kind: "sort",
          title: "How long is it good",
          question: "How long would you let a browser keep each of these?",
          groups: ["A year", "A minute", "Not at all"],
          items: [
            {
              text: "/app.3f9a1c.js, a file that gets another name whenever its code changes",
              group: 0,
              why: "What's at this address never changes. New code has a new address",
            },
            {
              text: "The front page of a news site",
              group: 1,
              why: "It changes all day, but nobody is hurt by a headline that's a little old",
            },
            {
              text: "A page with a code that logs you in once",
              group: 2,
              why: "Nobody needs it a second time, and the next person at this computer shouldn't find it",
            },
            {
              text: "/logo.png, which a designer replaces now and then",
              group: 1,
              why: "It rarely changes, but when it does, the address stays the same. Then old copies have to run out soon",
            },
            {
              text: "/fonts/kelas-v4.woff2",
              group: 0,
              why: "The number is in its name, so the next version will be another file",
            },
            {
              text: "The number of cakes left, shown to everyone during a sale",
              group: 1,
              why: "It moves quickly, but a thousand people asking each second is worse than being slightly late",
            },
          ],
          hint: "If it changes, will the address change too? And who gets hurt by an old copy?",
        },
      ],
    },
    {
      slug: "has-it-changed",
      title: "Has it changed",
      summary: "Check a copy without downloading it again",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Same as last time?",
          body: 'Some pages have to be right every time, and rarely change. So the server names each version, the `ETag`. Next time the browser asks: I have `"v7"`, is that still the one? If so, the answer is a `304` with nothing in it. It\'s calling the bakery to ask if the menu is the same. The trip stays, the download is gone.',
          code: {
            lang: "text",
            src: 'HTTP/1.1 200 OK\nETag: "v7"\nCache-Control: no-cache\n\nthe next time:\n\nGET /menu HTTP/1.1\nIf-None-Match: "v7"\n\nHTTP/1.1 304 Not Modified',
          },
        },
        {
          kind: "write",
          title: "Always ask first",
          prompt:
            "The menu is 40 KB and changes a few times a week. An old menu isn't okay, not even for a minute. Write the missing line, so a browser keeps the page but asks each time before it shows it",
          lang: "http",
          web: "",
          before:
            'HTTP/1.1 200 OK\nContent-Type: text/html\nETag: "v7"\nLast-Modified: Mon, 02 Nov 2026 08:00:00 GMT',
          solution: "Cache-Control: no-cache",
          sim: `let tag = '"v7"'
$web.server().on("GET /menu", () => {
  const answer = $web.answer()
  const headers = new Headers(answer.headers)
  headers.set("ETag", tag)
  if (tag !== '"v7"') headers.set("Last-Modified", "Fri, 06 Nov 2026 08:00:00 GMT")
  return { ...answer, headers, kb: 40 }
})
const told = { copy: "no question, maybe an old menu", guess: "the browser guesses, maybe an old menu", checked: "asked, 304, 0 KB", server: "asked, 200, 40 KB" }
const ana = $web.browser()
ana.open("/menu")
$web.wait("10 minutes")
console.log("Ten minutes later: " + told[ana.open("/menu").from])
tag = '"v8"'
console.log("After a change: " + told[ana.open("/menu").from])`,
          expected:
            "Ten minutes later: asked, 304, 0 KB\nAfter a change: asked, 200, 40 KB",
          hints: [
            "Without a word about it, a browser may guess how long a page is good. This page has to say it",
            "The answer in the reading step does exactly this. Which of its lines is missing here?",
            "Write Cache-Control, a colon, and no-cache",
          ],
        },
        {
          kind: "quiz",
          title: "Ten visits a day",
          question:
            "Budi opens that menu ten times today. It has an ETag and no-cache, and it doesn't change. What travels after the first visit?",
          options: [
            "Nothing, he has a copy",
            "The whole page, nine times. no-cache means it isn't kept",
            "Nine short questions and nine short answers",
          ],
          answer: 2,
          why: "The name is misleading. no-cache means: keep it, but don't use it without asking. He still waits for the trip each time, so it saves the download and not the distance",
        },
        {
          kind: "write",
          title: "Ask like a browser",
          prompt:
            "Now you're the browser. You have a copy of the menu, and it came with `ETag: \"8f2c\"`. Finish the request, so the server only sends the page when yours isn't good anymore",
          lang: "http",
          web: "",
          before: "GET /menu HTTP/1.1\nHost: shop.example",
          solution: 'If-None-Match: "8f2c"',
          sim: `const ask = (tag) => {
  const { method, headers } = $web.request()
  const server = $web.server().on("GET /menu", { headers: [["ETag", tag]], body: "menu", kb: 40 })
  const { status, kb } = server.get({ method, url: "https://shop.example/menu", headers: new Headers(headers) })
  return status + ", " + kb + " KB"
}
console.log("The same menu: " + ask('"8f2c"'))
console.log("A new menu: " + ask('"91aa"'))`,
          expected: "The same menu: 304, 0 KB\nA new menu: 200, 40 KB",
          hints: [
            "The server can only compare when you tell it which version you have",
            "In the reading step the second request has one line more than an ordinary one. The name of the version goes there exactly as you got it",
            'Write If-None-Match, a colon, and "8f2c" with its quotes',
          ],
        },
        {
          kind: "quiz",
          title: "The shared computer",
          question:
            "Someone looks at a test result from a hospital on a computer in a library. The page has Cache-Control: no-cache. What's left on that computer?",
          options: [
            "Nothing, that's what no-cache is for",
            "A copy of the page, for whoever finds the browser's files",
            "Only the ETag, without the page",
          ],
          answer: 1,
          why: "no-cache still keeps a copy. The word for don't write this down anywhere is no-store, and pages like this one need it",
        },
      ],
    },
    {
      slug: "close-to-you",
      title: "Close to you",
      summary: "Share one copy with a whole city, and never a private one",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A stand around the corner",
          body: "A CDN has small stands in many cities. The first visitor in Jakarta waits for Frankfurt, the stand keeps the answer, and the next one gets it from around the corner. `s-maxage` is a date only for the stand. And because a stand hands everybody the same thing, a page for one person needs `private`: only that person's browser may keep it.",
          figure: "stand",
          code: {
            lang: "text",
            src: "Cache-Control: s-maxage=600\n\nCache-Control: private, max-age=60",
          },
        },
        {
          kind: "write",
          title: "First Ana, then Budi",
          prompt:
            "The menu is the same for everyone. Write the line, so the stand in Jakarta keeps it for ten minutes, and browsers don't keep it themselves",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: text/html",
          solution: "Cache-Control: s-maxage=600",
          sim: `${TOLD}$web.server().on("GET /menu", $web.answer())
const cdn = $web.cdn()
const ana = $web.browser({ cdn }), budi = $web.browser({ cdn })
const look = (who, someone) => {
  const { from, ms } = someone.open("/menu")
  console.log(who + ": " + told[from] + (ms ? ", " + ms + " ms" : ""))
}
look("Ana", ana)
look("Budi", budi)
$web.wait("9 minutes")
look("Ana again", ana)`,
          expected:
            "Ana: all the way from Frankfurt, 320 ms\nBudi: from Jakarta, 20 ms\nAna again: from Jakarta, 20 ms",
          hints: [
            "Two kinds of places can keep an answer, and here only one of them should",
            "One of the two lines in the reading step talks only to the stand",
            "Write Cache-Control: s-maxage= and ten minutes in seconds",
          ],
        },
        {
          kind: "write",
          title: "Hi Ana",
          prompt:
            "This page starts with the visitor's name. Write the line, so Ana's own browser keeps it for five minutes, and Budi never gets to see her page",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: text/html",
          solution: "Cache-Control: private, max-age=300",
          sim: `$web.server().on("GET /me", (request) => ({ ...$web.answer(), body: "Hi " + request.headers.get("Cookie").split("=")[1] }))
const cdn = $web.cdn()
const ana = $web.browser({ cdn, cookie: "user=Ana" }), budi = $web.browser({ cdn, cookie: "user=Budi" })
ana.open("/me")
console.log("Budi sees: " + budi.open("/me").body)
$web.wait("4 minutes")
console.log("Ana, 4 minutes later: " + (ana.open("/me").from === "copy" ? "own copy" : "has to ask again"))`,
          expected: "Budi sees: Hi Budi\nAna, 4 minutes later: own copy",
          hints: [
            "Think of who hands out the page. The stand can't tell Ana from Budi",
            "You need two things in one line, with a comma between them: who may keep it, and for how long",
            "Write Cache-Control: private, max-age= and five minutes in seconds",
          ],
        },
        {
          kind: "quiz",
          title: "Wrong language",
          question:
            "A page comes in Indonesian or English, depending on the Accept-Language header, at one address. Since the site has a CDN, Ana sometimes gets it in English, though her browser asks for Indonesian. What's going on?",
          options: [
            "The CDN is in another country and answers in the language there",
            "The CDN gives her the copy it kept for somebody else",
            "Her browser forgets the header when a CDN is in between",
          ],
          answer: 1,
          why: "To the CDN it's one address, so one page. The answer has to say what it depends on, with Vary: Accept-Language. Then the CDN keeps a copy per language",
        },
        {
          kind: "sort",
          title: "Who may keep it",
          question: "Where may a copy of each of these live?",
          groups: ["At the CDN", "Their browser", "Nowhere"],
          items: [
            {
              text: "The photo of the lemon cake",
              group: 0,
              why: "It's the same picture for the whole world",
            },
            {
              text: "Your last ten orders, which hardly ever change",
              group: 1,
              why: "How often it changes isn't the question. It's yours, and a stranger may never get it",
            },
            {
              text: "A page that shows your new password once",
              group: 2,
              why: "Every copy is one more place where somebody can find it",
            },
            {
              text: "The price list, which changes twice a day",
              group: 0,
              why: "It changes, but it's the same for everyone. Give it a few minutes and it's fine",
            },
            {
              text: "The shop's code, in a file called app.7c1e.js",
              group: 0,
              why: "Nothing in it is about you, and it never changes at this address",
            },
            {
              text: "The top of the page with your name and photo",
              group: 1,
              why: "It looks like a small thing, but the next visitor would be greeted as you",
            },
          ],
          hint: "Is it the same for a stranger? If it isn't, would you leave it lying around on your own laptop?",
        },
        {
          kind: "quiz",
          title: "A zero too few",
          question:
            "At nine, a cake goes online for 2 instead of 20. The page has s-maxage=86400, so the CDN keeps it for a day, and browsers don't keep it. You fix it on the server at ten past nine. What now?",
          options: [
            "Tell the CDN to drop its copy",
            "Wait, nobody can reach a copy that's out there",
            "Ask customers to empty their browser",
          ],
          answer: 0,
          why: "The CDN works for you, so you can tell it to throw something away (a purge). A browser you can't reach. That's why a long s-maxage is a smaller risk than a long max-age",
        },
      ],
    },
    {
      slug: "fetch",
      title: "Asking for data",
      summary: "Load data with fetch, and notice when it went wrong",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Status first, then the content",
          body: "`fetch` sends a request from your code and gives you a promise of the answer. It comes in two parts: first the status and the headers, then the content. `response.json()` waits for that and turns it into values. One surprise: a 404 is an answer too, so `fetch` is happy with it. Look at `response.ok`, which is only `true` for 200 to 299.",
          code: {
            lang: "js",
            src: 'const response = await fetch("/menu")\nconsole.log(response.status) // 200\nconsole.log(response.ok) // true\n\nconst menu = await response.json()\nconsole.log(menu[0].name) // Bread',
          },
        },
        {
          kind: "write",
          title: "Load the cakes",
          prompt:
            "The server answers `/cakes` with a list. Load it and put it in `cakes`",
          lang: "js",
          web: '$web.server().on("GET /cakes", $web.json([{ name: "Lemon", price: 20 }, { name: "Mango", price: 25 }]))',
          after:
            "for (const cake of cakes) {\n  console.log(cake.name, cake.price)\n}",
          solution:
            'const response = await fetch("/cakes")\nconst cakes = await response.json()',
          expected: "Lemon 20\nMango 25",
          cases: [
            {
              when: "there's only one cake left",
              web: '$web.server().on("GET /cakes", $web.json([{ name: "Carrot", price: 18 }]))',
              expected: "Carrot 18",
            },
          ],
          hints: [
            "Two things have to arrive: first the answer, then what's in it",
            "The reading step does both, and waits for each of them",
            "Await fetch with the address, keep the response, then put await response.json() in cakes",
          ],
        },
        {
          kind: "quiz",
          title: "Half a wait",
          question:
            "The server answers with a list of 3. What does this print?",
          code: {
            lang: "js",
            src: 'const response = await fetch("/cakes")\nconst cakes = response.json()\nconsole.log(cakes.length)',
          },
          options: ["3", "0", "undefined"],
          answer: 2,
          why: "The content is still on its way, so json() gives a promise too. A promise has no length",
        },
        {
          kind: "write",
          title: "The server is broken",
          prompt:
            "When something goes wrong, this server sends a page with a sad face instead of JSON. Then `load` stops with a strange error about a `<`. Write the check that's missing: for an answer that isn't okay, throw an error that says `Got` and the status",
          lang: "js",
          web: '$web.server().on("GET /cakes", { status: 500, body: "<h1>:(</h1>" }).on("GET /menu", $web.json(["Bread"]))',
          before:
            "async function load(path) {\n  const response = await fetch(path)",
          after:
            '  return await response.json()\n}\n\ntry {\n  console.log(await load("/cakes"))\n} catch (error) {\n  console.log("Sorry:", error.message)\n}',
          solution:
            "  if (!response.ok) throw new Error(`Got ${response.status}`)",
          expected: "Sorry: Got 500",
          cases: [
            {
              when: "the server is fine",
              after:
                '  return await response.json()\n}\n\nconsole.log(await load("/menu"))',
              expected: '["Bread"]',
            },
            {
              when: "the page doesn't exist",
              after:
                '  return await response.json()\n}\n\ntry {\n  console.log(await load("/pies"))\n} catch (error) {\n  console.log("Sorry:", error.message)\n}',
              expected: "Sorry: Got 404",
            },
          ],
          hints: [
            "fetch didn't fail here: the server answered. So the code has to look at what kind of answer it is",
            "The response has a field that's only true when it went well. And you know how to stop a function with an error",
            "If response.ok isn't true, throw a new Error with Got and response.status in its text",
          ],
        },
        {
          kind: "quiz",
          title: "In a tunnel",
          question:
            "Your page calls fetch, and at that moment the phone loses its connection. What happens?",
          options: [
            "You get a response, with ok set to false",
            "The promise fails, like after a throw",
            "It waits until the connection is back",
          ],
          answer: 1,
          why: "Nobody answered, so there's no response to look at. That's the one time fetch itself fails, and it needs a catch. An answer with a bad status needs a look at ok",
        },
        {
          kind: "write",
          title: "What the visitor reads",
          prompt:
            "Write the inside of `screen`. It loads a list and gives back what the page should say: how many cakes there are, `No such page` for a 404, and `Try again later` for any other trouble, also when nobody answers",
          lang: "js",
          web: '$web.server().on("GET /cakes", $web.json(["Lemon", "Mango", "Carrot"])).on("GET /pies", { status: 503, body: "Too busy" })',
          before: "async function screen(url) {",
          after:
            '}\n\nconsole.log(await screen("/cakes"))\nconsole.log(await screen("/old-cakes"))\nconsole.log(await screen("/pies"))\nconsole.log(await screen("https://down.example/cakes"))',
          solution:
            '  try {\n    const response = await fetch(url)\n    if (response.status === 404) return "No such page"\n    if (!response.ok) return "Try again later"\n    const cakes = await response.json()\n    return `${cakes.length} cakes`\n  } catch {\n    return "Try again later"\n  }',
          expected: "3 cakes\nNo such page\nTry again later\nTry again later",
          cases: [
            {
              when: "two cakes are left",
              web: '$web.server().on("GET /cakes", $web.json(["Lemon", "Mango"]))',
              after: '}\n\nconsole.log(await screen("/cakes"))',
              expected: "2 cakes",
            },
          ],
          hints: [
            "There are two ways to go wrong: an answer you don't like, and no answer",
            "No answer makes fetch fail, so the whole thing goes in a try. Inside it, look at the status before you read the content",
            "In the try: return for 404, return when the response isn't ok, then read the list and return its length with cakes. In the catch: return Try again later",
          ],
        },
      ],
    },
    {
      slug: "sending-data",
      title: "Sending data",
      summary: "Send JSON, and read what the server made of it",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Now you write the envelope",
          body: "To change something, you send a `POST` with the data in it. An object can't travel, only text can, so `JSON.stringify` writes it down. And the server has to know what kind of text it gets, so you put the note on the envelope yourself: `Content-Type`. The answer is often a `201`: made it, and here's what I made.",
          code: {
            lang: "js",
            src: 'const response = await fetch("/orders", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json",\n  },\n  body: JSON.stringify({ cake: "Lemon" }),\n})\nconst order = await response.json()\nconsole.log(order.id) // 71',
          },
        },
        {
          kind: "write",
          title: "Send a review",
          prompt:
            "Send `review` to `/reviews` as JSON, and keep the answer in `response`",
          lang: "js",
          web: `let id = 11
$web.server().on("POST /reviews", (request) => {
  if (!/^application\\/json/.test(request.headers.get("Content-Type"))) return $web.json({ error: "I only read application/json" }, 415)
  try {
    const { stars } = JSON.parse(request.body)
    return $web.json({ id: ++id, stars }, 201)
  } catch {
    return $web.json({ error: "This isn't JSON" }, 400)
  }
})`,
          before: 'const review = { cake: "Mango", stars: 5 }',
          after:
            "const saved = await response.json()\nconsole.log(response.status, saved)",
          solution:
            'const response = await fetch("/reviews", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(review),\n})',
          expected: '201 {"id":12,"stars":5}',
          cases: [
            {
              when: "it's a bad review",
              before: 'const review = { cake: "Carrot", stars: 1 }',
              expected: '201 {"id":12,"stars":1}',
            },
          ],
          hints: [
            "The server needs three things from you: that you want to change something, what kind of text it is, and the text",
            "They're the three fields of the second thing you give to fetch, like in the reading step",
            "Await fetch with /reviews and an object: method POST, headers with Content-Type application/json, and body JSON.stringify(review)",
          ],
        },
        {
          kind: "quiz",
          title: "Lost in the mail",
          question:
            'A teammate sends an order with body: order, without JSON.stringify. The order is { cake: "Lemon" }. What does the server get?',
          options: [
            '{"cake":"Lemon"}',
            "[object Object]",
            "Nothing, fetch refuses to send it",
          ],
          answer: 1,
          why: "fetch turns whatever you give it into text, and that's what an object looks like as text. There's no error on your side, only a server that answers 400",
        },
        {
          kind: "quiz",
          title: "The server says no",
          question:
            'A customer orders -1 cakes. The server answers 400 with { "error": "count has to be 1 or more" }. What should the page do?',
          options: [
            "Send the same order again after a second",
            "Say that the shop is down",
            "Show what's wrong with the order, and leave the form filled in",
          ],
          answer: 2,
          why: "A 4 at the start means: change the request. The same one gets the same answer. The content of a bad answer often says what to change, so read it",
        },
        {
          kind: "write",
          title: "Take it back",
          prompt:
            "Write the inside of `remove`. It asks the server to `DELETE` the review with that `id`, at an address like `/reviews/12`, and gives back `true` when that worked and `false` when it didn't. The answer is a 204: done, and nothing to read",
          lang: "js",
          web: '$web.server().on("DELETE /reviews/12", { status: 204 }).on("DELETE /reviews/13", { status: 403 })',
          before: "async function remove(id) {",
          after:
            "}\n\nconsole.log(await remove(12))\nconsole.log(await remove(13))",
          solution:
            '  const response = await fetch(`/reviews/${id}`, { method: "DELETE" })\n  return response.ok',
          expected: "true\nfalse",
          cases: [
            {
              when: "it's another review, and one that never existed",
              web: '$web.server().on("DELETE /reviews/40", { status: 204 })',
              after:
                "}\n\nconsole.log(await remove(40))\nconsole.log(await remove(99))",
              expected: "true\nfalse",
            },
          ],
          hints: [
            "It's a request like the others, only with another method, and there's nothing to send along",
            "The id is part of the address, so build it with a template. The answer has no content, so don't call json()",
            "Await fetch with the address and method DELETE, then return response.ok",
          ],
        },
      ],
    },
    {
      slug: "safe-to-repeat",
      title: "Safe to send again",
      summary: "Retry a payment without paying twice",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Did it arrive or not",
          body: "You press Pay, and the connection drops. Did the request get lost, or only the answer? You can't tell. Sending it again is fine when twice does the same as once. That's called idempotent. `GET`, `PUT` (put this in that place) and `DELETE` are meant to be. A `POST` isn't. The way out is a number of your own: same number, same order.",
          figure: "receipt",
          code: {
            lang: "text",
            src: "POST /payments HTTP/1.1\nIdempotency-Key: 7d3f-42a1\nContent-Type: application/json",
          },
        },
        {
          kind: "sort",
          title: "Do it twice",
          question:
            "Each of these gets sent twice by accident. Is it the same as once?",
          groups: ["Same as once", "One too many"],
          items: [
            {
              text: "Set my address to Jalan Melati 5",
              group: 0,
              why: "After the second time it's still Jalan Melati 5",
            },
            {
              text: "Post this comment",
              group: 1,
              why: "The second one doesn't know about the first, so there are two comments",
            },
            {
              text: "Delete photo 7",
              group: 0,
              why: "The second time you may get a 404, but photo 7 is gone either way. That's what counts",
            },
            {
              text: "Give this photo one more like",
              group: 1,
              why: "It says what to add, not what it should be. Two times adds two",
            },
            {
              text: "Mark message 12 as read",
              group: 0,
              why: "It was read after the first time, and it stays read",
            },
            {
              text: "Send me a code by text message",
              group: 1,
              why: "Nothing looks different on the site, but your phone buzzes twice",
            },
          ],
          hint: "Is anything different after the second time than it was after the first?",
        },
        {
          kind: "write",
          title: "The server remembers",
          prompt:
            "Write the inside of `pay`. The first time a `key` comes in, take the amount from `balance`, keep the new balance with `done.set(key, balance)`, and give it back. When the same key comes again, take nothing and give back what you kept: `done.has(key)` knows if it's there and `done.get(key)` finds it",
          lang: "js",
          before:
            "let balance = 100\nconst done = new Map()\n\nfunction pay(key, amount) {",
          after:
            '}\n\nconsole.log(pay("a1", 30))\nconsole.log(pay("a1", 30))\nconsole.log(pay("b2", 30))',
          solution:
            "  if (done.has(key)) return done.get(key)\n  balance = balance - amount\n  done.set(key, balance)\n  return balance",
          expected: "70\n70\n40",
          cases: [
            {
              when: "the first key comes back after another payment",
              after:
                '}\n\nconsole.log(pay("x", 10))\nconsole.log(pay("y", 20))\nconsole.log(pay("x", 10))\nconsole.log(balance)',
              expected: "90\n70\n90\n70",
            },
          ],
          hints: [
            "Before you take any money: have you seen this key?",
            "A key you know ends the function right away, with the answer from the first time and not with today's balance",
            "If done.has(key), return done.get(key). After that take the amount off, keep the balance under the key, and return it",
          ],
        },
        {
          kind: "write",
          title: "Try once more",
          prompt:
            "`send(amount, key)` sends the payment. Here the money gets taken, but the first answer gets lost, so `send` fails. Write the inside of `pay`: when sending fails, send it once more, and the customer still pays only once. `newKey()` makes a key",
          lang: "js",
          web: `let taken = 0, calls = 0
const seen = new Set()
$web.server().on("POST /payments", (request) => {
  const key = request.headers.get("Idempotency-Key")
  if (!/^k\\d+$/.test(key) || !seen.has(key)) taken += JSON.parse(request.body).amount
  seen.add(key)
  if (++calls === 1) throw new TypeError("Failed to fetch")
  return $web.json({ ok: true }, 201)
})`,
          before:
            'let last = 0\nconst newKey = () => `k${(last += 1)}`\n\nconst send = (amount, key) =>\n  fetch("/payments", {\n    method: "POST",\n    headers: {\n      "Content-Type": "application/json",\n      "Idempotency-Key": key,\n    },\n    body: JSON.stringify({ amount }),\n  })\n\nasync function pay(amount) {',
          after:
            "}\n\nconst response = await pay(30)\nconsole.log(response.status)",
          solution:
            "  const key = newKey()\n  try {\n    return await send(amount, key)\n  } catch {\n    return await send(amount, key)\n  }",
          sim: 'console.log("Money taken: " + taken)',
          expected: "201\nMoney taken: 30",
          cases: [
            {
              when: "nothing gets lost",
              web: `let taken = 0
$web.server().on("POST /payments", (request) => { taken += JSON.parse(request.body).amount; return $web.json({ ok: true }, 201) })`,
              expected: "201\nMoney taken: 30",
            },
          ],
          hints: [
            "To the server, a new key is a new payment. How many keys does one payment need?",
            "Make the key before the first try, and use that same one after a failure. And a promise that fails is only caught here when you wait for it here",
            "Put newKey() in a const, then in a try return await send with the amount and the key, and do exactly the same in the catch",
          ],
        },
        {
          kind: "essay",
          title: "Only the button",
          question:
            "A teammate says: I turn off the Pay button after the first press, so nobody can pay twice. Explain which double payments still happen, what the server has to do about it, and what the page has to send along for that.",
          points: [
            "A button can't help when the connection drops or the page is reloaded: the customer or the code sends it again without knowing if the first one arrived",
            "The server has to recognize a payment it already did and give back the first answer instead of taking the money again",
            "The page sends a key it makes once per payment and uses again for every retry of that payment",
          ],
          sample:
            "The button stops impatient fingers, but not a bad connection. If the money was taken and only the answer got lost, the customer sees an error, reloads the page and pays again. The page can't know what happened, only the server can. So for each payment we make one key and send it along, and a retry uses that same key. The server keeps the keys it has seen. When one comes back, it takes nothing and sends the same answer as the first time.",
        },
      ],
    },
    {
      slug: "other-sites",
      title: "Another site's data",
      summary: "Fix a CORS error in the right place",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "It arrives, but you may not read it",
          body: "A page on `app.example` can send a request to `api.example`, and it arrives. But the browser only lets that page read the answer when the answer says so, with `Access-Control-Allow-Origin`. That's CORS. It's there for the visitor: without it, any site you open could read your mail with your login. It isn't there for the server. Outside a browser, nobody checks it.",
          figure: "permission",
          code: {
            lang: "text",
            src: "GET /orders HTTP/1.1\nHost: api.example\nOrigin: https://app.example\n\nHTTP/1.1 200 OK\nAccess-Control-Allow-Origin: https://app.example",
          },
        },
        {
          kind: "write",
          title: "Let our app read it",
          prompt:
            "The page on https://app.example shows orders from https://api.example, and gets a CORS error. This is what the API answers. Write the missing line, so that page may read it and pages on other sites still can't",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: application/json",
          solution: "Access-Control-Allow-Origin: https://app.example",
          sim: `$web.server("${API}").on("GET /orders", { ...$web.answer(), body: "[1,2,3]" })
const ask = (site) => {
  const { blocked } = $web.browser().page(site).fetch("${API}/orders")
  console.log(site + (blocked ? " can't read it" : " reads 3 orders"))
}
ask("${APP}")
ask("https://evil.example")`,
          expected:
            "https://app.example reads 3 orders\nhttps://evil.example can't read it",
          hints: [
            "The browser waits for a word from the API about who may read this",
            "The answer in the reading step has the line you need. Its value is a site exactly as the browser writes it in Origin: with https://, and nothing after the name",
            "Write Access-Control-Allow-Origin, a colon, and https://app.example",
          ],
        },
        {
          kind: "quiz",
          title: "Where's the fix",
          question:
            "The page on app.example calls weather.example, a service of another company, and the console says: blocked by CORS policy. The service has no list for allowed sites. What does work?",
          options: [
            "Send Access-Control-Allow-Origin along with the request",
            "Let your own server fetch the weather, and ask your server",
            "Ask visitors to turn the check off in their browser",
          ],
          answer: 1,
          why: "Permission is in the answer, so only weather.example could give it. But your own server isn't a browser: it reads any answer it gets, and your page may ask your server",
        },
        {
          kind: "write",
          title: "Two friends",
          prompt:
            "Only one site fits in the header, but two of your apps need it. So the API looks at who's asking. Write the inside of `headersFor`: an `origin` from `friends` gets an object with the header `Access-Control-Allow-Origin` and that origin, every other one gets an empty object",
          lang: "js",
          before:
            'const friends = [\n  "https://app.example",\n  "https://admin.example",\n]\n\nfunction headersFor(origin) {',
          after:
            '}\n\nconsole.log(headersFor("https://admin.example"))\nconsole.log(headersFor("https://evil.example"))',
          solution:
            '  for (const friend of friends) {\n    if (friend === origin) return { "Access-Control-Allow-Origin": origin }\n  }\n  return {}',
          expected:
            '{"Access-Control-Allow-Origin":"https://admin.example"}\n{}',
          cases: [
            {
              when: "a stranger's address has a friend's name in it",
              after:
                '}\n\nconsole.log(headersFor("https://app.example.evil.example"))\nconsole.log(headersFor("https://evil-app.example"))\nconsole.log(headersFor("https://app.example"))',
              expected:
                '{}\n{}\n{"Access-Control-Allow-Origin":"https://app.example"}',
            },
            {
              when: "it comes over http",
              after: '}\n\nconsole.log(headersFor("http://app.example"))',
              expected: "{}",
            },
          ],
          hints: [
            "Which of your friends is exactly this one?",
            "Look through the list for one that's the same from the first letter to the last. A part of the name isn't enough, because anyone can buy a longer one",
            "Loop over friends. When one is === origin, return an object with the header. After the loop, return {}",
          ],
        },
        {
          kind: "quiz",
          title: "The error is gone",
          question:
            'A teammate found a trick online: fetch(url, { mode: "no-cors" }). The red error is gone. What does the page have now?',
          options: [
            "The data, because the check is off",
            "An answer that it can't look into",
            "The data, but a bit slower",
          ],
          answer: 1,
          why: 'It means: I know I may not read it, send it anyway. The status is 0 and the content is empty. It\'s useful for a "count this visit", never for loading data',
        },
        {
          kind: "quiz",
          title: "The competitor",
          question:
            "Your API only allows https://app.example to read the price list. A competitor writes a script on their own server that asks for it every hour. What happens?",
          options: [
            "They get the prices",
            "They get a CORS error",
            "They get a 403, because the Origin is wrong",
          ],
          answer: 0,
          why: "CORS is a rule browsers follow, to protect the person using them. A script reads whatever it gets. To keep somebody out, the server has to check who they are",
        },
      ],
    },
    {
      slug: "ask-first",
      title: "May I send this",
      summary: "Answer the question a browser asks before a DELETE",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A knock on the door",
          body: "Forms could always send simple things to another site, but never a `DELETE`, or a `POST` with JSON. So before a page sends one of those to another site, the browser knocks, with an `OPTIONS` request: may this site send that? It's called a preflight. Only after a yes does the real request leave. That's why you sometimes see a request twice under Network.",
          code: {
            lang: "text",
            src: "OPTIONS /reviews HTTP/1.1\nOrigin: https://app.example\nAccess-Control-Request-Method: PUT\n\nHTTP/1.1 204 No Content\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Methods: PUT",
          },
        },
        {
          kind: "sort",
          title: "Does it knock",
          question: "The page is on app.example. Does the browser ask first?",
          groups: ["Asks first", "Just sends it"],
          items: [
            {
              text: "It shows a photo from a CDN on another site",
              group: 1,
              why: "Pages have shown pictures from anywhere since the beginning",
            },
            {
              text: "It sends a POST with JSON to api.example",
              group: 0,
              why: "A form could never write application/json on its envelope",
            },
            {
              text: "It sends a DELETE to app.example",
              group: 1,
              why: "It's a DELETE, but to its own site. No other site is involved",
            },
            {
              text: "It loads a list from api.example with a plain GET",
              group: 1,
              why: "Any link could send this. Whether the page may read the answer is another question",
            },
            {
              text: "It loads a list from api.example, with an Authorization header",
              group: 0,
              why: "It's only a GET, but it carries a header that no form or link can add",
            },
          ],
          hint: "Is it to another site? And could a link or an old form have sent it too?",
        },
        {
          kind: "write",
          title: "May it delete",
          prompt:
            "The page on app.example wants to delete order 7 at the API. The browser knocked, and this is the API's answer. The order is still there. Write the line that's missing",
          lang: "http",
          web: "",
          before: `OPTIONS /orders/7 HTTP/1.1
Host: api.example
Origin: ${APP}
Access-Control-Request-Method: DELETE

HTTP/1.1 204 No Content
Access-Control-Allow-Origin: ${APP}`,
          solution: "Access-Control-Allow-Methods: DELETE",
          sim: `let there = true
const api = $web.server("${API}").on("OPTIONS /orders/7", $web.answer()).on("DELETE /orders/7", () => {
  there = false
  return { status: 204, headers: [["Access-Control-Allow-Origin", "${APP}"]] }
})
$web.browser().page("${APP}").fetch("${API}/orders/7", { method: "DELETE" })
console.log("The browser sent: " + api.log.map((line) => line.split(" ")[0]).join(", then "))
console.log("Order 7: " + (there ? "still there" : "gone"))`,
          expected: "The browser sent: OPTIONS, then DELETE\nOrder 7: gone",
          hints: [
            "The question names a site and a method. The answer only says something about the site",
            "In the reading step the answer has three lines, and here there are two",
            "Write Access-Control-Allow-Methods, a colon, and DELETE",
          ],
        },
        {
          kind: "write",
          title: "The whole answer",
          prompt:
            "Now a `POST` with JSON and a login. This time the browser asks about the headers. Write the API's whole answer, starting with its first line. `Access-Control-Allow-Headers` takes a list, with commas",
          lang: "http",
          web: "",
          before: `OPTIONS /orders HTTP/1.1
Host: api.example
Origin: ${APP}
Access-Control-Request-Method: POST
Access-Control-Request-Headers: authorization,content-type
`,
          solution: `HTTP/1.1 204 No Content
Access-Control-Allow-Origin: ${APP}
Access-Control-Allow-Headers: Authorization, Content-Type`,
          sim: `let orders = 0
const api = $web.server("${API}").on("OPTIONS /orders", $web.answer()).on("POST /orders", () => {
  orders++
  return { status: 201, headers: [["Access-Control-Allow-Origin", "${APP}"]] }
})
$web.browser().page("${APP}").fetch("${API}/orders", {
  method: "POST", body: "{}",
  headers: { "Content-Type": "application/json", Authorization: "Bearer x" },
})
console.log("The browser sent: " + api.log.map((line) => line.split(" ")[0]).join(", then "))
console.log("New orders: " + orders)`,
          expected: "The browser sent: OPTIONS, then POST\nNew orders: 1",
          hints: [
            "An answer needs a status line, and then a yes to everything that was asked",
            "The status is one that says it's fine, there's nothing to read. Then one line for the site, and one for both headers",
            "Start with HTTP/1.1 204 No Content. Then Access-Control-Allow-Origin with the site, and Access-Control-Allow-Headers with Authorization, Content-Type",
          ],
        },
        {
          kind: "quiz",
          title: "Twice as slow",
          question:
            "Your page asks an API on another site for JSON, with an Authorization header. Each call takes 400 ms, though a trip is only 200. What makes all calls after the first one quicker?",
          options: [
            "The API's yes says how long it's good, with Access-Control-Max-Age",
            "The page sends the OPTIONS request itself, a bit earlier",
            "The page leaves out the Origin header, so nothing gets checked",
          ],
          answer: 0,
          why: "Half of the time is the knock. With a max age the browser remembers the yes for a while and goes straight in. Another way is to put the API on the page's own site, like app.example/api. Then nobody knocks",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The slow shop",
      summary: "Make a shop quick in another country, without a wrong order",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "From Frankfurt to Jakarta",
          body: "Sari's cake shop did well. She moved to Jakarta and now sells there too, but her server is still in Frankfurt. There's a CDN in between, and nobody ever told it what it may keep. Customers say that pages crawl, and last week someone paid twice. Go through her answers one by one.",
        },
        {
          kind: "write",
          title: "The photos",
          prompt:
            "Every photo gets a new name when it changes, like `/lemon.4f2c.jpg`. Write the line, so the first customer in Jakarta gets it for the whole city, and nobody asks for it twice this year",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: image/jpeg",
          solution: "Cache-Control: public, max-age=31536000, immutable",
          sim: `${TOLD}$web.server().on("GET /lemon.4f2c.jpg", $web.answer())
const cdn = $web.cdn()
const ana = $web.browser({ cdn }), budi = $web.browser({ cdn })
ana.open("/lemon.4f2c.jpg")
$web.wait("1 minute")
console.log("Budi, a minute later: " + told[budi.open("/lemon.4f2c.jpg").from])
$web.wait("300 days")
console.log("Ana, ten months later: " + told[ana.open("/lemon.4f2c.jpg").from])`,
          expected:
            "Budi, a minute later: from Jakarta\nAna, ten months later: own copy, nothing sent",
          hints: [
            "What's at this address never changes, and it's the same for everyone",
            "One header can speak to the browser and to the CDN at once",
            "Cache-Control with a max-age of a year, which is 31536000 seconds",
          ],
        },
        {
          kind: "write",
          title: "The price list",
          prompt:
            "The price list is the same for everyone. A price may be one minute old, not more. The CDN should do the work, so Frankfurt gets one question a minute at most, and browsers have to ask the CDN each time",
          lang: "http",
          web: "",
          before:
            "HTTP/1.1 200 OK\nContent-Type: text/html\nLast-Modified: Mon, 02 Nov 2026 08:00:00 GMT",
          solution: "Cache-Control: s-maxage=60, max-age=0",
          sim: `let price = 20
const server = $web.server().on("GET /prices", () => ({ ...$web.answer(), headers: [...$web.answer().headers, ["ETag", '"p' + price + '"']], body: price }))
const cdn = $web.cdn()
const people = ["Ana", "Budi", "Citra"].map(() => $web.browser({ cdn }))
for (let i = 0; i < 5; i++) {
  for (const someone of people) someone.open("/prices")
  $web.wait("10 seconds")
}
console.log("Questions to Frankfurt in the first minute: " + server.log.length)
price = 15
$web.wait("11 seconds")
console.log("Ana sees: " + people[0].open("/prices").body)
console.log("She opens it again: " + (people[0].open("/prices").ms ? "asks the CDN" : "asks nobody"))`,
          expected:
            "Questions to Frankfurt in the first minute: 1\nAna sees: 15\nShe opens it again: asks the CDN",
          hints: [
            "The CDN and the browser need two different times",
            "One word is only for the CDN. For browsers, say that a copy is never good without asking",
            "Cache-Control with s-maxage=60 and max-age=0, and a comma between them",
          ],
        },
        {
          kind: "write",
          title: "My orders",
          prompt:
            "This page lists the orders of whoever is logged in. Last week a customer saw someone else's. Write the line, so that can't happen again, and pressing the link twice in the same minute doesn't go to Frankfurt twice",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: text/html",
          solution: "Cache-Control: private, max-age=60",
          sim: `const server = $web.server().on("GET /my-orders", (request) => ({ ...$web.answer(), body: "orders of " + request.headers.get("Cookie").split("=")[1] }))
const cdn = $web.cdn()
const ana = $web.browser({ cdn, cookie: "user=Ana" }), budi = $web.browser({ cdn, cookie: "user=Budi" })
ana.open("/my-orders")
$web.wait("50 seconds")
ana.open("/my-orders")
console.log("Ana pressed twice, questions to Frankfurt: " + server.log.length)
console.log("Budi sees: " + budi.open("/my-orders").body)`,
          expected:
            "Ana pressed twice, questions to Frankfurt: 1\nBudi sees: orders of Budi",
          hints: [
            "The CDN can't tell customers apart",
            "Say who may keep it, and for how long",
            "Cache-Control with private and a max-age of a minute",
          ],
        },
        {
          kind: "write",
          title: "The order that got lost",
          prompt:
            "Write the inside of `order`. It sends `cake` as JSON to `/orders`, with a header `Idempotency-Key`, because Sari's server knows those. When nobody answers, it tries once more. It gives back `Ordered`, or `Try again later` when the last answer isn't okay or doesn't come. `newKey()` makes a key",
          lang: "js",
          web: `let calls = 0
const made = new Map()
$web.server().on("POST /orders", (request) => {
  const key = request.headers.get("Idempotency-Key")
  if (!/^application\\/json/.test(request.headers.get("Content-Type"))) return { status: 415 }
  const cake = JSON.parse(request.body)
  if (typeof cake.name !== "string") return { status: 400 }
  if (!/^k\\d+$/.test(key)) made.set(Symbol(), cake.name)
  else made.set(key, cake.name)
  if (++calls === 1) throw new TypeError("Failed to fetch")
  return $web.json({ ok: true }, 201)
})`,
          before:
            "let last = 0\nconst newKey = () => `k${(last += 1)}`\n\nasync function order(cake) {",
          after: '}\n\nconsole.log(await order({ name: "Lemon" }))',
          solution:
            '  const key = newKey()\n  const send = () =>\n    fetch("/orders", {\n      method: "POST",\n      headers: {\n        "Content-Type": "application/json",\n        "Idempotency-Key": key,\n      },\n      body: JSON.stringify(cake),\n    })\n  try {\n    let response\n    try {\n      response = await send()\n    } catch {\n      response = await send()\n    }\n    return response.ok ? "Ordered" : "Try again later"\n  } catch {\n    return "Try again later"\n  }',
          sim: 'console.log("Cakes in the oven: " + [...made.values()].join())',
          expected: "Ordered\nCakes in the oven: Lemon",
          cases: [
            {
              when: "the server is broken",
              web: 'const made = new Map()\n$web.server().on("POST /orders", { status: 500 })',
              expected: "Try again later\nCakes in the oven:",
            },
            {
              when: "nobody answers, both times",
              web: "const made = new Map()\n$web.offline()",
              expected: "Try again later\nCakes in the oven:",
            },
            {
              when: "it works the first time",
              web: 'const made = new Map()\n$web.server().on("POST /orders", (request) => { made.set(request.headers.get("Idempotency-Key"), JSON.parse(request.body).name); return $web.json({}, 201) })',
              after: '}\n\nconsole.log(await order({ name: "Mango" }))',
              expected: "Ordered\nCakes in the oven: Mango",
            },
          ],
          hints: [
            "Two different things can go wrong: no answer, and a bad one. Only the first is worth sending again",
            "Make the key once, before the first try. Put the sending in a small function, so the second try is the same request",
            "Try to send, catch and send again with the same key. If that fails too, give back Try again later. When there's a response, look at ok",
          ],
        },
        {
          kind: "write",
          title: "The new app",
          prompt:
            "Sari's new app at https://app.sari.example sends orders to her server too, as JSON and with a key. The browser knocks first. Write the server's whole answer",
          lang: "http",
          web: "",
          before: `OPTIONS /orders HTTP/1.1
Host: shop.example
Origin: https://app.sari.example
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type,idempotency-key
`,
          solution: `HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.sari.example
Access-Control-Allow-Headers: Content-Type, Idempotency-Key`,
          sim: `const site = "https://app.sari.example"
let orders = 0
$web.server().on("OPTIONS /orders", $web.answer()).on("POST /orders", () => {
  orders++
  return { status: 201, headers: [["Access-Control-Allow-Origin", "*"]] }
})
const order = (from) =>
  $web.browser().page(from).fetch("https://shop.example/orders", {
    method: "POST", body: "{}",
    headers: { "Content-Type": "application/json", "Idempotency-Key": "k1" },
  })
order(site)
console.log("Orders from the app: " + orders)
orders = 0
order("https://evil.example")
console.log("Orders from another site: " + orders)`,
          expected: "Orders from the app: 1\nOrders from another site: 0",
          hints: [
            "Say yes to what was asked, to the one who asked",
            "A status line without content, a line for the site and a line for the headers",
            "204, then Access-Control-Allow-Origin with the app's address, then Access-Control-Allow-Headers with both headers",
          ],
        },
        {
          kind: "essay",
          title: "At noon",
          question:
            "At noon Sari changes the price of the lemon cake and its photo. She asks you: who still sees the old price, and for how long? Why does nobody get stuck with the old photo, though photos are kept for a year? And can a customer ever see somebody else's orders now? Answer her with what you just set up.",
          points: [
            "The price: at most a minute old for anyone, because the CDN keeps the list for 60 seconds and browsers always ask the CDN",
            "The photo: a changed photo has a new name, so the page asks for an address nobody has a copy of yet",
            "The orders: the page is private, so the CDN never keeps it, and only the customer's own browser does",
          ],
          sample:
            "After a minute nobody sees the old price. The CDN in Jakarta keeps the list for 60 seconds, and browsers ask it every time. The new photo has a new name. The price page points to that name, and nobody has a copy of it, so everyone downloads it once. The old one may lie around for a year, but no page asks for it. And orders are private now: the CDN isn't allowed to keep them, so it can't hand yours to someone else. Only your own browser has them, for a minute.",
        },
      ],
    },
  ],
})
