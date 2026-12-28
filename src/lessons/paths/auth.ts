import { definePath } from "../types"

const SESSIONS =
  'const sessions = new Map()\nsessions.set("s_81f3", "Ana")\nsessions.set("s_04bc", "Budi")\n'

const TOKENS =
  'const tokens = new Map()\ntokens.set("r_52c9", "Ana")\ntokens.set("r_77aa", "Budi")\ntokens.set("r_e310", "Ana")\n'
const LEFT = "for (const [id, owner] of tokens) console.log(id, owner)"

export const auth = definePath({
  slug: "auth",
  title: "How auth works",
  summary: "Where to keep a JWT, how tokens get stolen and how to log out",
  levels: [
    {
      id: "basic",
      goal: "tell who's asking and pick where a login lives",
      needs: "JavaScript Basic, what a JWT is, and how to use a Map",
      lessons: [
        {
          slug: "who",
          title: "Who you are, what you may do",
          summary: "Two questions every request answers",
          blocks: [
            {
              kind: "read",
              title: "Front desk, then doors",
              body: "At an office, the front desk checks your ID, then your badge decides which doors open. Checking who you are is authentication. Deciding what you may do is authorization, and each one has its own way to say no. You may know both numbers from status codes.",
              code: {
                lang: "js",
                src: "401 // Who are you? Log in first\n403 // I know you, but it's not allowed",
              },
            },
            {
              kind: "write",
              title: "Nobody there",
              prompt:
                "`answer` gives every request a 200, even when nobody is logged in. Write the check that turns those away with the right number",
              lang: "js",
              before: "function answer(request) {",
              after:
                '  return 200\n}\n\nconsole.log(answer({ page: "orders", user: "Budi" }))\nconsole.log(answer({ page: "orders", user: null }))',
              solution: "  if (request.user === null) return 401",
              expected: "200\n401",
              cases: [
                {
                  when: "nobody asks first and Ana asks second",
                  after:
                    '  return 200\n}\n\nconsole.log(answer({ page: "cart", user: null }))\nconsole.log(answer({ page: "cart", user: "Ana" }))',
                  expected: "401\n200",
                },
              ],
              hints: [
                "Compare the two requests under your code. One of them is missing something",
                "The server wants to ask who are you? The reading step has the number for that",
                "If request.user is null, return 401",
              ],
            },
            {
              kind: "write",
              title: "Not your door",
              prompt:
                "This page is for admins. Budi has an account here, but still shouldn't get in. Write the check that's missing",
              lang: "js",
              before:
                "function openAdminPage(user) {\n  if (user === null) return 401",
              after:
                '  return 200\n}\n\nconsole.log(openAdminPage(null))\nconsole.log(openAdminPage({ name: "Budi", admin: false }))\nconsole.log(openAdminPage({ name: "Ana", admin: true }))',
              solution: "  if (!user.admin) return 403",
              expected: "401\n403\n200",
              cases: [
                {
                  when: "Siti isn't an admin and Budi is",
                  after:
                    '  return 200\n}\n\nconsole.log(openAdminPage({ name: "Siti", admin: false }))\nconsole.log(openAdminPage({ name: "Budi", admin: true }))',
                  expected: "403\n200",
                },
              ],
              hints: [
                "The server knows exactly who Budi is, so logging in again wouldn't help",
                "Look at what else is written on each user. And the reading step had a second number",
                "If user.admin is false, return 403. A ! in front turns false into true: !user.admin",
              ],
            },
            {
              kind: "quiz",
              title: "Someone else's order",
              question:
                "Ana is logged in. She changes the number in the address bar and asks for Budi's order. What should the server answer?",
              options: [
                "401, she has to log in again",
                "200, she's logged in",
                "403, the order isn't hers",
              ],
              answer: 2,
              why: "The server knows exactly who she is. Being logged in doesn't make every order hers",
            },
            {
              kind: "quiz",
              title: "A week later",
              question:
                "Ana comes back after a week and opens her own order. Her token expired yesterday. What should the server answer?",
              options: ["401", "403", "200"],
              answer: 0,
              why: "It's her order, but an expired token proves nothing. The server can't tell who's asking until she logs in",
            },
          ],
        },
        {
          slug: "session",
          title: "Session id or JWT",
          summary: "Two ways to remember a login",
          blocks: [
            {
              kind: "read",
              title: "A ticket or a wristband",
              body: "A session id is a coat check ticket: just a number, and the server looks up who it belongs to. A JWT is the wristband from the last path: your name is written on it, so the server only checks the seal.",
              code: {
                lang: "js",
                src: '// session id: the server looks it up\nsessions.get("s_81f3") // "Ana"\nsessions.has("s_0000") // false\n\n// JWT: the facts are inside the token\n{ "name": "Ana", "exp": 1767225600 }',
              },
            },
            {
              kind: "write",
              title: "Look up the tickets",
              prompt:
                "A request brings only a session id. Give back who sent it. When the server doesn't know the id, give back the number from the last lesson that means log in first",
              lang: "js",
              before: SESSIONS + "\nfunction whoSent(id) {",
              after:
                '}\n\nconsole.log(whoSent("s_04bc"))\nconsole.log(whoSent("s_9999"))',
              solution:
                "  if (sessions.has(id)) return sessions.get(id)\n  return 401",
              expected: "Budi\n401",
              cases: [
                {
                  when: "Siti logs in and gets the id s_2d60",
                  before:
                    SESSIONS +
                    'sessions.set("s_2d60", "Siti")\n\nfunction whoSent(id) {',
                  after:
                    '}\n\nconsole.log(whoSent("s_2d60"))\nconsole.log(whoSent("s_81f3"))',
                  expected: "Siti\nAna",
                },
                {
                  when: "one character of Ana's id is wrong",
                  after: '}\n\nconsole.log(whoSent("s_81f4"))',
                  expected: "401",
                },
              ],
              hints: [
                "The id says nothing by itself. The name is on the server's list",
                "You looked keys up in a Map in the hash tables path. A made-up id isn't in there, so that needs its own answer",
                "If sessions.has(id), return sessions.get(id). After that, return 401",
              ],
            },
            {
              kind: "quiz",
              title: "The server restarts",
              question:
                "A site keeps its sessions only in memory, and the server restarts. Half the users have session ids, half have JWTs. Who is still logged in?",
              options: [
                "The ones with a JWT",
                "The ones with a session id",
                "Everyone",
              ],
              answer: 0,
              why: "The lookup list is gone, so the ids mean nothing. A JWT carries its own facts, and the server can still check the seal",
            },
            {
              kind: "quiz",
              title: "A new name",
              question:
                "Ana changes her name to Anna in settings. Her JWT from this morning is still valid. What name does the server read from it?",
              options: ["Anna", "Ana", "None, the seal broke"],
              answer: 1,
              why: "The token was sealed this morning and nobody rewrote it. The new name shows up when she gets a new token",
            },
            {
              kind: "quiz",
              title: "On another laptop",
              question:
                "Budi copies Ana's JWT to his own laptop and sends it without changing a thing. Who does the server see?",
              options: [
                "Budi, it's his laptop",
                "Nobody, the seal is broken",
                "Ana",
              ],
              answer: 2,
              why: "The seal proves the token is real, not who is holding it. A copied session id works the same way, so where you keep it matters",
            },
          ],
        },
        {
          slug: "storage",
          title: "Where to keep a token",
          summary: "localStorage, a variable or a cookie",
          blocks: [
            {
              kind: "read",
              title: "Three places for a key",
              body: "A token is a house key. `localStorage` is a hook by the door, where any script on the page can take it with `getItem`. A variable is your hand, empty again after a reload. A cookie is a note the browser sends along to its site. An `HttpOnly` one is a locked box no script can open. For most web apps, a JWT belongs there.",
              figure: "storage",
            },
            {
              kind: "write",
              title: "Any script can do this",
              prompt:
                "This page also shows an ad, and the ad's script runs right next to the site's own code. Write the ad's line that prints the login token",
              lang: "js",
              page: true,
              before:
                '// the site\nlocalStorage.setItem("lang", "en")\nlocalStorage.setItem("token", "eyJhbGci…")\n\n// the ad',
              solution: 'console.log(localStorage.getItem("token"))',
              expected: "eyJhbGci…",
              cases: [
                {
                  when: "someone else logs in",
                  before:
                    '// the site\nlocalStorage.setItem("lang", "id")\nlocalStorage.setItem("token", "eyJ0eXAi…")\n\n// the ad',
                  expected: "eyJ0eXAi…",
                },
              ],
              hints: [
                "localStorage is a hook by the door. The ad reaches it the same way the site does",
                "The site used setItem to save. It has a partner that reads, and it only needs the name",
                "Call getItem on localStorage with the name token, and print what you get",
              ],
            },
            {
              kind: "quiz",
              title: "An hour later",
              question:
                "Ana logs in, closes the tab and opens the site an hour later. She has to log in again, and the token hadn't expired. Where was it kept?",
              options: [
                "In localStorage",
                "In a variable",
                "In an HttpOnly cookie that lasts a day",
              ],
              answer: 1,
              why: "A variable dies with the page. The browser keeps the other two",
            },
            {
              kind: "quiz",
              title: "The missing token",
              question:
                "You print every cookie your script can see, and there's no token. Still, the server knows it's Ana on every request. Where is the token?",
              options: [
                "In an HttpOnly cookie",
                "In localStorage",
                "In a variable",
              ],
              answer: 0,
              why: "The browser carries it and hides it from scripts. From the other two, your own code would have to read it and send it",
            },
            {
              kind: "quiz",
              title: "Half a fix",
              question:
                "A teammate moves the token from localStorage to a cookie without HttpOnly. What can a bad script on the page do now?",
              options: [
                "Nothing, cookies are locked",
                "Read it only after a reload",
                "Read it, same as before",
              ],
              answer: 2,
              why: "The lock is HttpOnly, not the cookie itself. Without it, a cookie is one more hook by the door",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The library site",
          summary: "Decide who gets in, and where the login lives",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Members and staff",
              body: "A library puts its catalog online. Members can see what they borrowed, and staff can change everyone's loans. You get to build the login. The library picked session ids, and keeps the list of them on its server.",
            },
            {
              kind: "write",
              title: "The staff page",
              prompt:
                "Only staff may open this page. Write the inside of `openStaffPage`, so it gives back the right number for an id nobody knows, for a member and for staff",
              lang: "js",
              before:
                'const sessions = new Map()\nsessions.set("s_1", { name: "Ana", staff: true })\nsessions.set("s_2", { name: "Budi", staff: false })\n\nfunction openStaffPage(id) {',
              after:
                '}\n\nconsole.log(openStaffPage("s_1"))\nconsole.log(openStaffPage("s_2"))\nconsole.log(openStaffPage("s_9"))',
              solution:
                "  if (!sessions.has(id)) return 401\n  if (!sessions.get(id).staff) return 403\n  return 200",
              expected: "200\n403\n401",
              cases: [
                {
                  when: "Siti is staff and Ana isn't anymore",
                  before:
                    'const sessions = new Map()\nsessions.set("s_1", { name: "Ana", staff: false })\nsessions.set("s_3", { name: "Siti", staff: true })\n\nfunction openStaffPage(id) {',
                  after:
                    '}\n\nconsole.log(openStaffPage("s_1"))\nconsole.log(openStaffPage("s_3"))',
                  expected: "403\n200",
                },
              ],
              hints: [
                "Two questions, in order: who is this, and may they do this?",
                "The first answer is on the server's list. What if the id isn't on it? And what does the list say about staff?",
                "If !sessions.has(id), return 401. If !sessions.get(id).staff, return 403. After that, return 200",
              ],
            },
            {
              kind: "quiz",
              title: "The stolen laptop",
              question:
                "A staff member's laptop is stolen, and the library wants that login to stop working this minute. Why is the session id a lucky choice here?",
              options: [
                "The server takes it off its list, and it means nothing anymore",
                "A session id expires faster than a JWT",
                "A thief can't read a session id",
              ],
              answer: 0,
              why: "The server looks the id up on every request. A JWT carries its own facts, so it stays good until it expires",
            },
            {
              kind: "essay",
              title: "The chat bubble",
              question:
                "The library adds a chat bubble from another company, which is a script on every page. The session id is in localStorage. What could that script do if the other company gets hacked, and where would you keep the id instead?",
              points: [
                "Any script on the page can read localStorage, so it can copy the session id and someone else can use it to be that person",
                "Keep it in an HttpOnly cookie, because the browser sends that along but scripts can't read it",
              ],
              sample:
                "Every script on the page can read localStorage, also one from another company. A hacked chat bubble could send all the session ids to someone, and with a copy they're logged in as that member. I'd put the id in an HttpOnly cookie. The browser still sends it with each request, but no script can read it.",
            },
          ],
        },
      ],
    },
    {
      id: "intermediate",
      goal: "protect a login from bad scripts and other sites",
      needs: "Auth Basic",
      lessons: [
        {
          slug: "steal",
          title: "How a token gets stolen",
          summary: "XSS, a stranger's script on your page",
          blocks: [
            {
              kind: "read",
              title: "A burglar in the house",
              body: "XSS is when an attacker's script runs on your page, for example from a comment your site shows without cleaning it. It's a burglar who's already inside: any key on a hook is theirs, and they can take a copy home.",
              figure: "steal",
              code: {
                lang: "js",
                src: "title.innerHTML = name // can run code\ntitle.textContent = name // plain text",
              },
            },
            {
              kind: "write",
              title: "Close the door",
              prompt:
                "Put this visitor's comment in `box`. People should see it exactly as it was typed, and the code hidden in it must not run",
              lang: "js",
              page: true,
              before:
                'const box = document.querySelector("#comments")\nconst comment = "Nice cats! <img src=x onerror=steal()>"',
              solution: "box.textContent = comment",
              sim: 'console.log("The page shows: " + box.textContent)\nconsole.log("steal() ran: " + (page.ran ? "yes" : "no"))',
              expected:
                "The page shows: Nice cats! <img src=x onerror=steal()>\nsteal() ran: no",
              cases: [
                {
                  when: "the comment is I <3 your cats",
                  before:
                    'const box = document.querySelector("#comments")\nconst comment = "I <3 your cats"',
                  expected: "The page shows: I <3 your cats\nsteal() ran: no",
                },
              ],
              hints: [
                "The browser only runs the hidden part if you hand it over as HTML. Hand it over as plain text",
                "The reading step fills a title in two ways. Only one of them can run code",
                "Set the textContent of box to the comment",
              ],
            },
            {
              kind: "quiz",
              title: "Which one is dangerous",
              question:
                "Your page shows all three with innerHTML. Which one lets an attacker in?",
              options: [
                "A title you typed into the code",
                "The number of comments",
                "A nickname people pick when they sign up",
              ],
              answer: 2,
              why: "Anyone can sign up with a script as a nickname. Watch every text that comes from a visitor, not only comments",
            },
            {
              kind: "quiz",
              title: "After the clean-up",
              question:
                "You find the bad comment and delete it an hour later. Ana's token was in localStorage when she read it. Is her account safe now?",
              options: [
                "Yes, the script is gone",
                "No, the copy works until the token expires",
                "Yes, once she reloads the page",
              ],
              answer: 1,
              why: "The copy is on the attacker's computer. Deleting the comment protects the next visitor, not Ana",
            },
          ],
        },
        {
          slug: "http-only",
          title: "What HttpOnly stops",
          summary: "And the part it doesn't",
          blocks: [
            {
              kind: "read",
              title: "Locked, but still in the house",
              body: "With `HttpOnly`, no script can open the box, so the token can't be copied and taken home. But a burglar in the house can still use the box while they're there. The browser adds the cookie to every request to your site, even one a bad script sends.",
              figure: "http-only",
            },
            {
              kind: "sort",
              title: "What a script sees",
              question:
                "A bad script got onto Ana's page. What can it copy and take home?",
              groups: ["Can be copied", "Stays locked"],
              items: [
                {
                  text: "A login token in an HttpOnly cookie, while Ana has the page open",
                  group: 1,
                  why: "An open page doesn't unlock it. The browser holds the cookie and never shows it to a script",
                },
                {
                  text: "The cart, in a cookie a teammate made without HttpOnly",
                  group: 0,
                  why: "A cookie alone isn't a lock. Without HttpOnly, every script on the page can read it",
                },
                {
                  text: "The card number Ana is typing in the site's own form",
                  group: 0,
                  why: "HttpOnly is only for cookies. What's on the page is open to every script that runs there",
                },
                {
                  text: "A new token that arrives in an HttpOnly cookie after the script got in",
                  group: 1,
                  why: "The browser puts it straight in the box. A script never sees a cookie like that come in",
                },
                {
                  text: "The dark mode choice in localStorage",
                  group: 0,
                  why: "Nothing in there has a lock. For a color theme that's fine",
                },
                {
                  text: "Ana's address, shown on the page after the server recognized her HttpOnly cookie",
                  group: 0,
                  why: "The lock is on the cookie, not on what the server sends back. Once it's on the page, every script can read it",
                },
              ],
              hint: "Ask this about each one: could the site's own script read it?",
            },
            {
              kind: "quiz",
              title: "While the page is open",
              question:
                "Ana reads her mail with a bad script on the page. Her token is in an HttpOnly cookie. Which of these works for the attacker?",
              options: [
                "Have the script send a mail as Ana",
                "Have the script print the token",
                "Have the script post the token to another server",
              ],
              answer: 0,
              why: "The script never sees the token, but the browser adds the cookie to its requests. To the server it looks like Ana",
            },
            {
              kind: "quiz",
              title: "The next day",
              question:
                "Ana closed the page. The attacker wants to read her mail from their own laptop, with her token. Can they?",
              options: [
                "Yes, the script saved the cookie",
                "Yes, until the token expires",
                "No, they never had it",
              ],
              answer: 2,
              why: "This is what HttpOnly buys you: once the page is closed, they have no token to go on with. With localStorage they'd have a copy",
            },
          ],
        },
        {
          slug: "flags",
          title: "Three cookie flags",
          summary: "HttpOnly, Secure and SameSite",
          blocks: [
            {
              kind: "read",
              title: "Rules written on the box",
              body: "The server hands out the cookie, and flags are the delivery rules written on the box. `HttpOnly` means no script may open it. `Secure` means only send it over HTTPS. `SameSite` says if it may go along when another site starts the request.",
              code: {
                lang: "text",
                src: "Set-Cookie: token=eyJhbGci…;\n  HttpOnly;\n  Secure;\n  SameSite=Lax;\n  Path=/\n\nPath=/ means every page on the site.\nA real header is all on one line",
              },
            },
            {
              kind: "write",
              title: "Lock down a session",
              prompt:
                "Ana logs in, and the server puts the id s_81f3 in a cookie called session. Write that header, so no script can read it, plain HTTP never carries it and a form on another site goes without it",
              lang: "http",
              before: "POST /login",
              solution:
                "Set-Cookie: session=s_81f3; Path=/; HttpOnly; Secure; SameSite=Lax",
              sim: 'console.log("A page on the site " + carry("session"))\nconsole.log("Plain HTTP " + carry("session", { http: true }))\nconsole.log("A form on another site " + carry("session", { other: true }))\nconsole.log("A script on the page " + carry("session", { script: true }))',
              expected:
                "A page on the site sends session=s_81f3\nPlain HTTP sends nothing\nA form on another site sends nothing\nA script on the page reads nothing",
              hints: [
                "The task names three ways to lose this cookie. Each one has its own flag",
                "Start with Set-Cookie: and then name=value. The flags come after it, with a ; before each one",
                "After session=s_81f3 you need HttpOnly, Secure and SameSite. SameSite takes a value, and Lax or Strict both work here",
              ],
            },
            {
              kind: "quiz",
              title: "Café wifi",
              question:
                "Ana types http:// by mistake on a café's wifi. What can go wrong with this cookie?",
              code: {
                lang: "text",
                src: "Set-Cookie: token=eyJhbGci…;\n  HttpOnly; SameSite=Lax; Path=/",
              },
              options: [
                "Another site can send a form with it",
                "Someone on the wifi can read the token",
                "A script on the page can read the token",
              ],
              answer: 1,
              why: "Secure is missing, so the browser may send it over plain HTTP, where anyone on the network can read it",
            },
            {
              kind: "quiz",
              title: "A different hole",
              question:
                "Now this one. A visitor's comment runs a script on the page. What does the script get?",
              code: {
                lang: "text",
                src: "Set-Cookie: token=eyJhbGci…;\n  Secure; SameSite=Lax; Path=/",
              },
              options: [
                "The token",
                "Only the cookie's name",
                "Nothing, the cookie is Secure",
              ],
              answer: 0,
              why: "HttpOnly is missing. Secure protects the trip over the network, not the page the cookie lives in",
            },
          ],
        },
        {
          slug: "csrf",
          title: "The cost of a cookie",
          summary: "CSRF, a request you didn't mean to send",
          blocks: [
            {
              kind: "read",
              title: "The helper who signs anything",
              body: "The browser adds your cookie by itself, like a helper who signs any letter put in front of them. So another site can send a hidden form to your bank, and your cookie may go along. That trick is called CSRF, and `SameSite=Lax` tells the helper not to sign it.",
              figure: "csrf",
            },
            {
              kind: "quiz",
              title: "The other design",
              question:
                "An app keeps its token in a variable, and its own code adds it to each request. Another site sends that app a hidden form. What arrives?",
              options: [
                "A request with the token",
                "A request without the token",
                "Nothing, browsers block forms to other sites",
              ],
              answer: 1,
              why: "The browser only adds cookies by itself. That's the trade: storage your code can read is open to XSS, cookies need care with CSRF",
            },
            {
              kind: "read",
              title: "A second lock",
              body: "One lock is not enough. `SameSite=Lax` still sends the cookie when someone clicks a link, and it trusts every subdomain of your site. So the server checks too, like a guard asking where a letter came from: it reads the `Origin` header the browser adds, or asks for a secret CSRF token that only your own pages have.",
            },
            {
              kind: "write",
              title: "Check where it came from",
              prompt:
                "The bank only wants transfers sent from its own `site`. Write the inside of `check`, so it gives back ok for those and blocked for every other origin",
              lang: "js",
              before:
                'const site = "https://bank.example"\n\nfunction check(origin) {',
              after:
                '}\n\nconsole.log(check("https://bank.example"))\nconsole.log(check("https://evil.example"))\nconsole.log(check("https://bank.example.evil.example"))',
              solution:
                '  if (origin === site) return "ok"\n  return "blocked"',
              expected: "ok\nblocked\nblocked",
              cases: [
                {
                  when: "the form comes from https://notbank.example",
                  after: '}\n\nconsole.log(check("https://notbank.example"))',
                  expected: "blocked",
                },
                {
                  when: "the address starts with http instead of https",
                  after: '}\n\nconsole.log(check("http://bank.example"))',
                  expected: "blocked",
                },
                {
                  when: "the site is https://shop.example",
                  before:
                    'const site = "https://shop.example"\n\nfunction check(origin) {',
                  after:
                    '}\n\nconsole.log(check("https://shop.example"))\nconsole.log(check("https://bank.example"))',
                  expected: "ok\nblocked",
                },
              ],
              hints: [
                "The third address only looks like the bank. Anyone can put bank.example at the start of their own address",
                "The whole origin has to be the same as site, not just a part of it",
                'If origin === site, return "ok". After that, return "blocked"',
              ],
            },
            {
              kind: "quiz",
              title: "Free cats",
              question:
                "Ana clicks this link on another site. Her bank cookie has SameSite=Lax, and the bank deletes accounts when that page opens. What happens?",
              code: {
                lang: "text",
                src: '<a href="https://bank.example/delete">\n  Free cats\n</a>',
              },
              options: [
                "The cookie stays home, so nothing happens",
                "The browser blocks the link",
                "Her account is gone",
              ],
              answer: 2,
              why: "Lax lets the cookie go along with a clicked link. So opening a page should only show things, and changes should need a POST",
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "The security review",
          summary: "Close three holes before the shop opens",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Opening day is tomorrow",
              body: "A small shop asks you to look at its site before it opens. You find three holes: the search page, the login cookie and the form that sends orders. None of them shows up when you use the site normally. Close them one by one.",
            },
            {
              kind: "write",
              title: "Hole 1: the search page",
              prompt:
                "The page repeats what someone searched for, and anyone can send a link with a search in it. Show `Results for:` and the word in `title`, so people see it exactly as typed and nothing in it runs",
              lang: "js",
              page: true,
              before:
                'const title = document.querySelector("#title")\nconst word = "<img src=x onerror=steal()>"',
              solution: "title.textContent = `Results for: ${word}`",
              sim: 'console.log("The page shows: " + title.textContent)\nconsole.log("steal() ran: " + (page.ran ? "yes" : "no"))',
              expected:
                "The page shows: Results for: <img src=x onerror=steal()>\nsteal() ran: no",
              cases: [
                {
                  when: "someone searches for tea",
                  before:
                    'const title = document.querySelector("#title")\nconst word = "tea"',
                  expected: "The page shows: Results for: tea\nsteal() ran: no",
                },
              ],
              hints: [
                "The word comes from a stranger, so the browser may never read it as HTML",
                "There are two ways to fill an element. One of them only ever shows text",
                "Set the textContent of title to a template string with the word in it",
              ],
            },
            {
              kind: "write",
              title: "Hole 2: the login cookie",
              prompt:
                "Right now the login answers with `Set-Cookie: shop=a91c; Path=/`. Write a better one with the same name and value: no script may read it, plain HTTP may never carry it, and a form on another site goes without it",
              lang: "http",
              before: "POST /login",
              solution:
                "Set-Cookie: shop=a91c; Path=/; HttpOnly; Secure; SameSite=Lax",
              sim: 'console.log("A page in the shop " + carry("shop"))\nconsole.log("Plain HTTP " + carry("shop", { http: true }))\nconsole.log("A form on another site " + carry("shop", { other: true }))\nconsole.log("A script on the page " + carry("shop", { script: true }))',
              expected:
                "A page in the shop sends shop=a91c\nPlain HTTP sends nothing\nA form on another site sends nothing\nA script on the page reads nothing",
              hints: [
                "Three things may not happen, and each one has its own flag",
                "Keep what's there and add to it, with a ; before each flag. One of the three takes a value",
                "Add HttpOnly, Secure and SameSite=Lax after Path=/",
              ],
            },
            {
              kind: "write",
              title: "Hole 3: the order form",
              prompt:
                "A GET only shows a page, so it's fine from anywhere. Everything else changes something, so it has to come from the shop's own `site`. Write the inside of `allow`, so it gives back ok or blocked",
              lang: "js",
              before:
                'const site = "https://shop.example"\n\nfunction allow(method, origin) {',
              after:
                '}\n\nconsole.log(allow("GET", "https://news.example"))\nconsole.log(allow("POST", "https://shop.example"))\nconsole.log(allow("POST", "https://evil.example"))',
              solution:
                '  if (method === "GET") return "ok"\n  if (origin === site) return "ok"\n  return "blocked"',
              expected: "ok\nok\nblocked",
              cases: [
                {
                  when: "another site sends a DELETE",
                  after:
                    '}\n\nconsole.log(allow("DELETE", "https://evil.example"))',
                  expected: "blocked",
                },
                {
                  when: "the address only starts like the shop's",
                  after:
                    '}\n\nconsole.log(allow("POST", "https://shop.example.evil.example"))',
                  expected: "blocked",
                },
              ],
              hints: [
                "There are two ways to be fine, and everything else is blocked",
                "Look at the method first. Only when it isn't a GET does the origin matter, and it has to be exactly the shop's",
                'If method === "GET", return "ok". If origin === site, return "ok". After that, return "blocked"',
              ],
            },
            {
              kind: "essay",
              title: "Can we skip one",
              question:
                "The owner is in a hurry and asks: can we only add HttpOnly to the old cookie now, and do everything else next month? Describe one attack that would still work, and why the server falls for it.",
              points: [
                "Names an attack HttpOnly doesn't stop: a form on another site that sends a request, or a bad script on the page that sends requests while it's open",
                "The browser adds the cookie to that request by itself, so to the server it looks like the logged-in person",
              ],
              sample:
                "HttpOnly only stops scripts from reading the cookie. A script that gets in through the search page can still send an order while the page is open, and the browser adds the cookie by itself. The server sees a normal request from a logged-in customer, so it does what it says. That's why all three have to be fixed before opening.",
            },
          ],
        },
      ],
    },
    {
      id: "advanced",
      goal: "design a login and defend every choice",
      needs: "Auth Intermediate",
      lessons: [
        {
          slug: "refresh",
          title: "Short and long tokens",
          summary: "Access tokens and refresh tokens",
          blocks: [
            {
              kind: "read",
              title: "A day pass and a member card",
              body: "A stolen token works until it expires, so make it a day pass that runs out fast. When it does, the browser shows a refresh token, like a member card you only use at the front desk, and gets a new pass. The desk swaps the card each time too, so an old copy gives a thief away.",
              figure: "refresh",
            },
            {
              kind: "write",
              title: "Set the clock",
              prompt:
                "`login` is the moment Ana logged in, in milliseconds, the way `Date.now()` gives it. A JWT counts exp in seconds. Print the exp for a pass that lasts 15 minutes",
              lang: "js",
              before: "const login = 5000000",
              solution: "console.log(login / 1000 + 15 * 60)",
              expected: "5900",
              cases: [
                {
                  when: "login is 1767225600000",
                  before: "const login = 1767225600000",
                  expected: "1767226500",
                },
              ],
              hints: [
                "Three units are mixed up here: milliseconds, seconds and minutes. Turn them all into seconds first",
                "A second has 1000 milliseconds, and a minute has 60 seconds",
                "Divide login by 1000, then add 15 times 60",
              ],
            },
            {
              kind: "write",
              title: "Pass, card or password",
              prompt:
                "`pass` is the short token and `card` is the refresh token. Give back ok while the pass works, refresh when only the card still works, and log in when both ran out. A token works up to the second in its `exp`, and from then on it doesn't",
              lang: "js",
              before: "function next(pass, card, now) {",
              after:
                "}\n\nconst pass = { exp: 900 }\nconst card = { exp: 5000 }\nconsole.log(next(pass, card, 300))\nconsole.log(next(pass, card, 1200))\nconsole.log(next(pass, card, 7000))",
              solution:
                '  if (pass.exp > now) return "ok"\n  if (card.exp > now) return "refresh"\n  return "log in"',
              expected: "ok\nrefresh\nlog in",
              cases: [
                {
                  when: "the pass ends at 300 and the card at 600",
                  after:
                    "}\n\nconst pass = { exp: 300 }\nconst card = { exp: 600 }\nconsole.log(next(pass, card, 299))\nconsole.log(next(pass, card, 450))\nconsole.log(next(pass, card, 800))",
                  expected: "ok\nrefresh\nlog in",
                },
                {
                  when: "the card runs out before the pass does",
                  after:
                    "}\n\nconsole.log(next({ exp: 900 }, { exp: 500 }, 600))",
                  expected: "ok",
                },
                {
                  when: "the pass and then the card run out this very second",
                  after:
                    "}\n\nconst pass = { exp: 900 }\nconst card = { exp: 5000 }\nconsole.log(next(pass, card, 900))\nconsole.log(next(pass, card, 5000))",
                  expected: "refresh\nlog in",
                },
              ],
              hints: [
                "The browser tries the easy thing first. Which of the two would it rather use?",
                "Something still works while its exp is bigger than now. Check the pass, and only then the card",
                'If pass.exp > now, return "ok". If card.exp > now, return "refresh". After both, return "log in"',
              ],
            },
            {
              kind: "quiz",
              title: "Two people, one card",
              question:
                "A thief copies Ana's refresh token and uses it first. An hour later Ana's browser uses the same one. What should the server do?",
              options: [
                "Give Ana a new pair, she's the real one",
                "Cancel the login, so both have to log in",
                "Give both a new pair",
              ],
              answer: 1,
              why: "It can't tell which of the two is Ana. It only knows the card was used twice, so it stops both, and only Ana has the password",
            },
            {
              kind: "order",
              title: "When the access token runs out",
              prompt:
                "Ana opens her orders, but her access token ran out a minute ago. She doesn't notice anything. This browser doesn't look at `exp` itself, it waits for the server's answer. Put the steps in order. One of them is a mistake",
              actors: ["Browser", "Server"],
              pieces: [
                {
                  who: 0,
                  text: "Asks for the orders with the old access token",
                },
                {
                  who: 1,
                  text: "Sees that the token's `exp` has passed, and answers 401",
                  early:
                    "The server hasn't received a token yet, so there's no `exp` to look at",
                },
                {
                  who: 0,
                  text: "Asks for a new access token, with the refresh token from its HttpOnly cookie",
                  early:
                    "This browser only learns from the server that its access token ran out, and the server hasn't said that yet",
                },
                {
                  who: 1,
                  text: "Sends a new access token, and a new refresh token for next time",
                  early:
                    "Nobody showed the server a refresh token yet, so it can't know who gets the new ones",
                },
                {
                  who: 0,
                  text: "Asks for the orders again with the new access token",
                  early:
                    "The browser doesn't have a new access token yet, so the server would answer 401",
                },
                {
                  who: 1,
                  text: "Sends the orders",
                  early:
                    "The server hasn't seen a valid access token for this request, so it can't give out Ana's orders",
                },
              ],
              extra: [
                {
                  who: 0,
                  text: "Keeps the new refresh token in `localStorage`, so it's easy to find",
                  why: "Every script on the page can read `localStorage`. A bad script could take the refresh token and keep making new access tokens with it. In an HttpOnly cookie no script can read it",
                },
              ],
              start: [2, 5, 0, 6, 4, 1, 3],
              hint: "Which token does each step need, and which step brings that token?",
              why: "The access token goes along with every request, so it's short-lived: a stolen one soon stops working. The refresh token lives longer and can make new access tokens. That makes it worth more to a thief, so it stays in an HttpOnly cookie and gets replaced every time it's used",
            },
          ],
        },
        {
          slug: "logout",
          title: "Logging out",
          summary: "Why a JWT is hard to cancel",
          blocks: [
            {
              kind: "read",
              title: "Cutting off the wristband",
              body: "Logging out deletes the cookie, like cutting off your wristband. But a stolen copy still has a good seal, so the guards let it in until it expires. That's why the server also cancels the refresh token: once the short access token runs out, there's no way to get another.",
            },
            {
              kind: "write",
              title: "Delete the cookie",
              prompt:
                "Ana presses log out. Write the header the server answers with, so the browser drops the token right away",
              lang: "http",
              before:
                "POST /login\nSet-Cookie: token=eyJhbGci…; Path=/; Max-Age=900\n\nPOST /logout",
              solution: "Set-Cookie: token=; Path=/; Max-Age=0",
              sim: 'console.log("The next page " + carry("token"))',
              expected: "The next page sends nothing",
              hints: [
                "The server can set the same cookie again. The new one takes the place of the old one",
                "One part of the login header says how many seconds the cookie has to live. How many should be left now?",
                "Set token to nothing, keep Path=/ the same, and give it a Max-Age of 0",
              ],
            },
            {
              kind: "write",
              title: "Log out the other devices",
              prompt:
                "Someone logs out all their other devices. `here` is the token of the one they're using now, so it stays, and so do other people's tokens. `tokens.delete(id)` cancels one",
              lang: "js",
              before:
                TOKENS +
                "\nfunction logOutOthers(name, here) {\n  for (const [id, owner] of tokens) {",
              after: '  }\n}\n\nlogOutOthers("Ana", "r_e310")\n' + LEFT,
              solution:
                "    if (owner === name && id !== here) tokens.delete(id)",
              expected: "r_77aa Budi\nr_e310 Ana",
              cases: [
                {
                  when: "Ana does it from the device with r_52c9",
                  after: '  }\n}\n\nlogOutOthers("Ana", "r_52c9")\n' + LEFT,
                  expected: "r_52c9 Ana\nr_77aa Budi",
                },
                {
                  when: "Budi is logged in on just one device",
                  after: '  }\n}\n\nlogOutOthers("Budi", "r_77aa")\n' + LEFT,
                  expected: "r_52c9 Ana\nr_77aa Budi\nr_e310 Ana",
                },
              ],
              hints: [
                "A token has to go only when two things are true about it",
                "Is it this person's token? And is it a different one from here? !== means not the same, and && between two checks means both",
                "If owner === name && id !== here, delete that id from tokens",
              ],
            },
            {
              kind: "quiz",
              title: "Ten minutes left",
              question:
                "A thief has a copy of Ana's access token, which expires at 10:10. Ana logs out at 10:00 and the server cancels her refresh token. When does the thief get in?",
              options: [
                "At 10:05, but not at 10:15",
                "At 10:05 and at 10:15",
                "Never again after 10:00",
              ],
              answer: 0,
              why: "The seal is still good until 10:10. After that they'd need a new pass, and the refresh token is cancelled",
            },
            {
              kind: "quiz",
              title: "This very second",
              question:
                "A bank must be able to kick someone out at once. It uses JWTs that live 24 hours. What fixes that?",
              options: [
                "Add HttpOnly to the cookie",
                "Sign with a longer secret",
                "Check a list on the server on every request",
              ],
              answer: 2,
              why: "Someone has to say no before the token runs out. That's a list of cancelled tokens, or session ids, which the server looks up anyway",
            },
          ],
        },
        {
          slug: "pick",
          title: "Pick the storage",
          summary: "Five real cases, you decide",
          blocks: [
            {
              kind: "read",
              title: "The short version",
              body: "Keep a login token in an `HttpOnly`, `Secure`, `SameSite` cookie, not in `localStorage`. It's like locking up at night: the box, the door and the guard each stop something different, so you use all of them.",
              code: {
                lang: "text",
                src: "HttpOnly         no script reads it\nPlain text only  keeps bad scripts out\nSameSite+Origin  blocks other sites\nShort expiry     a stolen token dies\nServer logout    no more new tokens",
              },
            },
            {
              kind: "quiz",
              title: "Case 1: an online shop",
              question:
                "A shop keeps its JWT in the cookie below, for 30 days. There's no refresh token. What's the weakest spot?",
              code: {
                lang: "text",
                src: "Set-Cookie: token=eyJhbGci…;\n  HttpOnly; Secure; SameSite=Lax;\n  Path=/; Max-Age=2592000",
              },
              options: [
                "A script can read the token",
                "Someone on the wifi can read the token",
                "A stolen copy works for weeks",
              ],
              answer: 2,
              why: "The flags are all there. The time isn't short, so a copy that leaks some other way stays useful for up to 30 days",
            },
            {
              kind: "quiz",
              title: "Case 2: three things to save",
              question:
                "Your site saves a login token, the dark mode choice and the last search word. Which may go in localStorage?",
              options: [
                "All three, if the token is signed",
                "Dark mode and the search word",
                "None of them",
              ],
              answer: 1,
              why: "Nobody can log in with a color theme. A signature stops people from changing a token, not from using a copy",
            },
            {
              kind: "quiz",
              title: "Case 3: someone else's API",
              question:
                "Your page has no server of its own. Another company's API wants a token in a header, so your code has to hold it. Which place is the least risky?",
              options: [
                "A variable",
                "localStorage",
                "A cookie your scripts can read",
              ],
              answer: 0,
              why: "It's gone after a reload and harder to grab, but a bad script can still get at it. Safer still: add a small server that holds the token and gives the page an HttpOnly cookie",
            },
            {
              kind: "essay",
              title: "Case 4: it can wait",
              question:
                "Someone reports an XSS hole on your site. A teammate says it can wait, because the login token is in an HttpOnly cookie. What are they right about, and why should you still fix it today?",
              points: [
                "They're right that a script can't read or copy the token out of an HttpOnly cookie",
                "The browser still adds the cookie to requests the bad script sends, so the attacker can act as anyone who has the page open",
              ],
              sample:
                "They're right that the script can't read the token, so nobody can copy it and use it later from another computer. But the script runs on our page, and the browser adds the cookie to every request it sends. While someone has the page open, the attacker can do anything that person can do, so the hole has to be fixed now.",
            },
            {
              kind: "sort",
              title: "Case 5: the audit",
              question:
                "You check what a site does with logins, and what it keeps in the browser. What can't wait?",
              groups: ["Fix it today", "Leave it"],
              items: [
                {
                  text: "The login cookie has HttpOnly and SameSite, but no Secure. The site still opens on plain HTTP",
                  group: 0,
                  why: "One missing flag is enough. Over plain HTTP, anyone on the same wifi can read the cookie",
                },
                {
                  text: "The language someone picked is in localStorage, where any script can read it",
                  group: 1,
                  why: "Nobody can log in with a language, so a copy of it is worth nothing",
                },
                {
                  text: "The login cookie has no HttpOnly, because the page reads the name from the token",
                  group: 0,
                  why: "A good reason doesn't lock it. The server can send the name separately, and the token stays out of reach",
                },
                {
                  text: "Logging out deletes the cookies, but the refresh token still works on the server",
                  group: 0,
                  why: "Whoever has a copy doesn't care what the browser deleted. The server has to cancel it too",
                },
                {
                  text: "A 15 minute access token and a refresh token the server can cancel, in cookies with every flag",
                  group: 1,
                  why: "No script can read them and plain HTTP never carries them. The short one runs out by itself, the long one can be cancelled",
                },
                {
                  text: "The cookie that remembers a closed banner has no flags at all",
                  group: 1,
                  why: "It only knows a banner was closed. Nobody can act as you with that, so a leak costs nothing",
                },
              ],
              hint: "Ask this about each one: is a copy easy to get or hard to stop, and could someone log in with it?",
            },
          ],
        },
        {
          slug: "checkpoint-advanced",
          title: "The bank's login",
          summary: "Catch a copied card, and cut someone off right now",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Design it so it survives a theft",
              body: "A small bank gives you its login. It uses short access tokens and longer refresh tokens, and both sit in good cookies. Someday one of them gets copied anyway. Your job is what happens next: notice it, stop it, and explain to the owner what it costs.",
            },
            {
              kind: "write",
              title: "Swap the card",
              prompt:
                "Every refresh token works once. Write the inside of `refresh`. A token nobody knows gives back log in. A fresh one gets marked as used and gives back new pass. One that was used before means there's a copy, so set `cancelled` to true for that login and give back log in",
              lang: "js",
              before:
                'const cards = new Map()\ncards.set("r_1", { used: false })\nlet cancelled = false\n\nfunction refresh(id) {',
              after:
                '}\n\nconsole.log(refresh("r_1"), cancelled)\nconsole.log(refresh("r_1"), cancelled)',
              solution:
                '  if (!cards.has(id)) return "log in"\n  const card = cards.get(id)\n  if (card.used) {\n    cancelled = true\n    return "log in"\n  }\n  card.used = true\n  return "new pass"',
              expected: "new pass false\nlog in true",
              cases: [
                {
                  when: "nobody knows the token",
                  after: '}\n\nconsole.log(refresh("r_9"), cancelled)',
                  expected: "log in false",
                },
              ],
              hints: [
                "There are three kinds of token: unknown, fresh and used. Which one can you rule out first?",
                "Get the card from the map once you know it's there. Its used field tells the last two apart, and one of them has to change it",
                'If !cards.has(id), return "log in". If the card is used, set cancelled to true and return "log in". Else set used to true and return "new pass"',
              ],
            },
            {
              kind: "write",
              title: "Out, right now",
              prompt:
                "Support has to be able to stop a stolen login within a second. `blocked` holds the logins they stopped. Write the inside of `check`, which runs on every request: give back 401 from the second in `exp` on, or when its login is blocked, else 200",
              lang: "js",
              before:
                'const blocked = new Map()\nblocked.set("login_7", true)\n\nfunction check(pass, now) {',
              after:
                '}\n\nconsole.log(check({ login: "login_3", exp: 500 }, 200))\nconsole.log(check({ login: "login_7", exp: 500 }, 200))\nconsole.log(check({ login: "login_3", exp: 500 }, 900))',
              solution:
                "  if (pass.exp <= now) return 401\n  if (blocked.has(pass.login)) return 401\n  return 200",
              expected: "200\n401\n401",
              cases: [
                {
                  when: "the pass runs out this very second",
                  after:
                    '}\n\nconsole.log(check({ login: "login_3", exp: 500 }, 500))',
                  expected: "401",
                },
              ],
              hints: [
                "Two different reasons lead to the same number",
                "One reason is about time, the other is about a list. The pass says which login it belongs to",
                "If pass.exp <= now, return 401. If blocked.has(pass.login), return 401. After that, return 200",
              ],
            },
            {
              kind: "essay",
              title: "What it costs",
              question:
                "The owner says: checking the blocked list on every request makes the site slower. Let's drop it and make passes last 5 minutes. What does the bank win with that, what can still go wrong, and what would you choose for a bank?",
              points: [
                "Without the list the server doesn't have to look anything up on each request, so it's quicker and simpler",
                "A stolen pass keeps working until it runs out, so support can't stop a thief for up to 5 minutes",
                "Makes a choice for the bank and gives a reason for it",
              ],
              sample:
                "Without the list every request saves a lookup, and that's the whole point of a token that carries its own facts. But then nobody can stop a stolen pass, and a thief has up to 5 minutes to move money. For a bank I'd keep the list, at least for sending money, because one small lookup is cheaper than one stolen transfer. For a page that only shows news, 5 minutes would be fine.",
            },
          ],
        },
      ],
    },
  ],
})
