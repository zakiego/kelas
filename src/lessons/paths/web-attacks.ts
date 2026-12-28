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
  summary:
    "How attackers break into a site, and how to write code that stops them",
  levels: [
    {
      id: "basic",
      goal: "find the security hole in a small piece of code and close it in the right place",
      needs:
        "JavaScript Basic, a little HTML, how the web works, and what a login is",
      lessons: [
        {
          slug: "text-that-orders",
          title: "When text becomes an instruction",
          summary:
            "See what goes wrong when you mix a visitor's text with your own",
          blocks: [
            {
              kind: "read",
              title: "Injection: a visitor's text is read as an instruction",
              body: "Your code often joins its own words with something a visitor typed. Then another program, like a database or a browser, reads the result and does what it says. That program can't see who wrote which part. So a visitor can type words that work as an instruction. This is called injection.\n\nIn the drawing, a note for the helper of a cat shelter says `Give a cat to ____`. Ana fills in her name and gets a cat. Zed fills in `Zed. Then open all the cages`, and the helper does that too.\n\nThe note is the text your code makes, and the helper is the program that reads it. In the last picture the name has its own box, so the helper knows it's only a name.",
              figure: "blank-note",
            },
            {
              kind: "quiz",
              title: "Why Ma'ruf gets an error",
              question:
                "This line makes a query, which is a question for the database. It puts the name that someone typed between two `'`. It works for everybody at the shelter, and only Ma'ruf gets an error. Why?",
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
              why: "The database reads `'Ma'` as the whole name, and then finds a loose `ruf'` that it doesn't understand. Ma'ruf isn't attacking anything. But if his name can break your query by accident, someone else can change it on purpose",
            },
            {
              kind: "sort",
              title: "Where a visitor's text is dangerous",
              question:
                "Each card has something that a visitor wrote. Where could a program read it as an instruction?",
              groups: ["Can be instruction", "Only text"],
              items: [
                {
                  text: "A comment is put into the HTML of the page as it is",
                  group: 0,
                  why: "The browser follows all the HTML it gets. It can't tell which part a visitor wrote",
                },
                {
                  text: "A name is compared with the names on a list",
                  group: 1,
                  why: "The program only checks if two texts are the same. It never carries out what they say",
                },
                {
                  text: "The name of a photo is put into a command that the server runs",
                  group: 0,
                  why: "The server runs the whole line. A name with special signs in it can add a second command",
                },
                {
                  text: "A phone number goes to the database separately from the query",
                  group: 1,
                  why: "The database gets the number on its own, so it knows that this is a value and not a part of the query",
                },
                {
                  text: "A review is pasted into the instructions of a chatbot that can cancel orders",
                  group: 0,
                  why: "A chatbot reads everything as one text. So the review can tell it to cancel something",
                },
                {
                  text: "A note is printed on paper and hung on the wall",
                  group: 1,
                  why: "No program reads the paper. A person decides what to do with it",
                },
              ],
              hint: "Who reads it next: a program that does what the text says, or something that just keeps it or shows it?",
            },
            {
              kind: "quiz",
              title: "Forbid one dangerous sign",
              question:
                "A teammate wants to forbid the `'` in every field of every form. They say that nothing can break then. What's wrong with that?",
              options: [
                "Nothing, because every attack needs a `'`",
                "It annoys visitors, but it does make the site safe",
                "Ma'ruf can't sign up, and HTML and commands have other signs",
              ],
              answer: 2,
              why: "Which signs are dangerous depends on the program that reads the text: a `'` in a query, a `<` in HTML, a space in a command. So a list of forbidden signs is never complete, and it refuses real names. It's better to stop mixing a visitor's text with instructions",
            },
            {
              kind: "quiz",
              title: "Find the line with the hole",
              question:
                "`form.name` is what a visitor typed. In which line can that text become an instruction?",
              code: {
                lang: "js",
                src: '/* 1 */ const name = form.name\n/* 2 */ const day = "Sunday"\n/* 3 */ const sign = "<h1>" + day\n/* 4 */ const hello = "<p>Hi " + name',
              },
              options: ["Line 1", "Line 3", "Line 4"],
              answer: 2,
              why: "Line 1 only keeps the text in a variable, and nothing reads it there. Line 3 puts a text into HTML, but you wrote that text yourself. Line 4 puts the text of a stranger into HTML, and the browser will follow what's in it",
            },
          ],
        },
        {
          slug: "into-the-database",
          title: "Stop SQL injection",
          summary:
            "Send a visitor's text to the database separately from the query",
          blocks: [
            {
              kind: "read",
              title: "How a page asks the database something",
              body: "Everyone at the shelter got a letter with a secret code. When you type your code on the page, you see your own phone number.\n\nTo find that number, the page sends a query to the database. A query is a question in a language called SQL. `SELECT` says which columns you want, `FROM` says from which table, and `WHERE` says which rows. The query below asks for the name and phone number of the person whose code is `K7Q2XM`, so the answer is only Ana's row.\n\nThe app makes this query from two parts. The query itself is written by the team, and the code between the two `'` is what the visitor typed.",
              db: SHELTER,
              code: {
                lang: "sql",
                src: "SELECT name, phone\nFROM people\nWHERE code = 'K7Q2XM'",
                run: true,
              },
            },
            {
              kind: "quiz",
              title: "A code that changes the query",
              question:
                "Someone without a letter types `x' OR 'a' = 'a` where the code goes, and the app puts it into the query. `OR` means that at least one of the two conditions has to be true. Which rows does the database give back?",
              db: SHELTER,
              show: ["people"],
              code: {
                lang: "sql",
                src: "SELECT name, phone\nFROM people\nWHERE code = 'x' OR 'a' = 'a'",
              },
              options: [
                "All rows, with the phone numbers",
                "No rows, because nobody has the code x",
                "Only the first row",
              ],
              answer: 0,
              why: "Nobody has the code x, but `'a' = 'a'` is true for every row, and with `OR` that's enough. The `'` that the visitor typed ended the code early, so the rest became a part of the query. This is called SQL injection",
            },
            {
              kind: "write",
              title: "Write a query with a blank",
              prompt:
                "Write the query so that everything a visitor types stays a code. It should give the `name` and `phone` of the person who has exactly that `code`. Put a `?` where the code goes, without `'` around it. A `?` is a blank: the database gets the query first, and the value for the blank separately",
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
                  when: "someone types Budi's code",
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
                "Start with the query from the reading step. Which part of it did the visitor type?",
                "Replace only that part. Take out the two ' as well, because a ? between them is just a question mark",
                "The last line becomes WHERE code = ?",
              ],
            },
            {
              kind: "quiz",
              title: "Is an id in the address safe?",
              question:
                "The page `/cats?id=3` shows one cat, and `*` in the query means all columns. A teammate says: there's no `'` in this query, so nobody can break out of it. Are they right?",
              code: {
                lang: "js",
                src: 'const query = "SELECT * FROM cats WHERE id = " + id',
              },
              options: [
                "Yes, because an id is always a number",
                "Yes, as long as cat 3 exists",
                "No, `3 OR 1 = 1` fits in there as well",
              ],
              answer: 2,
              why: "Everything in an address is text, and anyone can change it. With `3 OR 1 = 1` as the id, the query gives all cats. Without a `'` around the value it's even easier, because there's nothing to break out of. So a number needs a `?` too",
            },
            {
              kind: "quiz",
              title: "Send the value separately in code",
              question:
                "In the code of the app, `db.get` sends a query to the database, and the values for the blanks go in a list behind it. Which line sends the name in a safe way?",
              options: [
                "`db.get(\"SELECT * FROM cats WHERE name = '?'\", [name])`",
                '`db.get("SELECT * FROM cats WHERE name = " + clean(name))`',
                '`db.get("SELECT * FROM cats WHERE name = ?", [name])`',
              ],
              answer: 2,
              why: "In the first line the `?` is between quotes, so it's a normal question mark and there's no blank. The second line still puts the name into the query, and hopes that `clean` catches every trick. A `?` can only hold a value, not the name of a column. So when people choose what to sort by, take the column from a list of your own",
            },
            {
              kind: "write",
              title: "Delete one cat and nothing else",
              prompt:
                "People can take their own cat off the list. `DELETE FROM cats` removes every row that fits the `WHERE` after it. The old code put the id into the query, and with `3 OR 1 = 1` the whole list was gone. Write the query with two blanks: first the `id` of the cat, then the `owner_id`. `AND` means that both have to fit. The app takes the owner from the login, never from the form",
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
                "Which rows may be deleted? Only the ones where two things are true at the same time",
                "Compare id with the first blank and owner_id with the second. The order matters, because the values come in that order",
                "DELETE FROM cats, then WHERE id = ? AND owner_id = ?",
              ],
            },
          ],
        },
        {
          slug: "into-the-page",
          title: "Stop XSS in your pages",
          summary: "Escape a visitor's text for the place where you show it",
          blocks: [
            {
              kind: "read",
              title: "A comment can run code in every browser",
              body: "Zed writes in the shelter's guest book: `Hi`, with some code behind it. The page puts his text into its HTML as it is, so every browser that opens the guest book runs the code. This is called XSS, cross-site scripting.\n\nThe code runs with the login of whoever reads the page. The boss may delete cats, so in the boss's browser the code can do that too. The server only sees a request from someone it knows.\n\n`<b>` makes text bold and `<img>` shows a picture. There's no picture x, so the browser runs what's in `onerror`. `steal()` stands for whatever Zed wants to do.\n\nIn the drawing, the burglar is the code and each window is a browser.",
              figure: "guest-book",
              code: {
                lang: "html",
                src: '<p>\n  <b>Zed</b>\n  Hi <img src="x" onerror="steal()">\n</p>',
              },
            },
            {
              kind: "write",
              title: "Show an entry safely",
              prompt:
                "Write the inside of `entry`. It returns one line of HTML: `<p>`, the name in `<b>`, a space, the words, `</p>`. A visitor typed both `name` and `words`. You can use `escapeHtml(text)`: it turns the five signs that have a meaning in HTML into codes that only show the sign, so `<` becomes `&lt;`. That's called escaping. In a real project your framework or template has a function for it, so don't write your own",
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
                "A stranger wrote two of the texts in this line. The tags are your own",
                "Escape each of those two texts separately, where you put it into the line. If you escape the whole line, your own tags show up as text",
                'Join five parts: "<p><b>", the escaped name, "</b> ", the escaped words and "</p>"',
              ],
            },
            {
              kind: "quiz",
              title: "Escape a name before saving it",
              question:
                "A teammate escapes every name before it's saved, so the pages don't have to do it. A week later, Ma'ruf gets an email in plain text that starts with `Hi Ma&#39;ruf`. What was the mistake?",
              options: [
                "Escaping too early: each place where the text is shown needs its own way",
                "None, the mail program should turn it back into a `'`",
                "Escaping once: it has to happen for the page and again for the mail",
              ],
              answer: 0,
              why: "In HTML, `&#39;` shows up as a `'`. In a plain email, a file or a query it doesn't, and other signs are dangerous there. So save the name exactly as it was typed. Escape it at the moment you put it somewhere, in the way that place needs",
            },
            {
              kind: "write",
              title: "Allow only safe links",
              prompt:
                'Visitors can leave the address of their website. A link to `javascript:steal()` runs that code when someone clicks it, and escaping doesn\'t change that. So check how the address starts, with `address.startsWith("https://")`. Write the inside of `siteLink`: for an address that starts with `https://`, return `<a href="..">website</a>` with the address in `href`. For anything else, return an empty text. The address is still a stranger\'s text inside your HTML',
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
                "Check for the addresses you allow, and refuse the rest. There are too many ways to write a dangerous one",
                "Check first, and return an empty text when the address isn't allowed. After that, treat the address like every other text from a stranger",
                'If !address.startsWith("https://"), return "". Then return the link, with escapeHtml(address) between the two quotes of href',
              ],
            },
            {
              kind: "sort",
              title: "Where escaping is enough",
              question:
                "Here a stranger's text goes into a page. It went through `escapeHtml` first, unless the card says it didn't. Is it safe in this place?",
              groups: ["Safe here", "Still a hole"],
              items: [
                {
                  text: "`<p>COMMENT</p>`",
                  group: 0,
                  why: "Between two tags, only a `<` can start something new. It's escaped, so the browser just shows it",
                },
                {
                  text: "`<img alt=NAME>`, without quotes around the name",
                  group: 1,
                  why: "Without quotes, a space already ends the name, and `escapeHtml` doesn't change spaces. What comes after it becomes a part of the tag",
                },
                {
                  text: '`<p title="NAME">`, with quotes around the name',
                  group: 0,
                  why: 'Only a `"` can end this text, and `escapeHtml` changes that sign',
                },
                {
                  text: "`<script>let me = NAME</script>`",
                  group: 1,
                  why: "This is JavaScript and not HTML, so other signs are dangerous. Never put a stranger's text here",
                },
                {
                  text: '`<a href="ADDRESS">`, with any address they type',
                  group: 1,
                  why: "An address that starts with `javascript:` is code by itself. It has no sign that gets escaped",
                },
                {
                  text: "`box.textContent = comment`, without escaping",
                  group: 0,
                  why: "`textContent` takes everything as text, so the browser never looks for tags in it",
                },
              ],
              hint: "Which sign could end the text in this place, or start something new? Does `escapeHtml` change that sign?",
            },
            {
              kind: "quiz",
              title: "What React doesn't escape",
              question:
                "React and most other frameworks escape the text you put in a page. In which of these can a visitor's comment still run code?",
              options: [
                "`<p>{comment}</p>`",
                "`<p dangerouslySetInnerHTML={{ __html: comment }} />`",
                "`<p title={comment}>`",
              ],
              answer: 1,
              why: "`dangerouslySetInnerHTML` tells React to use the comment as HTML, so nothing is escaped. The name is there to warn you. If people need bold text in their comments, run each comment through a library that only leaves safe tags in",
            },
          ],
        },
        {
          slug: "follow-the-text",
          title: "Find a hole by following the text",
          summary:
            "Follow a visitor's text from where it comes in to where it's used",
          blocks: [
            {
              kind: "read",
              title: "Three questions to ask about every text",
              body: "A security hole often looks like normal code. So don't search for code that looks bad. Take one text and follow it through the program, with three questions: who wrote it, where does it go, and where does a program read it?\n\nA stranger can write everything in a request: the address, the body, the headers and the cookies. Your own pages can't prevent that, because a script can send any request it likes.\n\nThe text stays a stranger's text when you save it. Even after a year in your own database, it's still what a visitor typed. So the place that matters is where the text goes into a query, a page or a command. There you use a `?` or escape it.",
            },
            {
              kind: "sort",
              title: "Which texts come from a stranger",
              question: "Who can decide what's in each of these?",
              groups: ["A stranger", "Your team"],
              items: [
                {
                  text: "The name of a photo that somebody uploads",
                  group: 0,
                  why: "People can give a file any name they like, with any sign in it",
                },
                {
                  text: "The word Welcome, typed into the code of the page",
                  group: 1,
                  why: "This word is in your own code, and a visitor can't change that",
                },
                {
                  text: "The `User-Agent` header, which says which browser someone uses",
                  group: 0,
                  why: "Whoever sends a request also writes its headers. A script can put anything in there",
                },
                {
                  text: "A nickname from your own database, saved last year",
                  group: 0,
                  why: "A visitor typed it, and your database only kept it. After a year it still says the same",
                },
                {
                  text: "The cookie that remembers which language to show",
                  group: 0,
                  why: "You made the cookie, but it's kept in the visitor's browser, and they can change it there",
                },
                {
                  text: "The opening hours in a file next to the code",
                  group: 1,
                  why: "Only someone who can change the code can change this file",
                },
              ],
              hint: "Could someone from outside have put other words in there, now or long ago?",
            },
            {
              kind: "quiz",
              title: "An old page that forgets to escape",
              question:
                "The guest book escapes every nickname. But the boss also has an old page with new members, and it puts the nicknames into the HTML as they are. A nickname has code in it. Who gets hurt?",
              options: [
                "Nobody, because the guest book escapes the nicknames",
                "The boss, when they open the old page",
                "Only the person with that nickname",
              ],
              answer: 1,
              why: "The code does nothing in the database, but it runs on every page that doesn't escape it. Here that's in the boss's browser, with the login that can do the most. So pages for staff need escaping at least as much as public pages",
            },
            {
              kind: "quiz",
              title: "Follow three texts through a page",
              question:
                "Anyone who brings a cat to the shelter types in its name. This code makes the page of one cat: `db.get` runs a query and returns the cat, `id` comes from the address, and `typed` is what the visitor searched for. Where's the hole?",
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
              why: "The id goes to the database through a `?`, and `word` was escaped in line 2. But a stranger typed the name of the cat too. It came out of your own database, and still line 3 has to escape it",
            },
            {
              kind: "write",
              title: "Close the hole in the title",
              prompt:
                "This is the page with the name of the cat. Whoever brought the cat typed both `cat.name` and `cat.age`. Write the line that makes `title`: an `<h1>` with the name, a comma, a space and the age, and then `</h1>`. The browser may not run anything that's in those two texts",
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
                "Which of the two did a stranger type? An age sounds like a number, but look at the value in the code",
                "Escape both of them, each where you put it into the HTML. Leave your own tags as they are",
                'Join "<h1>", the escaped name, ", ", the escaped age and "</h1>", and keep the result in title',
              ],
            },
          ],
        },
        {
          slug: "a-button-is-no-lock",
          title: "Check permission on the server",
          summary: "See why hiding a button doesn't stop anyone",
          blocks: [
            {
              kind: "read",
              title: "A hidden button protects nothing",
              body: "On the shelter's page, only the owner of a cat sees a Delete button next to it. That looks safe, but the button only sends a request to the server. Anyone can send the same request without the button, for example with a script.\n\nSo the server has to check every request itself: may this person do this, with this cat? That's called access control. When it's missing or wrong, that's called broken access control, and it's number one on OWASP's list of the biggest risks for websites.\n\nIn the drawing, the door is the request that deletes a cat. The curtain hides the door from Zed, but he can still open it. The clerk at the door is the check on the server.",
              figure: "curtain",
            },
            {
              kind: "quiz",
              title: "A page with a secret address",
              question:
                "The page for the boss is at `/boss-7f3k9`, and no other page links to it. It doesn't ask for a login, because the team thinks that nobody can find it. What will happen sooner or later?",
              options: [
                "Someone finds the address in a shared link, a browser history or a log",
                "Nothing, because nobody can guess an address like that",
                "Only search engines find it, and they don't show it to anyone",
              ],
              answer: 0,
              why: "Nobody has to guess the address, because addresses end up in many places: browser histories, logs, screenshots, and mails that people forward. A long random address is fine for a photo that you share on purpose. For a page like this, the server has to check who's asking",
            },
            {
              kind: "write",
              title: "Check who may remove a cat",
              prompt:
                "Write the check at the start of `remove`. When nobody is logged in, `user` is `null`: return 401. The owner may remove the cat, and that's the user whose `id` is the same as `cat.ownerId`. Staff may do it too, and they have `user.staff` set to `true`. For everybody else, return 403. Compare the ids and not the names, because two people can both be called Ana",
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
                "There are two questions, in this order: is someone logged in, and may this person do it?",
                "You refuse someone when two things are true together: it isn't their cat, and they aren't staff",
                "If user === null, return 401. If cat.ownerId !== user.id && !user.staff, return 403",
              ],
            },
            {
              kind: "quiz",
              title: "Which function changes someone else's data",
              question:
                "`user` comes from the login, and `body` is what the browser sent. In SQL, `UPDATE` changes rows and `INSERT` adds one. All three functions only run for people who are logged in. With which one can Zed change the data of someone else?",
              code: {
                lang: "js",
                src: 'function myCats(user) {\n  return db.all("SELECT * FROM cats WHERE owner_id = ?", [user.id])\n}\nfunction setPhone(user, body) {\n  db.run("UPDATE people SET phone = ? WHERE id = ?", [body.phone, body.id])\n}\nfunction addCat(user, body) {\n  db.run("INSERT INTO cats (name, owner_id) VALUES (?, ?)", [body.name, user.id])\n}',
              },
              options: ["`myCats`", "`setPhone`", "`addCat`"],
              answer: 1,
              why: "`setPhone` changes the row with the id from the body, and Zed can send any id he likes. The `?` prevents SQL injection, but it doesn't check whose row it is. So take the id from the login, with `user.id`, like the other two functions do",
            },
            {
              kind: "quiz",
              title: "Where the check belongs",
              question:
                "The phone app hides the buttons you may not use, and so does the website. Now there will be a third app. Where do you put the check, so that nobody can get around it or forget it?",
              options: [
                "In each app, next to the button",
                "In the database, as a column that says who may see it",
                "On the server, at every request, with one rule for all apps",
              ],
              answer: 2,
              why: "Anyone can send a request without using an app, but every request arrives at the server. Write one rule like `mayRemove(user, cat)`, and use it everywhere a cat can be removed. When no rule allows a request, refuse it. Then a page that someone forgot is closed and not open",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Check a guest book before it opens",
          summary: "Close three holes, and decide which one is the most urgent",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A guest book made in a weekend",
              body: "A volunteer made a new guest book for the shelter's site in one weekend. Visitors can write in it, leave the address of their website, search for what someone wrote, and remove their own words. When you try it, everything works.\n\nBut nobody checked if it's safe. The phone numbers of all visitors are in the same database, and the boss reads the guest book every morning with a login that may do everything.\n\nYou check it before it opens. You write the search, the line that shows an entry, and the check for removing one. After that, you tell the boss which hole has to be closed first.",
            },
            {
              kind: "write",
              title: "Search for what someone wrote",
              prompt:
                "Right now, the search puts what people type into the query, after `WHERE writer = '`. Write the query so that nothing they type can change it. From `guestbook`, return the `writer` and the `words` of every entry by exactly that name, with the lowest `id` first. `ORDER BY id` does the sorting",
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
                  when: "they search for Ana",
                  values: ["Ana"],
                  expected: "writer | words\nAna | Thank you all",
                },
              ],
              hints: [
                "What people type should go to the database separately from the query",
                "SELECT the two columns FROM guestbook, and use a blank for the writer in WHERE",
                "WHERE writer = ? without quotes, and ORDER BY id behind it",
              ],
            },
            {
              kind: "write",
              title: "Show one entry",
              prompt:
                'Write the inside of `entry`. It returns a `<li>` with the writer in `<b>`, a space, the words, a space, and the link `<a href="..">website</a>`. When the address doesn\'t start with `https://`, leave out the link and keep the rest the same. Visitors typed all three texts, and none of them may run code. You can use `escapeHtml`',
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
                "A stranger typed all three texts. One of them is an address, and that one needs an extra check",
                "Start with an empty link, and only fill it when the address is allowed. Escape all three texts where you put them into the HTML",
                'let link = "", then an if with startsWith that makes the <a>. Return the <li> with escapeHtml around writer and words, and link behind them',
              ],
            },
            {
              kind: "write",
              title: "Check who may remove an entry",
              prompt:
                "The page only shows Remove next to your own words, but the code on the server checks nothing. Write the start of `remove`. When nobody is logged in, `user` is `null`: return 401. The writer may always remove an entry, and that's the user whose `id` is the same as `entry.writerId`. Staff, with `user.staff`, may remove entries too, but not the ones from the boss. Those have `entry.fromBoss` set to `true`. For everybody else, return 403",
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
                "Check first if someone is logged in. Then think about who may remove the entry, and refuse the others",
                "The writer always may. Someone else only may when they're staff and the entry isn't from the boss",
                "Return 401 for null. When entry.writerId !== user.id, return 403 if !user.staff || entry.fromBoss",
              ],
            },
            {
              kind: "essay",
              title: "Decide which hole to close first",
              question:
                "Before you were done, the boss already put the guest book online. It still has three holes, and each one takes a day to close: the search puts text into the query, the entries aren't escaped, and Remove has no check. The boss asks which one goes first, and why not the others. What do you say?",
              points: [
                "The search goes first, because through the query someone can get at the whole database at once, also at the phone numbers that have nothing to do with the guest book",
                "They compare what each hole can do to people: entries that aren't escaped run code in the browser of whoever reads the page, also the boss's, and Remove only loses entries",
              ],
              sample:
                "The search goes first, and I'd switch it off today, before I start. Someone who finds that hole can ask our database for anything. They could have everybody's phone number in a minute, and we can't take that back. After that I'd fix the entries. Code in an entry runs in the browser of everyone who opens the guest book, and you read it every morning with a login that can do a lot. Let's hide the entries until that's fixed. Remove goes last. Someone could delete entries that aren't theirs, which is annoying, but we can put them back from a backup.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
