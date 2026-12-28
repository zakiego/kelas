import { definePath } from "../types"

// The facts here come from RFC 6749, RFC 7636, RFC 9700 and OpenID Connect Core. Check
// those before changing one. The provider is made up on purpose: real ones differ, and
// GitHub gives web apps no ID token at all.

const HASH =
  '// Stands in for SHA-256, so you can\n// see what goes in\nfunction hash(text) {\n  return "hash of " + text\n}\n'

export const logInWithAnotherSite = definePath({
  slug: "log-in-with-another-site",
  title: "Log in with another site",
  summary: "How a Continue with button works, and what can go wrong with it",
  levels: [
    {
      id: "intermediate",
      goal: "add a Continue with button and explain what each redirect is for",
      needs: "Auth Intermediate, and what's in a JWT",
      lessons: [
        {
          slug: "own-key",
          title: "Give an app access without your password",
          summary: "See what OAuth is, and what an app gets from it",
          blocks: [
            {
              kind: "read",
              title: "OAuth gives an app its own key",
              body: "Ana keeps her photos on a photo site, and a print shop needs them. She could give the shop her password, but then the shop can do everything in her account, also read her mail.\n\nOAuth is the standard way to avoid that. Ana logs in at the photo site itself and agrees that the shop may see her photos. The photo site then gives the shop an access token, a key that only works for those photos. The shop never sees her password, and Ana can cancel the token whenever she wants.\n\nIn the drawing, the house is Ana's account and each room is something in it. The big key is her password, and the small gold key is the access token.",
              figure: "guest-key",
            },
            {
              kind: "sort",
              title: "What the shop gets",
              question:
                "In the shop, Ana presses Continue with Photos. She logs in at the photo site, and agrees to two things: the shop may see her photos and her name. Which of these does the shop get?",
              groups: ["The shop gets it", "It doesn't get it"],
              items: [
                {
                  text: "The password Ana types to log in at the photo site",
                  group: 1,
                  why: "She types it on a page of the photo site. At that moment she has left the shop's page",
                },
                {
                  text: "A token that can load her holiday photos",
                  group: 0,
                  why: "Ana agreed to this. The token was made for this shop, and it's a different key than her password",
                },
                {
                  text: "The code from her phone that the photo site asks for",
                  group: 1,
                  why: "The photo site checks who she is, in its own way. The shop only hears that it worked",
                },
                {
                  text: "Her name, which was on the list that she agreed to",
                  group: 0,
                  why: "Everything on that list goes to the shop. So read such a list before you agree",
                },
                {
                  text: "The emails in her mailbox, which is also at the photo site",
                  group: 1,
                  why: "It's the same account, but her mail wasn't on the list. The shop would have to ask for that separately",
                },
              ],
              hint: "Ask this about each one: was it on the list that Ana agreed to?",
            },
            {
              kind: "quiz",
              title: "Take the access away again",
              question:
                "Ana doesn't use the shop anymore, and doesn't want it to see her new photos. What's the quickest way to be sure of that?",
              options: [
                "Log out of the shop on all her devices",
                "Cancel the shop's access at the photo site",
                "Delete the shop's cookies in her browser",
              ],
              answer: 1,
              why: "The token is on the shop's server, so logging out or deleting cookies in her browser doesn't change it. The photo site made the token, so Ana can cancel it there, and her password stays the same. Photos that the shop copied before are still at the shop",
            },
            {
              kind: "quiz",
              title: "An app that asks for your password",
              question:
                "Another app has a form: type the password of your photo site here, and we'll get your photos for you. The app is honest. Why is this still a bad idea?",
              options: [
                "The app can do everything in the account that Ana can",
                "The app has to ask her for the password again for every photo",
                "The app gets the photos, but in a lower quality",
              ],
              answer: 0,
              why: "The app only needs the photos, but the password opens the whole account, at least until Ana changes it. And an honest app can get hacked too. Then the attacker has her password",
            },
          ],
        },
        {
          slug: "round-trip",
          title: "How the shop gets a token",
          summary: "Follow a login from the shop to the photo site and back",
          blocks: [
            {
              kind: "read",
              title: "The shop gets a code first, and then a token",
              table: {
                caption: "The parts of the two addresses",
                head: ["Part", "What it says"],
                rows: [
                  ["`response_type=code`", "Send Ana back with a code"],
                  ["`client_id=prints`", "Which app is asking"],
                  [
                    "`redirect_uri=`",
                    "Where to send her back, an address the shop gave earlier",
                  ],
                  ["`scope=photos.read`", "What the shop wants to do"],
                  ["`code=c_71d0`", "The code that comes back"],
                ],
              },
              body: "When Ana presses the button, the shop sends her browser to an address of the photo site. That address says which app is asking, and for what. Ana logs in there and agrees.\n\nThen the photo site sends her browser back to the shop with a code in the address. A code isn't a token yet. The shop's server sends the code to the photo site itself, together with a secret that only the shop has. Now the photo site knows it's really the shop, and answers with the token.\n\nThe box shows both addresses, cut into lines. The table explains the parts. In real logins there's more in them, and you'll add that in the next two lessons.",
              figure: "round-trip",
              code: {
                lang: "text",
                src: "https://photos.example/authorize\n?response_type=code\n&client_id=prints\n&redirect_uri=\n https://prints.example/back\n&scope=photos.read\n\nhttps://prints.example/back\n?code=c_71d0",
              },
            },
            {
              kind: "order",
              title: "Put the steps of a login in order",
              prompt:
                "Ana presses `Continue with Photos` in a shop that prints photos. Put the steps in order, until the shop has her photos. Two of the steps must never happen, so leave those out",
              actors: ["The shop", "The photo site"],
              pieces: [
                {
                  who: 0,
                  text: "Sends Ana's browser to the photo site, and says what it wants to read",
                },
                {
                  who: 1,
                  text: "Lets Ana log in and asks if the shop may read her photos",
                  early:
                    "Ana's browser isn't at the photo site yet, and the site doesn't know which app is asking",
                },
                {
                  who: 1,
                  text: "Sends her browser back to the shop, with a code in the address",
                  early:
                    "Ana hasn't agreed yet. The photo site only makes a code after that",
                },
                {
                  who: 0,
                  text: "Sends the code and its own secret straight to the photo site's server",
                  early:
                    "The shop doesn't have a code yet. It gets one when Ana's browser comes back",
                },
                {
                  who: 1,
                  text: "Checks the code and the secret, and answers with an access token",
                  early:
                    "The photo site doesn't have the code and the secret yet, so it can't know who's asking",
                },
                {
                  who: 0,
                  text: "Loads the photos with the access token",
                  early:
                    "The shop has no access token yet, so the photo site would refuse the request",
                },
              ],
              extra: [
                {
                  who: 0,
                  text: "Asks Ana for the password of her account at the photo site",
                  why: "With her password, the shop could do everything that Ana can. She only types it on the photo site's own page",
                },
                {
                  who: 1,
                  text: "Puts the access token in the address of Ana's browser",
                  why: "Browser histories and logs keep addresses, and anyone who finds the token there can use it. So the token only goes from server to server",
                },
              ],
              start: [2, 7, 5, 1, 6, 4, 0, 3],
              hint: "Look at what each step needs: Ana's yes, a code, a secret or a token. Which step has to come first, so that it's there?",
              why: "This is called the authorization code flow of OAuth. The code goes through Ana's browser, where others may see it, but the code alone isn't enough to get a token. The shop's server sends it to the photo site together with its secret, and that secret never goes through a browser",
            },
            {
              kind: "write",
              title: "Read what comes back",
              prompt:
                "Ana's browser comes back to the shop, and `address` is where it arrives. `query` has everything behind the question mark in that address. Write the inside of `back`: return the code. When there's an `error` in the address, return `no access`. That happens when Ana says no, or when something breaks",
              lang: "js",
              before:
                'function back(address) {\n  const query = new URL(address).searchParams\n  // query.get("code") is the code, or null',
              after:
                '}\n\nconst shop = "https://prints.example/back"\nconsole.log(back(shop + "?code=c_71d0"))\nconsole.log(back(shop + "?error=access_denied"))',
              solution:
                '  if (query.get("error")) return "no access"\n  return query.get("code")',
              expected: "c_71d0\nno access",
              cases: [
                {
                  when: "someone else comes back, with another code",
                  after:
                    '}\n\nconst shop = "https://prints.example/back"\nconsole.log(back(shop + "?code=c_02fe"))',
                  expected: "c_02fe",
                },
                {
                  when: "something else went wrong at the photo site",
                  after:
                    '}\n\nconst shop = "https://prints.example/back"\nconsole.log(back(shop + "?error=server_error"))',
                  expected: "no access",
                },
              ],
              hints: [
                "Not everyone agrees. Compare the two addresses under your code: what's different when someone says no?",
                "query.get reads the value of one name in the address. When that name isn't there, it gives null",
                'If query.get("error") is there, return "no access". After that, return query.get("code")',
              ],
            },
            {
              kind: "quiz",
              title: "A redirect_uri that looks right",
              question:
                "The photo site gets a request that uses the name of the shop, with this redirect_uri. What should the photo site do?",
              code: {
                lang: "text",
                src: "https://prints.example.q.example",
              },
              options: [
                "Go on, because the address starts like the shop's address",
                "Stop, because an address can't have that many dots",
                "Stop, because it isn't the address that the shop gave",
              ],
              answer: 2,
              why: "This address belongs to `q.example`, and not to the shop. The photo site only sends codes to an address that the shop gave earlier, and compares it letter by letter. Otherwise an attacker could have Ana's code sent to their own site",
            },
          ],
        },
        {
          slug: "state",
          title: "Check who started a login",
          summary: "Use state to refuse a login that someone else started",
          blocks: [
            {
              kind: "read",
              title: "state connects a login to one browser",
              body: "An attacker can start a login with their own account and stop just before the end. The last step is only a link back to the shop, with the attacker's code in it. They send that link to Ana. When she opens it, the shop finishes the login, and Ana is in the attacker's account without knowing it.\n\nTo prevent this, the shop makes a random text at the start of every login. It keeps one copy in a cookie in that browser, and sends the other one along as `state` in the address. When the browser comes back, the two have to be the same.\n\nIn the drawing, `state` is a ticket that's torn in two. Ana's browser doesn't have the half that fits the attacker's link.",
              figure: "half-ticket",
            },
            {
              kind: "write",
              title: "Compare the two halves",
              prompt:
                "Someone comes back to the shop. `query.state` is the half from the address, and `cookie.state` is the half from the browser. Write the inside of `check`: return `go on` when the two are the same, and `stop` when they aren't. When both are missing, that's a `stop` too",
              lang: "js",
              before: "function check(query, cookie) {",
              after:
                '}\n\nconsole.log(check({ state: "x81m" }, { state: "x81m" }))\nconsole.log(check({ state: "x81m" }, { state: "q20z" }))\nconsole.log(check({ state: "x81m" }, {}))\nconsole.log(check({}, {}))',
              solution:
                '  if (query.state && query.state === cookie.state) return "go on"\n  return "stop"',
              expected: "go on\nstop\nstop\nstop",
              cases: [
                {
                  when: "it's another login, and then one without a half in the address",
                  after:
                    '}\n\nconsole.log(check({ state: "b7" }, { state: "b7" }))\nconsole.log(check({}, { state: "b7" }))',
                  expected: "go on\nstop",
                },
              ],
              hints: [
                "There's only one case where the login may go on. Everything else stops",
                "Look at the last call. Both halves are undefined there, and undefined === undefined is true",
                'If query.state && query.state === cookie.state, return "go on". After that, return "stop"',
              ],
            },
            {
              kind: "quiz",
              title: "Without state, whose account is it?",
              question:
                "A shop doesn't use state. Ana opens the attacker's link, and saves the details of her bank card for next time. What happens?",
              options: [
                "They're saved in the attacker's account, and the attacker can order with them",
                "They're saved in her own account, and the attacker knows her password now",
                "Nothing is saved, because the code was made for another browser",
              ],
              answer: 0,
              why: "The link had the attacker's code in it, so the shop logged Ana in to the attacker's account. Everything she saves there is in that account, and the attacker can use it. Her own account and her password are still safe",
            },
            {
              kind: "quiz",
              title: "The same state for every login",
              question:
                "A teammate doesn't want to make a random text each time, and always sends state=prints. The check stays the same. Does it still protect people?",
              options: [
                "Yes, because the two halves are still the same",
                "No, because the attacker's link now fits every browser with that cookie",
                "Yes, because an attacker can't read what's in Ana's cookie",
              ],
              answer: 1,
              why: "Every browser that starts a login gets the same half, and the attacker knows what's in it. So their link passes the check in Ana's browser too. The text has to be random, new for each login, and used only once",
            },
            {
              kind: "quiz",
              title: "The state cookie with SameSite=Strict",
              question:
                "Someone sets SameSite=Strict on the cookie that has the state, to be extra safe. What happens to the logins?",
              options: [
                "Attackers can't start a login anymore",
                "Nothing changes, because SameSite only matters when a form is sent",
                "They fail, because the cookie isn't sent on the way back",
              ],
              answer: 2,
              why: "People come back to the shop from another site, and with Strict the browser doesn't send the cookie then. With Lax it does, because this only opens a page. Some browsers still send a Strict cookie when nobody had to click on the photo site, so a quick test may not show the problem",
            },
          ],
        },
        {
          slug: "stolen-code",
          title: "Protect the code with PKCE",
          summary: "Make a stolen code useless to a thief",
          blocks: [
            {
              kind: "read",
              title: "PKCE asks for the secret behind a hash",
              body: "The code comes back through the browser, so it can leak, for example into a log or to a bad app on the phone. PKCE (say pixy) makes a leaked code useless.\n\nFor every login, the shop makes a long random secret. When the login starts, it sends only the hash of that secret, and the photo site keeps the hash with the code. Later the shop sends the code together with the secret itself. The photo site hashes the secret and compares.\n\nA thief may have the code and even the hash, but can't work out the secret from those.\n\nIn the drawing, the small paper figure is the secret, and its fingerprint is the hash.",
              figure: "own-finger",
            },
            {
              kind: "write",
              title: "Check a code at the photo site",
              prompt:
                "Now you're the photo site, and someone sends a code. `saved` is what you stored with that code, with the hash in `print`, and `secret` is what they send now. Write the inside of `trade`: return `token` when the hash of the secret is the saved one, and `no` when it isn't. A code that worked must not work again. In real life the secret is much longer, and the site also checks the app and the time",
              lang: "js",
              before: HASH + "\nfunction trade(saved, secret) {",
              after:
                '}\n\nconst saved = { print: "hash of dBjftJeZ", used: false }\nconsole.log(trade(saved, "guess"))\nconsole.log(trade(saved, "dBjftJeZ"))\nconsole.log(trade(saved, "dBjftJeZ"))',
              solution:
                '  if (saved.used || hash(secret) !== saved.print) return "no"\n  saved.used = true\n  return "token"',
              expected: "no\ntoken\nno",
              cases: [
                {
                  when: "a thief copied the hash and sends that",
                  after:
                    '}\n\nconst saved = { print: "hash of W1gFWFOE", used: false }\nconsole.log(trade(saved, "hash of W1gFWFOE"))\nconsole.log(trade(saved, "W1gFWFOE"))',
                  expected: "no\ntoken",
                },
              ],
              hints: [
                "The photo site only has the hash of the secret. What can you do with the secret you get now, so that you can compare them?",
                "Hash the secret and compare the result with saved.print. And how can the third call know that the second one worked?",
                'If saved.used || hash(secret) !== saved.print, return "no". Then set saved.used to true and return "token"',
              ],
            },
            {
              kind: "quiz",
              title: "Send the secret without hashing it",
              question:
                "When a login starts, a teammate sends the secret itself through Ana's browser, and not the hash. The photo site then compares the two secrets. What goes wrong?",
              options: [
                "Someone who can read both addresses has the code and the secret",
                "Nothing, because the secret is random and works only once",
                "The photo site doesn't know anymore which app is asking",
              ],
              answer: 0,
              why: "Now the secret goes through the same browser as the code, so it can leak in the same places. That's why PKCE only sends the hash that way. Anyone may see the hash, because nobody can get the secret back from it",
            },
            {
              kind: "sort",
              title: "Which attacks PKCE stops",
              question: "Which of these does PKCE stop?",
              groups: ["Stopped", "Still works"],
              items: [
                {
                  text: "A bad app on Ana's phone catches the code on its way back",
                  group: 0,
                  why: "The app has the code, but it only saw the hash. The secret never left the real app",
                },
                {
                  text: "The shop asks to read and delete photos, and Ana says yes to both",
                  group: 1,
                  why: "Ana gave this access herself, so no code was stolen",
                },
                {
                  text: "A thief uses Ana's code in a login that they started at the shop",
                  group: 0,
                  why: "The shop sends the secret of the thief's login. That one doesn't fit the hash of Ana's login",
                },
                {
                  text: "Someone copies the tokens from the shop's database",
                  group: 1,
                  why: "PKCE only protects a code until it's traded for a token. These tokens were given out long before",
                },
                {
                  text: "Ana opens the last link of a login that a stranger started",
                  group: 0,
                  why: "Her browser doesn't have the secret of that login. So PKCE also helps where state does, and many apps use both",
                },
                {
                  text: "A script on the shop's page orders prints while Ana is logged in",
                  group: 1,
                  why: "The script uses Ana's login cookie of the shop. The photo site and its codes have no part in this",
                },
              ],
              hint: "Ask this about each one: does the attacker have to trade a code for a token to get what they want?",
            },
            {
              kind: "quiz",
              title: "PKCE for an app with a server",
              question:
                "The shop's server already sends its own secret when it trades a code. A teammate says that PKCE is only for phone apps then. What do you say?",
              options: [
                "Right, because without the shop's secret nobody can use a stolen code",
                "Use both, or the shop itself will trade a stolen code for a thief",
                "Use only PKCE, because the two secrets would get mixed up",
              ],
              answer: 1,
              why: "A thief can start a login at the shop and put Ana's code in it. The shop's server then sends that code with its own secret, so the photo site accepts it. With PKCE it doesn't, because Ana's code only works with the secret of the login it was made for",
            },
          ],
        },
        {
          slug: "id-token",
          title: "Know who logged in with an ID token",
          summary: "See why an access token can't tell you who someone is",
          blocks: [
            {
              kind: "read",
              title: "An access token opens things, an ID token says who",
              table: {
                caption: "The fields of an ID token",
                head: ["Field", "What it says"],
                rows: [
                  ["`iss`", "Which site made the token"],
                  ["`aud`", "Which app it's for"],
                  ["`sub`", "The id of the user who logged in"],
                  ["`exp`", "The second from which it no longer works"],
                ],
              },
              body: "With an access token, the shop can load Ana's photos. But that token isn't meant to tell the shop who logged in. It's like a hotel key: it opens a room, but it doesn't say who's holding it, or if it was made for that person.\n\nTo log someone in, there's a second standard on top of OAuth, called OpenID Connect. It adds an ID token. That's a JWT from the photo site, made for one app, that says who just logged in.\n\nThe box shows the payload of Ana's ID token. The table explains the four fields. The shop has to check `iss`, `aud` and `exp` before it trusts what `sub` says.",
              code: {
                lang: "js",
                src: '{\n  "iss": "https://photos.example",\n  "aud": "prints",\n  "sub": "u_2482",\n  "exp": 1900\n}',
              },
            },
            {
              kind: "write",
              title: "Check an ID token",
              prompt:
                "Other code already checked the seal of this ID token. It's a different kind of seal than before: only the photo site can make it, and everyone can check it with a key that isn't secret. Write the inside of `whoIs`: return the `sub` of the user. Return `no` when the token isn't from the photo site, isn't for the app `prints`, or has expired, which starts at the second in `exp`",
              lang: "js",
              before:
                'const site = "https://photos.example"\n\nfunction whoIs(token, now) {',
              after:
                '}\n\nconst ana = { iss: site, aud: "prints", sub: "u_2482", exp: 1900 }\nconsole.log(whoIs(ana, 1000))\nconsole.log(whoIs(ana, 2000))\nconst quiz = { iss: site, aud: "quiz", sub: "u_2482", exp: 1900 }\nconsole.log(whoIs(quiz, 1000))',
              solution:
                '  if (token.iss !== site) return "no"\n  if (token.aud !== "prints") return "no"\n  if (token.exp <= now) return "no"\n  return token.sub',
              expected: "u_2482\nno\nno",
              cases: [
                {
                  when: "another site says it's Ana",
                  after:
                    '}\n\nconst other = { iss: "https://evil.example", aud: "prints", sub: "u_2482", exp: 1900 }\nconsole.log(whoIs(other, 1000))',
                  expected: "no",
                },
                {
                  when: "it's Budi",
                  after:
                    '}\n\nconst budi = { iss: site, aud: "prints", sub: "u_7710", exp: 5000 }\nconsole.log(whoIs(budi, 4999))',
                  expected: "u_7710",
                },
                {
                  when: "a site with almost the same address says it's Ana",
                  after:
                    '}\n\nconst other = { iss: "https://photos.example.evil.example", aud: "prints", sub: "u_2482", exp: 1900 }\nconsole.log(whoIs(other, 1000))',
                  expected: "no",
                },
                {
                  when: "the token expires this very second",
                  after:
                    '}\n\nconst late = { iss: site, aud: "prints", sub: "u_2482", exp: 1900 }\nconsole.log(whoIs(late, 1900))',
                  expected: "no",
                },
              ],
              hints: [
                "A good seal only means that nobody changed the token. Three other things have to be right too",
                "Check who made the token, which app it's for, and how long it works. There's one field for each of these",
                'Return "no" when token.iss !== site, when token.aud !== "prints", and when token.exp <= now. After that, return token.sub',
              ],
            },
            {
              kind: "read",
              title: "The whole login with everything in it",
              table: {
                caption: "The new parts of the login",
                head: ["Part", "What it's for"],
                rows: [
                  ["`scope=openid`", "Asks for an ID token too"],
                  ["`state=x81m`", "Has to be the same as in the cookie"],
                  [
                    "`code_challenge=E9Mel…`",
                    "The hash of the secret for PKCE",
                  ],
                  [
                    "`code_challenge_method=S256`",
                    "The kind of hash, here SHA-256",
                  ],
                  [
                    "`access_token`",
                    "Comes back for the code, and opens the photos",
                  ],
                  [
                    "`id_token`",
                    "Comes back for the code, and says who logged in",
                  ],
                ],
              },
              body: "To get an ID token, the shop adds the scope `openid` to what it asks for. When it trades the code later, the photo site answers with two tokens: the access token, which opens the photos, and the ID token, which says who Ana is.\n\nThe box shows the two addresses of a login again, now with everything from the last lessons. In the first one, the shop sends Ana to the photo site, with the scope, the `state` and the hash for PKCE. In the second one, she comes back with the code and the same `state`.\n\nThe two tokens aren't in any address. They only go from server to server, like the secret for PKCE when the shop trades the code. The table explains the parts that are new.",
              code: {
                lang: "text",
                src: "https://photos.example/authorize\n?response_type=code\n&client_id=prints\n&redirect_uri=\n https://prints.example/back\n&scope=openid photos.read\n&state=x81m\n&code_challenge=E9Mel…\n&code_challenge_method=S256\n\nhttps://prints.example/back\n?code=c_71d0\n&state=x81m",
              },
            },
            {
              kind: "quiz",
              title: "Log in with someone else's access token",
              question:
                "Ana also uses a quiz app with a Continue with Photos button. The owner of that app takes her access token and sends it to your shop. The shop asks the photo site whose token it is. The answer is Ana, so the shop logs the owner in as Ana. What did the shop miss?",
              options: [
                "The token doesn't say that Ana is logging in to this shop",
                "The token had already expired when it got to the shop",
                "Someone changed the token on its way from the quiz app",
              ],
              answer: 0,
              why: "The token is real and it does belong to Ana, but it was made for the quiz app. An access token isn't proof of a login in your shop. An ID token has the name of the app in `aud`, so the shop can see that it was made for another app, as long as it checks that field",
            },
            {
              kind: "quiz",
              title: "How to recognize someone next time",
              question:
                "Ana's ID token also has her email address in it. What should the shop save, so it recognizes her the next time she logs in?",
              options: [
                "Her email address, because nobody else has the same one",
                "Her name and her email address together, to be sure",
                "The iss and the sub of the token",
              ],
              answer: 2,
              why: "At one site, a `sub` never changes and is never given to someone else. Another site can use the same `sub` for a different person, so save the `iss` with it. An email address can change or get a new owner, and not every site checks that it's really yours",
            },
            {
              kind: "essay",
              title: "Connect two accounts with the same email",
              question:
                "Ana has had an account in your shop for years, with her email address and a password. Now someone logs in with a Continue with button, from another site. The ID token of that site has the same email address. A teammate wants to put this person in Ana's account right away. What can go wrong? And what would you do?",
              points: [
                "The other site may not have checked that the address belongs to this person, or it changed hands, so a stranger could get into Ana's account",
                "Only connect the two after they prove they own the account in the shop too, for example by logging in there first, and then save iss and sub",
              ],
              sample:
                "The email address in the token only means that the other site wrote it down. If that site never checked it, anyone can sign up there with Ana's address and get into her account here. So I'd ask this person to log in to the old account first, with its password. When that works, I'd save the iss and the sub with Ana's account. From then on we recognize her by those two, and not by the address.",
            },
          ],
        },
        {
          slug: "ask-for-less",
          title: "Ask only for the access you need",
          summary: "Use scopes to limit what a token can do",
          blocks: [
            {
              kind: "read",
              title: "A scope says what a token may do",
              body: "Before Ana agrees, the photo site shows her a list of what the app wants, for example: see your photos. Every line on that list is a scope. The app asks for scopes by name, like `photos.read`, and the token can only do what those scopes allow.\n\nSo ask for as few scopes as you can. When a token leaks, a thief can only do what's in its scopes. A token that only has `photos.read` can't delete any photo. And people agree more easily to a short list.\n\nIt's like borrowing one tool from a neighbor. You ask for the hammer, and not for the key to the shed.",
            },
            {
              kind: "write",
              title: "Check the scopes of a token",
              prompt:
                "Now you're the photo site again. `token.scope` is one text with all scopes of the token, with a space between them. `needed` is the scope that a request needs. Write the inside of `answer`: return `200` when that scope is one of them. When it isn't, return the status code that means: I know who you are, but you aren't allowed",
              lang: "js",
              before:
                '// "a b".split(" ") gives ["a", "b"], and\n// ["a", "b"].includes("a") is true\n\nfunction answer(token, needed) {',
              after:
                '}\n\nconst token = { scope: "openid photos.read" }\nconsole.log(answer(token, "photos.read"))\nconsole.log(answer(token, "photos.delete"))',
              solution:
                '  if (token.scope.split(" ").includes(needed)) return 200\n  return 403',
              expected: "200\n403",
              cases: [
                {
                  when: "the token only has photos.read.shared, and photos.read is needed",
                  after:
                    '}\n\nconsole.log(answer({ scope: "openid photos.read.shared" }, "photos.read"))',
                  expected: "403",
                },
                {
                  when: "the first scope of three is needed",
                  after:
                    '}\n\nconsole.log(answer({ scope: "openid photos.read mail.read" }, "openid"))',
                  expected: "200",
                },
              ],
              hints: [
                "A whole scope has to be the same, and not only a part of the text",
                "First cut the text at the spaces. The comment above your code shows how to do that, and how to look for something in a list",
                'If token.scope.split(" ").includes(needed), return 200. After that, return 403',
              ],
            },
            {
              kind: "sort",
              title: "The smallest scope for each app",
              question:
                "The photo site has two scopes for photos. With photos.read an app can look at them, and with photos.write it can also change them. What's the least that each app needs?",
              groups: ["Read", "Write", "Neither"],
              items: [
                {
                  text: "A shop that prints the album Ana chooses",
                  group: 0,
                  why: "The shop only loads the photos. It doesn't change anything at the photo site",
                },
                {
                  text: "A forum with a Continue with Photos button, only to log in",
                  group: 2,
                  why: "The scope openid is enough to know who she is. The forum doesn't need her photos",
                },
                {
                  text: "An editor that saves a brighter copy of a photo in Ana's album",
                  group: 1,
                  why: "Saving a photo changes her album, so it isn't enough when the editor can only look",
                },
                {
                  text: "A screen in the hallway that shows her newest photos",
                  group: 0,
                  why: "The screen only shows photos. If someone steals its token, they can't delete any",
                },
                {
                  text: "A game that wants all her albums, to greet her by name",
                  group: 2,
                  why: "The game only needs her name, and that isn't in her albums. When an app asks for this, press No",
                },
              ],
              hint: "Ask this about each app: does it have to change photos, only look at them, or not even that?",
            },
            {
              kind: "quiz",
              title: "Ask for a scope you may need later",
              question:
                "Your shop only prints photos. A teammate wants to ask for photos.write now, so you don't have to ask people again when you add an editor one day. What's the best answer?",
              options: [
                "Fine, if our code never uses it",
                "No, ask for it when someone opens the editor",
                "No, ask for it in a second login right after the first one",
              ],
              answer: 1,
              why: "If the token leaks before there's an editor, a thief can already change people's photos, whatever your own code does. And someone who opens the editor understands why you're asking, so they agree more easily",
            },
            {
              kind: "quiz",
              title: "When someone agrees to only a part",
              question:
                "The shop asks for photos.read and mail.read. Ana unticks mail.read and agrees to the rest. What should the shop do when it gets the token?",
              options: [
                "Send her back to the photo site until she agrees to everything",
                "Go on as planned, because it asked for both",
                "Check which scopes it got, and only do what those allow",
              ],
              answer: 2,
              why: "An app doesn't always get every scope it asks for. When they're different, the photo site says which scopes the token has, in the same answer. The shop can print Ana's photos, and it should leave out the part that needs her mail",
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "Check a library's new login button",
          summary: "Find what's missing before members start to use it",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A login that works isn't always safe",
              body: "A library has a new button on its site: members can log in with the photo site that they all use. It works every time the library tries it. But nobody checked if it also refuses the wrong people, and next week all members will use it.\n\nThe library asks you to look at how it's built. In the photo site, its app is called library.\n\nYou write the check for when a member comes back, and decide which other parts have to change. Then you write the function that finds the right member for an ID token. At the end you explain to the library what one of your checks is for.",
            },
            {
              kind: "write",
              title: "Check a member who comes back",
              prompt:
                "Right now the library accepts any code that comes in. Write the inside of `back`: return the code when the login was started in this same browser. In every other case return `stop`, also when the member said no. Other code deletes the cookie after it's used once",
              lang: "js",
              before: "function back(query, cookie) {",
              after:
                '}\n\nconst cookie = { state: "h4k9" }\nconsole.log(back({ code: "c_5e1a", state: "h4k9" }, cookie))\nconsole.log(back({ code: "c_5e1a", state: "zzzz" }, cookie))\nconsole.log(back({ error: "access_denied", state: "h4k9" }, cookie))\nconsole.log(back({ code: "c_5e1a" }, {}))',
              solution:
                '  if (!query.state || query.state !== cookie.state) return "stop"\n  if (query.error) return "stop"\n  return query.code',
              expected: "c_5e1a\nstop\nstop\nstop",
              cases: [
                {
                  when: "it's another member, and then a link from a stranger",
                  after:
                    '}\n\nconsole.log(back({ code: "c_99b2", state: "m1" }, { state: "m1" }))\nconsole.log(back({ code: "c_99b2", state: "m1" }, {}))',
                  expected: "c_99b2\nstop",
                },
              ],
              hints: [
                "How can you see that this browser is the one that started the login?",
                "There has to be a state in the address, and it has to be the same as the one in the cookie. When someone says no, there's an error and no code",
                'Return "stop" when !query.state || query.state !== cookie.state, and when query.error is there. After that, return query.code',
              ],
            },
            {
              kind: "sort",
              title: "Decide what else has to change",
              question:
                "You also find these things in the library's login. Which ones have to change before the members use it?",
              groups: ["Change it", "Leave it"],
              items: [
                {
                  text: "The secret for PKCE is new for every login, and is kept in an HttpOnly cookie",
                  group: 1,
                  why: "It belongs to one login in one browser, and no script can read it. If the cookie also has Secure, that's fine",
                },
                {
                  text: "It asks for photos.write too, because the example they copied did that",
                  group: 0,
                  why: "The library only has to know who someone is. If such a token leaks, a thief can delete that member's photos",
                },
                {
                  text: "The cookie with the state has SameSite=Lax, and not Strict",
                  group: 1,
                  why: "Members come back from another site. With Strict, the browser wouldn't send the cookie then",
                },
                {
                  text: "The library's own secret is in the JavaScript of the page, so the page can trade the code",
                  group: 0,
                  why: "Everyone who opens the page can read it. The server should trade the code, with a new secret because this one isn't secret anymore",
                },
                {
                  text: "The photo site has one exact address where it sends members back to",
                  group: 1,
                  why: "So a code never goes to another site, even when its address looks almost the same",
                },
                {
                  text: "After the login, the access token is in the address of the page",
                  group: 0,
                  why: "Addresses stay in the browser history and in logs, and people share them by accident",
                },
              ],
              hint: "Ask this about each one: does it give someone more access than needed, or show something that should be secret?",
            },
            {
              kind: "write",
              title: "Find the member for an ID token",
              prompt:
                "Other code already checked the seal of the ID token. Write the inside of `member`: return the `card` number of the member it belongs to, or `new member` when there isn't one. Return `stop` when the token isn't from `site`, isn't for the app `library`, or has expired, from the second in `exp` on. Some members log in with a chat site. Those logins come in at another address, so `member` only gets tokens that should be from `site`",
              lang: "js",
              before:
                'const site = "https://photos.example"\nconst members = [\n  { card: 40, iss: "https://chat.example", sub: "u_2482" },\n  { card: 17, iss: site, sub: "u_2482" },\n  { card: 32, iss: site, sub: "u_7710" },\n]\n\nfunction member(token, now) {',
              after:
                '}\n\nconst ana = { iss: site, aud: "library", sub: "u_2482", exp: 900 }\nconsole.log(member(ana, 100))\nconsole.log(member(ana, 950))\nconst siti = { iss: site, aud: "library", sub: "u_0031", exp: 900 }\nconsole.log(member(siti, 100))',
              solution:
                '  if (token.iss !== site || token.aud !== "library") return "stop"\n  if (token.exp <= now) return "stop"\n  for (const m of members) {\n    if (m.iss === token.iss && m.sub === token.sub) return m.card\n  }\n  return "new member"',
              expected: "17\nstop\nnew member",
              cases: [
                {
                  when: "the token was made for a quiz app",
                  after:
                    '}\n\nconst quiz = { iss: site, aud: "quiz", sub: "u_2482", exp: 900 }\nconsole.log(member(quiz, 100))',
                  expected: "stop",
                },
                {
                  when: "it's Budi, and then the same sub from another site",
                  after:
                    '}\n\nconst budi = { iss: site, aud: "library", sub: "u_7710", exp: 900 }\nconsole.log(member(budi, 100))\nconst other = { iss: "https://other.example", aud: "library", sub: "u_7710", exp: 900 }\nconsole.log(member(other, 100))',
                  expected: "32\nstop",
                },
                {
                  when: "the token is from a site with almost the same address",
                  after:
                    '}\n\nconst other = { iss: "https://photos.example.evil.example", aud: "library", sub: "u_2482", exp: 900 }\nconsole.log(member(other, 100))',
                  expected: "stop",
                },
                {
                  when: "the token expires this very second",
                  after:
                    '}\n\nconst late = { iss: site, aud: "library", sub: "u_2482", exp: 900 }\nconsole.log(member(late, 900))',
                  expected: "stop",
                },
              ],
              hints: [
                "First decide if you can trust the token. After that, look for the member",
                "Three fields of the token have to be right. Then go through members. On another site, the same sub can be a different person",
                'Return "stop" for a wrong iss, a wrong aud or exp <= now. Then loop over members and return m.card when both m.iss and m.sub are the same as in the token. After the loop, return "new member"',
              ],
            },
            {
              kind: "essay",
              title: "What the check on state is for",
              question:
                "The library asks: the button also worked before you added the check on state, so what is it for? Explain step by step what an attacker could have done to a member, and how the check stops it.",
              points: [
                "An attacker starts a login with their own account, keeps the link that finishes it, and gets a member to open it",
                "The member is then logged in to the attacker's account without noticing, so what they do or save there is visible to the attacker",
                "The check stops it because the member's browser doesn't have the half that belongs to that login",
              ],
              sample:
                "An attacker could log in at the photo site with their own account, stop right before coming back to us, and send the last link to a member. When the member opens it, our site finishes the login, and now the member is in the attacker's account. The page looks normal, so they borrow books and save their address, and the attacker can read all of it later. With the check, the browser needs the cookie from the moment when that login started. Only the attacker's browser has it, so the login stops in the member's browser.",
            },
          ],
        },
      ],
    },
  ],
})
