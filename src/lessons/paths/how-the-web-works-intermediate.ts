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

// Takes the money, and loses the answer to the very first request. Without a real key
// every request is a new payment.
const REAL_KEY = `const real = (key) => !!key && !/^(undefined|null|key)$|=>|function|object|native/.test(key)
`
const LOSSY = `${REAL_KEY}let taken = 0, calls = 0
const seen = new Set()
$web.server().on("POST /payments", (request) => {
  const key = request.headers.get("Idempotency-Key")
  if (!real(key) || !seen.has(key)) taken += JSON.parse(request.body).amount
  seen.add(key)
  if (++calls === 1) throw new TypeError("Failed to fetch")
  return $web.json({ ok: true }, 201)
})`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "make a site load quickly for people far away, and send data to an API so nothing gets lost or happens twice",
  needs: "JavaScript Intermediate",
  lessons: [
    {
      slug: "where-time-goes",
      title: "What makes a page slow",
      summary: "Tell apart a long distance, a slow server and a big file",
      blocks: [
        {
          kind: "read",
          title: "You wait for the trip, the server and the download",
          body: "Loading a file takes time in three places. First the trip: the request goes to the server and the answer comes back. Between Jakarta and Frankfurt that takes about 200 milliseconds (ms), however fast the server is. Then the server needs time to make the answer. And then all the bytes have to be downloaded.\n\nA first visit needs about three trips: one to connect, one to agree on a key for https, and one for the request itself.\n\nYour browser's developer tools draw this under Network. Below, every line is a file, and time goes from left to right. A `.` is waiting and a `=` is downloading. The two lower files start later, because the browser had to read the page first.",
          code: {
            lang: "text",
            src: "/          ....====\nstyle.css          ..=\ncake.jpg           ..========\n\n.  waiting for the first byte\n=  downloading",
          },
        },
        {
          kind: "quiz",
          title: "What a faster server saves",
          question:
            "The server of a shop is in Frankfurt, and its customers are in Jakarta. Every answer takes 210 ms: 200 ms for the trip and 10 ms for the server. The owner buys a server that's twice as fast. How much time does a customer save on each answer?",
          options: ["About 5 ms", "About 100 ms", "About 105 ms"],
          answer: 0,
          why: "A server that's twice as fast needs 5 ms and not 10, so an answer takes 205 ms. The trip still takes 200 ms, because the distance is the same. So measure first which part takes the most time, and only then pay for something",
        },
        {
          kind: "sort",
          title: "Find the slow part",
          question:
            "Six things are slow. What takes the most time in each of them?",
          groups: ["The trip", "The server", "Download"],
          items: [
            {
              text: "A 1 KB icon takes 220 ms in Sydney and 15 ms in Frankfurt, every time",
              group: 0,
              why: "The icon is tiny, and it's quick for someone who's close. Only the distance makes the difference",
            },
            {
              text: "A 12 MB photo appears at once on wifi, but slowly on a phone with a weak signal",
              group: 2,
              why: "The photo starts to appear just as quickly on both. After that, 12 MB has to come in, and a weak signal is slow",
            },
            {
              text: "A yearly report shows nothing for four seconds, even on a laptop in the same building",
              group: 1,
              why: "The distance is tiny, and nothing has come in yet. For four seconds, the report is still being calculated",
            },
            {
              text: "The first page of a new site is slow. The second, with just as many new files, isn't",
              group: 0,
              why: "Only a first visit has to connect and agree on a key. After that the connection stays open",
            },
            {
              text: "Search has become slower every month, since there are more products",
              group: 1,
              why: "The request and the answer are as short as before. But going through all those products takes more and more work",
            },
            {
              text: "On a train, half of a video plays, and then it stops to load more",
              group: 2,
              why: "The video already started, so the request was answered. But the rest of it doesn't come in fast enough",
            },
          ],
          hint: "What would help most here: being closer, doing less work, or sending fewer bytes?",
        },
        {
          kind: "quiz",
          title: "When the browser can ask for the font",
          question:
            "A page loads style.css, and only style.css says which font to load. All the files are tiny, a trip takes 200 ms, and the connection is already open. How long after you click can the browser ask for the font, at the earliest?",
          options: [
            "Right away, with the page",
            "After about 200 ms",
            "After about 400 ms",
          ],
          answer: 2,
          why: "The browser can only ask for a file when it knows about it. The page takes 200 ms, and then the browser reads that it needs style.css. That takes another 200 ms, and only then does it know about the font. If the page itself names the font too, the browser can ask for both files after 200 ms",
        },
        {
          kind: "quiz",
          title: "Make a big photo appear faster",
          question:
            "A photo in a shop is 4,000 pixels wide and 6 MB. On a phone it's shown only 400 pixels wide. Someone opens the shop on a phone for the first time. What makes this photo appear fastest?",
          options: [
            "A server closer to the phone",
            "A smaller version of the photo for phones",
            "A header that lets the browser keep the photo for a year",
          ],
          answer: 1,
          why: "Downloading 6 MB takes much longer than one trip, so the size is the problem. A photo of 400 pixels wide, or one for sharper screens, is only a small part of that. Keeping the photo helps on later visits, but this is the first. Newer image formats also make photos smaller, and text files can be compressed",
        },
      ],
    },
    {
      slug: "dont-ask-twice",
      title: "Let the browser keep a copy",
      summary: "Use Cache-Control to say how long a response may be used again",
      blocks: [
        {
          kind: "read",
          title: "max-age says how long a copy may be used",
          body: "A browser can keep a copy of a response and use it again. That's called caching. It doesn't have to send a request then, so the page appears right away.\n\nThe server decides how long that's allowed, with the header `Cache-Control`. `max-age=600` means that the copy may be used for 600 seconds, which is 10 minutes. During that time the browser doesn't ask the server anything.\n\nThat also means you can't take it back. When you change the page, people with a copy keep seeing the old one until their time is over. For things that nobody may keep, you write `no-store`.\n\nIn the drawing, the tag on the page says until when it may be used.",
          figure: "kept-page",
          code: {
            lang: "http",
            src: "HTTP/1.1 200 OK\nContent-Type: text/html\nCache-Control: max-age=600",
          },
        },
        {
          kind: "write",
          title: "Keep a logo for a year",
          prompt:
            "The logo is on every page of the shop, and the file never changes. Add the header that lets a browser use its copy for a year. A year is 31536000 seconds",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: image/png",
          solution: "Cache-Control: max-age=31536000",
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
            "The response has to say for how long the browser may use its copy",
            "The reading step does this for 600 seconds. A header has a name, a colon and a value",
            "Write Cache-Control, a colon, and max-age= with the number of seconds in a year",
          ],
        },
        {
          kind: "quiz",
          title: "A new logo at the same address",
          question:
            "A month later, the shop does get a new logo. The new file replaces the old one at /logo.png, which could be kept for a year. Ana visited the shop last week. Which logo does she see today?",
          options: [
            "The new one, because the server tells her browser about it",
            "The old one, because her browser doesn't ask for it again",
            "No logo, because the old file is gone",
          ],
          answer: 1,
          why: "Ana's browser has a copy that's good for almost another year, so it sends no request for /logo.png. The server can't reach that copy. That's why a file that may be kept for long should get a new address when it changes, like /logo-2.png. The page then asks for that address, and no browser has a copy of it",
        },
        {
          kind: "write",
          title: "Keep a price for five minutes",
          prompt:
            "Browsers could keep this page for a day. So when a price went from 20 to 15 at noon, some people still saw 20 hours later. Write a new header: a copy of the page may be used for five minutes, and not longer. During those five minutes, no request is needed",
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
            "It's the same header as for the logo, but with a much shorter time",
            "max-age counts in seconds. How many are there in five minutes?",
            "Write Cache-Control, a colon, and max-age= with 5 times 60 seconds",
          ],
        },
        {
          kind: "sort",
          title: "Choose how long a copy may be used",
          question: "How long may a browser use its copy of each of these?",
          groups: ["A year", "A minute", "Not at all"],
          items: [
            {
              text: "/app.3f9a1c.js, a file that gets another name whenever its code changes",
              group: 0,
              why: "The file at this address never changes, because new code gets a new address. So a copy never becomes wrong",
            },
            {
              text: "The front page of a news site",
              group: 1,
              why: "The page changes all day, but it's no problem when someone sees a headline a bit late",
            },
            {
              text: "A page with a code that you can use once to log in",
              group: 2,
              why: "You only need the code once. And on a shared computer, the next person could find the copy",
            },
            {
              text: "/logo.png, which a designer replaces now and then",
              group: 1,
              why: "It doesn't change often, but a new logo gets the same address. So old copies have to expire soon",
            },
            {
              text: "/fonts/kelas-v4.woff2, where v4 is the version of the font",
              group: 0,
              why: "The version is in the name, so the next version gets another address. The file at this one stays the same",
            },
            {
              text: "The number of cakes left, shown to everyone during a sale",
              group: 1,
              why: "The number changes fast, but thousands of people are looking. A slightly old number is better than a server that can't keep up",
            },
          ],
          hint: "Does the address change when the content changes? If it doesn't, what goes wrong when someone sees an old copy?",
        },
      ],
    },
    {
      slug: "has-it-changed",
      title: "Check if a copy is still right",
      summary:
        "Use an ETag, so a page is only downloaded again when it has changed",
      blocks: [
        {
          kind: "read",
          title: "An ETag is the name of a version",
          body: 'Some pages rarely change, but have to be right every time. For those, the server gives each version a name, in the header `ETag`. `Cache-Control: no-cache` lets the browser keep a copy, but it has to ask the server every time before it uses it.\n\nIt asks with `If-None-Match` and the name of its version, here `"v7"`. If that\'s still the newest version, the server answers with `304 Not Modified` and no content. The browser then shows its own copy. If the page has changed, the server sends the whole new page with a new `ETag`.\n\nSo you still wait for the trip, but not for the download. The code shows the first response, and then the next visit.',
          code: {
            lang: "http",
            src: 'HTTP/1.1 200 OK\nETag: "v7"\nCache-Control: no-cache\n\nthe next time:\n\nGET /menu HTTP/1.1\nIf-None-Match: "v7"\n\nHTTP/1.1 304 Not Modified\nETag: "v7"\nCache-Control: no-cache',
          },
        },
        {
          kind: "write",
          title: "Make the browser ask every time",
          prompt:
            "The menu is 40 KB and changes a few times a week. Nobody may see an old menu, not even for a minute. Add the missing header, so the browser keeps the page but asks the server every time before it shows it",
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
            "If a response doesn't say how long it may be used, the browser may guess. So this response has to say it",
            "Compare this with the first response in the reading step. Which of its headers is missing here?",
            "Write Cache-Control, a colon, and the value that means ask before you use it",
          ],
        },
        {
          kind: "quiz",
          title: "What is sent after the first visit",
          question:
            "Budi opens this menu ten times today. The page has an ETag and no-cache, and it doesn't change all day. What is sent after his first visit?",
          options: [
            "Nothing, because he has a copy",
            "The whole page, nine times, because no-cache means it isn't kept",
            "Nine short questions, and nine short answers without the page",
          ],
          answer: 2,
          why: "The name `no-cache` is confusing. The browser does keep a copy, but asks each time before it uses it. So there are nine requests, and the server answers each one with a 304 without content. Budi still waits for the trip every time, but he doesn't download the 40 KB again",
        },
        {
          kind: "write",
          title: "Ask if your copy is still right",
          prompt:
            'Now you write what the browser sends. It has a copy of the menu, and the `ETag` of that copy was `"8f2c"`. Add the header that lets the server send the page only when that version is no longer the newest',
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
            "The server can only compare versions when the request says which one you have",
            "In the reading step, the request of the next visit has a header for this. Its value is the name of the version, exactly as it came",
            "Write If-None-Match, a colon, and the name of your version with its quotes",
          ],
        },
        {
          kind: "write",
          title: "Leave no copy on a shared computer",
          prompt:
            "Someone looks at a test result from a hospital, on a computer in a library. The response had `Cache-Control: no-cache`, so a copy of the page stayed on that computer. Write a new `Cache-Control` header, so no copy is kept at all",
          lang: "http",
          web: "",
          before: 'HTTP/1.1 200 OK\nContent-Type: text/html\nETag: "r31"',
          solution: "Cache-Control: no-store",
          sim: `$web.server().on("GET /result", $web.answer())
const library = $web.browser()
console.log("The visitor sees the result: " + (library.open("/result").status === 200 ? "yes" : "no"))
console.log("Left behind on the computer: " + (library.keeps("/result") ? "a copy" : "nothing"))`,
          expected:
            "The visitor sees the result: yes\nLeft behind on the computer: nothing",
          hints: [
            "What does a browser do with a copy when the header says no-cache?",
            "no-cache only makes the browser ask before it uses the copy. The lesson about max-age also named a value for things that nobody may keep",
            "Write Cache-Control, a colon, and the value that starts with no- and says that nothing may be stored",
          ],
        },
      ],
    },
    {
      slug: "close-to-you",
      title: "Keep copies close to your visitors",
      summary: "Let a CDN share public pages, and keep private pages out of it",
      blocks: [
        {
          kind: "read",
          title: "A CDN shares one copy with many visitors",
          body: "A CDN (content delivery network) is a group of servers in many cities. They stand between your visitors and your own server, and can keep copies. The first visitor in Jakarta waits for the answer from Frankfurt. The CDN keeps it, and the next visitor gets that copy from nearby.\n\n`max-age` counts for browsers and for the CDN. `s-maxage` counts only for the CDN. So with the first header in the code, the CDN uses its copy for 600 seconds, and browsers ask the CDN every time.\n\nA CDN gives everybody the same copy. So a page that's made for one person needs `private`. Then only that person's browser may keep it. In the drawing, the small stand is the CDN.",
          figure: "stand",
          code: {
            lang: "http",
            src: "the CDN keeps it, browsers ask:\nCache-Control: s-maxage=600, max-age=0\n\nonly this visitor's browser:\nCache-Control: private, max-age=60",
          },
        },
        {
          kind: "write",
          title: "Let the CDN answer for ten minutes",
          prompt:
            "The menu is the same for everyone, and it may be ten minutes old. Write the header, so the CDN in Jakarta uses its copy for ten minutes, and browsers ask the CDN every time. Then Frankfurt gets at most one request in ten minutes",
          lang: "http",
          web: "",
          before:
            "HTTP/1.1 200 OK\nContent-Type: text/html\nLast-Modified: Mon, 02 Nov 2026 08:00:00 GMT",
          solution: "Cache-Control: s-maxage=600, max-age=0",
          sim: `${TOLD}const server = $web.server().on("GET /menu", $web.answer())
const cdn = $web.cdn()
const ana = $web.browser({ cdn }), budi = $web.browser({ cdn }), citra = $web.browser({ cdn })
const look = (who, someone) => {
  const { from, ms } = someone.open("/menu")
  console.log(who + ": " + told[from] + (ms ? ", " + ms + " ms" : ""))
}
look("Ana", ana)
look("Budi", budi)
$web.wait("9 minutes")
look("Ana again", ana)
$web.wait("2 minutes")
citra.open("/menu")
console.log("Questions to Frankfurt in 11 minutes: " + server.log.length)`,
          expected:
            "Ana: all the way from Frankfurt, 320 ms\nBudi: from Jakarta, 20 ms\nAna again: from Jakarta, 20 ms\nQuestions to Frankfurt in 11 minutes: 2",
          hints: [
            "Browsers and the CDN can both keep a copy, and here they need different times",
            "Give one time that only counts for the CDN, and a time for browsers that's over at once. If you leave out the one for browsers, they may guess",
            "In Cache-Control, give s-maxage the number of seconds in ten minutes. After a comma, max-age gets 0",
          ],
        },
        {
          kind: "write",
          title: "Keep a personal page out of the CDN",
          prompt:
            "This page starts with the name of the visitor. Write the header, so Ana's own browser may use its copy for five minutes, and the CDN doesn't keep the page at all",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: text/html",
          solution: "Cache-Control: private, max-age=300",
          sim: `$web.server().on("GET /me", (request) => ({ ...$web.answer(), body: "Hi " + request.headers.get("Cookie").split("=")[1] }))
const cdn = $web.cdn()
const ana = $web.browser({ cdn, cookie: "user=Ana" }), budi = $web.browser({ cdn, cookie: "user=Budi" })
const again = (when) => console.log("Ana, " + when + ": " + (ana.open("/me").from === "copy" ? "own copy" : "has to ask again"))
ana.open("/me")
console.log("On the stand: " + (cdn.has("/me") ? "Ana's page" : "nothing"))
console.log("Budi sees: " + budi.open("/me").body)
$web.wait("4 minutes")
again("after 4 minutes")
$web.wait("2 minutes")
again("after 6 minutes")`,
          expected:
            "On the stand: nothing\nBudi sees: Hi Budi\nAna, after 4 minutes: own copy\nAna, after 6 minutes: has to ask again",
          hints: [
            "The CDN doesn't know who it's giving a copy to. So may it keep a page with a name on it?",
            "The header needs two values with a comma between them: one says who may keep the page, and the other for how long",
            "In Cache-Control, write private, a comma, and max-age with the number of seconds in five minutes",
          ],
        },
        {
          kind: "quiz",
          title: "One address with two languages",
          question:
            "A page comes in Indonesian or in English, depending on the Accept-Language header, and both have the same address. Now the site uses a CDN, and Ana sometimes gets the page in English, although her browser asks for Indonesian. Why?",
          options: [
            "The CDN is in another country, and answers in the language of that country",
            "The CDN gives Ana the copy it kept for someone else",
            "Ana's browser doesn't send the header when there's a CDN",
          ],
          answer: 1,
          why: "The CDN looks at the address, and there it has one copy, in the language of whoever came first. The response has to say that it also depends on a header, with `Vary: Accept-Language`. On some CDNs you have to turn that on as well. A separate address for each language always works",
        },
        {
          kind: "sort",
          title: "Choose who may keep a copy",
          question: "Where may a copy of each of these be kept?",
          groups: ["At the CDN", "Their browser", "Nowhere"],
          items: [
            {
              text: "The photo of the lemon cake",
              group: 0,
              why: "The photo is the same for every visitor, so one copy can be shared",
            },
            {
              text: "Your last ten orders, which hardly ever change",
              group: 1,
              why: "The orders are yours, so a shared copy could end up with someone else. It doesn't matter that they rarely change",
            },
            {
              text: "A page that shows your new password one time",
              group: 2,
              why: "Every copy is another place where someone could find your password, and you don't need the page again",
            },
            {
              text: "The price list, which changes twice a day",
              group: 0,
              why: "The prices are the same for everyone, so a copy for a few minutes is fine. Often you have to turn this on for pages",
            },
            {
              text: "The shop's code, in a file called app.7c1e.js",
              group: 0,
              why: "The code is the same for every visitor, and the file at this address never changes",
            },
            {
              text: "The top of the page with your name and photo",
              group: 1,
              why: "It's only your name and photo, but with a shared copy, the next visitor would see them",
            },
          ],
          hint: "Is it the same for every visitor? If it isn't, is it a problem when a copy stays on your own laptop?",
        },
        {
          kind: "quiz",
          title: "Correct a wrong price in the CDN",
          question:
            "At 9:00, a cake goes online with a price of 2 instead of 20. The page has s-maxage=86400 and max-age=0, so the CDN may use its copy for a day, and browsers always ask the CDN. At 9:10 you correct the price on your server. What else do you have to do?",
          options: [
            "Tell the CDN to throw away its copy",
            "Wait for a day, because nobody can reach a copy that was already handed out",
            "Answer with a 404 for a minute, so everyone asks again",
          ],
          answer: 0,
          why: "The CDN still has the page with the price of 2, and may use it for a day. But the CDN works for you, so you can tell it to throw the copy away. That's called a purge. You can't do that with copies in people's browsers. So a long `s-maxage` is less of a risk than a long `max-age`",
        },
      ],
    },
    {
      slug: "fetch",
      title: "Load data with fetch",
      summary:
        "Ask a server for data from your code, and notice when something goes wrong",
      blocks: [
        {
          kind: "read",
          title: "fetch gives you the status first, then the content",
          body: "With `fetch`, your code sends a request itself. Servers often answer such a request with data in JSON. A server that gives data to code is called an API.\n\n`fetch(\"/menu\")` returns a promise, so you wait for it with `await`. What you get is the response, with its status and headers. The content may still be on its way. `response.json()` waits for that and turns the JSON into values. It returns a promise too, so it also needs `await`.\n\n`fetch` only fails when there's no response it can give you. A 404 or a 500 is a response as well, so your code just goes on. That's why you check `response.ok`. It's `true` only for a status from 200 to 299.",
          code: {
            lang: "js",
            src: 'const response = await fetch("/menu")\nconsole.log(response.status) // 200\nconsole.log(response.ok) // true\n\nconst menu = await response.json()\nconsole.log(menu[0].name) // Bread',
          },
        },
        {
          kind: "write",
          title: "Load a list of cakes",
          prompt:
            "The server answers a request for `/cakes` with a list in JSON. Load that list, and keep it in a const `cakes`. The code below prints every cake",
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
            "You have to wait for two things: first for the response, and then for its content",
            "The code in the reading step does both, with an await for each of them",
            "Await a fetch of the address, and keep the result in response. Then await response.json(), and keep that in cakes",
          ],
        },
        {
          kind: "quiz",
          title: "Forget to wait for the content",
          question:
            "The server answers with a list of 3 cakes. There's no await before response.json(). What does this code print?",
          code: {
            lang: "js",
            src: 'const response = await fetch("/cakes")\nconst cakes = response.json()\nconsole.log(cakes.length)',
          },
          options: ["3", "0", "undefined"],
          answer: 2,
          why: "`response.json()` returns a promise, because the content may still be on its way. Without `await`, `cakes` is that promise and not the list. A promise has no field `length`, so you get `undefined`. With `await response.json()` it would print 3",
        },
        {
          kind: "write",
          title: "Check if the response is okay",
          prompt:
            "When something goes wrong, this server answers with an HTML page and not with JSON. Then `load` stops with a confusing error about a `<`. Write the missing check: when the response isn't okay, throw an error with the text `Got` and the status, like `Got 500`",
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
              when: "the server works",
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
            "fetch didn't fail, because the server did answer. So your code has to look at what kind of response it got",
            "The response has a field that's true only when the request went well. When it isn't, stop the function with an error",
            "If response.ok is false, throw a new Error. Its text is Got, a space, and response.status",
          ],
        },
        {
          kind: "quiz",
          title: "Call fetch without a connection",
          question:
            "Your page calls fetch on a phone in airplane mode. What happens?",
          options: [
            "You get a response in which ok is false",
            "The promise fails, as if something threw an error",
            "It waits until airplane mode is turned off",
          ],
          answer: 1,
          why: "Without a connection no server answers, so there's no response and no `ok` to look at. The promise fails, and you handle that with `catch`. A server that doesn't react is another problem, because `fetch` has no time limit of its own. Give it `{ signal: AbortSignal.timeout(5000) }` as a second value, and it stops after 5 seconds",
        },
        {
          kind: "write",
          title: "Show a message for every outcome",
          prompt:
            "Write the inside of `screen`. It loads a list of cakes from `url` and gives back the text for the page. That's the number of cakes, like `3 cakes`, when all goes well. For a 404 it's `No such page`. For any other problem it's `Try again later`, also when no server answers",
          lang: "js",
          web: '$web.server().on("GET /cakes", $web.json(["Lemon", "Mango", "Carrot"])).on("GET /pies", $web.json({ error: "Too busy" }, 503))',
          before: "async function screen(url) {",
          after:
            '}\n\nconsole.log(await screen("/cakes"))\nconsole.log(await screen("/old-cakes"))\nconsole.log(await screen("/pies"))\nconsole.log(await screen("https://down.example/cakes"))',
          solution:
            '  try {\n    const response = await fetch(url)\n    if (response.status === 404) return "No such page"\n    if (!response.ok) return "Try again later"\n    const cakes = await response.json()\n    return `${cakes.length} cakes`\n  } catch {\n    return "Try again later"\n  }',
          expected: "3 cakes\nNo such page\nTry again later\nTry again later",
          cases: [
            {
              when: "there are two cakes",
              web: '$web.server().on("GET /cakes", $web.json(["Lemon", "Mango"]))',
              after: '}\n\nconsole.log(await screen("/cakes"))',
              expected: "2 cakes",
            },
          ],
          hints: [
            "Two kinds of things can go wrong: a response with a bad status, and no response at all",
            "Without a response, fetch fails, so put everything in a try. Inside it, check the status before you read the content",
            "In the try, first handle a 404, then any response that isn't ok, and then the list. In the catch, return the text for the other problems",
          ],
        },
      ],
    },
    {
      slug: "sending-data",
      title: "Send data with fetch",
      summary: "Send JSON to a server, and read what it answers",
      blocks: [
        {
          kind: "read",
          title: "A POST needs a method, a header and a body",
          body: "To send data, you give `fetch` a second value: an object with settings. In the code below it has three fields.\n\n`method` says what kind of request it is, here a `POST`. `headers` holds the headers you add. The server has to know what kind of content is coming, so you set `Content-Type` to `application/json`. `body` is the data itself. A request can only carry text or bytes, not an object. That's why `JSON.stringify` turns the object into text first.\n\nThe server often answers with status `201`, which means that something was created. The content usually shows what was made. Here it's the new order, with the `id` that the server gave it.",
          code: {
            lang: "js",
            src: 'const response = await fetch("/orders", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json",\n  },\n  body: JSON.stringify({ cake: "Lemon" }),\n})\nconst order = await response.json()\nconsole.log(order.id) // 71',
          },
        },
        {
          kind: "write",
          title: "Send a review as JSON",
          prompt:
            "Send the object `review` as JSON to `/reviews`, with a `POST`. Keep what comes back in a const `response`. The code below reads and prints it",
          lang: "js",
          web: `let id = 11
$web.server().on("POST /reviews", (request) => {
  if (!/^application\\/json/.test(request.headers.get("Content-Type"))) return $web.json({ error: "I only read application/json" }, 415)
  try {
    return $web.json({ id: ++id, ...JSON.parse(request.body) }, 201)
  } catch {
    return $web.json({ error: "This isn't JSON" }, 400)
  }
})`,
          before: 'const review = { cake: "Mango", stars: 5 }',
          after:
            "const saved = await response.json()\nconsole.log(response.status, saved)",
          solution:
            'const response = await fetch("/reviews", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(review),\n})',
          expected: '201 {"id":12,"cake":"Mango","stars":5}',
          cases: [
            {
              when: "the review has another cake and other stars",
              before: 'const review = { cake: "Carrot", stars: 1 }',
              expected: '201 {"id":12,"cake":"Carrot","stars":1}',
            },
          ],
          hints: [
            "The server needs to know three things: what kind of request it is, what kind of content you send, and the content itself",
            "Those are the three fields of the object in the reading step. Which of them change here?",
            "Await a fetch of /reviews with an object: the method POST, the Content-Type header for JSON, and a body with review turned into text",
          ],
        },
        {
          kind: "quiz",
          title: "Forget JSON.stringify",
          question:
            'A teammate sends an order with body: order, and forgets JSON.stringify. The order is { cake: "Lemon" }. What does the server receive?',
          options: [
            '{"cake":"Lemon"}',
            "[object Object]",
            "Nothing, because fetch refuses to send it",
          ],
          answer: 1,
          why: "A body has to be text or bytes, so `fetch` turns the object into text in JavaScript's standard way. For an ordinary object that's always `[object Object]`, and the cake is lost. There's no error in your own code. You only notice it because the server can't read this as JSON, and answers with a 400 for example",
        },
        {
          kind: "quiz",
          title: "Handle a 400 from the server",
          question:
            'A customer orders -1 cakes. The server answers with a 400 and { "error": "count has to be 1 or more" }. What should your page do?',
          options: [
            "Send the same order again after a second, because the server may be busy",
            "Say that something went wrong, and show an empty form",
            "Show what's wrong with the order, and keep the form filled in",
          ],
          answer: 2,
          why: "A 400 means that something is wrong with the request, so the same order will be refused again. The answer says what has to change, and only the customer can do that. Show it, and keep what they already filled in. Trying again later makes sense for other codes, like 503 (too busy) or 429 (too many requests)",
        },
        {
          kind: "write",
          title: "Delete a review",
          prompt:
            "Write the inside of `remove`. It sends a `DELETE` request for the review with this `id`, to an address like `/reviews/12`. It gives back `true` when that worked, and `false` when it didn't. When it works, the server answers with a 204, which means it's done and there's no content",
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
              when: "one review exists and another one never did",
              web: '$web.server().on("DELETE /reviews/40", { status: 204 })',
              after:
                "}\n\nconsole.log(await remove(40))\nconsole.log(await remove(99))",
              expected: "true\nfalse",
            },
          ],
          hints: [
            "You send this request the same way as a POST, but with another method. There's no data to send along",
            "The id is a part of the address, so use a template string. And a 204 has no content, so there's nothing for json() to read",
            "Await a fetch of the address with the method DELETE. Then return the field of the response that says if it went well",
          ],
        },
      ],
    },
    {
      slug: "safe-to-repeat",
      title: "Requests you can safely repeat",
      summary: "Send a payment again without paying twice",
      blocks: [
        {
          kind: "read",
          title: "A key makes a payment safe to repeat",
          body: "You press Pay, and the connection drops. Maybe the request never arrived. Or it did arrive and you paid, and only the answer was lost. Your browser can't tell which one it was.\n\nSending it again is safe when doing it twice has the same result as doing it once. That's called idempotent. `GET`, `DELETE` and `PUT` (replace what's at this address) are meant to work like that. A `POST` isn't, so it could take the money twice.\n\nThe solution is a key: a unique code that your code makes for each payment. It goes along in the header `Idempotency-Key`. When the server sees the same key again, it takes no money and sends the first answer again. In the drawing, that key is #7.",
          figure: "receipt",
          code: {
            lang: "http",
            src: "POST /payments HTTP/1.1\nIdempotency-Key: 7d3f-42a1\nContent-Type: application/json",
          },
        },
        {
          kind: "sort",
          title: "Which requests you can send twice",
          question:
            "Each of these requests is sent twice by accident. What's the result?",
          groups: ["Same as once", "One too many"],
          items: [
            {
              text: "Set my address to Jalan Melati 5",
              group: 0,
              why: "The second request sets the same address again, so in the end it's still Jalan Melati 5",
            },
            {
              text: "Post this comment",
              group: 1,
              why: "The server sees two separate comments, so the same text appears two times",
            },
            {
              text: "Delete photo 7",
              group: 0,
              why: "The second request may get a 404, because the photo is already gone. But the result on the site doesn't change anymore",
            },
            {
              text: "Give this photo one more like",
              group: 1,
              why: "This request adds a like, and doesn't say what the total should be. Two requests add two likes",
            },
            {
              text: "Mark message 12 as read",
              group: 0,
              why: "After the first request the message is marked as read. The second one changes nothing",
            },
            {
              text: "Send me a code by text message",
              group: 1,
              why: "Nothing changes on the site, but you do get a second message on your phone",
            },
          ],
          hint: "Does the second request still change something, or was everything already done after the first?",
        },
        {
          kind: "write",
          title: "Remember the payments that were done",
          prompt:
            "Write the inside of `pay`, as it runs on the server. For a new `key`, take `amount` off `balance`, keep the new balance with `done.set(key, balance)`, and return it. For a key that came before, take nothing and return what you kept for it. `done.has(key)` tells you if a key is there, and `done.get(key)` gives what was kept",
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
              when: "the first key comes again after another payment",
              after:
                '}\n\nconsole.log(pay("x", 10))\nconsole.log(pay("y", 20))\nconsole.log(pay("x", 10))\nconsole.log(balance)',
              expected: "90\n70\n90\n70",
            },
          ],
          hints: [
            "Before you take any money, you have to know if this key came before",
            "For a known key, the function has to end right away. Return the balance you kept for that key, because the balance of today may be lower",
            "First an if with done.has(key), which returns done.get(key). Below it, lower the balance, keep it under the key, and return it",
          ],
        },
        {
          kind: "write",
          title: "Send a payment again after a failure",
          prompt:
            "`send(amount, key)` sends a payment to the server. In this exercise the server takes the money, but its first answer gets lost, so `send` fails. Write the inside of `pay`: when `send` fails, send the same payment one more time, and return the response. The customer may pay only once. `crypto.randomUUID()` gives a new key that nobody else has",
          lang: "js",
          web: LOSSY,
          before:
            'const send = (amount, key) =>\n  fetch("/payments", {\n    method: "POST",\n    headers: {\n      "Content-Type": "application/json",\n      "Idempotency-Key": key,\n    },\n    body: JSON.stringify({ amount }),\n  })\n\nasync function pay(amount) {',
          after:
            "}\n\nconst response = await pay(30)\nconsole.log(response.status)",
          solution:
            "  const key = crypto.randomUUID()\n  try {\n    return await send(amount, key)\n  } catch {\n    return await send(amount, key)\n  }",
          sim: 'console.log("Money taken: " + taken)',
          expected: "201\nMoney taken: 30",
          cases: [
            {
              when: "the customer pays for two things",
              after:
                "}\n\nawait pay(30)\nconst response = await pay(30)\nconsole.log(response.status)",
              expected: "201\nMoney taken: 60",
            },
            {
              when: "two customers pay at the same moment",
              after:
                "}\n\nconst [response] = await Promise.all([pay(30), pay(30)])\nconsole.log(response.status)",
              expected: "201\nMoney taken: 60",
            },
          ],
          hints: [
            "The server sees a new key as a new payment. So how many keys do you need for one payment?",
            "Make the key before you send anything, and use it both times. And use return await inside the try, or the catch won't notice that send failed",
            "Keep the key in a const. In the try, return await send with the amount and the key. In the catch, do the same with the same key",
          ],
        },
        {
          kind: "essay",
          title: "Explain why turning off the button isn't enough",
          question:
            "A teammate says: I turn off the Pay button after the first press, so nobody can pay twice. Explain which double payments can still happen, what the server has to do to prevent them, and what the page has to send for that.",
          points: [
            "A button doesn't help when the connection drops or the page is loaded again. Then the customer or the code sends the payment again, without knowing if the first one arrived",
            "The server has to recognize a payment that was already done, and send the first answer again without taking money",
            "Every try of the same payment has to send the same key. So the key belongs to the order, and has to stay the same after the page is loaded again, for example because the server puts it in the page or the page stores it",
          ],
          sample:
            "Turning off the button stops people who press twice, but it doesn't help with a bad connection. Say the server took the money, and only its answer got lost. The customer sees an error, loads the page again, and pays a second time. The page can't know that the first payment worked, but the server can. So every order gets one key, and each try sends that same key. The key has to stay the same when the page is loaded again, so we keep it with the order and don't make a new one each time. The server remembers the keys it has seen. When a key comes again, it takes no money and sends the same answer as the first time.",
        },
      ],
    },
    {
      slug: "other-sites",
      title: "CORS: read data from another site",
      summary: "Find out what a CORS error means, and where you solve it",
      blocks: [
        {
          kind: "read",
          title: "The other server decides who may read its answer",
          body: "A page can send a request to another site, but the browser doesn't let it read the answer. Otherwise every site you open could read your mail, with your login. The other server can give permission. That's called CORS.\n\nIn the code, a page on `app.example` asks `api.example` for orders. The browser adds the `Origin` header, which says where the page comes from. In its answer, the server names the site that may read it, with `Access-Control-Allow-Origin`. If your site isn't in there, you get a CORS error, even though the request did arrive.\n\nOnly browsers check this, so CORS protects visitors and not the server. In the drawing, the big window is the browser, and the name on the board is the permission.",
          figure: "permission",
          code: {
            lang: "http",
            src: "GET /orders HTTP/1.1\nHost: api.example\nOrigin: https://app.example\n\nHTTP/1.1 200 OK\nAccess-Control-Allow-Origin: https://app.example",
          },
        },
        {
          kind: "write",
          title: "Give one site permission to read",
          prompt:
            "The page on https://app.example shows orders from https://api.example, but it gets a CORS error. Below is the answer of the API. Add the missing header, so this page may read the answer, and pages on other sites still can't",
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
            "The browser is looking for permission in the answer of the API. Who should get that permission?",
            "The answer in the reading step has this header. Its value is the site as the browser writes it in Origin: with https://, and without a slash at the end",
            "Write Access-Control-Allow-Origin, a colon, and the address of the site that shows the orders",
          ],
        },
        {
          kind: "quiz",
          title: "Use a service that gives no permission",
          question:
            "Your page on app.example calls weather.example, a service of another company. The console says: blocked by CORS policy. The service has no way to add sites that may read it. What works?",
          options: [
            "Send the header Access-Control-Allow-Origin along with your request",
            "Let your own server ask for the weather, and let your page ask your server",
            "Ask your visitors to turn off this check in their browser",
          ],
          answer: 1,
          why: "The permission has to be in the answer, and only weather.example can put it there. The same header in your request does nothing. But only browsers do this check. Your own server can read the answer of the service, and send the weather to your page",
        },
        {
          kind: "write",
          title: "Give permission to two of your own apps",
          prompt:
            "The header can name only one site, but two of your apps need permission. So the API looks at the `origin` of each request. Write the inside of `headersFor`. For an origin in `friends`, return an object with `Access-Control-Allow-Origin` and that origin. The object always has `Vary` with the value `Origin` too, also for other origins. That tells a cache that the answer is different for each origin",
          lang: "js",
          web: `const api = $web.server("${API}")
const askers = ["https://evil.example", "${APP}", "https://admin.example"]`,
          before:
            'const friends = [\n  "https://app.example",\n  "https://admin.example",\n]\n\nfunction headersFor(origin) {',
          after: "}",
          solution:
            '  for (const friend of friends) {\n    if (friend === origin) {\n      return { "Access-Control-Allow-Origin": origin, Vary: "Origin" }\n    }\n  }\n  return { Vary: "Origin" }',
          sim: `api.on("GET /orders", (request) => ({
  headers: { "Cache-Control": "max-age=60", ...headersFor(request.headers.get("Origin")) },
}))
const cdn = $web.cdn()
for (const site of askers) {
  const { blocked } = $web.browser({ cdn }).page(site).fetch("${API}/orders")
  console.log(site + (blocked ? " can't read it" : " reads it"))
}`,
          expected:
            "https://evil.example can't read it\nhttps://app.example reads it\nhttps://admin.example reads it",
          cases: [
            {
              when: "the address of a stranger has the name of a friend in it",
              web: `const api = $web.server("${API}")
const askers = ["https://app.example.evil.example", "https://evil-app.example", "http://app.example"]`,
              expected:
                "https://app.example.evil.example can't read it\nhttps://evil-app.example can't read it\nhttp://app.example can't read it",
            },
          ],
          hints: [
            "You have to find out if this origin is in the list",
            "Compare the whole address, from the first letter to the last. A part isn't enough, because anyone can buy a longer name with yours in it. In an object, a name with hyphens needs quotes",
            "Loop over friends. When a friend is exactly the origin, return an object with both headers. After the loop, return an object with only Vary",
          ],
        },
        {
          kind: "quiz",
          title: "What mode no-cors does",
          question:
            'A teammate found a trick online: fetch(url, { mode: "no-cors" }). The CORS error is gone. What does the page have now?',
          options: [
            "The data, because the check is turned off",
            "An answer that the page can't read",
            "The data, but it takes a bit longer",
          ],
          answer: 1,
          why: "With `no-cors` you tell the browser: send the request, I don't need to read the answer. So there's no error, but the status is 0 and the content is empty. That's enough to count a visit, for example, but it never gives you data",
        },
        {
          kind: "quiz",
          title: "Send a cookie to another site",
          question:
            'An API needs to know who\'s asking. So the page sends the cookie along, with fetch(url, { credentials: "include" }). The API answers with Access-Control-Allow-Origin: *. What happens?',
          options: [
            "The page may not read the answer, because with a login the site has to be named",
            "It works, because * means every site",
            "It works, but the browser doesn't send the cookie",
          ],
          answer: 0,
          why: "If `*` were enough here, every site you visit could read your data with your login. So browsers want the exact site in the answer, and also `Access-Control-Allow-Credentials: true`. Even then, a browser can refuse to send cookies to another site",
        },
        {
          kind: "quiz",
          title: "A script that asks for your prices",
          question:
            "Your API only gives https://app.example permission to read the price list. A competitor writes a script that asks for the list every hour, from their own server. What happens?",
          options: [
            "They get the prices",
            "They get a CORS error",
            "They get a 403, because the Origin is wrong",
          ],
          answer: 0,
          why: "CORS is a check in browsers, and it protects the people who use them. A script on a server isn't a browser, so it can read every answer it gets. If someone shouldn't see the prices, your API has to check who's asking, with a login for example, and refuse the others",
        },
      ],
    },
    {
      slug: "ask-first",
      title: "The preflight request",
      summary:
        "Answer the question that a browser asks before it sends a DELETE to another site",
      blocks: [
        {
          kind: "read",
          title: "The browser asks before it sends some requests",
          body: "Links and forms have always been able to send simple requests to another site. But a form can't send a `DELETE`, or a `POST` with JSON, so old servers may not expect those from other sites. That's why the browser first asks for permission, with a request of its own. It's called a preflight, and its method is `OPTIONS`.\n\nIn the code, the page wants to send a `PUT`, and the browser says so in `Access-Control-Request-Method`. The server answers with the site and the methods it allows, and a `204`, which means there's no content.\n\nOnly then does the browser send the real `PUT`. If the permission is missing, it's never sent. That's why you sometimes see two requests under Network for one `fetch`.",
          code: {
            lang: "http",
            src: "OPTIONS /reviews HTTP/1.1\nOrigin: https://app.example\nAccess-Control-Request-Method: PUT\n\nHTTP/1.1 204 No Content\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Methods: PUT",
          },
        },
        {
          kind: "sort",
          title: "When the browser sends a preflight",
          question:
            "Your page is on app.example. What does the browser do with each of these requests?",
          groups: ["Asks first", "Just sends it"],
          items: [
            {
              text: "The page shows a photo from a CDN on another site",
              group: 1,
              why: "Every page can show photos from other sites with an ordinary img tag, so no permission is needed",
            },
            {
              text: "The page sends a POST with JSON to api.app.example",
              group: 0,
              why: "The whole name has to be the same, so api.app.example counts as another site here. And a form can't send JSON",
            },
            {
              text: "The page sends a DELETE to app.example/orders/7",
              group: 1,
              why: "This goes to the site of the page itself, so no permission from another site is needed, whatever the method is",
            },
            {
              text: "The page loads a list from api.example with an ordinary GET",
              group: 1,
              why: "A link could send the same request. The browser only checks afterwards if the page may read the answer",
            },
            {
              text: "The page loads a list from api.example with a GET and an Authorization header",
              group: 0,
              why: "A link or a form can't add this header, so the other server has to allow it, even though it's a GET",
            },
          ],
          hint: "Does the request go to another site? And could an ordinary link or form have sent it as well?",
        },
        {
          kind: "write",
          title: "Allow PUT and DELETE",
          prompt:
            "A page on app.example wants to change orders with `PUT` and remove them with `DELETE`. The browser sends a preflight before each of them. Below is what the API answers, and now both are blocked. Add one header to the answer, so both methods are allowed",
          lang: "http",
          web: "",
          before: `OPTIONS /orders/7 HTTP/1.1
Host: api.example
Origin: ${APP}
Access-Control-Request-Method: DELETE

HTTP/1.1 204 No Content
Access-Control-Allow-Origin: ${APP}`,
          solution: "Access-Control-Allow-Methods: PUT, DELETE",
          sim: `const done = []
const act = (method) => () => {
  done.push(method)
  return { status: 204, headers: [["Access-Control-Allow-Origin", "${APP}"]] }
}
const api = $web.server("${API}").on("OPTIONS /orders/7", $web.answer()).on("PUT /orders/7", act("changed")).on("DELETE /orders/7", act("deleted"))
for (const method of ["PUT", "DELETE"]) $web.browser().page("${APP}").fetch("${API}/orders/7", { method })
console.log("The browser sent: " + api.log.map((line) => line.split(" ")[0]).join(", "))
console.log("Order 7: " + (done.join(", then ") || "nothing happened"))`,
          expected:
            "The browser sent: OPTIONS, PUT, OPTIONS, DELETE\nOrder 7: changed, then deleted",
          hints: [
            "The browser asks about a site and about a method. What does the answer already say, and what is missing?",
            "In the reading step, the answer has one more header than this one. Its value can be a list with commas",
            "Write Access-Control-Allow-Methods, a colon, and both methods with a comma between them",
          ],
        },
        {
          kind: "write",
          title: "Write a whole preflight answer",
          prompt:
            "Now the page sends a `POST` with JSON, and its login is in the header `Authorization`. The browser asks if it may send that header and `Content-Type`. Write the whole answer of the API, starting with the status line. `Access-Control-Allow-Headers` can hold a list of headers. A `POST` is always allowed, so you don't have to name the method",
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
            "An answer starts with a status line. After that, allow everything the browser asks about",
            "Use the status that means there's no content, like in the reading step. Then you need one header for the site, and one for the two headers it asks about",
            "The first line is HTTP/1.1 204 No Content. Then comes Access-Control-Allow-Origin with the site, and then Access-Control-Allow-Headers with both names and a comma",
          ],
        },
        {
          kind: "quiz",
          title: "Make the preflight cost less time",
          question:
            "Your page asks an API on another site for JSON, with an Authorization header. Each call takes 400 ms, although one trip takes only 200 ms. How can you make later calls to the same address faster?",
          options: [
            "The API says how long its permission counts, with Access-Control-Max-Age",
            "The page sends the OPTIONS request itself, a bit earlier",
            "The page leaves out the Origin header, so nothing is checked",
          ],
          answer: 0,
          why: "There are two trips: 200 ms for the preflight and 200 ms for the real request. With `Access-Control-Max-Age` the browser remembers the permission for a while, so later calls take only 200 ms. The answer to the real request still needs its own `Access-Control-Allow-Origin`. You can also put the API on the site of the page, like app.example/api. Then there's no preflight at all",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Make a shop fast in another country",
      summary:
        "Choose the right headers for each page, and send orders that are never made twice",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "What's wrong with Sari's shop",
          body: "Sari has moved to Jakarta and sells her cakes there now, but the server of her shop is still in Frankfurt. There's a CDN in Jakarta, but its settings are wrong. It keeps people's own orders for an hour, and it doesn't keep the photos at all.\n\nSo the pages are slow, and last week a customer saw someone else's orders. Another customer paid twice for one cake.\n\nYou're going to correct this. First you write the header for the photos, the price list and the page with orders. Then you write the code that sends an order, and let a new app use the server. At the end you explain to Sari what her customers see after a change.",
        },
        {
          kind: "write",
          title: "Keep the photos as long as possible",
          prompt:
            "When a photo changes, it gets a new name, like `/lemon.4f2c.jpg`. Write the header for a photo, so the CDN keeps a copy for everyone in Jakarta, and a browser that has the photo doesn't ask for it again for a year. A year is 31536000 seconds",
          lang: "http",
          web: "",
          before: "HTTP/1.1 200 OK\nContent-Type: image/jpeg",
          solution: "Cache-Control: max-age=31536000",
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
            "The photo at this address never changes, and it's the same for every visitor",
            "There's one value that counts for the browser and for the CDN at the same time",
            "Use Cache-Control with a max-age of a year in seconds",
          ],
        },
        {
          kind: "write",
          title: "Keep the price list for one minute",
          prompt:
            "The price list is the same for everyone, and a price may be one minute old at most. Write the header, so the CDN uses its copy for one minute, and browsers ask the CDN every time. Then Frankfurt gets at most one request a minute",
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
            "The CDN and the browsers need different times here",
            "One value counts only for the CDN. Browsers also need a value, one that makes their copy expire right away",
            "Use Cache-Control with an s-maxage of one minute, a comma, and a max-age of 0",
          ],
        },
        {
          kind: "write",
          title: "Keep someone's orders private",
          prompt:
            "This page shows the orders of the customer who's logged in. It's 60 KB and rarely changes, but it has to be right every time. Write the header, so only the customer's own browser keeps a copy, and asks the server every time before it uses that copy",
          lang: "http",
          web: "",
          before:
            "HTTP/1.1 200 OK\nContent-Type: text/html\nLast-Modified: Mon, 02 Nov 2026 08:00:00 GMT",
          solution: "Cache-Control: private, no-cache",
          sim: `const orders = { Ana: 1, Budi: 4 }
$web.server().on("GET /my-orders", (request) => {
  const who = request.headers.get("Cookie").split("=")[1]
  return { ...$web.answer(), headers: [...$web.answer().headers, ["ETag", '"' + who + orders[who] + '"']], body: who + ", " + orders[who], kb: 60 }
})
const cdn = $web.cdn()
const ana = $web.browser({ cdn, cookie: "user=Ana" })
const told = { copy: "asked nobody", guess: "maybe asked nobody", checked: "asked, 304, 0 KB", server: "asked, 200, 60 KB", cdn: "from the CDN" }
ana.open("/my-orders")
console.log("At the CDN: " + (cdn.has("/my-orders") ? "Ana's orders" : "nothing"))
console.log("Ana again: " + told[ana.open("/my-orders").from])
orders.Ana = 2
const { from, body } = ana.open("/my-orders")
console.log("After a new order: " + told[from] + ", " + body.split(", ")[1] + " orders")`,
          expected:
            "At the CDN: nothing\nAna again: asked, 304, 0 KB\nAfter a new order: asked, 200, 60 KB, 2 orders",
          hints: [
            "The header has to answer two questions: who may keep a copy, and may it be used without asking?",
            "One value keeps the page out of the CDN. The other one makes a browser ask first, like for the menu that may never be old",
            "Use Cache-Control with private, a comma, and no-cache",
          ],
        },
        {
          kind: "write",
          title: "Send an order that can't be made twice",
          prompt:
            "Write the inside of `order`. It sends `cake` as JSON to `/orders`, with a unique key in the header `Idempotency-Key`. When no answer comes, it sends the same order one more time. It gives back `Ordered` when the response is okay. When the response isn't okay, or no answer comes the second time either, it gives back `Try again later`",
          lang: "js",
          web: `${REAL_KEY}let calls = 0
const made = new Map()
$web.server().on("POST /orders", (request) => {
  const key = request.headers.get("Idempotency-Key")
  if (!/^application\\/json/.test(request.headers.get("Content-Type"))) return { status: 415 }
  const cake = JSON.parse(request.body)
  if (typeof cake.name !== "string") return { status: 400 }
  if (!real(key)) made.set(Symbol(), cake.name)
  else made.set(key, cake.name)
  if (++calls === 1) throw new TypeError("Failed to fetch")
  return $web.json({ ok: true }, 201)
})`,
          before: "async function order(cake) {",
          after: '}\n\nconsole.log(await order({ name: "Lemon" }))',
          solution:
            '  const key = crypto.randomUUID()\n  const send = () =>\n    fetch("/orders", {\n      method: "POST",\n      headers: {\n        "Content-Type": "application/json",\n        "Idempotency-Key": key,\n      },\n      body: JSON.stringify(cake),\n    })\n  try {\n    let response\n    try {\n      response = await send()\n    } catch {\n      response = await send()\n    }\n    return response.ok ? "Ordered" : "Try again later"\n  } catch {\n    return "Try again later"\n  }',
          sim: 'console.log("Cakes in the oven: " + [...made.values()].join())',
          expected: "Ordered\nCakes in the oven: Lemon",
          cases: [
            {
              when: "the server answers with an error",
              web: 'const made = new Map()\n$web.server().on("POST /orders", { status: 500 })',
              expected: "Try again later\nCakes in the oven:",
            },
            {
              when: "no answer comes, both times",
              web: "const made = new Map()\n$web.offline()",
              expected: "Try again later\nCakes in the oven:",
            },
            {
              when: "someone orders the same cake two times on purpose",
              after:
                '}\n\nconsole.log(await order({ name: "Lemon" }))\nconsole.log(await order({ name: "Lemon" }))',
              expected: "Ordered\nOrdered\nCakes in the oven: Lemon,Lemon",
            },
            {
              when: "the first try works",
              web: 'const made = new Map()\n$web.server().on("POST /orders", (request) => { made.set(request.headers.get("Idempotency-Key"), JSON.parse(request.body).name); return $web.json({}, 201) })',
              after: '}\n\nconsole.log(await order({ name: "Mango" }))',
              expected: "Ordered\nCakes in the oven: Mango",
            },
          ],
          hints: [
            "No answer and a bad answer are two different problems. For which of the two do you send the order again?",
            "Make the key once, before the first try. If you put the fetch in a small function, the second try sends exactly the same request",
            "Try to send, and send again in the catch. Put a second try around all of that, for when it fails twice. When you have a response, look at its ok",
          ],
        },
        {
          kind: "write",
          title: "Allow the new app to send orders",
          prompt:
            "Sari has a new app at https://app.sari.example. It sends orders to her server too, as JSON and with a key, so the browser sends a preflight first. Write the whole answer of the server, starting with the status line. Only this app may send orders",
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
            "Look at what the browser asks for, and allow exactly that for this site",
            "You need a status line for an answer without content, a header for the site, and a header for the two headers it asks about",
            "Start with a 204. Then name the app in Access-Control-Allow-Origin, and both headers in Access-Control-Allow-Headers",
          ],
        },
        {
          kind: "essay",
          title: "Explain what customers see after a change",
          question:
            "At noon, Sari changes the price of the lemon cake and its photo. She asks you three things. Who still sees the old price, and for how long? Why does nobody keep seeing the old photo, although photos are kept for a year? And can a customer still see someone else's orders? Answer her with the headers you just wrote.",
          points: [
            "The price: it's at most a minute old for anyone, because the CDN keeps the list for 60 seconds, and browsers always ask the CDN",
            "The photo: a changed photo has a new name, so the page asks for an address that nobody has a copy of yet",
            "The orders: the page is private, so the CDN never keeps it. Only the customer's own browser keeps a copy, and it asks the server before it uses it",
          ],
          sample:
            "The old price is gone after one minute at most. The CDN in Jakarta uses its copy of the list for 60 seconds, and browsers ask the CDN every time. The new photo has a new name, and the page uses that name. Nobody has a copy of it yet, so every browser asks for the new photo. The old one can stay in a browser for a year, but no page uses it anymore. And customers can't see each other's orders now. That page is private, so the CDN doesn't keep it and can't give it to someone else. Only the customer's own browser has a copy, and it asks the server every time before it shows that copy.",
        },
      ],
    },
  ],
})
