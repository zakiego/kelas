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
  goal: "limit the damage when an attacker finds a hole you missed",
  needs: "Web attacks Basic, and what headers are",
  lessons: [
    {
      slug: "allowed-scripts",
      title: "Decide which scripts may run",
      summary:
        "Use a Content Security Policy to stop scripts that don't belong on your page",
      blocks: [
        {
          kind: "read",
          title: "A policy tells the browser which scripts may run",
          body: "You escape every text from a visitor. But one day somebody forgets a place, and a stranger's script gets into the page.\n\nFor that day there's the header `Content-Security-Policy`, or CSP. With it, the server sends the browser a list of the scripts that may run on this page.\n\n`script-src 'self'` means: run script files from this site, and nothing else. A script that's written in the page itself isn't on the list either. So the hole is still there, but the script that came in through it doesn't run.\n\nIn the drawing, the page is a room and the browser stands at the door. The cook is the site's own `app.js`, the burglar is Zed's script, and the list is the policy.",
          figure: "guest-list",
          code: {
            lang: "http",
            src: "HTTP/1.1 200 OK\nContent-Type: text/html\nContent-Security-Policy: script-src 'self'",
          },
        },
        {
          kind: "write",
          title: "Allow only the site's own scripts",
          prompt:
            "The guest book needs its own file `/app.js`. But a comment brought two other scripts: `steal()`, which is written in the page, and a file from `https://evil.example`. Write the header line that lets the page's own file run and stops the other two",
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
            "You don't list what's forbidden. You list what may run, and here that's only one thing",
            "This line is in the reading step. The quotes around 'self' have to be there, because without them it's the name of a site",
            "Write Content-Security-Policy, a colon, then script-src 'self'",
          ],
        },
        {
          kind: "write",
          title: "Allow one other site",
          prompt:
            "The shelter counts its visitors with `https://stats.example/count.js`, and since the new header that has stopped working. Write a header that lets the page's own files and files from that one site run. Everything else still has to be stopped. The list can have more than one source, with a space between them",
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
            "The policy is a list, so it can have more than one thing on it",
            "Put the site behind 'self', with a space between them. A second header doesn't make the list longer, because then a script has to be allowed by both",
            "Write script-src 'self' https://stats.example on one line. The address of a site gets no quotes",
          ],
        },
        {
          kind: "quiz",
          title: "What 'unsafe-inline' allows",
          question:
            "A page has a small script in its HTML, and the policy stops it. The console says that `'unsafe-inline'` would allow it. A teammate adds that to `script-src`, and the page works again. What else can run now?",
          options: [
            "Only that one script, because it was there first",
            "Every script written in the page, also one in a comment",
            "Nothing else, because the browser sees who wrote each script",
          ],
          answer: 1,
          why: "The browser can't see who wrote a script in the page. So `'unsafe-inline'` allows all of them, also a script from a comment and code in an attribute like `onclick`. Then the policy hardly helps against XSS anymore. It's better to move the script to a file, or to use the nonce from the next lesson",
        },
        {
          kind: "quiz",
          title: "Is escaping still needed?",
          question:
            "The policy `script-src 'self'` is in place. A teammate wants to remove `escapeHtml`, because strange scripts can't run anymore. What could Zed still do with a comment then?",
          options: [
            "Put in a form that asks for a password and sends it to his own site",
            "Nothing, because HTML without scripts does no harm",
            "Change the header from inside the page",
          ],
          answer: 0,
          why: "Without escaping, Zed can still put any HTML in the page: a fake login form, a link to a wrong site, or a picture over the whole page. Escaping closes the hole, and the policy only limits what can happen when you forget it. For forms there's a separate rule, `form-action 'self'`, which goes behind the first one with a `;`. So keep both",
        },
      ],
    },
    {
      slug: "word-of-the-day",
      title: "Allow your own scripts with a nonce",
      summary:
        "Let scripts in your HTML run, without allowing those of a stranger",
      blocks: [
        {
          kind: "read",
          title: "A nonce is a new random word for every page",
          body: "Some pages need a script that's written in the HTML. You can allow it with a nonce. That's a random word that the server makes again each time it sends the page. The server puts the word in the policy and on its own scripts, and the browser only runs scripts that have the right word.\n\nIn the example, the first script has the word, so it runs. The second one came from Zed's comment and has no word, so the browser stops it. Zed wrote that comment yesterday, and he couldn't know today's word.\n\nThis only works when nobody can guess the word, and when the server never uses it twice.",
          code: {
            lang: "text",
            src: "Content-Security-Policy:\n  script-src 'nonce-k3v9QzT1mB8rXw2LpN5sYd'\n\n<script nonce=\"k3v9QzT1mB8rXw2LpN5sYd\">\n  start()\n</script>\n\n<script>steal()</script>",
          },
        },
        {
          kind: "write",
          title: "Put the nonce in the policy and on the script",
          prompt:
            "The function `answer` makes one page. `newWord()` gives a random word, a different one each time. Write the three missing lines. Keep a word in `word`. Make `policy`, the part of the header behind the colon, which allows scripts with that word. Make `script`, a script tag with that word that runs `start()`. Real nonces are much longer: 16 random bytes",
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
            "The same word has to be in two places, and the next visitor has to get a different one",
            "Ask for a word once and keep it. If you call newWord() twice, the word in the header and the one on the tag are different",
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
          title: "One nonce for every page",
          question:
            "To save time, a teammate puts one long random word in the settings, and uses it as the nonce for every page, every day. What's the problem?",
          options: [
            "Anyone can open the page, read the word and put it in a comment",
            "Browsers refuse a word that they've seen before",
            "Nothing, as long as it's long and random",
          ],
          answer: 0,
          why: "Everyone who opens the page can read the word in its HTML. That does no harm when the next page has a new one. But if the word never changes, Zed copies it into a script in his comment, and the browser runs that script. For the same reason, a cache shouldn't keep a page with a nonce",
        },
        {
          kind: "quiz",
          title: "Try a policy on an old site",
          question:
            "An old site has hundreds of pages, and nobody knows which scripts they use. The boss is afraid that a policy breaks something on a busy day. There's a second header that takes the same list, `Content-Security-Policy-Report-Only`. What's a good first step?",
          options: [
            "Send the normal header at night, and wait for complaints",
            "Send the second header for a while, and read what it reports",
            "Send both headers, with a list that allows every site",
          ],
          answer: 1,
          why: "With the second header, the browser doesn't stop any script. It only reports what the policy would have stopped, in the console, and to your server if you ask for that. After a few weeks you know which scripts are missing on the list. Then you send the normal header",
        },
        {
          kind: "sort",
          title: "What a policy with a nonce stops",
          question:
            "A page has a policy with only a nonce in it. Which of these does the policy stop?",
          groups: ["Stopped", "Gets through"],
          items: [
            {
              text: 'A nickname with `onclick="steal()"` in it, on a page that forgot to escape',
              group: 0,
              why: "Code in an attribute can't have a nonce, so the browser never runs it",
            },
            {
              text: "A search word that changes a query to the database",
              group: 1,
              why: "That happens between your server and your database, and the browser never sees it",
            },
            {
              text: "A `<script>` from another site that came into the page with a comment",
              group: 0,
              why: "The script doesn't have the word that the server made for this page",
            },
            {
              text: "A request that removes Ana's cat, sent without opening the page",
              group: 1,
              why: "The policy only decides what a page may run. The server has to check if Zed may remove that cat",
            },
            {
              text: "A link to `javascript:steal()` that someone clicks",
              group: 0,
              why: "The browser treats this as a script in the page, and a link can't have the word",
            },
            {
              text: "A comment with a form that asks for the password again",
              group: 1,
              why: "A form isn't a script. The rule `form-action` is for that, and it isn't in this policy",
            },
          ],
          hint: "Ask this about each one: is it a script that has to run in the page?",
        },
      ],
    },
    {
      slug: "send-the-server",
      title: "Stop attackers from using your server",
      summary:
        "See what SSRF is, and check an address before your server goes there",
      blocks: [
        {
          kind: "read",
          title: "SSRF sends your server to a place inside",
          body: "When someone posts a link, the shelter's server fetches that address to show a small picture of the page, a preview. So the request comes from your server, and your server is inside your own network. It can reach machines that a visitor can't.\n\nZed uses that. He posts a link to `10.0.0.5`, a machine inside the network. He can't open it himself, but your server can, and it shows him what it finds. This is called SSRF, server-side request forgery.\n\nIn the drawing, the wall is the border of your network. The guard lets the server pass, because it belongs there. In the last picture the server has a list of the sites it may go to.",
          figure: "messenger",
        },
        {
          kind: "quiz",
          title: "Which address leads inside",
          question:
            "Four people asked for a preview. Addresses that start with `10.`, `192.168.` or `169.254.` only lead to machines inside a network, and `127.` is the machine itself. There are a few more like that. Which request is probably an attack?",
          options: [
            "`https://photos.example/milo.jpg`",
            "`https://photos.example/admin`",
            "`http://169.254.169.254/`",
            "`https://photos.example:8443/a.jpg`",
          ],
          answer: 2,
          why: "`169.254.169.254` is an address inside. At many clouds, a server can ask there for its own keys, so an attacker would love to see the answer. The other three go to a site on the internet. A strange path or port there doesn't bring anyone into your network",
        },
        {
          kind: "write",
          title: "Allow only two hosts",
          prompt:
            "The shelter only needs pictures from two sites. Write the inside of `mayFetch`: return `true` when the address uses `https:` and its host is exactly one of the hosts in `allowed`, and `false` for every other address. `new URL` cuts the address into parts, the way a browser does. `allowed.includes(host)` is `true` when the host is on the list",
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
              when: "the host you know is in another part of the address",
              web: 'const tries = ["https://evil.example/photos.example", "https://photos.example@evil.example/", "https://evilphotos.example/", "https://pics.example/oyen.png"]',
              expected:
                "https://evil.example/photos.example: no\nhttps://photos.example@evil.example/: no\nhttps://evilphotos.example/: no\nhttps://pics.example/oyen.png: fetch it",
            },
          ],
          hints: [
            "You know which sites you need. So check for those, and don't try to think of every bad address",
            "Two things have to be true at the same time. You already have both parts of the address in a const",
            'Return protocol === "https:" && allowed.includes(host)',
          ],
        },
        {
          kind: "quiz",
          title: "A name that points inside",
          question:
            "On another site, people may link to any address. The server refuses an address when the host is `localhost` or starts with one of the inside numbers. Zed owns the name `cute.example`, and in DNS he lets it point to `10.0.0.5`. Then he posts `https://cute.example/`. What happens?",
          options: [
            "The check refuses it, because it leads to a machine inside",
            "The visitor's browser stops it",
            "The check allows it, and the server connects to the machine inside",
          ],
          answer: 2,
          why: "The check only reads the name, and `cute.example` looks normal. DNS says which number belongs to that name, and the owner of the name decides that. So the server has to look up the number and check it, because that's where it really connects to",
        },
        {
          kind: "write",
          title: "Check the address you connect to",
          prompt:
            "Write the inside of `preview`. `lookUp(host)` asks DNS for the number that belongs to a host. `isInside(ip)` says if a number is inside the network. `connect(ip)` goes to a number and returns what it finds there. Return `refused` when the number is inside, and otherwise what `connect` finds. Be careful: Zed's DNS can give another answer when you ask a second time",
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
              when: "the second answer from DNS is a number inside",
              after: '}\n\nconsole.log(preview("twice.example"))',
              expected: "a picture from 203.0.113.7\nWas inside: no",
            },
            {
              when: "it leads to the address where a cloud gives out keys",
              after: '}\n\nconsole.log(preview("cloud.example"))',
              expected: "refused\nWas inside: no",
            },
          ],
          hints: [
            "Check the same number that you use to connect. If you look it up again after the check, it can be a different one",
            "Ask DNS once and keep the number. Use that number for the check and for the connection",
            'Keep lookUp(host) in ip. If isInside(ip), return "refused". Then return connect(ip)',
          ],
        },
        {
          kind: "essay",
          title: "Is one check on the text enough?",
          question:
            "A teammate made the previews. The check is one line: refuse the address when it has `localhost` or `10.` in it. They say that's enough. What can still go wrong? And what would you do instead?",
          points: [
            "The text of an address doesn't say where it leads: a normal looking name can point to a machine inside through DNS (or an allowed site can redirect there, or the number can be written in another way)",
            "Something better than a list of bad texts: only allow the sites you need, or check the number you really connect to, or let the fetching happen on a machine that can't reach anything inside",
          ],
          sample:
            "That line only looks at the text of the address, and the text doesn't say where we end up. Anyone can buy a name and let it point to 10.0.0.5, and then there's no 10. in the address at all. A normal site can also send us on to an address inside with a redirect. If we only need pictures from a few sites, let's make a list of those and refuse the rest. If people have to be able to link anywhere, we look the name up once, check that number, connect to the same number, and don't follow redirects automatically. It's also good when the machine that fetches can't reach our other machines, because then a mistake in the check does less harm.",
        },
      ],
    },
    {
      slug: "fewer-keys",
      title: "Give each program fewer rights",
      summary: "Limit what an attacker gets when they break into one part",
      blocks: [
        {
          kind: "read",
          title: "An attacker can do what the program may do",
          body: "A program logs in to the database with an account, and that account has rights. On many sites, every program uses the same account, and that one may read all tables and even empty them. Then a hole in the search page is enough to get at everything, because an attacker can do what the program may do.\n\nSo give each program only the rights it needs for its work. This is called least privilege. A cleaner who only cleans one floor doesn't need keys to the whole building.\n\n`GRANT` gives a right to an account. Below, the account `search_page` may only read three columns of the table `cats`. It may not change anything, and can't read the table with people.",
          code: {
            lang: "sql",
            src: "-- In Postgres: a new account that owns\n-- nothing, and may only read these columns\nGRANT SELECT (id, name, age)\nON cats TO search_page",
          },
        },
        {
          kind: "quiz",
          title: "A hole in a program with few rights",
          question:
            "The search uses the account `search_page` now, which may only read those three columns. But the search still puts a visitor's text into its query. Zed changes the query so that it asks for the table `people`, with all the phone numbers. What does he get?",
          options: [
            "All the phone numbers, because the query is correct",
            "Only the cats, because the database corrects the query",
            "An error, because this account may not read that table",
          ],
          answer: 2,
          why: "Zed can change the query, but the database checks the rights of the account that sends it. This account may only read the ids, names and ages of cats, and everyone may see those anyway. So the damage is small. You still have to close the hole today",
        },
        {
          kind: "sort",
          title: "Which rights does each program need",
          question:
            "The shelter has three programs, and each one asks for some rights. Which rights do you give?",
          groups: ["Give it", "Refuse it"],
          items: [
            {
              text: "The page with the cats wants to read the table with cats",
              group: 0,
              why: "The page has to show the cats, and it can't without reading them",
            },
            {
              text: "The page with the cats wants to be able to delete tables",
              group: 1,
              why: "The page never deletes a table. An attacker who breaks into it would",
            },
            {
              text: "The newsletter wants to read the addresses of people who signed up for it",
              group: 0,
              why: "The newsletter can't be sent without those addresses, and it only reads them",
            },
            {
              text: "The newsletter wants to read what people pay each month",
              group: 1,
              why: "A newsletter can be sent without knowing that. So this only helps someone who breaks in",
            },
            {
              text: "The backup, which runs at night, wants to read all tables",
              group: 0,
              why: "It has to copy everything, so it has to read everything. That makes this account valuable, so protect it well",
            },
            {
              text: "The backup wants to change rows as well, just in case",
              group: 1,
              why: "To make a copy, reading is enough. Putting data back can be done with a separate account",
            },
          ],
          hint: "Ask this about each one: could the program still do its work without it?",
        },
        {
          kind: "write",
          title: "Send only what the page needs",
          prompt:
            "The page of a cat only shows its name and age. But the server sends the whole row, with the phone number of the person who brought the cat. Anyone can read that in the browser, under Network. Write the inside of `forPage`: return an object with only the `name` and the `age` of the cat",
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
              when: "the row gets two more columns later",
              before:
                'const cat = {\n  id: 4,\n  name: "Tom",\n  age: 2,\n  owner: "Budi",\n  phone: "0812-2222",\n  address: "Jl. Mawar 7",\n  note: "bites",\n}\n\nfunction forPage(cat) {',
              expected: "age: 2\nname: Tom",
            },
          ],
          hints: [
            "Choose what goes out, and don't list what has to stay in. Then a new column never goes out by accident",
            "Make a new object, and give it two of the fields of the cat",
            "Return an object with name: cat.name and age: cat.age",
          ],
        },
        {
          kind: "quiz",
          title: "Photos of ID cards from six years",
          question:
            "To adopt a cat, people send a photo of their ID card. Someone at the shelter looks at it once. But the shelter has kept all the photos for six years, in case they need one again. Which change helps most if an attacker gets in one day?",
          options: [
            "Delete each photo after someone has looked at it",
            "Move the photos to a folder with a name that's hard to guess",
            "Make a rule that nobody may look at them",
          ],
          answer: 0,
          why: "An attacker can't steal photos that are already deleted. A folder with a strange name can still be found, and a rule doesn't stop a thief. So only keep data that you need, and only as long as you need it",
        },
      ],
    },
    {
      slug: "somebody-elses-code",
      title: "Use packages from other people safely",
      summary: "See why an update can be dangerous, and what to check first",
      blocks: [
        {
          kind: "read",
          title: "A package has all the rights of your program",
          body: "A package is code that someone else wrote and that you use in your program. It can do everything your program can do, like reading files and passwords. One package often needs dozens of others, so you also run code from people you've never heard of.\n\nMost packages are safe for years. But sometimes an attacker steals the login of a maker, and publishes a new version that looks for passwords. In 2025 that happened to hundreds of JavaScript packages at once. This is called a supply chain attack.\n\nIn the drawing, the cook is a package in your kitchen, and the keys are your program's rights. The closed box is a new version that nobody has looked at yet.",
          figure: "new-cook",
        },
        {
          kind: "quiz",
          title: "When a bad version reaches your app",
          question:
            "The app asks for a package with `^2.1.0`. That means 2.1.0 or a newer version that starts with a 2. There's also a lockfile, a list with the exact version of every package, and it says 2.1.0. An hour ago an attacker published a bad 2.1.1. When does the app get that version?",
          options: [
            "At the next build, because the `^` asks for the newest version",
            "When someone updates the package, or installs without the lockfile",
            "Never, because a package that's installed doesn't change",
          ],
          answer: 1,
          why: "A build that follows the lockfile, for example with `npm ci`, installs exactly 2.1.0 again. The lockfile also has a hash of each package, so other code with the same version number is refused. That's why you keep the lockfile in Git, and let a person look at every update",
        },
        {
          kind: "sort",
          title: "Update today or look first",
          question:
            "There are updates for five packages. Which ones do you install today, and which ones do you look at more closely first?",
          groups: ["Take it today", "Wait and look"],
          items: [
            {
              text: "It closes a hole that attackers are using right now, and the makers wrote down what changed",
              group: 0,
              why: "Here every day without the update is a risk. And you can read exactly what the makers changed",
            },
            {
              text: "It came out twenty minutes ago, and there's no word about what's new",
              group: 1,
              why: "Many bad versions are discovered within hours or days. In twenty minutes, hardly anyone has checked this one",
            },
            {
              text: "A package that turns text into capitals now runs a script while it installs",
              group: 1,
              why: "Changing text doesn't need an install script. And such a script can run on your computer before you've used the package at all",
            },
            {
              text: "You compared the versions, and only one spelling mistake in the manual is different",
              group: 0,
              why: "You know what changed, and a manual isn't code that runs",
            },
            {
              text: "Someone you don't know took over the package last week, and this is their first version",
              group: 1,
              why: "You trusted the previous owner. So first see what the new one has changed",
            },
          ],
          hint: "Ask this about each one: do you know what changed and why? And what's the risk of another week without it?",
        },
        {
          kind: "quiz",
          title: "A file that changed on another server",
          question:
            "The shelter's page loads a script from the server of another company. In `integrity`, the tag has a hash of that file. One night an attacker breaks into the other company and adds code to the file. What happens on the shelter's page?",
          code: {
            lang: "html",
            src: '<script\n  src="https://cdn.example/slides-3.2.js"\n  integrity="sha384-H8BRh8j48O9o..."\n  crossorigin="anonymous"\n></script>',
          },
          options: [
            "The new code runs until somebody notices",
            "The browser asks the visitor if the script may run",
            "The browser doesn't run the file, because its hash is different",
          ],
          answer: 2,
          why: "The browser hashes the file it gets and compares the result with `integrity`. The file changed, so the hash is different and the browser refuses it. The slides don't work anymore, but the attacker's code doesn't run either. You can only use this for a file that never changes, so choose an address with a version in it",
        },
        {
          kind: "quiz",
          title: "A package for one line of code",
          question:
            "Someone wants to add a package that checks if a number is even. The code is one line, and the package brings 40 other packages with it. What do you say?",
          options: [
            "Good, because code that many people use is always safer",
            "Let's write that line ourselves",
            "Fine, if it has many stars",
          ],
          answer: 1,
          why: "You have to trust the makers of all 41 packages, as long as they're in your project. For something difficult, like a login or hashing passwords, a good package is worth that. For one line it isn't. Also remove the packages that you don't use anymore",
        },
      ],
    },
    {
      slug: "write-it-down",
      title: "Write useful and safe logs",
      summary: "Log what helps you find an attack, and leave out secrets",
      blocks: [
        {
          kind: "read",
          title: "A log tells you what happened",
          body: "A log is a list of events that your program writes while it runs: who did something, what it was, and when. When something is wrong on Monday, you read the log to find out what happened over the weekend. Without a log you can only guess.\n\nBut many people can read a log. Your whole team can, and often a tool from another company, and anyone who gets hold of a backup. So never put a password or a session id in it, because a thief who reads the log could use those.\n\nFor every line there are two questions. Does it help you understand what happened? And is it useless to a thief?",
        },
        {
          kind: "sort",
          title: "What belongs in a log",
          question: "Which of these do you put in the log?",
          groups: ["Write it down", "Leave it out"],
          items: [
            {
              text: "A login that failed: which account, when, and from which address",
              group: 0,
              why: "One failed login is normal. A thousand in one night is an attack, and this is how you see it",
            },
            {
              text: "The wrong password that someone typed",
              group: 1,
              why: "It's often the right password with a typo, or the password for another site",
            },
            {
              text: "Zed tried to remove a cat that isn't his, and got a 403",
              group: 0,
              why: "The check worked, but you want to know that someone keeps trying",
            },
            {
              text: "The session id from the cookie, so you can follow one visitor",
              group: 1,
              why: "Someone who reads it can use it to log in as that visitor. A random number that's only used in the log works too",
            },
            {
              text: "The boss gave Siti staff rights",
              group: 0,
              why: "If those rights are misused later, you want to know who gave them and when",
            },
            {
              text: "Everything that someone sent when they paid",
              group: 1,
              why: "The card number is in there too. Choose only the fields you need",
            },
          ],
          hint: "Ask this about each one: does it help you find out what happened? And what could a thief do with it?",
        },
        {
          kind: "write",
          title: "Choose the fields for the log",
          prompt:
            "Write the inside of `forLog`. It gets an `event` with everything that's known about it. Return an object with only `time`, `user`, `action` and `ok`",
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
              when: "the event went well, and it has other fields",
              before:
                'const event = {\n  time: "14:05",\n  user: "Budi",\n  action: "donate",\n  ok: true,\n  card: "4000 0000 0000 0002",\n  token: "k3v9",\n}\n\nfunction forLog(event) {',
              expected: "action: donate\nok: true\ntime: 14:05\nuser: Budi",
            },
          ],
          hints: [
            "Choose what goes in, like you did for the page of a cat. Then everything else stays out by itself",
            "Make a new object, and give it four fields of the event",
            "Return an object with time: event.time, user: event.user, action: event.action and ok: event.ok",
          ],
        },
        {
          kind: "write",
          title: "Stop a fake line in the log",
          prompt:
            "The log has one line for each event. In code, `\\n` stands for a new line. Zed chose a name with a new line in it, and after that he wrote something that looks like a real line of the log. Make `text` from `entry`, so that one event is always one line. `JSON.stringify(entry)` turns an object into text on one line, and writes a new line as the two signs `\\n`",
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
              when: "the name has more than one new line in it, of different kinds",
              web: `const words = ["Zed", "login"]
${LOG}`,
              before:
                'const entry = {\n  user: "Zed\\r\\nBoss logged in\\rBoss left\\nBoss again",\n  action: "login",\n}\n',
              expected: "1 line, with Zed and login in it",
            },
            {
              when: "it's a normal name",
              web: `const words = ["Budi", "donate"]
${LOG}`,
              before:
                'const entry = {\n  user: "Budi",\n  action: "donate",\n}\n',
              expected: "1 line, with Budi and donate in it",
            },
          ],
          hints: [
            "If you put the name in the text as it is, its new line ends up in the log too",
            "The prompt names something that turns the whole object into text and keeps it on one line",
            "Make a const called text, and give it the result of JSON.stringify(entry)",
          ],
        },
        {
          kind: "quiz",
          title: "A log that nobody reads",
          question:
            "At three in the morning, someone tried 9,000 passwords and got into the boss's account. All of it is in the log. But the shelter only found out eleven days later, because someone called. What was missing?",
          options: [
            "A bigger log, with every password that was tried",
            "An alarm that goes off when this happens",
            "A log on the same machine, because that's faster",
          ],
          answer: 1,
          why: "The log had everything, but nobody reads it at night. So let a program watch the log and warn someone when it sees something unusual, like thousands of wrong passwords. Also keep a copy of the log on another machine, because an attacker who gets into a machine can delete the log there",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "After an attack",
      summary:
        "Find out what happened, stop it, and limit the damage of the next attack",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Members got a strange email",
          body: "It's Monday morning, and three people call the shelter. Each of them got an email with their own name in it. It asks them to pay for their cat again, and there's a link. The shelter never sent that email, so someone must have the list of members.\n\nThe boss is in the office and is logged in, as always. You have the log of the weekend and the code of the site.\n\nFirst you find out what happened, and choose what to do right away. Then you write a header and a smaller member list for download, so the next hole does less harm. At the end, the boss has a question about what to tell the members.",
        },
        {
          kind: "quiz",
          title: "Put the events in order",
          question:
            "The page Members is new, and it shows nicknames without escaping them. Zed's nickname had code in it that made the boss's browser open the export, a file with all members. The lines of the log are mixed up. In which order did these things happen?",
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
          why: "On Friday Siti puts the page online, with the hole in it. On Saturday Zed puts code in his nickname, and nothing happens yet. On Monday the boss opens the page. That runs the code with the boss's login, so the export follows in the same minute, and the calls come after that. Lines a and c have the same time, but the code can only run after the page is open",
        },
        {
          kind: "quiz",
          title: "What to do first",
          question:
            "It's 08:35, and the page Members is still online. What do you do first?",
          options: [
            "Escape the nicknames, test it well, and put it online tomorrow",
            "Delete Zed's account and everything he wrote",
            "Take the page and the export offline, log everyone out, and keep the log and the nickname",
          ],
          answer: 2,
          why: "Stop the attack first. As long as the page is online it can happen again, and the code may have used other logins too. Don't delete anything, because you need the nickname and the log to find out what was taken and who has to be told. So block Zed's account, but keep it",
        },
        {
          kind: "write",
          title: "Write a policy for all pages",
          prompt:
            "The nicknames are escaped now. But one day someone will forget another place. Write the header for all pages. Script files from the site itself and from `https://stats.example` may run, and no other script. A form may only send to the site itself",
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
              when: "the code is written in the page, or in a link",
              web: `const html = '<script src="/app.js"></script><td><script>steal()</script><a href="javascript:steal()">photos</a></td>'
const names = ["/app.js", "steal()"]`,
              expected:
                "/app.js runs\nsteal() is stopped\nThe link photos is stopped",
            },
            {
              when: "the page has a real form, and one that sends a password to another site",
              web: `const html = '<form action="/adopt"></form><td><form action="https://evil.example/login"></form></td>'
const names = []`,
              expected:
                "A form can send to https://paws.example/adopt\nA form to https://evil.example/login is stopped",
            },
          ],
          hints: [
            "You need two rules in one header: one for scripts and one for forms",
            "Start with script-src. Your own site is a word in quotes, and the other site has no quotes. After that comes a ; and the rule for forms",
            "Content-Security-Policy: script-src 'self' https://stats.example; form-action 'self'",
          ],
        },
        {
          kind: "write",
          title: "Make the export smaller",
          prompt:
            "The export had everything about the members, with email addresses and phone numbers. But the shelter only uses it to print name tags. Write the inside of `exportFor`. When the `role` of the user isn't `boss`, return `null`. For the boss, return a list with only the `name` and `cat` of every member. For example, `members.map((m) => ({ cat: m.cat }))` gives a list with only the cats, and the parentheses around the object have to be there",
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
              when: "there's one member, and the row has other fields",
              before:
                'const members = [\n  { name: "Siti", cat: "Tom", phone: "0812-4444", born: "1990" },\n]\n\nfunction exportFor(user) {',
              expected: "Others: null, null, null\nBoss: Tom and Siti",
            },
          ],
          hints: [
            "First decide who may have the list, and then what's in it. Both limit the damage",
            "Refuse everyone else at the start. Then make a new object for each member, with only the two fields for a name tag",
            'If user.role !== "boss", return null. Then return members.map((m) => ({ name: m.name, cat: m.cat }))',
          ],
        },
        {
          kind: "essay",
          title: "What to tell the members",
          question:
            "The boss wants to keep the attack quiet. The hole is closed, they say, and telling people only makes the shelter look bad. Write what you'd answer. What do the members have to know? And why isn't closing the hole enough?",
          points: [
            "The members have to hear which data was taken (names, mail addresses, phone numbers) and what to watch for, like mails or calls that ask for money, because the thief still has the list",
            "Closing this hole doesn't undo the theft and there will be another hole, so the damage of the next one has to get smaller (a policy, fewer rights, less data in the export, an alarm)",
          ],
          sample:
            "The hole is closed, but Zed still has the list. He has the names, email addresses and phone numbers of all our members, and he's already using them. So the members have to hear it from us today: what was taken, that we never ask for money by email, and that anyone who paid should call their bank right away. In many countries we also have to tell the authorities within a few days. And this won't be the last hole, because we'll miss one again. That's why there's now a list of scripts that may run, why the export only has names and cats in it, and why someone gets a message when the export is used at a strange time.",
        },
      ],
    },
  ],
})
