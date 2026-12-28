import { definePath } from "../types"

// The facts here come from RFC 6749, RFC 7636, RFC 9700 and OpenID Connect Core. Check
// those before changing one. The provider is made up on purpose: real ones differ, and
// GitHub gives web apps no ID token at all.

const HASH =
  '// Stands in for SHA-256, so you can\n// see what goes in\nfunction hash(text) {\n  return "hash of " + text\n}\n'

export const logInWithAnotherSite = definePath({
  slug: "log-in-with-another-site",
  title: "Log in with another site",
  summary: "What happens behind a Continue with button, and how it goes wrong",
  levels: [
    {
      id: "intermediate",
      goal: "add a Continue with button and explain each redirect",
      needs: "Auth Intermediate, and what's in a JWT",
      lessons: [
        {
          slug: "own-key",
          title: "Don't share the password",
          summary: "Let an app in without handing over your account",
          blocks: [
            {
              kind: "read",
              title: "A key for one room",
              body: "A print shop needs the photos Ana keeps on a photo site. Giving the shop her password is like handing over the key to her whole house. OAuth is the standard way around that: the photo site makes a separate key that only opens the photo room, and Ana can cancel it. That key is an access token. Her password never leaves the photo site.",
              figure: "guest-key",
            },
            {
              kind: "sort",
              title: "What the shop finds out",
              question:
                "Ana presses Continue with Photos in the shop, logs in at the photo site and says yes to: read my photos, see my name. What does the shop end up with?",
              groups: ["The shop has it", "It never does"],
              items: [
                {
                  text: "The password Ana types to log in at the photo site",
                  group: 1,
                  why: "She types it on the photo site's own page. By then she has left the shop's page",
                },
                {
                  text: "A token that can load her holiday pictures",
                  group: 0,
                  why: "That's what she said yes to. It's a key of its own, made for this shop",
                },
                {
                  text: "The code from her phone that the photo site asks for",
                  group: 1,
                  why: "How she proves who she is stays between her and the photo site. The shop only hears that it worked",
                },
                {
                  text: "Her name, which was on the list she agreed to",
                  group: 0,
                  why: "Whatever is on that list goes to the shop. So it's worth reading before you say yes",
                },
                {
                  text: "The emails in her mailbox, which is at the photo site too",
                  group: 1,
                  why: "Same account, but not on the list. For that the shop would have to ask again",
                },
              ],
              hint: "Ask this about each one: was it on the list Ana said yes to?",
            },
            {
              kind: "quiz",
              title: "No more prints",
              question:
                "Ana doesn't use the shop anymore, and doesn't want it to see new photos. What's the quickest way to be sure?",
              options: [
                "Log out in the shop on all her devices",
                "Cancel the shop's access at the photo site",
                "Delete the shop's cookies in her browser",
              ],
              answer: 1,
              why: "The key is on the shop's server, so nothing she does in her browser takes it away. The photo site made it, and there she can cancel just this one. Only photos the shop already copied stay there",
            },
            {
              kind: "quiz",
              title: "We'll fetch them for you",
              question:
                "Another app has a form: type your photo site's password here, and we'll fetch your photos. The app is honest. Why is it still a bad idea?",
              options: [
                "The app can do everything there that Ana can",
                "The app has to ask her for the password again for every photo",
                "The app gets the photos, but in a much lower quality",
              ],
              answer: 0,
              why: "It only needs the photos, but it gets the whole account, at least until she changes the password. And honest apps get hacked too",
            },
          ],
        },
        {
          slug: "round-trip",
          title: "The round trip",
          summary:
            "A code comes back through the browser, then becomes a token",
          blocks: [
            {
              kind: "read",
              title: "There and back",
              body: "The shop sends Ana's browser to the photo site with a note: who's asking, and for what. There she logs in and says yes. Her browser comes back with a code, like a cloakroom ticket. Then the shop's server hands in that ticket itself, together with a secret only the shop has, and gets the token.",
              figure: "round-trip",
              code: {
                lang: "text",
                src: "https://photos.example/authorize\n?response_type=code\n  Send her back with a code\n&client_id=prints\n  Who's asking\n&redirect_uri=\n https://prints.example/back\n  Where to send her back, an\n  address the shop gave before\n&scope=photos.read\n  What for\n\nAnd back:\nhttps://prints.example/back\n?code=c_71d0\n\nNot finished yet: the next two\nlessons add state and PKCE",
              },
            },
            {
              kind: "order",
              title: "The steps of a login",
              prompt:
                "Ana presses `Continue with Photos` in a shop that prints photos. Put the steps in order until the shop has her photos. Two of them must never happen",
              actors: ["The shop", "The photo site"],
              pieces: [
                {
                  who: 0,
                  text: "Sends Ana's browser to the photo site, with what it wants to read",
                },
                {
                  who: 1,
                  text: "Lets Ana log in and asks if the shop may read her photos",
                  early:
                    "Ana's browser isn't at the photo site yet, and the site doesn't know which app is asking",
                },
                {
                  who: 1,
                  text: "Sends her browser back to the shop, with an authorization code in the address",
                  early:
                    "Ana hasn't said yes. The photo site only makes a code after that",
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
                    "The photo site hasn't got the code and the secret, so it can't know who is asking",
                },
                {
                  who: 0,
                  text: "Loads the photos with the access token",
                  early:
                    "The shop has no access token yet, so the photo site refuses the request",
                },
              ],
              extra: [
                {
                  who: 0,
                  text: "Asks Ana for her password at the photo site",
                  why: "With her password the shop could do everything Ana can. She only types it at the photo site itself",
                },
                {
                  who: 1,
                  text: "Puts the access token in the address of Ana's browser",
                  why: "An address is kept in the browser's history and in logs, and whoever finds the token there can use it. So the token only goes from server to server",
                },
              ],
              start: [2, 7, 5, 1, 6, 4, 0, 3],
              hint: "Look for what each step uses: a yes from Ana, a code, a secret or a token. Which step gives the shop that thing?",
              why: "This is the authorization code flow of OAuth. The code travels through Ana's browser, where others may see it, but alone it's worth nothing. The shop trades it for a token from server to server, together with a secret that Ana's browser never sees",
            },
            {
              kind: "write",
              title: "She's back",
              prompt:
                "The browser came back to the shop. `query` holds what's behind the question mark in the address. Write the inside of `back`: give back the code, or `no access` when there's an `error` instead. That's what comes back when Ana says no, or when something breaks",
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
                "People press No too. Look at the two addresses under your code: how can you tell them apart?",
                "query.get reads one name from the address. When it isn't there, you get null",
                'If query.get("error") is there, return "no access". After that, return query.get("code")',
              ],
            },
            {
              kind: "quiz",
              title: "Almost the right address",
              question:
                "The photo site gets a request in the shop's name, with this redirect_uri. What should it do?",
              code: {
                lang: "text",
                src: "https://prints.example.q.example",
              },
              options: [
                "Go on, because the address starts with the shop's",
                "Stop, because an address can't have that many dots",
                "Stop, because it isn't the address the shop gave",
              ],
              answer: 2,
              why: "Codes only go to an address the shop gave beforehand, compared letter by letter. Otherwise anyone could have Ana's code sent to their own site",
            },
          ],
        },
        {
          slug: "state",
          title: "Whose login is this",
          summary: "Refuse a login that someone else started",
          blocks: [
            {
              kind: "read",
              title: "Two halves of a ticket",
              body: "An attacker starts a login, stops right before the end, and sends Ana the last link, with their code in it. If she clicks it, she's logged in to the attacker's account. So when a login starts, the shop tears a ticket in two: half stays in the browser as a cookie, half travels along as `state`. Back at the shop, they have to fit.",
              figure: "half-ticket",
            },
            {
              kind: "write",
              title: "Do the halves fit",
              prompt:
                "Someone comes back to the shop. `query.state` is the half from the address, `cookie.state` the half from the browser. Write the inside of `check`, so it gives back `go on` when they fit and `stop` when they don't. No halves at all isn't a fit either",
              lang: "js",
              before: "function check(query, cookie) {",
              after:
                '}\n\nconsole.log(check({ state: "x81m" }, { state: "x81m" }))\nconsole.log(check({ state: "x81m" }, { state: "q20z" }))\nconsole.log(check({ state: "x81m" }, {}))\nconsole.log(check({}, {}))',
              solution:
                '  if (query.state && query.state === cookie.state) return "go on"\n  return "stop"',
              expected: "go on\nstop\nstop\nstop",
              cases: [
                {
                  when: "it's another login, and then one where the address lost its half",
                  after:
                    '}\n\nconsole.log(check({ state: "b7" }, { state: "b7" }))\nconsole.log(check({}, { state: "b7" }))',
                  expected: "go on\nstop",
                },
              ],
              hints: [
                "There's one way to be fine, and everything else stops",
                "Look at the last call. Both halves are undefined, and undefined === undefined is true",
                'If query.state && query.state === cookie.state, return "go on". After that, return "stop"',
              ],
            },
            {
              kind: "quiz",
              title: "Logged in, but as who",
              question:
                "A shop doesn't use state. Ana clicks the attacker's link and saves her card details for next time. What happens?",
              options: [
                "They're in the attacker's account, and the attacker can order with them",
                "They're in her own account, and the attacker now knows her password",
                "Nothing is saved, because the code was made for another browser",
              ],
              answer: 0,
              why: "Nobody broke into Ana's account. She was let into theirs without noticing, and everything she saves there is theirs to use",
            },
            {
              kind: "quiz",
              title: "Always the same",
              question:
                "A teammate finds random values a hassle, and always sends state=prints. The check from before stays the same. Does it still work?",
              options: [
                "Yes, as long as the two halves are the same",
                "No, the attacker's link fits every browser with that cookie",
                "Yes, because an attacker has no way to read what's in Ana's cookie",
              ],
              answer: 1,
              why: "Every browser that starts a login gets the same half, and the attacker knows it. It has to be random, new for every login, and used only once",
            },
            {
              kind: "quiz",
              title: "Too strict",
              question:
                "Someone sets the cookie with the half to SameSite=Strict, to be extra safe. Now what?",
              options: [
                "Attackers can't start a login anymore",
                "Nothing changes, because Lax and Strict only matter when a form is sent",
                "Logins break, the cookie isn't there on the way back",
              ],
              answer: 2,
              why: "People come back from another site, and Strict holds the cookie back then too. Lax sends it, because this only opens a page. Some browsers send it anyway when nobody had to click at the photo site, so a quick test can miss this",
            },
          ],
        },
        {
          slug: "stolen-code",
          title: "A stolen code",
          summary: "PKCE makes a code useless to anyone else",
          blocks: [
            {
              kind: "read",
              title: "Leave a print, bring the finger",
              body: "A code can leak: into a log, or to a bad app on the phone. So for each login the shop makes up a long random secret. Only its hash goes along, like a fingerprint left at the cloakroom. Whoever hands in the code has to bring the finger too, the secret itself. The photo site hashes it and compares. That's PKCE, say pixy.",
              figure: "own-finger",
            },
            {
              kind: "write",
              title: "At the photo site's desk",
              prompt:
                "Someone hands in a code. `saved` is what the photo site wrote down when it made that code, and `secret` is what they bring now. Write the inside of `trade`: it gives back `token` when the secret belongs to the print, and `no` when it doesn't. A code that worked never works again. This is shortened: a real secret is much longer, and a real site also checks the app and the time",
              lang: "js",
              before: HASH + "\nfunction trade(saved, secret) {",
              after:
                '}\n\nconst saved = { print: "hash of dBjftJeZ", used: false }\nconsole.log(trade(saved, "guess"))\nconsole.log(trade(saved, "dBjftJeZ"))\nconsole.log(trade(saved, "dBjftJeZ"))',
              solution:
                '  if (saved.used || hash(secret) !== saved.print) return "no"\n  saved.used = true\n  return "token"',
              expected: "no\ntoken\nno",
              cases: [
                {
                  when: "a thief copied the print and brings that",
                  after:
                    '}\n\nconst saved = { print: "hash of W1gFWFOE", used: false }\nconsole.log(trade(saved, "hash of W1gFWFOE"))\nconsole.log(trade(saved, "W1gFWFOE"))',
                  expected: "no\ntoken",
                },
              ],
              hints: [
                "The photo site has the print, not the secret. How do you get from one to the other?",
                "Hash what they bring and compare it with saved.print. And how does the third call know about the second?",
                'If saved.used || hash(secret) !== saved.print, return "no". Then set saved.used to true and return "token"',
              ],
            },
            {
              kind: "quiz",
              title: "Skip the hash",
              question:
                "A teammate sends the secret itself with Ana's browser on the way there, not the hash. The photo site then just compares the two. What's lost?",
              options: [
                "Whoever reads both addresses has what PKCE keeps apart",
                "Nothing, because the secret is random and works only once",
                "The photo site can't tell which app is asking",
              ],
              answer: 0,
              why: "The secret now takes the same road as the code. A hash can be seen by anyone, because it doesn't lead back to the secret",
            },
            {
              kind: "sort",
              title: "What it's good for",
              question: "Which of these does PKCE stop?",
              groups: ["Stopped", "Goes on"],
              items: [
                {
                  text: "A bad app on Ana's phone catches the code on its way back",
                  group: 0,
                  why: "It has the code, but it only ever saw the print. The secret never left the real app",
                },
                {
                  text: "The shop asks to read and delete photos, and Ana says yes to both",
                  group: 1,
                  why: "Everything went the way it should. She gave that access herself",
                },
                {
                  text: "A thief puts Ana's code into a login they started at the shop",
                  group: 0,
                  why: "The shop hands in the secret from the thief's login. It doesn't belong to the print from Ana's",
                },
                {
                  text: "Someone copies the tokens out of the shop's database",
                  group: 1,
                  why: "By then the trade is over. This is about the code, and only until it has been used",
                },
                {
                  text: "Ana opens the last link of a login that a stranger started",
                  group: 0,
                  why: "Her browser doesn't have the secret from that login. So this backs up the check on state, and many apps use both",
                },
                {
                  text: "A script on the shop's page orders prints while Ana is logged in",
                  group: 1,
                  why: "That's the shop's own login cookie at work. The photo site isn't even part of it",
                },
              ],
              hint: "Ask this about each one: does the attacker need to trade a code to get what they want?",
            },
            {
              kind: "quiz",
              title: "We have a server",
              question:
                "The shop's server already sends its own secret when it trades a code. A teammate says: so PKCE is only for phone apps. What do you say?",
              options: [
                "Right, a stolen code is no use to anyone without the shop's secret",
                "Use both, or the shop itself trades a stolen code for a thief",
                "Use only PKCE then, because two secrets get in each other's way",
              ],
              answer: 1,
              why: "The thief types Ana's code into their own login at the shop, and the shop itself adds its secret. PKCE ties a code to the login it was made for",
            },
          ],
        },
        {
          slug: "id-token",
          title: "Logging in isn't access",
          summary: "An ID token says who, an access token opens a door",
          blocks: [
            {
              kind: "read",
              title: "A key has no name on it",
              body: "Someone with a hotel key can open a room. That doesn't tell you who they are, or if the key was made for them. An access token is that key. The standard way to log someone in is an ID token, from OpenID Connect: a JWT like a letter with the shop's name on it, that says who just logged in at the photo site.",
              code: {
                lang: "js",
                src: '{\n  // who says it\n  "iss": "https://photos.example",\n  // which app it\'s for\n  "aud": "prints",\n  // who logged in\n  "sub": "u_2482",\n  // when it runs out\n  "exp": 1900\n}',
              },
            },
            {
              kind: "write",
              title: "Read the letter",
              prompt:
                "Ready-made code already checked the seal. It's another kind than before: only the photo site can make this one, and everybody can check it with a key that isn't secret. Write the inside of `whoIs`: it gives back the user's `sub`, or `no` when the letter isn't from the photo site, isn't for the app `prints`, or has run out, which starts at the second in `exp`",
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
                  when: "the letter runs out this very second",
                  after:
                    '}\n\nconst late = { iss: site, aud: "prints", sub: "u_2482", exp: 1900 }\nconsole.log(whoIs(late, 1900))',
                  expected: "no",
                },
              ],
              hints: [
                "A good seal only says that nobody changed it. Three more things have to be right",
                "Who says it, who it's for, and until when. Each has its own line in the token",
                'Return "no" when token.iss !== site, when token.aud !== "prints", and when token.exp <= now. After that, return token.sub',
              ],
            },
            {
              kind: "read",
              title: "Where it comes from",
              body: "The shop gets an ID token by adding the scope `openid` to its list. Then it comes along when the shop trades the code, next to the access token. These are both addresses and the answer again, now with everything from the last lessons in them.",
              code: {
                lang: "text",
                src: "https://photos.example/authorize\n?response_type=code\n&client_id=prints\n&redirect_uri=\n https://prints.example/back\n&scope=openid photos.read\n&state=x81m\n  Half of the ticket\n&code_challenge=E9Mel…\n&code_challenge_method=S256\n  The print of the secret\n\nBack in the browser:\nhttps://prints.example/back\n?code=c_71d0\n&state=x81m\n\nServer to server, for the code:\naccess_token  opens the photos\nid_token      says who it is",
              },
            },
            {
              kind: "quiz",
              title: "The borrowed token",
              question:
                "Ana also uses a quiz app with Continue with Photos. Its owner takes her access token and sends it to your shop. The shop asks the photo site whose token it is, hears Ana, and logs them in. What did the shop miss?",
              options: [
                "The token says nothing about logging in here",
                "The token had run out long before it got to the shop",
                "The token was changed on its way from the quiz app",
              ],
              answer: 0,
              why: "The token is real, and so is the answer: Ana. It just never said she was logging in to your shop. An ID token has the app's name in aud, so you can catch this, as long as you check it",
            },
            {
              kind: "quiz",
              title: "See you next time",
              question:
                "The ID token also has Ana's email address. What should the shop save, so it recognizes her when she comes back?",
              options: [
                "Her email address, because nobody else has the same one",
                "Her name and her email address together, to be sure",
                "The iss and the sub from the token",
              ],
              answer: 2,
              why: "A sub never changes and never goes to someone else at the same site. An email address can do both, and not every site checks that it's really yours",
            },
            {
              kind: "essay",
              title: "The same address",
              question:
                "Ana has had an account in your shop for years, with an email address and a password. Now someone comes in with Continue with, from another site, and that site's ID token has the same email address. A teammate wants to put them straight into Ana's account. What can go wrong, and what would you do?",
              points: [
                "The other site may not have checked that the address belongs to this person, or it changed hands, so a stranger could get into Ana's account",
                "Only connect the two after they prove they own the account in the shop too, for example by logging in there first, and then save iss and sub",
              ],
              sample:
                "An email address in a token only means that the other site wrote it down. If that site never checked it, anyone can sign up there with Ana's address and walk into her account here. So I'd ask them to log in to the old account first, with its password. Once that worked, I'd save the site and the sub with Ana's account, and from then on go by those two and not by the address.",
            },
          ],
        },
        {
          slug: "ask-for-less",
          title: "Ask for less",
          summary: "Scopes keep a lost token from doing much",
          blocks: [
            {
              kind: "read",
              title: "What's on the list",
              body: "Before Ana says yes, she sees a list: this app wants to read your photos. Each line is a scope, and the token can do that and nothing else. It's like asking a neighbor for one tool, not for the shed. A short list gets more people to say yes, and when the token leaks, there's less to do with it.",
            },
            {
              kind: "write",
              title: "Is it on the list",
              prompt:
                "This is the photo site's side. `token.scope` is one text with spaces between the scopes. Give back `200` when the scope that's `needed` is one of them, and the number for: I know you, but it's not allowed, when it isn't",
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
                "A whole scope has to match, not just a part of the text",
                "Cut the text at the spaces first. The comment above your code shows how, and how to look in a list",
                'If token.scope.split(" ").includes(needed), return 200. After that, return 403',
              ],
            },
            {
              kind: "sort",
              title: "The smallest one",
              question:
                "For photos the site has two scopes: photos.read to look, and photos.write to look and change. What's the least each of these apps can do with?",
              groups: ["Read", "Write", "Neither"],
              items: [
                {
                  text: "A shop that prints the album Ana picks",
                  group: 0,
                  why: "It only needs to load the pictures. Nothing at the photo site has to change",
                },
                {
                  text: "A forum with a Continue with Photos button, only to log in",
                  group: 2,
                  why: "To know who she is, the scope openid is enough. It has no business with her pictures",
                },
                {
                  text: "An editor that saves the brighter version back in Ana's album",
                  group: 1,
                  why: "Saving something back changes her album, so loading alone isn't enough here",
                },
                {
                  text: "A screen in the hallway that shows her newest pictures",
                  group: 0,
                  why: "It only shows what's there. If someone steals the screen's token, no picture gets lost",
                },
                {
                  text: "A game that wants all her albums, to greet her by name",
                  group: 2,
                  why: "Her name isn't in her albums. Asking for them anyway is a good reason to press No",
                },
              ],
              hint: "Ask this about each app: what breaks if it gets nothing, and what if it can only look?",
            },
            {
              kind: "quiz",
              title: "Just in case",
              question:
                "Your shop only prints. A teammate wants to ask for photos.write now, so you won't have to bother people later when you add an editor. What's the best answer?",
              options: [
                "Fine, as long as our code never uses it",
                "No, ask for it when someone opens the editor",
                "No, ask for it in a second login right after the first one",
              ],
              answer: 1,
              why: "A stolen token doesn't care what your code does with it. And people understand a question better at the moment they need it",
            },
            {
              kind: "quiz",
              title: "Half a yes",
              question:
                "The shop asks for photos.read and mail.read. Ana unticks mail.read and says yes. What should the shop do when it gets the token?",
              options: [
                "Send her back to the photo site until she says yes to everything",
                "Go on as planned, it asked for both after all",
                "Look at which scopes came back, and work with those",
              ],
              answer: 2,
              why: "What you asked for isn't always what you get. When it's different, the photo site says so in its answer with the token",
            },
          ],
        },
        {
          slug: "checkpoint-intermediate",
          title: "The library's new button",
          summary: "Find what's missing before it goes live",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "It works on my laptop",
              body: "A library lets members log in with the photo site they all use. The new button works every time someone tries it. But a login that works for the right person can still work for the wrong one. The library asks you to look at how it's built before it goes live. Its app is called library.",
            },
            {
              kind: "write",
              title: "When someone comes back",
              prompt:
                "Right now the library takes any code it gets. Write the inside of `back`. It gives back the code when this browser started this login, and `stop` in every other case, also when the member said no. Deleting the cookie after one use happens somewhere else",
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
                "What shows that this browser is the one that started the login?",
                "The half in the address has to be there and fit the half in the cookie. And a no has an error and no code",
                'Return "stop" when !query.state || query.state !== cookie.state, and when query.error is there. After that, return query.code',
              ],
            },
            {
              kind: "sort",
              title: "The rest of it",
              question: "This is what else you find. What has to change first?",
              groups: ["Change it", "Leave it"],
              items: [
                {
                  text: "The secret for PKCE is new for every login, and waits in an HttpOnly cookie",
                  group: 1,
                  why: "It's tied to one login in one browser, and no script can read it. With Secure on it as well, that's enough",
                },
                {
                  text: "It asks for photos.write too, because the example they copied did",
                  group: 0,
                  why: "A library only wants to know who you are. If that token leaks, someone's photos are gone",
                },
                {
                  text: "The cookie with the state has SameSite=Lax, not Strict",
                  group: 1,
                  why: "Members come back from another site, and with Strict the cookie would stay behind",
                },
                {
                  text: "The library's own secret is in the page's JavaScript, so the page can trade the code",
                  group: 0,
                  why: "Everyone who opens the page can read it. The trade belongs on the server, with a new secret, because this one has been seen",
                },
                {
                  text: "The photo site knows one exact address to send members back to",
                  group: 1,
                  why: "Then a code can't be sent anywhere else, however much another address looks like it",
                },
                {
                  text: "After login the page's address has the access token in it",
                  group: 0,
                  why: "Addresses end up in the browser history and in logs, and get shared by accident",
                },
              ],
              hint: "Ask this about each one: does it give someone more than they need, or show them something they shouldn't see?",
            },
            {
              kind: "write",
              title: "Which member is it",
              prompt:
                "The seal of the ID token is checked already. Write the inside of `member`: give back the card number of the member it belongs to, or `new member` when there's nobody. When the token isn't from `site`, isn't for the app `library`, or has reached the second in `exp`, give back `stop`. Some members came in through a chat site, which has a callback of its own",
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
                  when: "it's Budi, and then the same number from another site",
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
                  when: "the token runs out this very second",
                  after:
                    '}\n\nconst late = { iss: site, aud: "library", sub: "u_2482", exp: 900 }\nconsole.log(member(late, 900))',
                  expected: "stop",
                },
              ],
              hints: [
                "First decide if you believe the token. Only then look for the member",
                "Three lines of the token have to be right. Then go through members. The same number can be someone else on another site",
                'Return "stop" for a wrong iss, a wrong aud or exp <= now. Then loop over members, return m.card when both m.iss and m.sub fit the token, and after the loop "new member"',
              ],
            },
            {
              kind: "essay",
              title: "It worked without it",
              question:
                "The library asks: the button worked fine before you added the check on state, so what was it for? Explain what someone could have done to a member, step by step, and how the check stops it.",
              points: [
                "An attacker starts a login with their own account, keeps the link that finishes it, and gets a member to open it",
                "The member is then logged in to the attacker's account without noticing, so what they do or save there is visible to the attacker",
                "The check stops it because the member's browser doesn't have the half that belongs to that login",
              ],
              sample:
                "Someone could log in at the photo site with their own account, stop right before coming back, and send the last link to a member. When the member opens it, our site finishes the login, and now they're in the attacker's account. They'd see a normal page, borrow books and save their address, and the attacker reads it all later. With the check, their browser needs the cookie from the moment that login started. Only the attacker's browser has it, so the member's login stops.",
            },
          ],
        },
      ],
    },
  ],
})
