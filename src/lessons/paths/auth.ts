import type { Path } from "../types"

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
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "Front desk, then doors",
          body: "At an office, the front desk checks your ID, then your badge decides which doors open. Checking who you are is authentication. Deciding what you may do is authorization, and each one has its own way to say no.",
          code: {
            lang: "js",
            src: "401 // Who are you? Log in first\n403 // I know you, but this isn't allowed",
          },
        },
        {
          kind: "run",
          title: "Say no the right way",
          prompt:
            "Ana is logged in but isn't an admin. Change the second 401 to the right number for her",
          lang: "js",
          starter:
            'const user = { name: "Ana", admin: false }\n\nif (!user) {\n  console.log(401)\n} else if (!user.admin) {\n  console.log(401)\n} else {\n  console.log(200)\n}',
          solution:
            'const user = { name: "Ana", admin: false }\n\nif (!user) {\n  console.log(401)\n} else if (!user.admin) {\n  console.log(403)\n} else {\n  console.log(200)\n}',
          expected: "403",
          hint: "The server knows who Ana is, so it's the other number: 403",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question:
            "A request comes in with an expired token. What should the server answer?",
          options: ["403", "401", "200"],
          answer: 1,
          why: "An expired token proves nothing, so the server doesn't know who's asking",
        },
      ],
    },
    {
      slug: "session",
      title: "Session id or JWT",
      summary: "Two ways to remember a login",
      minutes: 3,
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
          title: "Look up the ticket",
          prompt:
            "The server only has the ticket number. Look it up in sessions so it prints Ana",
          lang: "js",
          starter:
            'const sessions = new Map()\nsessions.set("s_81f3", "Ana")\n\nconst id = "s_81f3"\nconsole.log(id)',
          solution:
            'const sessions = new Map()\nsessions.set("s_81f3", "Ana")\n\nconst id = "s_81f3"\nconsole.log(sessions.get(id))',
          expected: "Ana",
          hint: "A Map hands a value back with get: sessions.get(id)",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "What can a server do with a JWT that it can't with an id?",
          options: [
            "Hide the name inside it",
            "Make it impossible to steal",
            "Know who you are without looking anything up",
          ],
          answer: 2,
          why: "The facts travel inside the token. An id means nothing until the server looks it up",
        },
        {
          kind: "quiz",
          title: "If someone copies it",
          question:
            "Someone copies Ana's JWT to their own laptop. Does it work?",
          options: [
            "Yes, whoever holds it gets in",
            "No, it only works on Ana's laptop",
            "No, the signature breaks",
          ],
          answer: 0,
          why: "The seal proves the token is real, not who is holding it. A session id has the same problem, so where you keep it matters",
        },
      ],
    },
    {
      slug: "storage",
      title: "Where to keep a token",
      summary: "localStorage, a variable or a cookie",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Three places for a key",
          body: "A token is a house key. `localStorage` is a hook by the door, where any script on the page can take it. A variable is your hand, empty again after a reload. An `HttpOnly` cookie is a locked box the browser carries for you, and for most web apps that's where a JWT belongs.",
          figure: "storage",
        },
        {
          kind: "fill",
          title: "Take the key off the hook",
          prompt:
            "Any script on the page can run this line. Fill the method that reads the token",
          lang: "javascript",
          before: "const token = localStorage.",
          after: '("token")',
          answers: ["getItem"],
          hint: "setItem saves a value. The one that reads it is getItem",
        },
        {
          kind: "quiz",
          title: "After a reload",
          question: "Ana reloads the page. Which place loses the token?",
          options: ["localStorage", "A variable", "An HttpOnly cookie"],
          answer: 1,
          why: "Variables start over with the page. The other two are kept by the browser",
        },
        {
          kind: "quiz",
          title: "The big question",
          question: "Where should a normal web app keep its JWT?",
          options: [
            "In localStorage",
            "In the page's HTML",
            "In an HttpOnly cookie",
          ],
          answer: 2,
          why: "It survives a reload and no script can read it. The next lessons show what that saves you from, and what it costs",
        },
      ],
    },
    {
      slug: "steal",
      title: "How a token gets stolen",
      summary: "XSS, a stranger's script on your page",
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "A burglar in the house",
          body: "XSS is when an attacker's script runs on your page, for example from a comment your site shows without cleaning it. It's a burglar who's already inside: any key on a hook is theirs, and they can take a copy home.",
          figure: "steal",
        },
        {
          kind: "fill",
          title: "Close the door",
          prompt:
            "innerHTML would run code hidden in a comment. Fill the property that shows it as plain text",
          lang: "javascript",
          before: "// not this: box.innerHTML = comment\nbox.",
          after: " = comment",
          answers: ["textContent"],
          hint: "You want the content as text: textContent",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question:
            "The token was copied out of localStorage and Ana closes the page. Is she safe?",
          options: [
            "Yes, the script stopped",
            "Yes, closing the page clears localStorage",
            "No, the attacker has a copy that works until it expires",
          ],
          answer: 2,
          why: "The copy lives on the attacker's computer now, so nothing Ana closes can reach it",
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
            "This prints every cookie. Change the if so it only prints the ones a script can read",
          lang: "js",
          starter:
            'const cookies = [\n  { name: "theme", httpOnly: false },\n  { name: "token", httpOnly: true },\n]\n\nfor (const c of cookies) {\n  if (true) console.log(c.name)\n}',
          solution:
            'const cookies = [\n  { name: "theme", httpOnly: false },\n  { name: "token", httpOnly: true },\n]\n\nfor (const c of cookies) {\n  if (!c.httpOnly) console.log(c.name)\n}',
          expected: "theme",
          hint: "A script can read it when httpOnly is not true: !c.httpOnly",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question:
            "A bad script runs on a page whose token is in an HttpOnly cookie. What can it still do?",
          options: [
            "Send requests as Ana while the page is open",
            "Copy the token and use it next week",
            "Nothing at all",
          ],
          answer: 0,
          why: "HttpOnly protects the token, not the page. You still have to keep bad scripts out",
        },
      ],
    },
    {
      slug: "flags",
      title: "Three cookie flags",
      summary: "HttpOnly, Secure and SameSite",
      minutes: 3,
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
          title: "Keep scripts out",
          prompt: "Fill the flag that stops scripts from reading the token",
          lang: "text",
          before: "Set-Cookie: token=eyJhbGci…; ",
          after: ";\n  Secure; SameSite=Lax; Path=/",
          answers: ["HttpOnly", "httponly", "httpOnly", "HTTPOnly"],
          hint: "Only HTTP may carry it: HttpOnly",
        },
        {
          kind: "run",
          title: "Keep it on HTTPS",
          prompt: "One flag is missing. Add it between the two that are there",
          lang: "js",
          starter:
            'const flags = [\n  "HttpOnly",\n  "SameSite=Lax",\n]\n\nfor (const f of flags) console.log(f)',
          solution:
            'const flags = [\n  "HttpOnly",\n  "Secure",\n  "SameSite=Lax",\n]\n\nfor (const f of flags) console.log(f)',
          expected: "HttpOnly\nSecure\nSameSite=Lax",
          hint: 'It\'s the HTTPS one. Add "Secure", on its own line',
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question:
            "Someone on the café wifi reads all plain HTTP traffic. Which flag keeps the token out of it?",
          options: ["HttpOnly", "Secure", "SameSite"],
          answer: 1,
          why: "Secure cookies only travel over HTTPS, where the traffic is encrypted",
        },
      ],
    },
    {
      slug: "csrf",
      title: "The cost of a cookie",
      summary: "CSRF, a request you didn't mean to send",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "The helper who signs anything",
          body: "The browser adds your cookie by itself, like a helper who signs any letter put in front of them. So another site can send a hidden form to your bank, and your cookie may go along. That trick is called CSRF, and `SameSite=Lax` tells the helper not to sign it.",
          figure: "csrf",
        },
        {
          kind: "quiz",
          title: "Only cookies",
          question: "Why doesn't a token in localStorage have this problem?",
          options: [
            "localStorage is encrypted",
            "The browser never sends it by itself",
            "Other sites can't send forms",
          ],
          answer: 1,
          why: "Your own code has to attach it. That's the trade: localStorage is open to XSS, cookies need care with CSRF",
        },
        {
          kind: "read",
          title: "A second lock",
          body: "One lock is not enough, because `SameSite` trusts every subdomain of your site. So the server checks too, like a guard asking where a letter came from. On requests that change something, it reads the `Origin` header the browser adds, or asks for a secret CSRF token that only your own pages have.",
        },
        {
          kind: "run",
          title: "Check where it came from",
          prompt:
            "This lets every site in. Compare origin with site so it prints blocked",
          lang: "js",
          starter:
            'const site = "https://bank.example"\nconst origin = "https://evil.example"\n\nif (origin) {\n  console.log("ok")\n} else {\n  console.log("blocked")\n}',
          solution:
            'const site = "https://bank.example"\nconst origin = "https://evil.example"\n\nif (origin === site) {\n  console.log("ok")\n} else {\n  console.log("blocked")\n}',
          expected: "blocked",
          hint: "They have to match exactly: origin === site",
        },
        {
          kind: "quiz",
          title: "Plain links",
          question:
            "Lax still sends the cookie when you click a link from another site. So what should opening a link never do?",
          options: [
            "Delete or change something",
            "Show a page",
            "Load an image",
          ],
          answer: 0,
          why: "A link is a GET request. If GET could delete things, one click on a bad link would do it as you",
        },
      ],
    },
    {
      slug: "refresh",
      title: "Short and long tokens",
      summary: "Access tokens and refresh tokens",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "A day pass and a member card",
          body: "A stolen token works until it expires, so make it a day pass that runs out fast. When it does, the browser shows a refresh token, like a member card you only use at the front desk, and gets a new pass. The desk swaps the card each time too, so an old copy gives a thief away.",
          figure: "refresh",
        },
        {
          kind: "run",
          title: "Make it short",
          prompt:
            "This access token lives a whole day. Make it 15 minutes, so it prints 900 seconds",
          lang: "js",
          starter:
            "const minutes = 24 * 60\nconst seconds = minutes * 60\nconsole.log(seconds)",
          solution:
            "const minutes = 15\nconst seconds = minutes * 60\nconsole.log(seconds)",
          expected: "900",
          hint: "Only the first line changes: const minutes = 15",
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "The access token just expired. What happens next?",
          options: [
            "Ana types her password again",
            "The old token gets more time",
            "The refresh token gets her a new one",
          ],
          answer: 2,
          why: "Ana doesn't notice a thing. She only logs in again when the refresh token is gone too",
        },
        {
          kind: "quiz",
          title: "Where it lives",
          question: "Where does a web app keep the refresh token?",
          options: [
            "In an HttpOnly cookie",
            "In localStorage, since it's only used now and then",
            "Inside the access token",
          ],
          answer: 0,
          why: "It lives longer, so stealing it is worth more. It needs the locked box even more than the access token",
        },
      ],
    },
    {
      slug: "logout",
      title: "Logging out",
      summary: "Why a JWT is hard to cancel",
      minutes: 4,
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
            "Max-Age is how many seconds a cookie has left. Fill the number that removes it right now",
          lang: "text",
          before: "Set-Cookie: token=; Max-Age=",
          after: "; Path=/",
          answers: ["0"],
          hint: "No seconds left at all",
        },
        {
          kind: "run",
          title: "Cancel it on the server",
          prompt:
            "Ana logged out but the server still knows her refresh token. Delete it so this prints false",
          lang: "js",
          starter:
            'const refreshTokens = new Map()\nrefreshTokens.set("r_52c9", "Ana")\n\n// Ana logs out here\n\nconsole.log(refreshTokens.has("r_52c9"))',
          solution:
            'const refreshTokens = new Map()\nrefreshTokens.set("r_52c9", "Ana")\n\n// Ana logs out here\nrefreshTokens.delete("r_52c9")\n\nconsole.log(refreshTokens.has("r_52c9"))',
          expected: "false",
          hint: 'A Map has a delete method: refreshTokens.delete("r_52c9")',
        },
        {
          kind: "quiz",
          title: "Right this second",
          question:
            "You must kick someone out this very second. Which login makes that easy?",
          options: [
            "A JWT, just change its payload",
            "A session id, delete it on the server",
            "Both are the same",
          ],
          answer: 1,
          why: "The server looks up an id every time, so a deleted one stops at once. With a JWT you'd have to keep a list of cancelled tokens and check it on every request",
        },
      ],
    },
    {
      slug: "pick",
      title: "Pick the storage",
      summary: "Four real cases, you decide",
      minutes: 4,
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
            "Your shop's pages and its server are on the same site. Where does the login token go?",
          options: [
            "localStorage",
            "An HttpOnly cookie",
            "A cookie scripts can read",
          ],
          answer: 1,
          why: "The server sets it, the browser sends it, and no script ever touches it. A session id would go in the same place",
        },
        {
          kind: "quiz",
          title: "Case 2: dark mode",
          question: "You want to remember that Ana picked dark mode. Where?",
          options: [
            "localStorage is fine",
            "It needs an HttpOnly cookie",
            "Inside her JWT",
          ],
          answer: 0,
          why: "Nobody can log in with a color theme. localStorage is fine for things that aren't secret",
        },
        {
          kind: "quiz",
          title: "Case 3: someone else's API",
          question:
            "Your page has no server of its own, and another company's API wants a token in a header, so your code has to hold it. Which place is the least risky?",
          options: [
            "localStorage, so it lasts",
            "The page's URL",
            "A variable, with a short-lived token",
          ],
          answer: 2,
          why: "It's gone after a reload and harder to grab, but a bad script can still get at it. Safer still: add a small server that holds the token and gives the page an HttpOnly cookie",
        },
        {
          kind: "quiz",
          title: "Case 4: the review",
          question:
            "A teammate says: we use HttpOnly, so we can stop worrying about XSS. What do you say?",
          options: [
            "No, a bad script can still act as the user",
            "Right, scripts can't do anything now",
            "Right, if the cookie is also Secure",
          ],
          answer: 0,
          why: "HttpOnly stops the token from being copied. Keeping bad scripts off the page is still your job",
        },
      ],
    },
  ],
}
