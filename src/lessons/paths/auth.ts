import { definePath } from "../types"

const SESSIONS =
  'const sessions = new Map()\nsessions.set("s_81f3", "Ana")\nsessions.set("s_04bc", "Budi")\n'

const TOKENS =
  'const tokens = new Map()\ntokens.set("r_52c9", "Ana")\ntokens.set("r_77aa", "Budi")\ntokens.set("r_e310", "Ana")\n'
const LEFT = "for (const [id, owner] of tokens) console.log(id, owner)"

export const auth = definePath({
  slug: "auth",
  title: "How auth works",
  summary:
    "Where to keep a login token, how tokens get stolen, and how to log someone out",
  levels: [
    {
      id: "basic",
      goal: "check who sent a request, and choose where to keep a login",
      needs: "JavaScript Basic, what a JWT is, and how to use a Map",
      lessons: [
        {
          slug: "who",
          title: "Authentication and authorization",
          summary: "Tell apart who someone is and what they may do",
          blocks: [
            {
              kind: "read",
              title: "First who you are, then what you may do",
              body: "A server asks two questions about a request before it answers.\n\nThe first question is who sent it. Checking that is called authentication. If the server doesn't know, for example because nobody is logged in, it answers with the status code 401.\n\nThe second question is whether this person may do this. Deciding that is called authorization. If the server knows who you are, but you aren't allowed, it answers with 403.\n\nIt works the same way in an office. The front desk checks your ID card, and that's authentication. After that, your badge decides which doors open, and that's authorization. You may know the status codes in the table from another path.",
              table: {
                caption: "What each status code tells you",
                head: ["Status code", "What it means"],
                rows: [
                  ["`200`", "You may do this, and here's the answer"],
                  [
                    "`401`",
                    "The server doesn't know who you are, so log in first",
                  ],
                  [
                    "`403`",
                    "The server knows who you are, but you aren't allowed",
                  ],
                ],
              },
            },
            {
              kind: "write",
              title: "Refuse a request without a login",
              prompt:
                "`answer` gives every request a 200, even when nobody is logged in. In that case, `user` is `null`. Write the check that returns the right status code for those requests",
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
                "Compare the two requests under your code. In one of them, the user is missing",
                "The server doesn't know who sent this request. The table in the reading step has the status code for that",
                "If request.user is null, return 401",
              ],
            },
            {
              kind: "write",
              title: "Keep the admin page for admins",
              prompt:
                "Only admins may open this page. Budi is logged in but he isn't an admin, so he should be refused. Write the check that's missing, with the right status code",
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
                "The server already knows who Budi is, so logging in again wouldn't help him",
                "Each user has a field that says if they're an admin. The status code is in the table of the reading step",
                "If user.admin is false, return 403. A ! in front turns false into true: !user.admin",
              ],
            },
            {
              kind: "quiz",
              title: "Asking for someone else's order",
              question:
                "Ana is logged in. She changes the order number in the address bar, and now she asks for Budi's order. What should the server answer?",
              options: [
                "401, she has to log in again",
                "200, she's logged in",
                "403, the order isn't hers",
              ],
              answer: 2,
              why: "The server knows that this is Ana, so it isn't a 401. But being logged in only answers the first question. The server also has to check whose order it is, and this one belongs to Budi",
            },
            {
              kind: "quiz",
              title: "Coming back with an expired token",
              question:
                "Ana comes back after a week and opens her own order. Her token expired yesterday. What should the server answer?",
              options: ["401", "403", "200"],
              answer: 0,
              why: "The order is hers, but the server can't know that Ana is asking. An expired token proves nothing, so she has to log in first. A 403 would mean that the server knows who she is",
            },
          ],
        },
        {
          slug: "session",
          title: "Session id or JWT",
          summary: "Compare two ways for a server to remember a login",
          blocks: [
            {
              kind: "read",
              title: "A session id is looked up, a JWT is checked",
              body: "After you log in, the server has to recognize you at every request. There are two common ways.\n\nA session id is a random text like `s_81f3`, which says nothing about you. The server keeps a list of all ids and looks up whose it is. That's like a coat check ticket with only a number on it: the clerk looks up which coat is yours.\n\nA JWT has your name and other facts inside it. The server needs no list, and only checks the seal and the time. That's like a wristband with your name on it.\n\nIn the code, `sessions` is a Map with that list. `get` gives the name for an id, and `has` tells you if the id is in it.",
              code: {
                lang: "js",
                src: '// session id: the server looks it up\nsessions.get("s_81f3") // "Ana"\nsessions.has("s_0000") // false\n\n// JWT: the facts are inside the token\n{ "name": "Ana", "exp": 1767225600 }',
              },
            },
            {
              kind: "write",
              title: "Look up who sent the request",
              prompt:
                "A request brings only a session id. Write the inside of `whoSent`: return the name of the person it belongs to. When the server doesn't know the id, return the status code that means log in first",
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
                "The id has no name in it. The name is on the server's list",
                "You looked up keys in a Map in the hash tables path. An id that nobody has isn't in the Map, so check that first",
                "If sessions.has(id), return sessions.get(id). After that, return 401",
              ],
            },
            {
              kind: "quiz",
              title: "When the server forgets its list",
              question:
                "A site keeps its list of sessions only in memory, and the server restarts. Half of the users have a session id, the other half have a JWT. Who is still logged in?",
              options: [
                "The ones with a JWT",
                "The ones with a session id",
                "Everyone",
              ],
              answer: 0,
              why: "The restart emptied the memory, so the server can't look up any session id anymore. A JWT doesn't need that list: the facts are in the token, and the server still has its secret to check the seal. Real sites usually keep the list in a database, so a restart doesn't log people out",
            },
            {
              kind: "quiz",
              title: "A JWT after a change of name",
              question:
                "Ana changes her name to Anna in the settings. Her JWT from this morning is still valid. Which name does the server read in that JWT?",
              options: ["Anna", "Ana", "None, because the seal is broken"],
              answer: 1,
              why: "The token was made this morning, with the name Ana in it. Changing the settings doesn't change a token that's already out there, and the seal still fits it. The new name is in the next token she gets",
            },
            {
              kind: "quiz",
              title: "A copied token on another laptop",
              question:
                "Budi copies Ana's JWT to his own laptop and sends it without changing anything. Who does the server think it is?",
              options: [
                "Budi, because it's his laptop",
                "Nobody, because the seal is broken",
                "Ana",
              ],
              answer: 2,
              why: "The seal only proves that the token is real and unchanged. It doesn't say who's sending it, so the server reads the name Ana. A copied session id works the same way. That's why it matters where you keep it",
            },
          ],
        },
        {
          slug: "storage",
          title: "Where to keep a token",
          summary: "Compare localStorage, a variable and a cookie",
          blocks: [
            {
              kind: "read",
              title: "Three places to keep a token",
              body: "A page can keep a token in three common places.\n\n`localStorage` stays when you close the page, but any script on the page can read it with `getItem`. A variable is harder for other scripts to reach, but it's empty after a reload.\n\nA cookie is a small text that the browser keeps, and sends along to its site by itself. If the cookie has `HttpOnly`, no script can read it. For most web apps, a JWT belongs in that kind of cookie.\n\nIn the drawing, the gold key is the token and the burglar is a script. The hook is localStorage, Ana's hand is a variable, and the locked box is an HttpOnly cookie.",
              figure: "storage",
            },
            {
              kind: "write",
              title: "Read the token from another script",
              prompt:
                "This page also shows an ad, and the script of the ad runs next to the site's own code. Write the line in the ad's script that prints the login token",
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
                "Every script on the page uses the same localStorage. The ad can reach it in the same way as the site",
                "The site saves with setItem. The method that reads is in the reading step, and it only needs the name",
                "Call getItem on localStorage with the name token, and print what you get",
              ],
            },
            {
              kind: "quiz",
              title: "A token that's gone after an hour",
              question:
                "Ana logs in, closes the tab, and opens the site again an hour later. She has to log in again, although the token hadn't expired. Where was the token kept?",
              options: [
                "In localStorage",
                "In a variable",
                "In an HttpOnly cookie that lasts a day",
              ],
              answer: 1,
              why: "A variable exists only as long as the page is open. The browser keeps localStorage and a cookie that lasts a day, so from those two the token would still be there",
            },
            {
              kind: "quiz",
              title: "A token that your script can't see",
              question:
                "You print every cookie your script can read, and there's no token. Your code doesn't send a token either. Still, the server knows at every request that it's Ana. Where is the token?",
              options: [
                "In an HttpOnly cookie",
                "In localStorage",
                "In a variable",
              ],
              answer: 0,
              why: "The browser sends the cookie by itself, and HttpOnly hides it from scripts. A token in localStorage or in a variable only gets to the server when your own code reads it and sends it",
            },
            {
              kind: "quiz",
              title: "A cookie without HttpOnly",
              question:
                "A teammate moves the token from localStorage to a cookie without HttpOnly. What can a bad script on the page do now?",
              options: [
                "Nothing, because scripts can't read cookies",
                "Read it only after a reload",
                "Read it, same as before",
              ],
              answer: 2,
              why: "Without HttpOnly, every script on the page can read the cookie, just like localStorage. Moving the token to a cookie only helps together with that flag",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The login of a library",
          summary: "Decide who may open a page, and where the login is kept",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Members and staff need a login",
              body: "A library puts its catalog online. Members want to see which books they borrowed, and the staff want to change everyone's loans there. But the site has no login yet, so anyone could open the staff page.\n\nYou make that login. The library chose session ids, and keeps the list of sessions on its server.\n\nFirst you write the check for the staff page. Then a laptop gets stolen, and you explain what the session ids mean for that. At the end the library adds a chat button from another company, and you say what could go wrong with it.",
            },
            {
              kind: "write",
              title: "Guard the staff page",
              prompt:
                "Only staff may open this page. Write the inside of `openStaffPage`. Return the right status code for an id that the server doesn't know, for a member, and for staff",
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
                "The server has two questions, in this order: who is this, and may they open this page?",
                "The answer to the first question is in the Map. What do you return when the id isn't in it? And which field says that someone is staff?",
                "If !sessions.has(id), return 401. If !sessions.get(id).staff, return 403. After that, return 200",
              ],
            },
            {
              kind: "quiz",
              title: "Stop the login on a stolen laptop",
              question:
                "Someone steals the laptop of a staff member. The library wants that login to stop working right now. Why is it good that they chose session ids?",
              options: [
                "The server can delete the id from its list, and then the id doesn't work anymore",
                "A session id expires faster than a JWT",
                "A thief can't read a session id",
              ],
              answer: 0,
              why: "The server looks up the id at every request, so an id that's no longer on the list gets a 401. A JWT has its facts inside, and the server doesn't look anything up. So a stolen JWT works until it expires",
            },
            {
              kind: "essay",
              title: "A chat button from another company",
              question:
                "The library adds a chat button from another company. It's a script that runs on every page. The session id is in localStorage. What could that script do if the other company gets hacked? And where would you keep the id instead?",
              points: [
                "Any script on the page can read localStorage, so it can copy the session id and someone else can use it to be that person",
                "Keep it in an HttpOnly cookie, because the browser sends that along but scripts can't read it",
              ],
              sample:
                "Every script on the page can read localStorage, also one from another company. A hacked chat button could send the session id of every visitor to an attacker, and with that copy the attacker is logged in as that member. I'd keep the id in an HttpOnly cookie. The browser still sends it with each request, but no script can read it.",
            },
          ],
        },
      ],
    },
    {
      id: "intermediate",
      goal: "protect a login from bad scripts and from other sites",
      needs: "Auth Basic",
      lessons: [
        {
          slug: "steal",
          title: "How a script steals a token",
          summary: "See what XSS is, and how to show a comment safely",
          blocks: [
            {
              kind: "read",
              title: "XSS runs an attacker's script on your page",
              body: "XSS (cross-site scripting) means that a script of an attacker runs on your page. For example, someone writes a comment with code hidden in it, and your site puts that comment on the page as HTML. Then the browser of every visitor runs the code.\n\nThat script can do what your own scripts can do. If the token is in localStorage, it can read it and send a copy to the attacker, who can then use the site as that person.\n\nThe code shows two ways to put text on a page. `innerHTML` reads the text as HTML, so hidden code can run. `textContent` only shows the text.\n\nIn the drawing, the burglar is the script and the gold key is the token.",
              figure: "steal",
              code: {
                lang: "js",
                src: "title.innerHTML = name // can run code\ntitle.textContent = name // only text",
              },
            },
            {
              kind: "write",
              title: "Show a comment without running it",
              prompt:
                "A visitor wrote this comment, and `box` is the element where it goes. An image that can't load runs the code in its `onerror`, and that code would call `steal()`. Put the comment in `box`, so people see exactly what was typed and the hidden code doesn't run",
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
                "The browser only runs the hidden code when it reads the comment as HTML. So give it the comment as plain text",
                "The code in the reading step fills title in two ways. Only one of them can run code",
                "Set the textContent of box to the comment",
              ],
            },
            {
              kind: "quiz",
              title: "Which text can hide a script",
              question:
                "Your page shows these three things with innerHTML. Which one could an attacker use for XSS?",
              options: [
                "A title you typed into the code",
                "The number of comments",
                "A nickname people pick when they sign up",
              ],
              answer: 2,
              why: "Anyone can sign up, so an attacker can type a script as their nickname. The title comes from you, and the number of comments is only a number. So be careful with every text that comes from a visitor, and not only with comments",
            },
            {
              kind: "quiz",
              title: "After the bad comment is deleted",
              question:
                "An hour after it was posted, you find the bad comment and delete it. But Ana read it before that, and her token was in localStorage. Is her account safe now?",
              options: [
                "Yes, because the script is gone",
                "No, the copy works until the token expires",
                "Yes, once she reloads the page",
              ],
              answer: 1,
              why: "The script already sent a copy of the token to the attacker, and the copy works on their computer. Deleting the comment, or reloading the page, doesn't change that. It only protects people who open the page from now on",
            },
          ],
        },
        {
          slug: "http-only",
          title: "What HttpOnly stops",
          summary:
            "See what a bad script can still do when it can't read the cookie",
          blocks: [
            {
              kind: "read",
              title: "HttpOnly hides the cookie, but it's still sent",
              body: "A cookie with `HttpOnly` is hidden from every script on the page. So a bad script can't read the token, and the attacker gets no copy to use on their own computer.\n\nBut the browser still adds the cookie to requests to your site, also to requests that a script sends. So while Ana has the page open, a bad script can send requests, for example to delete a photo. The server sees Ana's cookie and thinks that she asked for it.\n\nSo HttpOnly makes XSS less harmful, but it doesn't stop it. You still have to keep bad scripts off your page.\n\nIn the drawing, the locked box is the HttpOnly cookie and the burglar is the bad script.",
              figure: "http-only",
            },
            {
              kind: "sort",
              title: "What a bad script can copy",
              question:
                "A bad script got onto Ana's page. What can it copy and send to the attacker?",
              groups: ["Can be copied", "Stays locked"],
              items: [
                {
                  text: "A login token in an HttpOnly cookie, while Ana has the page open",
                  group: 1,
                  why: "The browser never shows an HttpOnly cookie to a script, and an open page doesn't change that",
                },
                {
                  text: "The cart, in a cookie a teammate made without HttpOnly",
                  group: 0,
                  why: "Only HttpOnly hides a cookie. Without it, every script on the page can read this one",
                },
                {
                  text: "The card number Ana is typing in the site's own form",
                  group: 0,
                  why: "HttpOnly only protects cookies. Every script on the page can read what someone types in a form there",
                },
                {
                  text: "A new token that arrives in an HttpOnly cookie while the script is running",
                  group: 1,
                  why: "The browser takes the cookie out of the server's answer and hides it. The script can't see it arrive",
                },
                {
                  text: "The dark mode choice in localStorage",
                  group: 0,
                  why: "Every script on the page can read localStorage. For a color theme that does no harm",
                },
                {
                  text: "Ana's address, which the page shows after the server recognized her HttpOnly cookie",
                  group: 0,
                  why: "The flag hides the cookie, and not what the server sends back. Every script can read what's on the page",
                },
              ],
              hint: "Ask this about each one: could the site's own script read it?",
            },
            {
              kind: "quiz",
              title: "What the attacker can still do",
              question:
                "Ana reads her mail, and there's a bad script on that page. Her token is in an HttpOnly cookie. Which of these can the attacker do?",
              options: [
                "Have the script send a mail as Ana",
                "Have the script print the token",
                "Have the script post the token to another server",
              ],
              answer: 0,
              why: "The script can send a request, and the browser adds the cookie to it. So the server thinks that Ana sends the mail. To print the token or post it somewhere, the script would have to read it first, and HttpOnly prevents that",
            },
            {
              kind: "quiz",
              title: "After Ana closes the page",
              question:
                "It's the next day, and Ana has closed the page. Now the attacker wants to read her mail from their own laptop, with her token. Can they?",
              options: [
                "Yes, the script saved the cookie",
                "Yes, until the token expires",
                "No, they never had the token",
              ],
              answer: 2,
              why: "The script could only use the cookie inside Ana's browser, and it stopped when she closed the page. It never read the token, so there was nothing to save. With localStorage, the attacker would have a copy that works until it expires",
            },
          ],
        },
        {
          slug: "flags",
          title: "Three flags that protect a cookie",
          summary: "What HttpOnly, Secure and SameSite each do",
          blocks: [
            {
              kind: "read",
              title: "The server sets the rules for a cookie",
              table: {
                caption: "The parts of the header",
                head: ["Part", "What it does"],
                rows: [
                  ["`token=eyJhbGci…`", "The name and the value of the cookie"],
                  ["`HttpOnly`", "Hides the cookie from scripts"],
                  ["`Secure`", "Only sends it over HTTPS"],
                  [
                    "`SameSite=Lax`",
                    "Decides if it goes along when another site starts the request",
                  ],
                  ["`Path=/`", "Sends it to every page of the site"],
                ],
              },
              body: "A cookie starts at the server. In its answer to a login, the server sends the header `Set-Cookie`, with the name and value of the cookie. After that come the flags, which tell the browser how to treat it.\n\nThere are three flags for security, and each one stops another problem. `HttpOnly` is about scripts on the page, `Secure` is about the network, and `SameSite` is about other sites. So a cookie with a login needs all three.\n\nThe table explains every part. Below it you see how the server writes them, with a `;` between the parts. A real header is on one line.",
              code: {
                lang: "text",
                src: "Set-Cookie: token=eyJhbGci…;\n  HttpOnly;\n  Secure;\n  SameSite=Lax;\n  Path=/",
              },
            },
            {
              kind: "write",
              title: "Write a safe session cookie",
              prompt:
                "Ana logs in. The server puts her id `s_81f3` in a cookie called `session`. Write the header for it. Scripts may not read the cookie, the browser may not send it over plain HTTP, and it stays behind when a form on another site sends a request",
              lang: "http",
              before: "POST /login",
              solution:
                "Set-Cookie: session=s_81f3; Path=/; HttpOnly; Secure; SameSite=Lax",
              sim: 'console.log("A page on the site " + carry("session"))\nconsole.log("Plain HTTP " + carry("session", { http: true }))\nconsole.log("A form on another site " + carry("session", { other: true }))\nconsole.log("A script on the page " + carry("session", { script: true }))',
              expected:
                "A page on the site sends session=s_81f3\nPlain HTTP sends nothing\nA form on another site sends nothing\nA script on the page reads nothing",
              hints: [
                "The task names three things that may not happen to this cookie. There's one flag for each of them",
                "Start with Set-Cookie: and then write name=value. The flags come after that, with a ; before each one",
                "After session=s_81f3 you need HttpOnly, Secure and SameSite. SameSite takes a value, and Lax or Strict both work here",
              ],
            },
            {
              kind: "quiz",
              title: "A cookie on a café's wifi",
              question:
                "Ana is on the wifi of a café, and types http:// by mistake. What can go wrong with this cookie?",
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
              why: "The flag Secure is missing, so the browser may send the cookie over plain HTTP. Nothing is encrypted there, so others on the same network can read it. SameSite=Lax and HttpOnly are there, so the other two problems don't happen",
            },
            {
              kind: "quiz",
              title: "A script that looks for the cookie",
              question:
                "This cookie has other flags. The comment of a visitor runs a script on the page. What can that script get?",
              code: {
                lang: "text",
                src: "Set-Cookie: token=eyJhbGci…;\n  Secure; SameSite=Lax; Path=/",
              },
              options: [
                "The token",
                "Only the cookie's name",
                "Nothing, because the cookie is Secure",
              ],
              answer: 0,
              why: "The flag HttpOnly is missing, so every script on the page can read the cookie. Secure only protects the cookie on its way over the network, and doesn't hide it from scripts",
            },
          ],
        },
        {
          slug: "csrf",
          title: "How another site can use your cookie",
          summary: "See how CSRF works, and how a server stops it",
          blocks: [
            {
              kind: "read",
              title: "CSRF sends a request in your name",
              body: "The browser adds a site's cookies to requests to that site by itself. That's handy, but another site can misuse it. A page with cats can have a hidden form that sends a request to your bank. If you're logged in there, your cookie may go along, and the bank thinks you asked for it. This is called CSRF, cross-site request forgery.\n\nWith `SameSite=Lax`, the browser leaves the cookie out when a form on another site sends a POST. The request still arrives, but the bank doesn't know who it's from.\n\nIn the drawing, the helper is your browser and the locked box is your cookie. The attacker never gets to see the cookie, only to use it.",
              figure: "csrf",
            },
            {
              kind: "quiz",
              title: "CSRF when the token is in a variable",
              question:
                "An app keeps its token in a variable, and its own code adds the token to each request. Another site sends that app a hidden form. What arrives at the app's server?",
              options: [
                "A request with the token",
                "A request without the token",
                "Nothing, because browsers block forms to other sites",
              ],
              answer: 1,
              why: "The browser only adds cookies by itself. The token is in a variable, and the other site can't run the app's code that adds it. So each place has its own risk: a script on the page can get at a token your code can read, and a cookie has to be protected from CSRF",
            },
            {
              kind: "read",
              title: "The server checks where a request came from",
              body: "`SameSite=Lax` isn't enough by itself. The browser still sends the cookie when someone clicks a link to your site. It also treats all subdomains of your site as the same site, so a hacked one could still send forms with the cookie.\n\nThat's why the server checks too. One way is to read the `Origin` header, which the browser adds to a form that's sent with POST. It says which site the request came from, like `https://bank.example`.\n\nAnother way is a CSRF token. That's a secret text which the server puts in its own pages, and it only accepts requests that have it. Another site can't read your pages, so it doesn't know that token.",
            },
            {
              kind: "write",
              title: "Accept only requests from the bank's own site",
              prompt:
                "The bank only accepts transfers that were sent from its own site, and that address is in `site`. `origin` says where a request came from. Write the inside of `check`: return `ok` when it came from the bank's own site, and `blocked` for every other origin",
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
                "The third address starts like the bank's address, but it belongs to evil.example. Anyone can put bank.example at the start of their own address",
                "It isn't enough that a part of the origin is right. The whole origin has to be the same as site",
                'If origin === site, return "ok". After that, return "blocked"',
              ],
            },
            {
              kind: "quiz",
              title: "A link that changes something",
              question:
                "Ana is logged in to her bank, and that cookie has SameSite=Lax. The bank deletes an account as soon as someone opens the page in this link. Ana clicks the link on another site. What happens?",
              code: {
                lang: "text",
                src: '<a href="https://bank.example/delete">\n  Free cats\n</a>',
              },
              options: [
                "Nothing, because the cookie isn't sent",
                "The browser blocks the link",
                "Her account gets deleted",
              ],
              answer: 2,
              why: "With Lax, the browser still sends the cookie when someone clicks a link. So the bank knows it's Ana and deletes her account. That's why opening a page should only show something. To change something, a site should ask for a POST, because Lax leaves the cookie out when another site sends that",
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "Make a shop safe before it opens",
          summary: "Close three security holes in a small shop",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Three holes, and the shop opens tomorrow",
              body: "A small online shop opens tomorrow, and the owner asks you to check if it's safe. When you use the site normally, everything seems to work. But you find three security holes that an attacker could use against the customers.\n\nThe first is on the search page, the second is the cookie for the login, and the third is in the way the server accepts orders.\n\nYou close them one by one: you write the line that shows a search, the header for the cookie, and the check for incoming requests. At the end the owner wants to save time and asks you a question about it.",
            },
            {
              kind: "write",
              title: "Show the search word safely",
              prompt:
                "The page repeats the word that someone searched for. Anyone can make a link with a search in it and send it to a customer, so the word can have code in it. Fill `title` with `Results for:` and the word, with a space between them. People should see the word exactly as it was typed, and nothing in it may run",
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
                "The word can come from a stranger, so the browser should never read it as HTML",
                "You know two ways to put text in an element. One of them only shows it as text",
                "Set the textContent of title to a template string with the word in it",
              ],
            },
            {
              kind: "write",
              title: "Protect the login cookie",
              prompt:
                "After a login, the server now sends `Set-Cookie: shop=a91c; Path=/`. Write a safer header with the same name and value. Scripts may not read the cookie, the browser may not send it over plain HTTP, and it stays behind when a form on another site sends a request",
              lang: "http",
              before: "POST /login",
              solution:
                "Set-Cookie: shop=a91c; Path=/; HttpOnly; Secure; SameSite=Lax",
              sim: 'console.log("A page in the shop " + carry("shop"))\nconsole.log("Plain HTTP " + carry("shop", { http: true }))\nconsole.log("A form on another site " + carry("shop", { other: true }))\nconsole.log("A script on the page " + carry("shop", { script: true }))',
              expected:
                "A page in the shop sends shop=a91c\nPlain HTTP sends nothing\nA form on another site sends nothing\nA script on the page reads nothing",
              hints: [
                "Three things may not happen to the cookie. There's one flag for each of them",
                "Keep the header that's there and add the flags, with a ; before each one. One of the three needs a value",
                "Add HttpOnly, Secure and SameSite=Lax after Path=/",
              ],
            },
            {
              kind: "write",
              title: "Accept orders only from the shop",
              prompt:
                "In this shop, a GET only shows a page, so it may come from any site. Every other method changes something, so it has to come from the shop's own `site`. Write the inside of `allow`: return `ok` when the request may go on, and `blocked` when it may not",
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
                "There are two reasons to say ok. Every other request is blocked",
                "Look at the method first. The origin only matters when it isn't a GET, and then it has to be exactly the shop's address",
                'If method === "GET", return "ok". If origin === site, return "ok". After that, return "blocked"',
              ],
            },
            {
              kind: "essay",
              title: "Is HttpOnly enough for now?",
              question:
                "The owner is in a hurry and asks: can we only add HttpOnly to the old cookie now, and fix the rest next month? Describe one attack that would still work, and explain why the server accepts it.",
              points: [
                "Names an attack HttpOnly doesn't stop: a form on another site that sends a request, or a bad script on the page that sends requests while it's open",
                "The browser adds the cookie to that request by itself, so to the server it looks like the logged-in person",
              ],
              sample:
                "HttpOnly only stops scripts from reading the cookie. A bad script that gets in through the search page can still send an order while the page is open, and the browser adds the cookie by itself. The server sees a normal request from a customer who's logged in, so it accepts the order. That's why all three holes have to be closed before the shop opens.",
            },
          ],
        },
      ],
    },
    {
      id: "advanced",
      goal: "design a login and explain every choice you made",
      needs: "Auth Intermediate",
      lessons: [
        {
          slug: "refresh",
          title: "Access tokens and refresh tokens",
          summary:
            "Make a stolen token expire quickly, without logging people out all the time",
          blocks: [
            {
              kind: "read",
              title: "A short token and a long one",
              body: "A stolen token works until it expires. If tokens live only 15 minutes, a thief can't do much with one. But nobody wants to log in every 15 minutes.\n\nSo a login gives you two tokens. The access token goes along with every request and expires quickly. The refresh token lives longer, and the browser only uses it to get a new access token.\n\nEach time, the server also replaces the refresh token, so every one works only once. When an old one comes back, the server knows there's a copy, and cancels the login.\n\nIn the drawing, the day pass is the access token, the member card is the refresh token, and the front desk is the server.",
              figure: "refresh",
            },
            {
              kind: "write",
              title: "Work out when an access token expires",
              prompt:
                "`login` is the moment Ana logged in, in milliseconds, the way `Date.now()` gives it. A JWT counts `exp` in seconds. Print the `exp` for an access token that lasts 15 minutes from that moment",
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
                "There are three units here: milliseconds, seconds and minutes. Turn everything into seconds first",
                "A second has 1000 milliseconds, and a minute has 60 seconds",
                "Divide login by 1000, then add 15 times 60",
              ],
            },
            {
              kind: "write",
              title: "Decide what the browser does next",
              prompt:
                "`pass` is the access token and `card` is the refresh token. Write the inside of `next`: return `ok` while the pass still works, `refresh` when only the card still works, and `log in` when both have expired. A token works before the second in its `exp`, and from that second on it doesn't",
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
                "The browser doesn't need the card as long as the pass works. So which of the two do you check first?",
                "A token still works while its exp is bigger than now. Check the pass, and after that the card",
                'If pass.exp > now, return "ok". If card.exp > now, return "refresh". After both, return "log in"',
              ],
            },
            {
              kind: "quiz",
              title: "When a refresh token is used twice",
              question:
                "A thief copies Ana's refresh token and uses it before she does. An hour later, Ana's browser sends the same refresh token. What should the server do?",
              options: [
                "Give Ana two new tokens, because she's the real one",
                "Cancel the login, so both have to log in again",
                "Give both of them two new tokens",
              ],
              answer: 1,
              why: "The server only sees that the same token came twice, and it can't tell which of the two is Ana. So it cancels the login for both. Ana can log in again with her password, and the thief doesn't have it",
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
          title: "How to log someone out",
          summary:
            "See why a JWT is hard to cancel, and what the server can do",
          blocks: [
            {
              kind: "read",
              title: "Deleting the cookie isn't enough",
              body: "When you log out, the server tells your browser to delete the cookie. For your own browser that's enough. But if someone stole a copy of the token, that copy is still on their computer.\n\nAn access token is a JWT. The server only checks its seal and its time, and doesn't look it up in a list. So the copy works until it expires, also after you've logged out.\n\nThat's why the server also cancels your refresh token, which it does keep in a list. The stolen access token expires after a few minutes, and nobody can get a new one with a cancelled refresh token. So the shorter an access token lives, the sooner a thief is locked out.",
            },
            {
              kind: "write",
              title: "Delete the cookie at logout",
              prompt:
                "The first part shows how the server set the cookie when Ana logged in. Now she presses log out. Write the header that the server answers with, so her browser deletes the token right away",
              lang: "http",
              before:
                "POST /login\nSet-Cookie: token=eyJhbGci…; Path=/; Max-Age=900\n\nPOST /logout",
              solution: "Set-Cookie: token=; Path=/; Max-Age=0",
              sim: 'console.log("The next page " + carry("token"))',
              expected: "The next page sends nothing",
              hints: [
                "The server can send a cookie with the same name again. The new one replaces the old one",
                "Max-Age says how many seconds the browser keeps the cookie. How many seconds should that be now?",
                "Leave the value of token empty, keep Path=/ the same, and set Max-Age to 0",
              ],
            },
            {
              kind: "write",
              title: "Log out all other devices",
              prompt:
                "`tokens` has the refresh token of every login and its owner. Someone wants to log out on all their other devices. `name` is who they are, and `here` is the token of the device they're using now, which stays. Tokens of other people stay too. The loop goes through every `id` with its `owner`, and `tokens.delete(id)` cancels one",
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
                "Two things have to be true before a token may go",
                "Does the token belong to this person? And is it a different one from here? !== means not the same, and && between two checks means that both have to be true",
                "If owner === name && id !== here, delete that id from tokens",
              ],
            },
            {
              kind: "quiz",
              title: "A stolen token after the logout",
              question:
                "A thief has a copy of Ana's access token, and it expires at 10:10. Ana logs out at 10:00, and the server cancels her refresh token. When can the thief still get in?",
              options: [
                "At 10:05, but not at 10:15",
                "At 10:05 and at 10:15",
                "Never again after 10:00",
              ],
              answer: 0,
              why: "Logging out doesn't change the access token that the thief copied. Its seal and time are fine until 10:10, so it works at 10:05. At 10:15 it has expired, and the thief can't get a new one because the refresh token is cancelled",
            },
            {
              kind: "quiz",
              title: "Stop a login right away",
              question:
                "A bank has to be able to log someone out immediately. It uses JWTs that work for 24 hours. What solves this?",
              options: [
                "Add HttpOnly to the cookie",
                "Use a longer secret",
                "Check a list on the server at every request",
              ],
              answer: 2,
              why: "The seal of the JWT stays right for 24 hours, so the server needs another reason to refuse it. That can be a list of cancelled tokens. Or the bank uses session ids, which the server looks up at every request anyway. HttpOnly and a longer secret don't stop a token that's already out there",
            },
          ],
        },
        {
          slug: "pick",
          title: "Choose where to keep a login",
          summary: "Use what you know in five real cases",
          blocks: [
            {
              kind: "read",
              title: "What each protection prevents",
              body: "For most web apps, a login token belongs in a cookie with `HttpOnly`, `Secure` and `SameSite`, and not in `localStorage`.\n\nThat cookie alone doesn't prevent every attack. A bad script on your page can still send requests, and a copy that leaked in some other way still works until it expires. So a safe login has several protections, and each one stops another problem. If one of them fails, the others are still there.\n\nThe table lists them all. Use it in the next exercises: look at what a site does, and find the protection that's missing.",
              table: {
                caption: "The protections of a login",
                head: ["What you do", "What it prevents"],
                rows: [
                  ["Set `HttpOnly`", "Scripts reading the token"],
                  ["Set `Secure`", "The token going over plain HTTP"],
                  [
                    "Show text from visitors only as text",
                    "Bad scripts on your page",
                  ],
                  [
                    "Set `SameSite` and check `Origin`",
                    "Other sites sending requests as you",
                  ],
                  [
                    "Let access tokens expire soon",
                    "A stolen token working for long",
                  ],
                  [
                    "Cancel the refresh token at logout",
                    "New tokens after the logout",
                  ],
                ],
              },
            },
            {
              kind: "quiz",
              title: "Case 1: the cookie of an online shop",
              question:
                "An online shop keeps its JWT in the cookie below, for 30 days. It has no refresh token. What's the weakest point of this login?",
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
              why: "All three flags are there, so scripts can't read the token and it's never sent over plain HTTP. But `Max-Age=2592000` is 30 days in seconds, and the JWT works just as long. If a copy leaks in some other way, a thief can use it for weeks",
            },
            {
              kind: "quiz",
              title: "Case 2: what may go in localStorage",
              question:
                "Your site saves three things: a login token, the choice for dark mode, and the last word someone searched for. Which of them may go in localStorage?",
              options: [
                "All three, if the token has a signature",
                "Dark mode and the search word",
                "None of them",
              ],
              answer: 1,
              why: "Every script on the page can read localStorage. Nobody can log in with a color theme or a search word, but they can with a token. The signature only prevents that someone changes the token, and a copy still works",
            },
            {
              kind: "quiz",
              title: "Case 3: a page without its own server",
              question:
                "Your page has no server of its own. It uses the API of another company, which wants a token in a header. So your code has to be able to read the token. Which place has the lowest risk?",
              options: [
                "A variable",
                "localStorage",
                "A cookie your scripts can read",
              ],
              answer: 0,
              why: "A bad script can read localStorage and that kind of cookie in one line. A variable is harder to reach, and it's empty after a reload, but a script may still get at it. It's safer to add a small server that keeps the token, and gives the page an HttpOnly cookie",
            },
            {
              kind: "essay",
              title: "Case 4: can an XSS hole wait?",
              question:
                "Someone reports an XSS hole on your site. A teammate says it can wait, because the login token is in an HttpOnly cookie. What are they right about? And why should you still fix it today?",
              points: [
                "They're right that a script can't read or copy the token out of an HttpOnly cookie",
                "The browser still adds the cookie to requests the bad script sends, so the attacker can act as anyone who has the page open",
              ],
              sample:
                "They're right that the script can't read the token, so nobody can copy it and use it later on another computer. But the script runs on our page, and the browser adds the cookie to every request it sends. While someone has the page open, the attacker can do anything that person can do. So we have to fix the hole now.",
            },
            {
              kind: "sort",
              title: "Case 5: what to fix first",
              question:
                "You check how a site handles logins, and what it keeps in the browser. Which of these can't wait until tomorrow?",
              groups: ["Fix it today", "Leave it"],
              items: [
                {
                  text: "The login cookie has HttpOnly and SameSite, but no Secure. The site still opens on plain HTTP",
                  group: 0,
                  why: "Without Secure, the browser may send the cookie over plain HTTP, and anyone on the same wifi can read it there",
                },
                {
                  text: "The language someone picked is in localStorage, where any script can read it",
                  group: 1,
                  why: "Nobody can log in with a language, so a copy of it is useless to a thief",
                },
                {
                  text: "The login cookie has no HttpOnly, because the page reads the name from the token",
                  group: 0,
                  why: "Every script can read the token now, whatever the reason is. The server can send the name separately, so the cookie can have HttpOnly",
                },
                {
                  text: "Logging out deletes the cookies, but the refresh token still works on the server",
                  group: 0,
                  why: "A thief with a copy of the refresh token can still get new access tokens. The server has to cancel it too",
                },
                {
                  text: "A 15 minute access token and a refresh token the server can cancel, in cookies with every flag",
                  group: 1,
                  why: "Scripts can't read these cookies and plain HTTP never carries them. The first token expires soon, and the server can cancel the second",
                },
                {
                  text: "The cookie that remembers a closed banner has no flags at all",
                  group: 1,
                  why: "It only says that someone closed a banner. Nobody can log in with that, so a leak does no harm",
                },
              ],
              hint: "Ask this about each one: could a thief get something here that lets them in as someone else?",
            },
          ],
        },
        {
          slug: "checkpoint-advanced",
          title: "The login of a bank",
          summary: "Notice a stolen token, and stop a login right away",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "What happens after a token is stolen",
              body: "You take over the login of a small bank. It uses access tokens that expire quickly and refresh tokens that work longer. Both are in cookies with all the right flags.\n\nStill, the bank has to be ready for the day that someone gets a copy of a token. Right now the server wouldn't notice it, and customer service couldn't stop the thief.\n\nYou write the function that swaps a refresh token and notices when one was copied. Then you write the check that runs on every request, so that a stolen login can be stopped. After that, the owner wants to leave a part of it out, and you explain what that would cost.",
            },
            {
              kind: "write",
              title: "Swap a refresh token and notice a copy",
              prompt:
                "Every refresh token works once, and `cards` has the ones the server knows. Write the inside of `refresh`. For an id that isn't in `cards`, return `log in`. For a token that's still unused, mark it as used and return `new pass`. A token that was already used means there's a copy: set `cancelled` to true and return `log in`",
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
                "There are three kinds of tokens: unknown, unused and used. Which kind can you deal with first?",
                "Once you know the id is in the Map, get its card. The field used tells the other two kinds apart, and an unused card has to change",
                'If !cards.has(id), return "log in". If the card is used, set cancelled to true and return "log in". Otherwise set used to true and return "new pass"',
              ],
            },
            {
              kind: "write",
              title: "Refuse a login that was stopped",
              prompt:
                "Customer service has to be able to stop a stolen login within a second, and `blocked` has the logins they stopped. Write the inside of `check`, which runs on every request. Return 401 from the second in `exp` on, and also when the login of this `pass` is blocked. Return 200 for all others",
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
                "There are two different reasons to answer 401",
                "One reason is the time, and the other is the Map with blocked logins. The pass says which login it belongs to",
                "If pass.exp <= now, return 401. If blocked.has(pass.login), return 401. After that, return 200",
              ],
            },
            {
              kind: "essay",
              title: "Can the bank leave out the list?",
              question:
                "The owner says: checking the list of blocked logins on every request makes the site slower. Let's drop it, and make access tokens expire after 5 minutes. What does the bank gain with that? What can still go wrong? And what would you choose for a bank?",
              points: [
                "Without the list the server doesn't have to look anything up on each request, so it's quicker and simpler",
                "A stolen pass keeps working until it runs out, so support can't stop a thief for up to 5 minutes",
                "Makes a choice for the bank and gives a reason for it",
              ],
              sample:
                "Without the list, the server saves one lookup at every request, and that's the main advantage of a JWT. But then nobody can stop a stolen access token, and a thief has up to 5 minutes to move money. For a bank I'd keep the list, at least for sending money, because one small lookup costs less than one stolen transfer. For a page that only shows news, 5 minutes would be fine.",
            },
          ],
        },
      ],
    },
  ],
})
