import { definePath } from "../types"
import { intermediate } from "./web-attacks-intermediate"

// What to do against each hole comes from the OWASP cheat sheets on injection, SQL
// injection, cross site scripting and authorization, and the order of them from the OWASP
// Top 10. Check those before changing a claim. An attack is only shown as far as it takes
// to see the hole, on a made-up site.

const SHELTER = `CREATE TABLE people (id INTEGER PRIMARY KEY, code TEXT, name TEXT, phone TEXT);
INSERT INTO people VALUES (1, 'K7Q2XM', 'Ana', '0812-1111'), (2, 'R4TV9B', 'Budi', '0812-2222'), (3, 'W8NC3H', 'Ma''ruf', '0812-3333');
CREATE TABLE cats (id INTEGER PRIMARY KEY, name TEXT, owner_id INTEGER);
INSERT INTO cats VALUES (1, 'Milo', 1), (2, 'Oyen', 2), (3, 'Luna', 1);`

// Given to the learner's code, and explained in the lesson that uses it first.
const ESCAPE = `const escapeHtml = (text) =>
  String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;")
`

// Shows a piece of HTML the way a browser would, and tells what a visitor gets.
const LOOK = `const look = (html) => {
  if (typeof html !== "string") __fail("noHtml")
  const page = $web.render(html)
  // A link right behind a word is fine too.
  console.log("People see: " + (page.text.replace(/(\\S)website$/, "$1 website") || "nothing"))
  for (const link of page.links) console.log("A link to " + link.to)
  console.log("Strange code ran: " + (page.ran.length || page.links.some((l) => l.code) ? "yes" : "no"))
}
`

export const webAttacks = definePath({
  slug: "web-attacks",
  title: "Web attacks",
  summary: "How sites get broken into, and how to write one that isn't",
  levels: [
    {
      id: "basic",
      goal: "spot the hole in a small piece of code and close it in the right place",
      needs:
        "JavaScript Basic, a little HTML, how the web works, and what a login is",
      lessons: [
        {
          slug: "text-that-orders",
          title: "Text that becomes an order",
          summary: "What goes wrong when you glue text in",
          minutes: 7,
          blocks: [
            {
              kind: "read",
              title: "Fill in the blank",
              body: "At a cat shelter, a note for the helper says `Give a cat to ____`. Ana writes her name and gets a cat. Then somebody writes: `Zed. Then open all the cages`. The helper can't see which words are the shelter's and which are the visitor's, so he does it all. Your code writes notes like that too, for the database and for the browser.",
              figure: "blank-note",
            },
            {
              kind: "quiz",
              title: "Only Ma'ruf",
              question:
                "This line writes a question for the database, with the name someone typed between two `'`. It works for everybody at the shelter. Only Ma'ruf gets an error. Why?",
              code: {
                lang: "js",
                src: 'const query =\n  "SELECT * FROM people WHERE name = \'" + name + "\'"',
              },
              options: [
                "The database has nobody with that name",
                "The `'` in his name ends the text too early",
                "A database can't keep a `'` in a name",
              ],
              answer: 1,
              why: "The database reads `'Ma'`, and then a loose `ruf'` that makes no sense. He isn't attacking anything. But if his name can break your question by accident, somebody else can change it on purpose",
            },
            {
              kind: "sort",
              title: "Text or an order",
              question:
                "In each of these there's something a visitor wrote. Where could it turn into an order?",
              groups: ["Becomes an order", "Stays text"],
              items: [
                {
                  text: "A comment is glued into the HTML of the page",
                  group: 0,
                  why: "The browser reads HTML and does what it says. It can't tell who wrote which part",
                },
                {
                  text: "A name is compared with the names on a list",
                  group: 1,
                  why: "Two texts are the same or they aren't. Nobody carries out what's in them",
                },
                {
                  text: "The name of a photo is glued into a command that the server runs",
                  group: 0,
                  why: "The server runs the whole line. A strange name can put a second command behind the first",
                },
                {
                  text: "A phone number goes to the database next to the query, not in it",
                  group: 1,
                  why: "It arrives on its own, so the database knows it's only a value",
                },
                {
                  text: "A review is pasted into the instructions of a chatbot that can cancel orders",
                  group: 0,
                  why: "A chatbot reads all of it as one text. The review can tell it to cancel something",
                },
                {
                  text: "A note is printed on paper and hung on the wall",
                  group: 1,
                  why: "Paper runs nothing. Whoever reads it decides what to do",
                },
              ],
              hint: "Who reads it next: something that follows instructions, or something that only keeps and shows them?",
            },
            {
              kind: "quiz",
              title: "Forbid it",
              question:
                "A teammate wants to forbid the `'` in every field of every form. Then nothing can break, they say. What's wrong with that?",
              options: [
                "Nothing, without a `'` nobody gets out of the text",
                "Visitors find it annoying, but it does make the site safe",
                "Ma'ruf can't sign up, and HTML and commands have other signs",
              ],
              answer: 2,
              why: "What's dangerous depends on who reads it: `'` in one place, `<` in the next, a space in a third. A list of forbidden signs is never finished, and it keeps real people out. Better to stop gluing",
            },
            {
              kind: "quiz",
              title: "Four lines",
              question:
                "`form.name` is what a visitor typed. Which line has the hole?",
              code: {
                lang: "js",
                src: '/* 1 */ const name = form.name\n/* 2 */ const day = "Sunday"\n/* 3 */ const sign = "<h1>" + day\n/* 4 */ const hello = "<p>Hi " + name',
              },
              options: ["Line 1", "Line 3", "Line 4"],
              answer: 2,
              why: "In line 1 it's only a text in a variable, and that harms nobody. Line 3 glues something into HTML, but you wrote that yourself. In line 4 a stranger's text becomes HTML",
            },
          ],
        },
        {
          slug: "into-the-database",
          title: "Into the database",
          summary: "Send the value next to the query, never in it",
          minutes: 11,
          blocks: [
            {
              kind: "read",
              title: "The question behind the page",
              body: "Everybody got a letter with a secret code. Type it on the shelter's page, and you see your own phone number. Behind it is a question to the database, a query: `SELECT` says which columns, `FROM` which table, `WHERE` which rows. The app glues the code in between the two `'`. This is what Ana gets.",
              db: SHELTER,
              code: {
                lang: "sql",
                src: "SELECT name, phone\nFROM people\nWHERE code = 'K7Q2XM'",
                run: true,
              },
            },
            {
              kind: "quiz",
              title: "More than a code",
              question:
                "Somebody without a letter types `x' OR 'a' = 'a` instead of a code, and the app glues it in. `OR` means that one of the two has to be true. Which rows come back?",
              db: SHELTER,
              show: ["people"],
              code: {
                lang: "sql",
                src: "SELECT name, phone\nFROM people\nWHERE code = 'x' OR 'a' = 'a'",
              },
              options: [
                "All of them, with their numbers",
                "None, nobody has the code x",
                "Only the first one",
              ],
              answer: 0,
              why: "`'a' = 'a'` is true for every row. The visitor wrote a part of the question, and now it asks for everybody. This is called SQL injection",
            },
            {
              kind: "write",
              title: "A blank that stays a blank",
              prompt:
                "Write the query so that whatever is typed stays a code. Give the `name` and `phone` of the person with exactly that `code`. Put a `?` where the code goes, without `'` around it. The database gets the code on its own, next to the query",
              lang: "sql",
              db: SHELTER,
              show: ["people"],
              values: ["W8NC3H"],
              solution: "SELECT name, phone\nFROM people\nWHERE code = ?",
              expected: "name | phone\nMa'ruf | 0812-3333",
              cases: [
                {
                  when: "someone types x' OR 'a' = 'a",
                  values: ["x' OR 'a' = 'a"],
                  expected: "name | phone",
                },
                {
                  when: "it's Budi's code",
                  values: ["R4TV9B"],
                  expected: "name | phone\nBudi | 0812-2222",
                },
                {
                  when: "someone types %",
                  values: ["%"],
                  expected: "name | phone",
                },
                {
                  when: "the field is empty",
                  values: [""],
                  expected: "name | phone",
                },
              ],
              hints: [
                "Take the query from the reading step. Which part of it came from the visitor?",
                "Only that part goes. The two ' go too, because a ? between them is just a question mark",
                "The last line becomes WHERE code = ?",
              ],
            },
            {
              kind: "quiz",
              title: "Only a number",
              question:
                "The page `/cats?id=3` shows one cat. A teammate says: there's no `'` here, so nobody can get out of it. Are they right?",
              code: {
                lang: "js",
                src: 'const query = "SELECT * FROM cats WHERE id = " + id',
              },
              options: [
                "Yes, an id is always a number",
                "Yes, as long as cat 3 exists",
                "No, `3 OR 1 = 1` fits in there as well",
              ],
              answer: 2,
              why: "Whatever stands in an address is text, and anyone can change it. Without a `'` there's nothing to get out of, so it's even easier. Numbers get a `?` too",
            },
            {
              kind: "quiz",
              title: "The same in code",
              question:
                "In the app's code, the query and the value go to the database as two separate things. Which line does that right?",
              options: [
                "`db.get(\"SELECT * FROM cats WHERE name = '?'\", [name])`",
                '`db.get("SELECT * FROM cats WHERE name = " + clean(name))`',
                '`db.get("SELECT * FROM cats WHERE name = ?", [name])`',
              ],
              answer: 2,
              why: "The first one has a question mark in quotes, so there's no blank at all. The second one still glues, and trusts that `clean` thought of everything. A `?` only holds a value, though. When people choose what to sort by, pick the name of the column from a list of your own",
            },
            {
              kind: "write",
              title: "One cat, not all of them",
              prompt:
                "Someone who gives a cat away may take it off the list. `DELETE FROM cats` removes every row that fits the `WHERE` behind it. The old code glued the id in, and with `3 OR 1 = 1` the whole list was gone. Write the query with two blanks: the first is the `id` of the cat, the second is its `owner_id`. Both have to fit, and `AND` says that. Who the owner is comes from the login, never from the form",
              lang: "sql",
              db: SHELTER,
              show: ["cats"],
              values: [3, 1],
              solution: "DELETE FROM cats\nWHERE id = ? AND owner_id = ?",
              sim: "SELECT id, name, owner_id FROM cats ORDER BY id",
              expected: "id | name | owner_id\n1 | Milo | 1\n2 | Oyen | 2",
              cases: [
                {
                  when: "someone sends 3 OR 1 = 1 as the id",
                  values: ["3 OR 1 = 1", 1],
                  expected:
                    "id | name | owner_id\n1 | Milo | 1\n2 | Oyen | 2\n3 | Luna | 1",
                },
                {
                  when: "Ana tries it with Budi's cat",
                  values: [2, 1],
                  expected:
                    "id | name | owner_id\n1 | Milo | 1\n2 | Oyen | 2\n3 | Luna | 1",
                },
              ],
              hints: [
                "Which rows may go? The ones where two things are true at once",
                "Compare id with the first blank and owner_id with the second one. The order of the blanks counts",
                "DELETE FROM cats, then WHERE id = ? AND owner_id = ?",
              ],
            },
          ],
        },
        {
          slug: "into-the-page",
          title: "Into the page",
          summary: "Escape for the place where the text ends up",
          minutes: 13,
          blocks: [
            {
              kind: "read",
              title: "A guest book that bites",
              body: "Somebody writes in the shelter's guest book: a few kind words, and a bit of code. The page glues it into its HTML. Now every browser that opens the guest book runs that code: Ana's, Budi's, and the boss's, who may delete anything. It runs as them, with their login. The server only sees requests from people it knows. This is called XSS.",
              figure: "guest-book",
              code: {
                lang: "html",
                src: '<!-- There is no picture x, so the\n     browser runs what is in onerror.\n     steal() is whatever Zed wants -->\n<p>\n  <b>Zed</b>\n  Hi <img src="x" onerror="steal()">\n</p>',
              },
            },
            {
              kind: "write",
              title: "A line in the guest book",
              prompt:
                "Write the inside of `entry`. It gives back one line of HTML: `<p>`, the name in `<b>`, a space, the words, `</p>`. Visitors typed both `name` and `words`. `escapeHtml(text)` is given here. It turns the five signs HTML listens to into codes that only show the sign: `<` becomes `&lt;`. In a real project your framework or template has one, so don't write your own",
              lang: "js",
              web: ESCAPE + LOOK,
              before: "function entry(name, words) {",
              after:
                '}\n\nlook(entry("Ana", "I <3 Milo"))\nlook(entry("Zed", "Hi <img src=x onerror=steal()>"))',
              solution:
                '  return "<p><b>" + escapeHtml(name) + "</b> " + escapeHtml(words) + "</p>"',
              expected:
                "People see: Ana I <3 Milo\nStrange code ran: no\nPeople see: Zed Hi <img src=x onerror=steal()>\nStrange code ran: no",
              cases: [
                {
                  when: "there's a < in front of the code already",
                  after:
                    '}\n\nlook(entry("Zed", "1 < 2 <img src=x onerror=steal()>"))',
                  expected:
                    "People see: Zed 1 < 2 <img src=x onerror=steal()>\nStrange code ran: no",
                },
                {
                  when: "the code is in the name",
                  after:
                    '}\n\nlook(entry("<img src=x onerror=steal()>", "Hi"))',
                  expected:
                    "People see: <img src=x onerror=steal()> Hi\nStrange code ran: no",
                },
              ],
              hints: [
                "Two things in this line come from a stranger. The tags don't, those are yours",
                "Escape each stranger's text on its own, right where you glue it in. If you escape the whole line, your own tags show up as text",
                'Glue five parts: "<p><b>", the escaped name, "</b> ", the escaped words and "</p>"',
              ],
            },
            {
              kind: "quiz",
              title: "Escaped once, safe everywhere",
              question:
                "A teammate escapes every name when it's saved, so the pages don't have to think about it. A week later, Ma'ruf gets a plain text email that starts with `Hi Ma&#39;ruf`. What was the mistake?",
              options: [
                "Escaping belongs where the text is shown, because each place needs its own",
                "The mail program is broken, because it should turn it back",
                "They should've escaped it twice, once for the page and once for the mail",
              ],
              answer: 0,
              why: "In HTML `&#39;` shows as `'`. In a plain mail, a file or a query it's just wrong, and other signs count there. So save the name as it is, and escape it at the last moment, for the place where it ends up",
            },
            {
              kind: "write",
              title: "My website",
              prompt:
                'Visitors can leave the address of their website. But a link to `javascript:steal()` runs that code when somebody clicks, and there isn\'t a single sign in it to escape. So look at how it starts. And it\'s still a stranger\'s text that goes into your HTML. Write the inside of `siteLink`: an address that starts with `https://` becomes `<a href="..">website</a>`, anything else becomes an empty text. `address.startsWith("https://")` tells you if it does',
              lang: "js",
              web: ESCAPE + LOOK,
              before: "function siteLink(address) {",
              after:
                '}\n\nlook(siteLink("https://ana.example/cats"))\nlook(siteLink("javascript:steal()"))',
              solution:
                '  if (!address.startsWith("https://")) return ""\n  return \'<a href="\' + escapeHtml(address) + \'">website</a>\'',
              expected:
                "People see: website\nA link to https://ana.example/cats\nStrange code ran: no\nPeople see: nothing\nStrange code ran: no",
              cases: [
                {
                  when: "the address goes on with a \" or a ' and more code",
                  after:
                    "}\n\nlook(siteLink('https://x.example/\" onclick=\"steal()'))\nlook(siteLink(\"https://x.example/' onclick='steal()\"))",
                  expected:
                    "People see: website\nA link to https://x.example/\" onclick=\"steal()\nStrange code ran: no\nPeople see: website\nA link to https://x.example/' onclick='steal()\nStrange code ran: no",
                },
                {
                  when: "someone hides it: JavaScript:, a space in front, a tab in the middle",
                  after:
                    '}\n\nlook(siteLink("JavaScript:steal()"))\nlook(siteLink(" javascript:steal()"))\nlook(siteLink("java\\tscript:steal()"))',
                  expected:
                    "People see: nothing\nStrange code ran: no\nPeople see: nothing\nStrange code ran: no\nPeople see: nothing\nStrange code ran: no",
                },
                {
                  when: "https:// is in there, but not at the start",
                  after:
                    '}\n\nlook(siteLink("javascript:steal()//https://x.example"))',
                  expected: "People see: nothing\nStrange code ran: no",
                },
              ],
              hints: [
                "Say what you do allow, not what you forbid. There are too many ways to write the bad one",
                "First the check, and give back an empty text when it fails. After that it's still a stranger's text inside your HTML",
                'If !address.startsWith("https://"), return "". Then return the link, with escapeHtml(address) between the two quotes of href',
              ],
            },
            {
              kind: "sort",
              title: "Safe in this place",
              question:
                "Every stranger's text went through `escapeHtml`, unless it says so. Is that enough here?",
              groups: ["Fine here", "Still a hole"],
              items: [
                {
                  text: "`<p>COMMENT</p>`",
                  group: 0,
                  why: "Between two tags, a `<` is the only way to start something, and it only shows now",
                },
                {
                  text: "`<img alt=NAME>`, without quotes around the name",
                  group: 1,
                  why: "Here a space ends the name already, and a space doesn't get escaped. What follows becomes part of the tag",
                },
                {
                  text: '`<p title="NAME">`, with quotes around the name',
                  group: 0,
                  why: 'Only a `"` could end it, and that one gets escaped',
                },
                {
                  text: "`<script>let me = NAME</script>`",
                  group: 1,
                  why: "This is JavaScript, not HTML. Other signs count here, so keep a stranger's text out of it",
                },
                {
                  text: '`<a href="ADDRESS">`, whatever they typed',
                  group: 1,
                  why: "The address itself can be code. No sign in it gives that away",
                },
                {
                  text: "`box.textContent = comment`, without escaping",
                  group: 0,
                  why: "This hands the text over as text, so the browser never looks for tags in it",
                },
              ],
              hint: "What ends the text in this place, or starts something new? Does `escapeHtml` stop that?",
            },
            {
              kind: "quiz",
              title: "React does it for me",
              question:
                "React and most other frameworks escape what you put in the page. So where can a comment still do harm?",
              options: [
                "`<p>{comment}</p>`",
                "`<p dangerouslySetInnerHTML={{ __html: comment }} />`",
                "`<p title={comment}>`",
              ],
              answer: 1,
              why: "This one says: take it as HTML, I know what I'm doing. The name is a warning. When people need bold text in their comments, run it through a library that only leaves safe tags in",
            },
          ],
        },
        {
          slug: "follow-the-text",
          title: "Follow the text",
          summary: "From where it comes in to where it does something",
          minutes: 9,
          blocks: [
            {
              kind: "read",
              title: "Like a parcel",
              body: "You don't find a hole by looking for ugly code. You find it by following a text, like a parcel: who sent it, who passes it on, and where is it opened? Start with everything a stranger can write. That's all of a request: address, body, headers, cookies. And after a year in your own database it's still a stranger's text.",
            },
            {
              kind: "sort",
              title: "Who wrote this",
              question: "Who decides what's in it?",
              groups: ["A stranger", "Your team"],
              items: [
                {
                  text: "The name of a photo that somebody uploads",
                  group: 0,
                  why: "People can call a file whatever they want, with any sign in it",
                },
                {
                  text: "The word Welcome, typed into the code of the page",
                  group: 1,
                  why: "It's in your code, and no visitor can get at that",
                },
                {
                  text: "The `User-Agent` header, which says what browser someone has",
                  group: 0,
                  why: "Whoever sends a request writes its headers. A script can put anything there",
                },
                {
                  text: "A nickname from your own database, saved last year",
                  group: 0,
                  why: "Your database only kept it. A visitor typed it, and a year doesn't change what's in it",
                },
                {
                  text: "The cookie that remembers which language to show",
                  group: 0,
                  why: "You made it, but it sat in somebody's browser since, and they can change it there",
                },
                {
                  text: "The opening hours in a file next to the code",
                  group: 1,
                  why: "Only someone who can change the code can change those",
                },
              ],
              hint: "Could someone outside have put other words there, now or long ago?",
            },
            {
              kind: "quiz",
              title: "The old report",
              question:
                "The guest book escapes every nickname. The boss also has a page with new members, made years ago, that glues the nicknames in as they are. Who gets hurt?",
              options: [
                "Nobody, because the guest book escapes them",
                "The boss, when they open that page",
                "Only the one with the nickname",
              ],
              answer: 1,
              why: "A text can sit in the database for years and do nothing, until one page forgets to escape it. And the boss's login can do more than anyone else's. So pages for staff need it at least as much",
            },
            {
              kind: "quiz",
              title: "Five lines",
              question:
                "Anyone who brings a cat types in its name. `db.get` runs the query and gives the cat. Follow the texts. Where's the hole?",
              code: {
                lang: "js",
                src: '/* 1 */ const cat = db.get(\n  "SELECT * FROM cats WHERE id = ?",\n  [id]\n)\n/* 2 */ const word = escapeHtml(typed)\n/* 3 */ const title = "<h1>" + cat.name\n/* 4 */ return title +\n  "<p>You looked for " + word + "</p>"',
              },
              options: [
                "Line 1, because the id comes from the address",
                "Line 3, because of the cat's name",
                "Line 4, because of what they looked for",
              ],
              answer: 1,
              why: "The id goes along in a `?`, and `word` was escaped in line 2. But a stranger typed the name of the cat too. It only took the long way, through your database",
            },
            {
              kind: "write",
              title: "Close it",
              prompt:
                "This is that page again. `cat.name` was typed by whoever brought the cat, and `cat.age` too. Write the line that makes `title`: an `<h1>` with the name, a comma, a space and the age, and then `</h1>`",
              lang: "js",
              web: ESCAPE + LOOK,
              before: 'const cat = { name: "Tom & Jerry", age: "3" }\n',
              after: "\nlook(title)",
              solution:
                'const title = "<h1>" + escapeHtml(cat.name) + ", " + escapeHtml(cat.age) + "</h1>"',
              expected: "People see: Tom & Jerry, 3\nStrange code ran: no",
              cases: [
                {
                  when: "there's code in the name",
                  before:
                    'const cat = { name: "Oyen<img src=x onerror=steal()>", age: "2" }\n',
                  expected:
                    "People see: Oyen<img src=x onerror=steal()>, 2\nStrange code ran: no",
                },
                {
                  when: "there's code in the age",
                  before:
                    'const cat = { name: "Milo", age: "<img src=x onerror=steal()>" }\n',
                  expected:
                    "People see: Milo, <img src=x onerror=steal()>\nStrange code ran: no",
                },
              ],
              hints: [
                "Which of the two did a stranger write? An age sounds like a number, but look at what's in it",
                "Both. Escape each of them where you glue it in, and leave your own tags alone",
                'Glue "<h1>", the escaped name, ", ", the escaped age and "</h1>" together, and keep it in title',
              ],
            },
          ],
        },
        {
          slug: "a-button-is-no-lock",
          title: "A button is no lock",
          summary: "Ask on the server if this person may do this",
          minutes: 10,
          blocks: [
            {
              kind: "read",
              title: "The door behind the curtain",
              body: "Only the owner of a cat sees the Delete button next to it. Looks safe. But a button just sends a request, and anyone can send that request without it. It's a door behind a curtain: hidden, not locked. So the server asks at every request: may this person do this, with this one? Forgetting to is number one on OWASP's list.",
              figure: "curtain",
            },
            {
              kind: "quiz",
              title: "The secret address",
              question:
                "The boss's page is at `/boss-7f3k9`, and there's no link to it anywhere. It doesn't ask for a login, because nobody can find it. What happens sooner or later?",
              options: [
                "Somebody finds it, in a shared link, a history or a log",
                "Nothing, nobody guesses an address like that",
                "Only search engines find it, and they keep it to themselves",
              ],
              answer: 0,
              why: "Addresses aren't kept secret. They're in histories, in logs, in screenshots and in mails that get passed on. A long random one is fine for a photo you share on purpose, never instead of a check",
            },
            {
              kind: "write",
              title: "Behind the curtain",
              prompt:
                "Write the check at the start of `remove`. Without a login, `user` is `null`: give back 401. The owner of the cat may remove it: then `cat.ownerId` is the `id` of the user. The staff may too, and for them `user.staff` is `true`. Anybody else gets a 403. Compare ids and not names, because two people can be called Ana",
              lang: "js",
              web: "",
              before:
                'const milo = { name: "Milo", ownerId: 1 }\n\nfunction remove(user, cat) {',
              after:
                '\n  console.log(cat.name + " is off the list")\n  return 204\n}\n\nconsole.log(remove(null, milo))\nconsole.log(remove({ id: 9, staff: false }, milo))\nconsole.log(remove({ id: 4, staff: true }, milo))',
              solution:
                "  if (user === null) return 401\n  if (cat.ownerId !== user.id && !user.staff) return 403",
              expected: "401\n403\nMilo is off the list\n204",
              cases: [
                {
                  when: "it's the owner, and then the same one with somebody else's cat",
                  after:
                    '\n  console.log(cat.name + " is off the list")\n  return 204\n}\n\nconst ana = { id: 1, staff: false }\nconsole.log(remove(ana, milo))\nconsole.log(remove(ana, { name: "Oyen", ownerId: 2 }))',
                  expected: "Milo is off the list\n204\n403",
                },
                {
                  when: "nobody ever wrote down if someone is staff",
                  after:
                    '\n  console.log(cat.name + " is off the list")\n  return 204\n}\n\nconsole.log(remove({ id: 9 }, milo))',
                  expected: "403",
                },
              ],
              hints: [
                "Two questions, in this order: is there somebody? And may this one do it?",
                "You refuse when two things are both true: it isn't their cat, and they aren't staff",
                "If user === null, return 401. If cat.ownerId !== user.id && !user.staff, return 403",
              ],
            },
            {
              kind: "quiz",
              title: "Three functions",
              question:
                "`user` comes from the login, `body` is what the browser sent. `UPDATE` changes rows and `INSERT` adds one. All three only run for someone who's logged in. Which one lets Zed change somebody else's things?",
              code: {
                lang: "js",
                src: 'function myCats(user) {\n  return db.all("SELECT * FROM cats WHERE owner_id = ?", [user.id])\n}\nfunction setPhone(user, body) {\n  db.run("UPDATE people SET phone = ? WHERE id = ?", [body.phone, body.id])\n}\nfunction addCat(user, body) {\n  db.run("INSERT INTO cats (name, owner_id) VALUES (?, ?)", [body.name, user.id])\n}',
              },
              options: ["`myCats`", "`setPhone`", "`addCat`"],
              answer: 1,
              why: "`setPhone` changes the row with the id from the body, and Zed can write any id there. The `?` keeps it one query, but it doesn't say whose row it is. Take the id from the login: `user.id`",
            },
            {
              kind: "quiz",
              title: "Where the check goes",
              question:
                "The app for phones hides what you may not do. The website does as well. Now a third app is coming. Where does the check belong, so that it's never forgotten?",
              options: [
                "In each app, close to the button",
                "In the database, as a column that says who may see it",
                "On the server, at every request, with one rule that they all share",
              ],
              answer: 2,
              why: "Apps come and go, and anyone can send a request without one. All of them end up at the server. Write a rule like `mayRemove(user, cat)` once and ask it wherever a cat can be removed. And refuse what no rule allows, so a page somebody forgot is shut, not open",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The guest book",
          summary: "Find what's open, close it, and say what goes first",
          minutes: 14,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "It works, until somebody tries",
              body: "A volunteer built the shelter's new guest book in a weekend. You can write in it, leave your website, look for what somebody wrote, and take your own words off again. It works every time you try. But phone numbers are in the same database, and the boss reads the guest book every morning. They ask you to go through it before it opens.",
            },
            {
              kind: "write",
              title: "Looking for somebody's words",
              prompt:
                "The search glues in what people type: `WHERE writer = '` and then the name. Write it so that nothing typed can change the query. From `guestbook`, give the `writer` and the `words` of everything written by exactly that name, the lowest `id` first. `ORDER BY id` does that",
              lang: "sql",
              db: `${SHELTER}
CREATE TABLE guestbook (id INTEGER PRIMARY KEY, writer TEXT, words TEXT);
INSERT INTO guestbook VALUES (1, 'Ma''ruf', 'Milo sleeps on my desk'), (2, 'Ana', 'Thank you all'), (3, 'Ma''ruf', 'And on my keyboard');`,
              show: ["guestbook"],
              values: ["Ma'ruf"],
              solution:
                "SELECT writer, words\nFROM guestbook\nWHERE writer = ?\nORDER BY id",
              expected:
                "writer | words\nMa'ruf | Milo sleeps on my desk\nMa'ruf | And on my keyboard",
              ordered: true,
              cases: [
                {
                  when: "someone types x' OR 'a' = 'a",
                  values: ["x' OR 'a' = 'a"],
                  expected: "writer | words",
                },
                {
                  when: "someone types %",
                  values: ["%"],
                  expected: "writer | words",
                },
                {
                  when: "it's Ana",
                  values: ["Ana"],
                  expected: "writer | words\nAna | Thank you all",
                },
              ],
              hints: [
                "What people type may never be a part of the query itself",
                "SELECT the two columns FROM guestbook, WHERE the writer is a blank",
                "WHERE writer = ? without quotes, and ORDER BY id behind it",
              ],
            },
            {
              kind: "write",
              title: "One line of the book",
              prompt:
                "Write the inside of `entry`. Every line is a `<li>`: the writer in `<b>`, a space, the words, a space, and then the link, `<a href=\"..\">website</a>`. When the address doesn't start with `https://`, there's no link, and nothing else changes. `escapeHtml` is there",
              lang: "js",
              web: ESCAPE + LOOK,
              before: "function entry(writer, words, address) {",
              after:
                '}\n\nlook(entry("Ana", "I <3 Milo", "https://ana.example"))\nlook(entry("Zed", "<img src=x onerror=steal()>", "javascript:steal()"))',
              solution:
                '  let link = ""\n  if (address.startsWith("https://")) {\n    link = \' <a href="\' + escapeHtml(address) + \'">website</a>\'\n  }\n  return "<li><b>" + escapeHtml(writer) + "</b> " + escapeHtml(words) + link + "</li>"',
              expected:
                "People see: Ana I <3 Milo website\nA link to https://ana.example\nStrange code ran: no\nPeople see: Zed <img src=x onerror=steal()>\nStrange code ran: no",
              cases: [
                {
                  when: "the code is in the name, or behind a quote in the address",
                  after:
                    '}\n\nlook(entry("<img src=x onerror=steal()>", "Hi", "https://z.example/"))\nlook(entry("Zed", "Hi", \'https://z.example/" onclick="steal()\'))\nlook(entry("Zed", "Hi", "https://z.example/\' onclick=\'steal()"))',
                  expected:
                    "People see: <img src=x onerror=steal()> Hi website\nA link to https://z.example/\nStrange code ran: no\nPeople see: Zed Hi website\nA link to https://z.example/\" onclick=\"steal()\nStrange code ran: no\nPeople see: Zed Hi website\nA link to https://z.example/' onclick='steal()\nStrange code ran: no",
                },
                {
                  when: "the address only looks a bit like a good one",
                  after:
                    '}\n\nlook(entry("Zed", "Hi", "java\\tscript:steal()"))\nlook(entry("Zed", "Hi", "javascript:steal()//https://z.example"))',
                  expected:
                    "People see: Zed Hi\nStrange code ran: no\nPeople see: Zed Hi\nStrange code ran: no",
                },
              ],
              hints: [
                "Three texts from strangers, and one of them is an address. That one needs something more",
                "Start with an empty link, and only fill it when the address is fine. Escape all three where you glue them in",
                'let link = "", then an if with startsWith that makes the <a>. Return the <li> with escapeHtml around writer and words, and link behind them',
              ],
            },
            {
              kind: "write",
              title: "Taking words back",
              prompt:
                "The page only shows Remove next to your own words, and the code behind it checks nothing. Write the start of `remove`. Without a login `user` is `null`, and that's a 401. The writer may always remove an entry: then `entry.writerId` is the `id` of the user. The staff may too, with `user.staff`, except when the boss wrote it: then `entry.fromBoss` is `true`. Everybody else gets a 403",
              lang: "js",
              web: "",
              before:
                "const words = { writerId: 1, fromBoss: false }\nconst notice = { writerId: 7, fromBoss: true }\n\nfunction remove(user, entry) {",
              after:
                "\n  return 204\n}\n\nconst zed = { id: 9, staff: false }\nconst siti = { id: 4, staff: true }\nconsole.log(remove(null, words), remove(zed, words))\nconsole.log(remove(siti, words), remove(siti, notice))",
              solution:
                "  if (user === null) return 401\n  if (entry.writerId !== user.id) {\n    if (!user.staff || entry.fromBoss) return 403\n  }",
              expected: "401 403\n204 403",
              cases: [
                {
                  when: "it's the writer, also when that's the boss",
                  after:
                    "\n  return 204\n}\n\nconst ana = { id: 1, staff: false }\nconst boss = { id: 7, staff: true }\nconsole.log(remove(ana, words), remove(ana, notice))\nconsole.log(remove(boss, notice), remove(boss, words))",
                  expected: "204 403\n204 204",
                },
                {
                  when: "nobody ever wrote down if someone is staff",
                  after:
                    "\n  return 204\n}\n\nconsole.log(remove({ id: 9 }, words))",
                  expected: "403",
                },
              ],
              hints: [
                "First: is there somebody? Then think of who may go on, and refuse the rest",
                "The writer may always. Someone else may only when they're staff and it isn't from the boss",
                "Return 401 for null. When entry.writerId !== user.id, return 403 if !user.staff || entry.fromBoss",
              ],
            },
            {
              kind: "essay",
              title: "Which one first",
              question:
                "You weren't done yet, and the boss put the guest book online already. Closing the three holes takes a day each: the search that glues text in the query, the entries that aren't escaped, and Remove without a check. The boss asks which one goes first, and why not the others. What do you say?",
              points: [
                "The search goes first, because through the query someone can get at the whole database at once, also at the phone numbers that have nothing to do with the guest book",
                "They compare what each hole can do to people: entries that aren't escaped run code in the browser of whoever reads the page, also the boss's, and Remove only loses entries",
              ],
              sample:
                "The search first, and let's switch it off today, before I even start. Whoever finds that hole can ask our database for anything, so in one minute they could have everybody's phone number, and we can't take that back. After that the entries. Code in there runs in the browser of everyone who opens the guest book, and you read it every morning with a login that can do a lot. Until that's fixed, let's hide the entries too. Remove comes last. Somebody could wipe entries that aren't theirs, and that's annoying, but we can put them back from a backup.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
