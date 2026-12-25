import type { Path } from "../types"

// A typed answer is matched as text, so list the other ways to write the same code.
const GET_TOKEN = [
  'localStorage.getItem("token")',
  "localStorage.getItem('token')",
  "localStorage.getItem(`token`)",
  'localStorage["token"]',
  "localStorage['token']",
  "localStorage.token",
].flatMap((code) => [code, `${code};`])

const SAFE_LINE = [
  "box.textContent = comment",
  "box.textContent=comment",
  "box.innerText = comment",
  "box.innerText=comment",
].flatMap((code) => [code, `${code};`])

// The three flags work in any order, and Strict is as good an answer as Lax.
const THREE_FLAGS = ["SameSite=Lax", "SameSite=Strict"].flatMap((sameSite) =>
  [
    ["HttpOnly", "Secure", sameSite],
    ["HttpOnly", sameSite, "Secure"],
    ["Secure", "HttpOnly", sameSite],
    ["Secure", sameSite, "HttpOnly"],
    [sameSite, "HttpOnly", "Secure"],
    [sameSite, "Secure", "HttpOnly"],
  ].map((flags) => flags.join("; "))
)

export const auth: Path = {
  slug: "auth",
  title: "How auth works",
  summary: "Where to keep a JWT, how tokens get stolen and how to log out",
  lang: "Beginner",
  lessons: [
    {
      slug: "who",
      title: "Who you are, what you may do",
      summary: "Two questions every request answers",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "Front desk, then doors",
          body: "At an office, the front desk checks your ID, then your badge decides which doors open. Checking who you are is authentication. Deciding what you may do is authorization, and each one has its own way to say no.",
          code: {
            lang: "js",
            src: "401 // Who are you? Log in first\n403 // I know you, but it's not allowed",
          },
        },
        {
          kind: "run",
          title: "Nobody there",
          prompt:
            "The first request has no user, but it still gets 200. Write the check that turns it away with the right number",
          lang: "js",
          starter:
            'const requests = [\n  { user: "", admin: false },\n  { user: "Budi", admin: false },\n  { user: "Ana", admin: true },\n]\n\nfor (const r of requests) {\n  let status = 200\n  // write your check here\n\n  console.log(status)\n}\n\n// !x is true when x is empty or false',
          solution:
            'const requests = [\n  { user: "", admin: false },\n  { user: "Budi", admin: false },\n  { user: "Ana", admin: true },\n]\n\nfor (const r of requests) {\n  let status = 200\n  if (!r.user) status = 401\n\n  console.log(status)\n}\n\n// !x is true when x is empty or false',
          expected: "401\n200\n200",
          hint: "Use if with r.user. The last comment shows how to ask if something is empty",
        },
        {
          kind: "run",
          title: "Not your door",
          prompt:
            "This page is for admins only. Write the check that stops Budi, while the first request keeps its 401",
          lang: "js",
          starter:
            'const requests = [\n  { user: "", admin: false },\n  { user: "Budi", admin: false },\n  { user: "Ana", admin: true },\n]\n\nfor (const r of requests) {\n  let status = 200\n  // write your check here\n\n  if (!r.user) status = 401\n  console.log(status)\n}',
          solution:
            'const requests = [\n  { user: "", admin: false },\n  { user: "Budi", admin: false },\n  { user: "Ana", admin: true },\n]\n\nfor (const r of requests) {\n  let status = 200\n  if (!r.admin) status = 403\n\n  if (!r.user) status = 401\n  console.log(status)\n}',
          expected: "401\n403\n200",
          hint: "The server knows who Budi is, so 401 is wrong for him. Look at the other field on r",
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
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "A ticket or a wristband",
          body: "A session id is a coat check ticket: just a number, and the server looks up who it belongs to. A JWT is the wristband from the last path: your name is written on it, so the server only checks the seal.",
          code: {
            lang: "js",
            src: '// session id: the server looks it up\nsessions.get("s_81f3") // "Ana"\n\n// JWT: the facts are inside the token\n{ "name": "Ana", "exp": 1767225600 }',
          },
        },
        {
          kind: "run",
          title: "Look up the tickets",
          prompt:
            "Two requests come in, and one id is made up. Print who the server finds for each id",
          lang: "js",
          starter:
            'const sessions = new Map()\nsessions.set("s_81f3", "Ana")\nsessions.set("s_04bc", "Budi")\n\nfor (const id of ["s_04bc", "s_9999"]) {\n  // write your line here\n}',
          solution:
            'const sessions = new Map()\nsessions.set("s_81f3", "Ana")\nsessions.set("s_04bc", "Budi")\n\nfor (const id of ["s_04bc", "s_9999"]) {\n  console.log(sessions.get(id))\n}',
          expected: "Budi\nundefined",
          hint: "You looked keys up in a Map in the hash tables path. A made-up id finds nothing, and that's fine",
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
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "Three places for a key",
          body: "A token is a house key. `localStorage` is a hook by the door, where any script on the page can take it. A variable is your hand, empty again after a reload. An `HttpOnly` cookie is a locked box the browser carries for you, and for most web apps that's where a JWT belongs.",
          figure: "storage",
        },
        {
          kind: "fill",
          title: "Any script can do this",
          prompt:
            "The site saved a token on line 1. Write the code that a stranger's script on the same page would use to read it",
          lang: "javascript",
          before: 'localStorage.setItem("token", "eyJhbGci…")\n\nconst copy = ',
          after: "",
          answers: GET_TOKEN,
          hint: "setItem has a partner that reads. It only needs the name, and it starts on localStorage too",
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
      slug: "steal",
      title: "How a token gets stolen",
      summary: "XSS, a stranger's script on your page",
      minutes: 5,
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
          kind: "fill",
          title: "Close the door",
          prompt:
            "This line puts a visitor's comment on the page and runs any code hidden in it. Write the safe version of the whole line",
          lang: "javascript",
          before: "// unsafe: box.innerHTML = comment\n",
          after: "",
          answers: SAFE_LINE,
          hint: "Go back one step and look at how the name is shown as plain text. Same idea, other names",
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
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Locked, but still in the house",
          body: "With `HttpOnly`, no script can open the box, so the token can't be copied and taken home. But a burglar in the house can still use the box while they're there. The browser adds the cookie to every request to your site, even one a bad script sends.",
          figure: "http-only",
        },
        {
          kind: "run",
          title: "What a script sees",
          prompt:
            "A script runs on this page. Print the names of the cookies it can read",
          lang: "js",
          starter:
            'const cookies = [\n  { name: "theme", httpOnly: false },\n  { name: "token", httpOnly: true },\n  { name: "lang", httpOnly: false },\n]\n\nfor (const c of cookies) {\n  // write your line here\n}',
          solution:
            'const cookies = [\n  { name: "theme", httpOnly: false },\n  { name: "token", httpOnly: true },\n  { name: "lang", httpOnly: false },\n]\n\nfor (const c of cookies) {\n  if (!c.httpOnly) console.log(c.name)\n}',
          expected: "theme\nlang",
          hint: "Two of the three should print. Check c.httpOnly before you print c.name",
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
      minutes: 5,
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
          kind: "fill",
          title: "Lock down a session",
          prompt:
            "A session id needs the same care as a token. Write all three flags, so scripts, plain HTTP and forms on other sites are covered",
          lang: "text",
          before: "Set-Cookie: session=s_81f3; Path=/;\n",
          after: "",
          answers: THREE_FLAGS,
          hint: "One flag per problem in the task. Put a ; and a space between them, and the last one needs a value",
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
      minutes: 7,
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
          kind: "run",
          title: "Check where it came from",
          prompt:
            "Three sites send a form. Write the check that says ok to the bank's own pages and nobody else",
          lang: "js",
          starter:
            'const site = "https://bank.example"\nconst origins = [\n  "https://bank.example",\n  "https://evil.example",\n  "https://bank.example.evil.example",\n]\n\nfor (const origin of origins) {\n  let answer = "blocked"\n  // write your check here\n\n  console.log(answer)\n}',
          solution:
            'const site = "https://bank.example"\nconst origins = [\n  "https://bank.example",\n  "https://evil.example",\n  "https://bank.example.evil.example",\n]\n\nfor (const origin of origins) {\n  let answer = "blocked"\n  if (origin === site) answer = "ok"\n\n  console.log(answer)\n}',
          expected: "ok\nblocked\nblocked",
          hint: "The last one only looks like the bank. The whole address has to be the same, not just the start",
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
      slug: "refresh",
      title: "Short and long tokens",
      summary: "Access tokens and refresh tokens",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "A day pass and a member card",
          body: "A stolen token works until it expires, so make it a day pass that runs out fast. When it does, the browser shows a refresh token, like a member card you only use at the front desk, and gets a new pass. The desk swaps the card each time too, so an old copy gives a thief away.",
          figure: "refresh",
        },
        {
          kind: "run",
          title: "Set the clock",
          prompt:
            "exp is a time in seconds. Ana logs in at second 5000 and her pass should last 15 minutes. Fix the exp line",
          lang: "js",
          starter: "const login = 5000\nconst exp = login\n\nconsole.log(exp)",
          solution:
            "const login = 5000\nconst exp = login + 15 * 60\n\nconsole.log(exp)",
          expected: "5900",
          hint: "How many seconds are in 15 minutes? They start counting at login",
        },
        {
          kind: "run",
          title: "Which pass is old",
          prompt:
            "Print refresh for a pass that ran out and ok for one that still works",
          lang: "js",
          starter:
            'const now = 1000\nconst passes = [\n  { name: "first", exp: 400 },\n  { name: "second", exp: 1900 },\n]\n\nfor (const p of passes) {\n  // write your check here\n}',
          solution:
            'const now = 1000\nconst passes = [\n  { name: "first", exp: 400 },\n  { name: "second", exp: 1900 },\n]\n\nfor (const p of passes) {\n  if (p.exp > now) {\n    console.log("ok")\n  } else {\n    console.log("refresh")\n  }\n}',
          expected: "refresh\nok",
          hint: "Compare p.exp with now. You need an if and an else, each with its own console.log",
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
          kind: "quiz",
          title: "The odd one out",
          question:
            "A teammate keeps the access token in an HttpOnly cookie, but puts the refresh token in localStorage because it's used less. A bad script gets in. What now?",
          options: [
            "Little harm, a refresh token opens nothing",
            "It's fine, the access token is safe",
            "The thief can keep making new passes",
          ],
          answer: 2,
          why: "The refresh token is worth more, because it lives longer and makes new passes. It belongs in an HttpOnly cookie too",
        },
      ],
    },
    {
      slug: "logout",
      title: "Logging out",
      summary: "Why a JWT is hard to cancel",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "Cutting off the wristband",
          body: "Logging out deletes the cookie, like cutting off your wristband. But a stolen copy still has a good seal, so the guards let it in until it expires. That's why the server also cancels the refresh token: once the short access token runs out, there's no way to get another.",
        },
        {
          kind: "fill",
          title: "Delete the cookie",
          prompt:
            "At login the cookie gets 900 seconds to live. Write the part of the logout header that ends it right away",
          lang: "text",
          before:
            "at login:\nSet-Cookie: token=eyJhbGci…; Path=/; Max-Age=900\n\nat logout:\nSet-Cookie: token=; Path=/; ",
          after: "",
          answers: ["Max-Age=0", "max-age=0", "Max-age=0"],
          hint: "Same setting as at login. How many seconds should be left?",
        },
        {
          kind: "run",
          title: "Log out everywhere",
          prompt:
            "Ana presses log out on every device. Cancel her refresh tokens and leave Budi's alone. tokens.delete(id) drops one",
          lang: "js",
          starter:
            'const tokens = new Map()\ntokens.set("r_52c9", "Ana")\ntokens.set("r_77aa", "Budi")\ntokens.set("r_e310", "Ana")\n\nfor (const id of ["r_52c9", "r_77aa", "r_e310"]) {\n  // write your line here\n}\n\nconsole.log(tokens.size)\nconsole.log(tokens.has("r_77aa"))',
          solution:
            'const tokens = new Map()\ntokens.set("r_52c9", "Ana")\ntokens.set("r_77aa", "Budi")\ntokens.set("r_e310", "Ana")\n\nfor (const id of ["r_52c9", "r_77aa", "r_e310"]) {\n  if (tokens.get(id) === "Ana") tokens.delete(id)\n}\n\nconsole.log(tokens.size)\nconsole.log(tokens.has("r_77aa"))',
          expected: "1\ntrue",
          hint: "First find out whose token it is. A Map gives you that when you ask with the id",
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
      minutes: 7,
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
          kind: "quiz",
          title: "Case 4: it can wait",
          question:
            "Someone reports an XSS hole. A teammate says it can wait, because the token is in an HttpOnly cookie. What could an attacker do today?",
          options: [
            "Copy the tokens of everyone who visits",
            "Act as anyone who has the page open",
            "Nothing until a token expires",
          ],
          answer: 1,
          why: "The browser adds the cookie to the script's requests. HttpOnly makes the hole smaller, it doesn't close it",
        },
        {
          kind: "run",
          title: "Case 5: the audit",
          prompt:
            "Every login cookie needs both flags. Print the name of each cookie that's missing one",
          lang: "js",
          starter:
            'const cookies = [\n  { name: "token", httpOnly: true, secure: true },\n  { name: "session", httpOnly: true, secure: false },\n  { name: "refresh", httpOnly: false, secure: true },\n]\n\nfor (const c of cookies) {\n  // write your checks here\n}',
          solution:
            'const cookies = [\n  { name: "token", httpOnly: true, secure: true },\n  { name: "session", httpOnly: true, secure: false },\n  { name: "refresh", httpOnly: false, secure: true },\n]\n\nfor (const c of cookies) {\n  if (!c.httpOnly) console.log(c.name)\n  if (!c.secure) console.log(c.name)\n}',
          expected: "session\nrefresh",
          hint: "Two problems to look for, so two checks. A cookie with both flags prints nothing",
        },
      ],
    },
  ],
}
