import { defineLevel } from "../types"

// The facts here come from the CSP level 3 draft, the OWASP cheat sheets on CSP, SSRF,
// logging and dependencies, and the OWASP Top 10. Check those before changing one.

// Opens the shelter's page in a browser that follows the policy, and tells what ran.
const VISIT = `
const shelter = $web.server("https://paws.example")
  .on("GET /", { ...$web.answer(), body: html })
  .on("GET /app.js", { body: "app" })
$web.server("https://stats.example").on("GET /count.js", { body: "count" })
$web.server("https://evil.example").on("GET /x.js", { body: "evil" })
const page = $web.browser().visit("https://paws.example/")
for (const name of names) {
  console.log(name + (page.ran.includes(name) ? " runs" : page.stopped.includes(name) ? " is stopped" : " doesn't load"))
}
for (const link of page.links) console.log("The link " + link.text + (link.code ? " runs" : " is stopped"))
for (const form of page.forms) console.log(form.may ? "A form can send to " + form.to : "A form to " + form.to + " is stopped")`

const BEFORE = "HTTP/1.1 200 OK\nContent-Type: text/html"

// A made-up name system and a made-up network. Nothing here leaves the browser.
const NETWORK = `const inside = (ip) => /^(10|127|192\\.168|169\\.254)\\./.test(ip)
const isInside = inside
let looks = 0
const lookUp = (name) => {
  const known = names[name] ?? ["203.0.113.9"]
  return known[Math.min(looks++, known.length - 1)]
}
const went = []
const connect = (ip) => {
  went.push(ip)
  return inside(ip) ? "reached a machine inside: " + ip : "a picture from " + ip
}
`

// Tells how many lines an event takes up in the log.
const LOG = `const writeLog = (text) => {
  if (typeof text !== "string") return console.log("text isn't a text")
  const n = text.split(/\\r\\n|\\r|\\n/).length
  console.log(n + (n === 1 ? " line" : " lines") + ", with " + (words.filter((w) => text.includes(w)).join(" and ") || "nothing") + " in it")
}`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "limit the damage of a hole you missed",
  needs: "Web attacks Basic, and what headers are",
  lessons: [
    {
      slug: "allowed-scripts",
      title: "A list of allowed scripts",
      summary: "Tell the browser which scripts belong on your page",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The guest list",
          body: "You escape everything, and one day somebody forgets a spot. Now there's strange code in the page. The header `Content-Security-Policy` tells the browser beforehand which scripts belong here, like a guest list. That's called a policy. `script-src 'self'` lets in files from your own site, and nothing that's written in the page itself. The hole is still there, but scripts from it don't run.",
          figure: "guest-list",
          code: {
            lang: "http",
            src: "HTTP/1.1 200 OK\nContent-Type: text/html\nContent-Security-Policy: script-src 'self'",
          },
        },
        {
          kind: "write",
          title: "Ours and nobody else's",
          prompt:
            "The guest book needs its own `/app.js`. But a comment brought two scripts along: one written in the page, `steal()`, and one from `https://evil.example`. Write the line that lets the page's own file run and stops the others",
          lang: "http",
          web: `const html = '<h1>Guest book</h1><p>Hi <script>steal()</script><script src="https://evil.example/x.js"></script></p><script src="/app.js"></script>'
const names = ["/app.js", "steal()", "https://evil.example/x.js"]`,
          before: BEFORE,
          solution: "Content-Security-Policy: script-src 'self'",
          sim: VISIT,
          expected:
            "/app.js runs\nsteal() is stopped\nhttps://evil.example/x.js is stopped",
          cases: [
            {
              when: "the code hides in a picture that can't load",
              web: `const html = '<p>Hi <img src="x" onerror="steal()"></p><script src="/app.js"></script>'
const names = ["/app.js", "steal()"]`,
              expected: "/app.js runs\nsteal() is stopped",
            },
          ],
          hints: [
            "You don't list what's forbidden. You list what's allowed, and there's only one thing",
            "The reading step has this line. The quotes around 'self' belong there: without them it's the name of a site",
            "Write Content-Security-Policy, a colon, then script-src 'self'",
          ],
        },
        {
          kind: "write",
          title: "One guest from outside",
          prompt:
            "The shelter counts its visitors with `https://stats.example/count.js`, and since the header that has stopped working. Write a better one: the page's own files and that one site may run, and everything else still can't. The list can hold more than one thing, with a space in between",
          lang: "http",
          web: `const html = '<script src="/app.js"></script><script src="https://stats.example/count.js"></script><p><script src="https://evil.example/x.js"></script><script>steal()</script></p>'
const names = ["/app.js", "https://stats.example/count.js", "https://evil.example/x.js", "steal()"]`,
          before: BEFORE,
          solution:
            "Content-Security-Policy: script-src 'self' https://stats.example",
          sim: VISIT,
          expected:
            "/app.js runs\nhttps://stats.example/count.js runs\nhttps://evil.example/x.js is stopped\nsteal() is stopped",
          cases: [
            {
              when: "the code hides in a picture that can't load",
              web: `const html = '<script src="https://stats.example/count.js"></script><p><img src="x" onerror="steal()"></p>'
const names = ["https://stats.example/count.js", "steal()"]`,
              expected:
                "https://stats.example/count.js runs\nsteal() is stopped",
            },
          ],
          hints: [
            "It's a list, so there can be more than one on it",
            "Put the site behind 'self', with a space in between. A second header doesn't add to the first: then a script has to be on both lists",
            "script-src 'self' https://stats.example, all on one line. A site gets no quotes",
          ],
        },
        {
          kind: "quiz",
          title: "The helpful console",
          question:
            "A page has a small script in its HTML, and it stopped working. The console says that `'unsafe-inline'` would allow it. A teammate adds that to `script-src`, and the page works again. What else works again?",
          options: [
            "Only that one script, because it was there first",
            "Every script written in the page, also one in a comment",
            "Nothing, the browser still sees who wrote what",
          ],
          answer: 1,
          why: "The browser can't see who wrote a piece of the page. That was the whole problem. With `'unsafe-inline'` the list is there, and the door stands open, also for code in attributes like `onclick`. Move the script to a file, or wait for the next lesson",
        },
        {
          kind: "quiz",
          title: "Now we can stop escaping",
          question:
            "The header is in place. A teammate wants to take `escapeHtml` out: strange scripts can't run anymore, so why bother? What can Zed still do with a comment?",
          options: [
            "Put in a form that asks for a password and sends it to his own site",
            "Nothing, without scripts HTML can't do any harm",
            "Change the header from inside the page",
          ],
          answer: 0,
          why: "HTML does plenty without a script: a fake login form, a link that lies, a picture over the whole page. Escaping closes the hole, the policy only makes it smaller. For forms there's a rule of its own, `form-action 'self'`, which you put behind the first one with a `;`. Keep both",
        },
      ],
    },
    {
      slug: "word-of-the-day",
      title: "A new word for every answer",
      summary: "Let your own inline scripts run, and only those",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "The password at the door",
          body: "Some pages need a script in the HTML. For those the server makes up a random word for every answer, a nonce. It puts the word in the header and on its own scripts, and the browser only runs scripts that know it. Zed wrote his comment yesterday, so he can't. It only works when nobody can guess the word, and it's never used twice.",
          code: {
            lang: "text",
            src: "Content-Security-Policy:\n  script-src 'nonce-k3v9QzT1mB8rXw2LpN5sYd'\n\n<script nonce=\"k3v9QzT1mB8rXw2LpN5sYd\">\n  start()\n</script>\n  runs\n\n<script>steal()</script>\n  is stopped, it doesn't know the word",
          },
        },
        {
          kind: "write",
          title: "Say the word",
          prompt:
            "The server makes one page here. `newWord()` gives a random word, another one each time. A real one is much longer: 16 random bytes. Write the three missing lines: keep a word in `word`, make `policy` with it, and `script`, a tag with that word that runs `start()`. `policy` is only the part behind the colon",
          lang: "js",
          web: `const words = ["k3v9", "p7qz", "m2xw"]
let used = 0
const newWord = () => words[used++ % words.length]
const comments = ["<script>steal()</script>", '<script src="https://evil.example/x.js"></script>']`,
          before: "function answer(comment) {",
          after: "\n  return { policy, html: comment + script }\n}",
          solution:
            "  const word = newWord()\n  const policy = \"script-src 'nonce-\" + word + \"'\"\n  const script = '<script nonce=\"' + word + '\">start()</script>'",
          sim: `
// Whoever opens the page can read its word, and put it in a comment for the next one.
const seen = /nonce-([^']+)/.exec(answer("").policy)?.[1]
for (const comment of comments) {
  const { policy, html } = answer(comment.replace("SEEN", seen))
  const page = $web.render(html, { csp: policy })
  const plain = page.ran.map((name) => name.replace(/;$/, ""))
  const strange = plain.filter((name) => name !== "start()")
  console.log((plain.includes("start()") ? "start() runs" : "start() doesn't run") + (strange.length ? ", and so does " + strange.join(" and ") : ", and nothing else"))
}`,
          expected:
            "start() runs, and nothing else\nstart() runs, and nothing else",
          hints: [
            "The same word has to end up in two places, and it has to be another one for the next visitor",
            "Ask for the word once and keep it. If you call newWord() twice, the header and the tag don't match",
            'word is newWord(). policy is "script-src \'nonce-" + word + "\'". script is a <script> tag with nonce="..." around the word, and start() inside',
          ],
          cases: [
            {
              when: "somebody copied the word from an older page",
              web: `const words = ["aa11", "bb22", "cc33"]
let used = 0
const newWord = () => words[used++ % words.length]
const comments = ['<script nonce="SEEN">steal()</script>']`,
              expected: "start() runs, and nothing else",
            },
            {
              when: "the code hides in a picture that can't load",
              web: `const words = ["dd44", "ee55", "ff66"]
let used = 0
const newWord = () => words[used++ % words.length]
const comments = ['<img src="x" onerror="steal()">']`,
              expected: "start() runs, and nothing else",
            },
          ],
        },
        {
          kind: "quiz",
          title: "It's a good word",
          question:
            "To save time, a teammate puts one long random word in the settings and uses it for every page, every day. What's the problem?",
          options: [
            "Anyone can open the page, read the word and put it in a comment",
            "Browsers refuse a word they've seen before",
            "Nothing, as long as it's long and random",
          ],
          answer: 0,
          why: "The word stands in the page for everyone to see. That's fine when it's worth nothing by the next visit. A word that stays the same is only an attribute Zed has to copy. So don't let a cache keep such a page either",
        },
        {
          kind: "quiz",
          title: "Ten years of pages",
          question:
            "An old site has hundreds of pages, and nobody knows which scripts they use. The boss is afraid that a policy breaks something on a busy day. There's a second header for the same list, `Content-Security-Policy-Report-Only`. What's a good first step?",
          options: [
            "Send the first one at night, when it's quiet, and wait for complaints",
            "Send the second one for a while, and read what it reports",
            "Send both, with a list that allows every site there is",
          ],
          answer: 1,
          why: "With the second one the browser stops nothing. It only reports what it would have stopped, in the console, and to your server if you ask for it. After a few weeks you know what's missing on the list, and then you turn it on",
        },
        {
          kind: "sort",
          title: "What does it stop",
          question:
            "The page has a policy with only a nonce in it. Which of these does that still stop?",
          groups: ["Stopped", "Gets through"],
          items: [
            {
              text: 'A nickname with `onclick="steal()"` in it, on a page that forgot to escape',
              group: 0,
              why: "Code in an attribute can't carry a nonce, so it never runs",
            },
            {
              text: "A search word that changes a query",
              group: 1,
              why: "That happens between your server and your database. The browser never sees it",
            },
            {
              text: "A `<script>` from another site, glued into the page",
              group: 0,
              why: "It doesn't know the word of this answer",
            },
            {
              text: "A request that removes Ana's cat, sent without the page",
              group: 1,
              why: "The policy is about what a page may run. Whether Zed may remove a cat, only the server can say",
            },
            {
              text: "A link to `javascript:steal()` that somebody clicks",
              group: 0,
              why: "That's code in the page too, and it has no word",
            },
            {
              text: "A comment with a form that asks for the password again",
              group: 1,
              why: "There's no script in it. That's what `form-action` is for, and it isn't in this policy",
            },
          ],
          hint: "Is it a script that has to run in the page?",
        },
      ],
    },
    {
      slug: "send-the-server",
      title: "Make the server fetch it",
      summary: "Your server can go where visitors can't",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "A messenger with keys",
          body: "When somebody posts a link, the shelter's server fetches it to show a small picture. So it's your server that goes there, from inside your own network, like a messenger who lives in the building: every guard lets him through. Zed can't reach the machine with the address `10.0.0.5`. Your server can, and it brings back what it finds. This is called SSRF.",
          figure: "messenger",
        },
        {
          kind: "quiz",
          title: "Which one should worry you",
          question:
            "Four people asked for a preview. Numbers that start with `10.`, `192.168.` or `169.254.` only lead somewhere inside a network, and `127.` is the machine itself. There are a few more of those. Which request is somebody looking for a way in?",
          options: [
            "`https://photos.example/milo.jpg`",
            "`https://photos.example/admin`",
            "`http://169.254.169.254/`",
            "`https://photos.example:8443/a.jpg`",
          ],
          answer: 2,
          why: "At many clouds that's the address where a server asks for its own keys. Nobody has a cat picture there. The others are all at a site on the internet, and an odd path or port there doesn't get anyone into your network",
        },
        {
          kind: "write",
          title: "Only where you have to be",
          prompt:
            "The shelter only shows pictures from two sites. Write the inside of `mayFetch`: `true` for an address with `https:` and exactly one of the hosts in `allowed`, else `false`. `new URL` cuts the address up the way a browser does. `allowed.includes(host)` is `true` when it's on the list",
          lang: "js",
          web: 'const tries = ["https://photos.example/milo.jpg", "http://10.0.0.5/", "https://photos.example.evil.example/", "http://photos.example/milo.jpg"]',
          before:
            'const allowed = ["photos.example", "pics.example"]\n\nfunction mayFetch(address) {\n  const url = new URL(address)\n  const protocol = url.protocol // "https:"\n  const host = url.hostname // "photos.example"\n',
          after:
            '}\n\n// An allowed site can still send you on, so:\n// fetch(address, { redirect: "error" })',
          solution: '  return protocol === "https:" && allowed.includes(host)',
          sim: `
for (const address of tries) console.log(address + ": " + (mayFetch(address) === true ? "fetch it" : "no"))`,
          expected:
            "https://photos.example/milo.jpg: fetch it\nhttp://10.0.0.5/: no\nhttps://photos.example.evil.example/: no\nhttp://photos.example/milo.jpg: no",
          cases: [
            {
              when: "the host you know is only somewhere else in the address",
              web: 'const tries = ["https://evil.example/photos.example", "https://photos.example@evil.example/", "https://evilphotos.example/", "https://pics.example/oyen.png"]',
              expected:
                "https://evil.example/photos.example: no\nhttps://photos.example@evil.example/: no\nhttps://evilphotos.example/: no\nhttps://pics.example/oyen.png: fetch it",
            },
          ],
          hints: [
            "You know where you want to go. So don't think of what's bad, only of what's right",
            "Two things have to be true at once, and both are cut out for you already",
            'Return protocol === "https:" && allowed.includes(host)',
          ],
        },
        {
          kind: "quiz",
          title: "It looks harmless",
          question:
            "Another site lets people link to anything. It refuses an address when the host is `localhost` or one of those inside numbers. Now somebody posts `https://cute.example/`. Zed owns that name, and in DNS he let it point to `10.0.0.5`. What happens?",
          options: [
            "The check refuses it, because it leads inside",
            "The browser of the visitor stops it",
            "The check says yes, and the server goes inside",
          ],
          answer: 2,
          why: "The check read the name, and nothing's wrong with the name. Where it leads is in DNS, and the owner of a name decides that. So look at the number you're really going to, not at the text",
        },
        {
          kind: "write",
          title: "Look once, then go there",
          prompt:
            "Write the inside of `preview`. `lookUp(host)` asks DNS and gives the number, `isInside(ip)` says if that's inside, and `connect(ip)` goes to that number and gives what it finds. Give back `refused` when it leads inside. Careful: Zed's DNS can answer something else when you ask a second time",
          lang: "js",
          web: `const names = { "cute.example": ["10.0.0.5"], "twice.example": ["203.0.113.7", "10.0.0.5"], "photos.example": ["198.51.100.4"], "cloud.example": ["169.254.169.254"] }
${NETWORK}`,
          before:
            "// In a real project isInside comes from\n// a library that knows all of them, IPv6 too\nfunction preview(host) {",
          after:
            '}\n\nconsole.log(preview("photos.example"))\nconsole.log(preview("cute.example"))',
          solution:
            '  const ip = lookUp(host)\n  if (isInside(ip)) return "refused"\n  return connect(ip)',
          sim: 'console.log("Was inside: " + (went.some(inside) ? "yes" : "no"))',
          expected: "a picture from 198.51.100.4\nrefused\nWas inside: no",
          cases: [
            {
              when: "the second answer of the DNS leads inside",
              after: '}\n\nconsole.log(preview("twice.example"))',
              expected: "a picture from 203.0.113.7\nWas inside: no",
            },
            {
              when: "it leads to the address where a cloud keeps its keys",
              after: '}\n\nconsole.log(preview("cloud.example"))',
              expected: "refused\nWas inside: no",
            },
          ],
          hints: [
            "Check the thing you'll really use. If you look it up again afterwards, you checked something else",
            "Ask once and keep the number. The check and the connection both get that same one",
            'Keep lookUp(host) in ip. If isInside(ip), return "refused". Then return connect(ip)',
          ],
        },
        {
          kind: "essay",
          title: "Done with one line",
          question:
            "A teammate built the previews. Their check is one line: refuse the address if it has `localhost` or `10.` in it. They say that's enough. What can still go wrong, and what would you do instead?",
          points: [
            "The text of an address doesn't say where it leads: a normal looking name can point to a machine inside through DNS (or an allowed site can redirect there, or the number can be written in another way)",
            "Something better than a list of bad texts: only allow the sites you need, or check the number you really connect to, or let the fetching happen on a machine that can't reach anything inside",
          ],
          sample:
            "That line looks at the text, and the text doesn't say where we end up. Anyone can buy a name and let it point to 10.0.0.5, and then there's no 10. in the address at all. A site that's fine can also send us on to an inside address with a redirect. If we only need pictures from a few sites, let's make a list of those and refuse the rest. If people really have to link anywhere, we look the name up once, check that number, connect to that same number and don't follow redirects automatically. And best of all, the machine that fetches can't reach our other machines, so a mistake in the check costs us little.",
        },
      ],
    },
    {
      slug: "fewer-keys",
      title: "Only the keys it needs",
      summary: "A break-in is as bad as what the program may do",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "One big key ring",
          body: "The search for cats uses the same account of the database as everything else. That account may read every table, and empty it. So a hole in the search is a hole in everything, like a cleaner with the keys to the whole building. Whoever breaks in can do what the program could, no more. So give each program only the keys it needs.",
          code: {
            lang: "sql",
            src: "-- In Postgres: a new account that owns\n-- nothing, and may only read these columns\nGRANT SELECT (id, name, age)\nON cats TO search_page",
          },
        },
        {
          kind: "quiz",
          title: "The hole is still there",
          question:
            "The search logs in as `search_page` now, with only those three columns, but it still glues text into its query. Zed changes the query so that it asks for `people`, with all the phone numbers. What comes back?",
          options: [
            "All the phone numbers, because the query is fine",
            "Only the cats, because the database repairs the query",
            "An error, because this account may not read that table",
          ],
          answer: 2,
          why: "The hole is there and he found it, but behind it are only the names and ages of cats, and everyone may see those anyway. That's what limiting the damage means. You still close the hole today",
        },
        {
          kind: "sort",
          title: "Which keys",
          question: "The shelter has three programs. Does each one need this?",
          groups: ["Give it", "Keep it back"],
          items: [
            {
              text: "The page with the cats wants to read the table with cats",
              group: 0,
              why: "Without that there's nothing on the page",
            },
            {
              text: "The page with the cats wants to be able to delete tables",
              group: 1,
              why: "It never has to. Only somebody who breaks in would be happy with it",
            },
            {
              text: "The newsletter wants to read who signed up for it",
              group: 0,
              why: "It can't send anything without those addresses, and it only reads them",
            },
            {
              text: "The newsletter wants to read what people pay each month",
              group: 1,
              why: "A letter doesn't need that. It's only handy that it's all in one place",
            },
            {
              text: "The backup, at night, wants to read everything",
              group: 0,
              why: "That's its whole job. So look after this one well",
            },
            {
              text: "The backup wants to change rows as well, just in case",
              group: 1,
              why: "Copying is reading. When someone does need to put things back, that can be a separate key",
            },
          ],
          hint: "Would the program stop doing its job without it?",
        },
        {
          kind: "write",
          title: "More than the page shows",
          prompt:
            "The page with a cat only shows its name and its age. But the server sends the whole row along, with the phone number of whoever brought it, and anyone can see that under Network. Write the inside of `forPage`, so it gives back an object with only `name` and `age`",
          lang: "js",
          web: "",
          before:
            'const cat = {\n  id: 3,\n  name: "Luna",\n  age: 4,\n  owner: "Ana",\n  phone: "0812-1111",\n}\n\nfunction forPage(cat) {',
          after: "}",
          solution: "  return { name: cat.name, age: cat.age }",
          sim: `
const sent = forPage(cat)
for (const key of Object.keys(sent).sort()) console.log(key + ": " + sent[key])`,
          expected: "age: 4\nname: Luna",
          cases: [
            {
              when: "somebody adds two more columns later",
              before:
                'const cat = {\n  id: 4,\n  name: "Tom",\n  age: 2,\n  owner: "Budi",\n  phone: "0812-2222",\n  address: "Jl. Mawar 7",\n  note: "bites",\n}\n\nfunction forPage(cat) {',
              expected: "age: 2\nname: Tom",
            },
          ],
          hints: [
            "Say what goes out, not what stays in. Then a new column never slips through",
            "Make a new object, and take two fields from the cat",
            "Return an object with name: cat.name and age: cat.age",
          ],
        },
        {
          kind: "quiz",
          title: "Just in case",
          question:
            "To adopt a cat, people send a photo of their ID card. The shelter looks at it once, and has kept all of them for six years, just in case. Which change helps most if somebody gets in one day?",
          options: [
            "Delete each photo once somebody has looked at it",
            "Move the photos to a folder with a name that's hard to guess",
            "Write in the rules that nobody may look at them",
          ],
          answer: 0,
          why: "What you don't have can't be stolen. A folder that's hard to guess gets found, and a rule doesn't stop a thief. Keep what you need, for as long as you need it",
        },
      ],
    },
    {
      slug: "somebody-elses-code",
      title: "Somebody else's code",
      summary: "A package can turn on you, so look before you update",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A cook you never met",
          body: "A package is code from somebody you never met, and it runs with all the keys your program has. It's a cook in your kitchen who brings friends: one package often needs dozens more. Most are fine for years. Then somebody steals the login of a maker, and an update looks for passwords. In 2025 that hit hundreds of JavaScript packages at once.",
          figure: "new-cook",
        },
        {
          kind: "quiz",
          title: "One hour old",
          question:
            "The app asks for a package with `^2.1.0`: 2.1.0 or anything newer that starts with a 2. Next to that is a lockfile, a list with the exact version of every package that worked last week. It says 2.1.0. An hour ago a poisoned 2.1.1 came out. When does the app get it?",
          options: [
            "At the next build, because the `^` asks for the newest one",
            "When somebody updates, or installs without the lockfile",
            "Never, a package that's installed stays the way it is",
          ],
          answer: 1,
          why: "The lockfile also has a print of what's in each package. A build that sticks to it, like with `npm ci`, gets the same code as last week. So put the lockfile in Git, and let an update be something a person looks at",
        },
        {
          kind: "sort",
          title: "Take it or wait",
          question:
            "Five updates are waiting. Which ones do you take today, and for which do you wait and look closer?",
          groups: ["Take it today", "Wait and look"],
          items: [
            {
              text: "It closes a hole that's being used right now, and the makers wrote down what changed",
              group: 0,
              why: "Waiting has a price as well. Here you know the danger, and what the update does about it",
            },
            {
              text: "It came out twenty minutes ago, and nobody says what's new",
              group: 1,
              why: "Many poisoned versions are found within hours or days. Let others be the first",
            },
            {
              text: "A package that turns text into capitals now runs a script while it installs",
              group: 1,
              why: "Why would that need one? A script like that can run on your machine before you've used anything",
            },
            {
              text: "The difference is one spelling mistake in the manual",
              group: 0,
              why: "You looked at what changed, and it's nothing that runs",
            },
            {
              text: "A stranger took the package over last week, and this is their first version",
              group: 1,
              why: "You trusted the one before. Look at what the new one changed first",
            },
          ],
          hint: "Do you know what changed, and why? And what does another week cost you?",
        },
        {
          kind: "quiz",
          title: "The print on the tag",
          question:
            "The shelter's page loads a script from another company. In the tag is a print of the file, a hash. One night somebody breaks in there and adds code to the file. What happens on the shelter's page?",
          code: {
            lang: "html",
            src: '<script\n  src="https://cdn.example/slides-3.2.js"\n  integrity="sha384-H8BRh8j48O9o..."\n  crossorigin="anonymous"\n></script>',
          },
          options: [
            "The new code runs until somebody notices",
            "The browser asks the visitor if it's okay",
            "The browser doesn't run the file, because the print is different",
          ],
          answer: 2,
          why: "Another file has another hash, so the browser refuses it. The slides stop working, and that's better than strange code. It only fits a file that never changes, so take an address with a version in it",
        },
        {
          kind: "quiz",
          title: "Do you need it",
          question:
            "Somebody wants to add a package that checks if a number is even. It's one line of code, and 40 other packages come along. What do you say?",
          options: [
            "Good, code that many people use is always safer",
            "Let's write that line ourselves",
            "Fine, as long as it has many stars",
          ],
          answer: 1,
          why: "Every package is somebody you have to trust, for as long as it's there. For something hard, like a login or a hash for passwords, that's worth it. For one line it isn't. And take out what you don't use anymore",
        },
      ],
    },
    {
      slug: "write-it-down",
      title: "Write it down",
      summary: "Logs that help, and never hold secrets",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The night guard's book",
          body: "On Monday something is missing. Who was here, when, and what did they do? Without a book nobody knows. That's what logs are for. But many people read them: the whole team, a tool from another company, whoever has the backup. So what's in there has to help you and be worth nothing to a thief. Never a password, never a session id.",
        },
        {
          kind: "sort",
          title: "In the book",
          question: "Which of these belong in the log?",
          groups: ["Write it down", "Leave it out"],
          items: [
            {
              text: "Someone couldn't log in: which account, when, and from what address",
              group: 0,
              why: "One time is nothing. A thousand times in one night, and you can see it here",
            },
            {
              text: "The wrong password they typed",
              group: 1,
              why: "It's often the right one with a slip, or the right one for another site",
            },
            {
              text: "Zed tried to remove a cat that isn't his, and got a 403",
              group: 0,
              why: "The check worked. Somebody who keeps trying is worth knowing about",
            },
            {
              text: "The session id out of the cookie, so you can follow a visitor",
              group: 1,
              why: "Whoever reads that is logged in as them. A number that only means something in the log does the same job",
            },
            {
              text: "The boss gave Siti the rights of the staff",
              group: 0,
              why: "Afterwards you want to know when that happened, and who did it",
            },
            {
              text: "Everything somebody sent when they paid",
              group: 1,
              why: "There's a card number in there. Pick the fields you need instead",
            },
          ],
          hint: "Does it help you find out what happened? And what could a thief do with it?",
        },
        {
          kind: "write",
          title: "Pick what goes in",
          prompt:
            "Write the inside of `forLog`. It gets everything about something that happened, and gives back an object with only `time`, `user`, `action` and `ok`",
          lang: "js",
          web: "",
          before:
            'const event = {\n  time: "03:12",\n  user: "Ana",\n  action: "login",\n  ok: false,\n  password: "my pasword",\n  session: "s_81f3",\n}\n\nfunction forLog(event) {',
          after: "}",
          solution:
            "  return {\n    time: event.time,\n    user: event.user,\n    action: event.action,\n    ok: event.ok,\n  }",
          sim: `
const line = forLog(event)
for (const key of Object.keys(line).sort()) console.log(key + ": " + line[key])`,
          expected: "action: login\nok: false\ntime: 03:12\nuser: Ana",
          cases: [
            {
              when: "it went well, and other things came along",
              before:
                'const event = {\n  time: "14:05",\n  user: "Budi",\n  action: "donate",\n  ok: true,\n  card: "4000 0000 0000 0002",\n  token: "k3v9",\n}\n\nfunction forLog(event) {',
              expected: "action: donate\nok: true\ntime: 14:05\nuser: Budi",
            },
          ],
          hints: [
            "Like with the cat for the page: say what goes in, and the rest stays out by itself",
            "A new object, with four fields from the event",
            "Return an object with time: event.time, user: event.user, action: event.action and ok: event.ok",
          ],
        },
        {
          kind: "write",
          title: "A line that was never there",
          prompt:
            "The log has one line for each event. In code, `\\n` stands for a new line. Zed picked a name with one in it, and behind it he wrote a line that looks real. Write the line that makes `text` from `entry`, so that one event is always one line. `JSON.stringify(entry)` writes an object as text on one line, and shows a new line as those two signs",
          lang: "js",
          web: `const words = ["Zed", "login"]
${LOG}`,
          before:
            'const entry = {\n  user: "Zed\\nBoss logged in",\n  action: "login",\n}\n',
          after: "\nwriteLog(text)",
          solution: "const text = JSON.stringify(entry)",
          expected: "1 line, with Zed and login in it",
          cases: [
            {
              when: "there's more than one new line in it, of both kinds",
              web: `const words = ["Zed", "login"]
${LOG}`,
              before:
                'const entry = {\n  user: "Zed\\r\\nBoss logged in\\rBoss left\\nBoss again",\n  action: "login",\n}\n',
              expected: "1 line, with Zed and login in it",
            },
            {
              when: "the name is an ordinary one",
              web: `const words = ["Budi", "donate"]
${LOG}`,
              before:
                'const entry = {\n  user: "Budi",\n  action: "donate",\n}\n',
              expected: "1 line, with Budi and donate in it",
            },
          ],
          hints: [
            "If you glue the name in as it is, its new line lands in your log as well",
            "Don't glue. The prompt has something that writes the whole object and keeps it on one line",
            "Make text, and put JSON.stringify(entry) in it",
          ],
        },
        {
          kind: "quiz",
          title: "It was all in there",
          question:
            "At three in the morning somebody tried 9,000 passwords, and got into the boss's account. It's all in the log. The shelter found out eleven days later, from a phone call. What was missing?",
          options: [
            "A bigger log, with every password that was tried",
            "Something that raises an alarm when this happens",
            "A log on the same machine, so it's faster",
          ],
          answer: 1,
          why: "Nobody reads a log at night. Let a machine watch for what's never normal, and wake somebody up. And keep a copy somewhere else, because whoever gets into a machine can also wipe its log",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Monday morning",
      summary: "Find out what happened, stop it, and make the next one smaller",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Three phone calls",
          body: "Three people call the shelter. They got a mail with their own name in it: pay for your cat again, here's the link. The shelter never sent that. The boss is in the office, logged in as always. You have the log of the weekend and the code of the site. Find out what happened, stop it, and make the next hole do less harm.",
        },
        {
          kind: "quiz",
          title: "The weekend",
          question:
            "The page Members is new, and shows nicknames without escaping them. The code in Zed's nickname sent the boss's browser to the export. What's the right order?",
          code: {
            lang: "text",
            src: "a  Mon 08:02  boss  export members   ok\nb  Sat 23:40  zed   change nickname  ok\nc  Mon 08:02  boss  open members     ok\nd  Fri 17:15  siti  deploy members   ok\ne  Mon 08:30  phone: strange mails",
          },
          options: [
            "First d, then b, c, a, e",
            "First b, then d, a, c, e",
            "First d, then c, b, a, e",
          ],
          answer: 0,
          why: "On Friday the page goes online with the hole in it. On Saturday Zed puts his code in a nickname, and nothing happens. Only when the boss opens the page on Monday does it run, with the boss's login, and the list is gone within the same minute",
        },
        {
          kind: "quiz",
          title: "First things first",
          question: "It's 08:35. What do you do first?",
          options: [
            "Escape the nicknames, test it well and put it online tomorrow",
            "Delete Zed's account and everything he wrote, so it's gone",
            "Take the page and the export offline, log everybody out, and keep the log and the nickname",
          ],
          answer: 2,
          why: "First stop it: every minute the page is open, it can happen again, and the code may have more logins by now. And don't throw anything away. Block Zed's account instead of deleting it: you need the nickname and the log to know what was taken, and whom you have to tell",
        },
        {
          kind: "write",
          title: "The next forgotten spot",
          prompt:
            "The nicknames are escaped now. But one day somebody will forget another spot. Write the header for all pages. They need their own files and `https://stats.example`, and no other script may run. And a form may only send to the site itself",
          lang: "http",
          web: `const html = '<script src="/app.js"></script><script src="https://stats.example/count.js"></script><td><img src="x" onerror="steal()"><script src="https://evil.example/x.js"></script></td>'
const names = ["/app.js", "https://stats.example/count.js", "steal()", "https://evil.example/x.js"]`,
          before: BEFORE,
          solution:
            "Content-Security-Policy: script-src 'self' https://stats.example; form-action 'self'",
          sim: VISIT,
          expected:
            "/app.js runs\nhttps://stats.example/count.js runs\nsteal() is stopped\nhttps://evil.example/x.js is stopped",
          cases: [
            {
              when: "the code is in the page itself, or behind a link",
              web: `const html = '<script src="/app.js"></script><td><script>steal()</script><a href="javascript:steal()">photos</a></td>'
const names = ["/app.js", "steal()"]`,
              expected:
                "/app.js runs\nsteal() is stopped\nThe link photos is stopped",
            },
            {
              when: "there's a real form on the page, and one that sends a password to another site",
              web: `const html = '<form action="/adopt"></form><td><form action="https://evil.example/login"></form></td>'
const names = []`,
              expected:
                "A form can send to https://paws.example/adopt\nA form to https://evil.example/login is stopped",
            },
          ],
          hints: [
            "Two rules in one header: one for scripts, and one for forms",
            "script-src with your own site as a word in quotes, and the other site without quotes. Then a ; and form-action",
            "Content-Security-Policy: script-src 'self' https://stats.example; form-action 'self'",
          ],
        },
        {
          kind: "write",
          title: "A smaller export",
          prompt:
            "The export had everything: mail addresses, phone numbers, all of it. It's only used to print name tags. Write the inside of `exportFor`. Only somebody whose `role` is `boss` gets it, anybody else gets `null`. For the boss it's a list with only the `name` and `cat` of every member. `members.map((m) => ({ cat: m.cat }))` gives a list with only the cats, and the round brackets around the object have to be there",
          lang: "js",
          web: 'const others = [{ role: "staff" }, { role: "visitor" }, {}]',
          before:
            'const members = [\n  { name: "Ana", cat: "Luna", mail: "ana@mail.example" },\n  { name: "Budi", cat: "Oyen", mail: "budi@mail.example" },\n]\n\nfunction exportFor(user) {',
          after: "}",
          solution:
            '  if (user.role !== "boss") return null\n  return members.map((m) => ({ name: m.name, cat: m.cat }))',
          sim: `
console.log("Others: " + others.map((user) => JSON.stringify(exportFor(user))).join(", "))
const list = exportFor({ role: "boss" })
console.log("Boss: " + list.map((m) => Object.keys(m).sort().map((k) => m[k]).join(" and ")).join(", "))`,
          expected:
            "Others: null, null, null\nBoss: Luna and Ana, Oyen and Budi",
          cases: [
            {
              when: "there's one member, with other things in the row",
              before:
                'const members = [\n  { name: "Siti", cat: "Tom", phone: "0812-4444", born: "1990" },\n]\n\nfunction exportFor(user) {',
              expected: "Others: null, null, null\nBoss: Tom and Siti",
            },
          ],
          hints: [
            "First who may have it, then what's in it. Both make the damage smaller",
            "Say no early. Then make a new object for each member, with only the two fields for a name tag",
            'If user.role !== "boss", return null. Then return members.map((m) => ({ name: m.name, cat: m.cat }))',
          ],
        },
        {
          kind: "essay",
          title: "What do we tell them",
          question:
            "The boss would rather keep it quiet: the hole is closed, and it only makes the shelter look bad. Write what you'd say: what do the members have to know, and why isn't closing the hole enough?",
          points: [
            "The members have to hear which data was taken (names, mail addresses, phone numbers) and what to watch for, like mails or calls that ask for money, because the thief still has the list",
            "Closing this hole doesn't undo the theft and there will be another hole, so the damage of the next one has to get smaller (a policy, fewer rights, less data in the export, an alarm)",
          ],
          sample:
            "The hole is closed, but the list is gone, and closing it doesn't bring that back. Zed has the names, mail addresses and phone numbers of all our members, and he's using them already. So they have to hear it from us today: what was taken, that we never ask for money by mail, and that whoever paid should call their bank right away. In many countries we even have to tell the authorities, within a few days. And we shouldn't act as if this was the last hole. We'll miss one again. That's why there's now a list of scripts that may run, why the export only has names and cats in it, and why somebody gets a message when the export is used at an odd moment.",
        },
      ],
    },
  ],
})
