import { defineLevel } from "../types"

// One page grows through the whole level: Pak Tarno makes kites, and this is his site.
// What a learner wrote in one step is given in the next.
const NAME = "<h1>Kites by Pak Tarno</h1>"
const KITES = `${NAME}
<ul>
  <li>Red diamond</li>
  <li>Fish</li>
  <li>Dragon</li>
</ul>`
const HOURS = `<h2>Opening hours</h2>
<p>Every Sunday from 9 to 4</p>`

// The page once it has styles. Short, so it fits next to the editor.
const SHOP = `<main>
  <h1>Kites by Pak Tarno</h1>
  <p>I make every kite by hand, from bamboo and paper. It takes me a day, and it flies for years.</p>
  <h2>Red diamond</h2>
  <p class="price">$12</p>
  <h2>Dragon</h2>
  <p class="price">$30</p>
  <p class="note">Prices are without the string.</p>
</main>`
const CARDS = `<main>
  <h1>Kites by Pak Tarno</h1>
  <div class="card">Red diamond, $12</div>
  <div class="card">Fish, $15</div>
  <div class="card">Dragon, $30</div>
</main>`

export const htmlBasic = defineLevel({
  id: "basic",
  goal: "build a page that reads well on a phone and with a screen reader",
  lessons: [
    {
      slug: "tree",
      title: "A page is a tree",
      summary: "Give every piece of text a tag that says what it is",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "Say what each piece is",
          body: "A page starts as plain text. You say what a piece is by putting it between two tags: one where it starts, and one with a slash where it ends. Together with the text in it, that's an element. `h1` is the heading that names the page. `p` is a paragraph, an ordinary piece of text.",
          code: {
            lang: "html",
            src: "<h1>Sari's cakes</h1>\n<p>Fresh every morning</p>",
          },
        },
        {
          kind: "write",
          title: "An empty page",
          prompt:
            "Pak Tarno makes kites, and this is his page. It's still empty. Give it a heading that names it: `Kites by Pak Tarno`. Watch the page and the screen reader while you type",
          lang: "html",
          solution: NAME,
          look: {
            checks: [
              {
                say: "The page doesn't say Kites by Pak Tarno yet",
                ok: (page) => /kites by pak tarno/i.test(page.text()),
              },
              {
                say: "The words are there, but only as plain text. A screen reader doesn't call them a heading yet",
                ok: (page) =>
                  page.role("heading", /^kites by pak tarno[.!]?$/i).length ===
                  1,
              },
              {
                say: "It's a heading, but not the one that names the whole page. Listen to the level",
                ok: (page) =>
                  page.level(page.role("heading", /kites/i)[0]) === 1,
              },
            ],
          },
          hints: [
            "Text on its own has no meaning. Something has to stand before it and after it",
            "In the reading step, the name of the cake shop has the tags you need",
            "It starts with <h1>, then the name, and it ends with the same tag with a slash in it",
          ],
        },
        {
          kind: "read",
          title: "Elements in elements",
          body: "An element can hold other elements. A list is a `ul`, and everything on it is an `li` of its own. `strong` says that a few words in a sentence matter most, and shows them in bold. So a page is a tree: every element hangs from the one it's in, and moves along with it. What you open last, you close first.",
          figure: "mobile",
          code: {
            lang: "html",
            src: "<ul>\n  <li>Lemon cake</li>\n  <li>Plum pie, <strong>sold out</strong></li>\n</ul>",
          },
        },
        {
          kind: "write",
          title: "What he makes",
          prompt:
            "Below the heading comes a list of the kites he sells: `Red diamond`, `Fish` and `Dragon`. Someone who listens should hear that there are three",
          lang: "html",
          before: NAME,
          solution:
            "<ul>\n  <li>Red diamond</li>\n  <li>Fish</li>\n  <li>Dragon</li>\n</ul>",
          look: {
            checks: [
              {
                say: "Not all three kites are on the page yet",
                ok: (page) =>
                  ["red diamond", "fish", "dragon"].every((kite) =>
                    page.text().toLowerCase().includes(kite)
                  ),
              },
              {
                say: "The names are there, but a screen reader doesn't hear a list",
                ok: (page) => page.role("list").length === 1,
              },
              {
                say: "The list should have three things on it, one for each kite. Listen to how many it says",
                ok: (page) => {
                  const items = page.role("listitem").map((i) => page.text(i))
                  return (
                    items.length === 3 &&
                    /^red diamond$/i.test(items[0]) &&
                    /^fish$/i.test(items[1]) &&
                    /^dragon$/i.test(items[2])
                  )
                },
              },
            ],
          },
          hints: [
            "Two kinds of elements work together here: one around everything, and one around each kite",
            "Look at the cake list. How many times is there an li, and what's around all of them?",
            "Open a ul, then write three li elements with a name in each, then close the ul",
          ],
        },
        {
          kind: "write",
          title: "Two words that matter",
          prompt:
            "Now a paragraph below the list: `Every kite is made by hand`. The words `by hand` matter most, so mark them as important",
          lang: "html",
          before: KITES,
          fold: KITES,
          solution: "<p>Every kite is made <strong>by hand</strong></p>",
          look: {
            checks: [
              {
                say: "The page doesn't say Every kite is made by hand yet",
                ok: (page) =>
                  /every kite is made by hand/i.test(page.text().normalize()),
              },
              {
                say: "The sentence isn't one paragraph yet",
                ok: (page) =>
                  page
                    .all("p")
                    .some((p) =>
                      /^every kite is made by hand\.?$/i.test(page.text(p))
                    ),
              },
              {
                say: "Nothing says yet that the words by hand matter most",
                ok: (page) =>
                  page
                    .all("p strong, p em")
                    .some((s) => /^by hand\.?$/i.test(page.text(s))),
              },
            ],
          },
          hints: [
            "It's one element inside another one, in the middle of a sentence",
            "The sold out pie in the reading step does the same. Here the outer element is a paragraph",
            "Open a p, type the first words, open strong for the last two, then close strong and close p",
          ],
        },
        {
          kind: "quiz",
          title: "The wrong way around",
          question:
            "Somebody wrote this. The page looks fine and there's no error anywhere. What would you do?",
          code: {
            lang: "html",
            src: "<p>Open on <strong>Sunday</p></strong>",
          },
          options: [
            "Leave it, because the browser would say so if it was wrong",
            "Close strong first, and then p",
            "Put strong around the whole paragraph",
          ],
          answer: 1,
          why: "Strong was opened inside p, so it ends inside p too. A browser never complains about HTML. It guesses what you meant, and one day it guesses wrong and half the page is bold",
        },
      ],
    },
    {
      slug: "headings",
      title: "Headings are a map",
      summary: "Why a number says where a part belongs, and not how big it is",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "Signs above the stalls",
          body: "A long page is like a market. You read the signs and walk to the stall you need. Someone who listens does the same: one key jumps from heading to heading, and most people start that way. `h1` names the page, `h2` a part of it, `h3` a part of that part. Big text without a heading tag is a stall without a sign.",
          figure: "market",
        },
        {
          kind: "write",
          title: "When he's open",
          prompt:
            "The page has a part about the kites. Give it a second part, just as important, called `Opening hours`. Below its heading comes an ordinary paragraph: `Every Sunday from 9 to 4`",
          lang: "html",
          before: `${NAME}
<h2>Kites</h2>
<ul>
  <li>Red diamond</li>
  <li>Fish</li>
  <li>Dragon</li>
</ul>`,
          solution: HOURS,
          look: {
            checks: [
              {
                say: "The page doesn't have both texts yet: Opening hours, and Every Sunday from 9 to 4",
                ok: (page) =>
                  /opening hours/i.test(page.text()) &&
                  /every sunday from 9 to 4/i.test(page.text()),
              },
              {
                say: "Someone who jumps from heading to heading never lands on Opening hours",
                ok: (page) =>
                  page.role("heading", /^opening hours$/i).length === 1,
              },
              {
                say: "It has to be a part of the page, just like Kites. Listen to the levels",
                ok: (page) =>
                  page.level(page.role("heading", /opening/i)[0]) === 2,
              },
              {
                say: "Every Sunday from 9 to 4 isn't a paragraph of its own yet",
                ok: (page) =>
                  page
                    .all("p")
                    .some((p) =>
                      /^every sunday from 9 to 4\.?$/i.test(page.text(p))
                    ),
              },
            ],
          },
          hints: [
            "Two elements below each other. Only the first one is a heading",
            "Which heading in the given code is just as important as the new one? Copy its level",
            "An h2 with Opening hours in it, and below it a p with the times",
          ],
        },
        {
          kind: "quiz",
          title: "Too big",
          question:
            "Pak Tarno thinks the text of his `h2` headings is too big, so he turns them into `h4`. What happens for someone who listens?",
          options: [
            "Nothing changes, the text only gets smaller",
            "Their screen reader reads those parts more quietly",
            "It sounds like parts are missing: level 1, and then suddenly level 4",
          ],
          answer: 2,
          why: "The number tells where a part belongs. They hear a gap and start looking for what they missed. Size is a matter for CSS, and that comes in a few lessons",
        },
        {
          kind: "write",
          title: "A part of a part",
          prompt:
            "Under the opening hours there's more to say about one season. Add a heading `When it rains` that belongs to the opening hours, and a paragraph below it: `Closed, because paper gets wet`",
          lang: "html",
          before: `${NAME}\n${HOURS}`,
          solution:
            "<h3>When it rains</h3>\n<p>Closed, because paper gets wet</p>",
          look: {
            checks: [
              {
                say: "There's no heading called When it rains yet",
                ok: (page) =>
                  page.role("heading", /^when it rains$/i).length === 1,
              },
              {
                say: "It sounds like a new part of the page now, or like a level is skipped. It belongs inside Opening hours",
                ok: (page) =>
                  page.level(page.role("heading", /when it rains/i)[0]) === 3,
              },
              {
                say: "Below it there should be a paragraph: Closed, because paper gets wet",
                ok: (page) =>
                  page
                    .all("p")
                    .some((p) =>
                      /^closed,? because paper gets wet\.?$/i.test(page.text(p))
                    ),
              },
            ],
          },
          hints: [
            "Which part does it belong to, and what's the level of that part?",
            "Opening hours is level 2. Something inside it goes one deeper",
            "An h3 with When it rains in it, then a p with the reason",
          ],
        },
        {
          kind: "sort",
          title: "A sign, or just big",
          question: "Which of these should be a heading?",
          groups: ["Heading", "Just text"],
          items: [
            {
              text: "Small gray words, Getting here, right above the bus times",
              group: 0,
              why: "It's small, but it names what's below it. Someone looking for the bus wants to land there",
            },
            {
              text: "The price of a kite, in the biggest letters on the page",
              group: 1,
              why: "Big, but nothing below belongs to it. It's a fact about the kite",
            },
            {
              text: "What visitors say, above twelve short stories",
              group: 0,
              why: "Twelve stories belong to those words, so it's worth jumping to",
            },
            {
              text: "A bold sentence in the middle of a story: never fly near power lines",
              group: 1,
              why: "It's important, but it's part of the story. It gets strong, and the story goes on",
            },
            {
              text: "Thank you for visiting, in curly letters at the very end",
              group: 1,
              why: "Nothing comes after it. Jumping there would lead to an empty stall",
            },
            {
              text: "The name of each kite, above its photo, its size and its story",
              group: 0,
              why: "Each name starts a small part of its own, and people jump to the kite they want",
            },
          ],
          hint: "Does something below it belong to it, so that someone would want to jump there?",
        },
      ],
    },
    {
      slug: "link-or-button",
      title: "Link or button",
      summary: "Why something that looks like a button may not be one",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Go somewhere, or do something",
          body: "A link goes somewhere, and `href` holds the address. `href` is an attribute: a name, then `=`, then a value in quotes, inside the first tag. A `button` does something right here. Both do more than you see. In most browsers the Tab key stops at them, Enter presses them, and a screen reader says what they are.",
          figure: "twins",
          code: {
            lang: "html",
            src: '<a href="/cakes">See all cakes</a>\n<button>Light the candles</button>',
          },
        },
        {
          kind: "write",
          title: "The way there",
          prompt:
            "There's a map on the page `/map`. Add something that takes people there. A screen reader can list all links of a page without the text around them, so choose words that say where this one goes",
          lang: "html",
          before: HOURS,
          solution: '<a href="/map">Map to the workshop</a>',
          look: {
            checks: [
              {
                say: "There's nothing on the page yet that goes somewhere. Listen: it should say link",
                ok: (page) => page.role("link").length === 1,
              },
              {
                say: "The link doesn't lead to /map",
                ok: (page) =>
                  /^(?:\.?\/)?map\/?$/.test(page.href(page.role("link")[0])),
              },
              {
                say: "The link has no words, so nobody knows it's there",
                ok: (page) => page.name(page.role("link")[0]).length > 1,
              },
              {
                say: "In a list with only links, these words don't say where it goes",
                ok: (page) =>
                  !/^(?:(?:click|press|tap|go|see|look|read|open|learn|find|out|to|for|me|on|here|there|this|it|more|details|info|link|page|button)[\s.!,]*)+$/i.test(
                    page.name(page.role("link")[0])
                  ),
              },
              {
                say: "There's a button inside the link now. It's one or the other",
                ok: (page) =>
                  page.all("button, a, input", page.role("link")[0]).length ===
                  0,
              },
            ],
          },
          hints: [
            "It takes people to another page. Is that a link or a button?",
            "The link to the cakes has two parts: where it goes, inside the first tag, and the words between the tags",
            "An a element with href set to /map, and words like Map to the workshop inside it",
          ],
        },
        {
          kind: "write",
          title: "The sound of wind",
          prompt:
            "On this page people should be able to hear how a kite sounds in the wind. Add something to press that says `Hear the wind`. It doesn't lead to another page",
          lang: "html",
          before: "<h2>Dragon</h2>\n<p>It hums when the wind is strong</p>",
          solution: "<button>Hear the wind</button>",
          look: {
            checks: [
              {
                say: "The page doesn't say Hear the wind yet",
                ok: (page) =>
                  /hear the wind/i.test(page.text()) ||
                  page.role("button", /hear the wind/i).length > 0,
              },
              {
                say: "It says link, and a link goes somewhere. This one stays on the page",
                ok: (page) => page.role("link").length === 0,
              },
              {
                say: "The words are there, but nobody can tell that you can press them, and the Tab key walks past",
                ok: (page) =>
                  page
                    .role("button", /hear the wind/i)
                    .some((b) => b.tabIndex >= 0 && !b.matches(":disabled")),
              },
            ],
          },
          hints: [
            "Does it take people somewhere, or does it do something here?",
            "The candles in the reading step are lit the same way",
            "A button element with only the words in it",
          ],
        },
        {
          kind: "quiz",
          title: "It works when I click it",
          question:
            "A `div` is a plain box without a meaning. Somebody painted one like a button and gave it code that runs on a click. With a mouse it works perfectly. What's going on?",
          code: {
            lang: "html",
            src: '<div onclick="order()">Order</div>',
          },
          options: [
            "The Tab key skips it, and a screen reader doesn't call it a button",
            "Nothing, because everything you can click is a button",
            "The browser blocks clicks on a div after a while",
          ],
          answer: 0,
          why: "Without a mouse you can't get to it, and someone who listens doesn't learn that it does anything. A button brings all of that by itself: Tab, Enter, the space bar, and its name with the word button",
        },
        {
          kind: "sort",
          title: "Which one is it",
          question: "What should each of these be?",
          groups: ["Link", "Button"],
          items: [
            {
              text: "Photos of last year's festival, on a page of their own",
              group: 0,
              why: "It has an address. You could send it to a friend",
            },
            {
              text: "Show the password I'm typing",
              group: 1,
              why: "You stay where you are, and something changes",
            },
            {
              text: "Put this kite in the basket",
              group: 1,
              why: "Something happens to the basket. Opening it again in a new tab would make no sense",
            },
            {
              text: "Skip to the prices, further down this page",
              group: 0,
              why: "It takes you to a place, even though that place is on the same page",
            },
            {
              text: "A colorful block that says Kites and opens the kites page",
              group: 0,
              why: "It looks like something to press, but it brings you to another address. Looks don't decide",
            },
            {
              text: "Three lines in the corner that fold the menu open",
              group: 1,
              why: "No new page, no new place. The menu opens and closes right here",
            },
          ],
          hint: "Could you open it in a new tab, or send it to a friend?",
        },
        {
          kind: "essay",
          title: "Convince a teammate",
          question:
            "A teammate built the whole order page with clickable divs. You ask why. The answer: it looks exactly like the design, I tested it, and it works. Explain who it doesn't work for, and what you'd change.",
          points: [
            "People who use a keyboard instead of a mouse can't reach a div: the Tab key skips it and Enter does nothing",
            "People who use a screen reader only hear the text, not that it's a button they can press",
            "Use a real button element (or a link when it goes somewhere), because it does all of that by itself and can look the same",
          ],
          sample:
            "It works for people with a mouse and good eyes. Try it with only the keyboard: Tab jumps over every one of those divs, so somebody who can't hold a mouse can't order. With a screen reader you hear Order, but not that it's a button, so you'd never press it. Make them button elements. They bring Tab, Enter and the right word along, and with CSS they look exactly like the design.",
        },
      ],
    },
    {
      slug: "pictures",
      title: "Pictures in words",
      summary: "What a photo says to someone who can't see it",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Describe it on the phone",
          body: "`img` puts a picture on the page. Nothing goes inside it, so it has no closing tag. `src` is the name of the file. `alt` says the same as the picture, in words. A screen reader reads it, and everybody sees it when the file doesn't arrive. Write it like you'd describe the photo to a friend on the phone: what matters, in one sentence.",
          code: {
            lang: "html",
            src: '<img src="lemon.jpg" alt="Lemon cake with one slice missing">',
          },
        },
        {
          kind: "write",
          title: "The dragon",
          prompt:
            "There's a photo in the file `dragon-kite.jpg`. It shows a kite with the red head of a dragon, and a tail of green and yellow circles. Put it below the heading, with words for someone who can't see it",
          lang: "html",
          before: "<h2>Dragon</h2>",
          solution:
            '<img src="dragon-kite.jpg" alt="Kite with a red dragon head and a tail of green and yellow circles">',
          look: {
            checks: [
              {
                say: "There's no photo on the page yet, or the name of the file isn't right",
                ok: (page) =>
                  page
                    .all("img")
                    .some((i) => (i as HTMLImageElement).naturalWidth > 0),
              },
              {
                say: "Listen to the photo. Someone who can't see it doesn't learn what's on it",
                ok: (page) => page.role("image", /\w{3,}/).length > 0,
              },
              {
                say: "That's the name of the file, and it says nothing about what's on the photo",
                ok: (page) =>
                  !/\.(?:jpe?g|png|svg)|_|^dragon-kite$/i.test(
                    page.name(page.role("image")[0])
                  ),
              },
              {
                say: "The heading already says Dragon. Tell a bit more: what does this one look like?",
                ok: (page) => {
                  const said = page.name(page.role("image")[0])
                  return (
                    said.split(" ").length > 3 &&
                    /dragon|\bhead\b|\btail\b|circle|disc|\bround\b/i.test(said)
                  )
                },
              },
            ],
          },
          hints: [
            "It needs two attributes: one says which file, the other says what's on it",
            "Look at the lemon cake. What would you tell a friend on the phone about this kite?",
            "An img with src set to dragon-kite.jpg, and alt with its head, its tail and their colors",
          ],
        },
        {
          kind: "read",
          title: "Nothing to say",
          body: "Some pictures only make a page nicer, like a line of clouds, or say the same as the words next to them. Describing those is noise. Give them an empty `alt`, two quotes with nothing between them, and a screen reader walks past. That's not the same as leaving `alt` out. Then it can't know if you forgot something, and often reads the name of the file instead.",
          code: {
            lang: "html",
            src: '<img src="crumbs.svg" alt="">',
          },
        },
        {
          kind: "write",
          title: "A line of clouds",
          prompt:
            "Put the drawing `wave.svg` between the two parts. It's only there to look nice, so someone who listens shouldn't notice it",
          lang: "html",
          before: "<p>Every kite is made by hand</p>",
          after: "<h2>Opening hours</h2>",
          solution: '<img src="wave.svg" alt="">',
          look: {
            checks: [
              {
                say: "The clouds aren't on the page yet, or the name of the file isn't right",
                ok: (page) =>
                  page
                    .all("img")
                    .some((i) => (i as HTMLImageElement).naturalWidth > 0),
              },
              {
                say: "Listen: between the two parts, a screen reader stops at the clouds",
                ok: (page) => page.role("image").length === 0,
              },
            ],
          },
          hints: [
            "The page should show it, and the screen reader should say nothing about it",
            "The crumbs in the reading step are left out the same way. Leaving out alt altogether does the opposite",
            'An img with src set to wave.svg, and alt="" with nothing in it',
          ],
        },
        {
          kind: "sort",
          title: "Words or no words",
          question: "What belongs in the `alt` of each picture?",
          groups: ["Words", "Nothing"],
          items: [
            {
              text: "The photo of the one kite you can order on this page",
              group: 0,
              why: "What it looks like decides if someone orders it",
            },
            {
              text: "A curl under every heading, the same on every page",
              group: 1,
              why: "Hearing about a curl twelve times helps nobody",
            },
            {
              text: "A drawn map with the way from the station",
              group: 0,
              why: "It holds facts: which street, which side. Whoever can't see it needs those too",
            },
            {
              text: "A small telephone, right before the text Call us",
              group: 1,
              why: "The text already says it. With both, a screen reader says the same thing twice",
            },
            {
              text: "A telephone on its own, that you press to call",
              group: 0,
              why: "There's no text around it, so without a name it stays silent",
            },
          ],
          hint: "Take the picture away. Does the page still say everything?",
        },
      ],
    },
    {
      slug: "forms",
      title: "Every field has a label",
      summary: "Build a form that anyone can fill in",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A name tag for a field",
          body: "An `input` is a field to type in. By itself it's an empty box, and a screen reader only says text field. A `label` gives it a name. `for` on the label holds the `id` of the field, one word you make up, like the tag on a suitcase. It helps fingers too: tap the words and you're in the field.",
          code: {
            lang: "html",
            src: '<label for="town">Your town</label>\n<input id="town">',
          },
        },
        {
          kind: "write",
          title: "Who's coming",
          prompt:
            "On Sundays Pak Tarno teaches people to make a kite. To sign up they give their name. Add a field that's called `Your name`",
          lang: "html",
          before: "<h2>Make your own kite</h2>",
          solution: '<label for="name">Your name</label>\n<input id="name">',
          look: {
            checks: [
              {
                say: "There's no field to type in yet",
                ok: (page) => page.role("textbox").length === 1,
              },
              {
                say: "The page doesn't say Your name in plain sight. Type something in the field: is the name still there?",
                ok: (page) => /your name/i.test(page.text()),
              },
              {
                say: "The words and the field stand next to each other, but they don't know each other. Click the words: nothing happens",
                ok: (page) =>
                  /^your name\s*[:*]?$/i.test(
                    page.label(page.role("textbox")[0])
                  ),
              },
              {
                say: "An id is one word, without a space in it",
                ok: (page) => !/\s/.test(page.role("textbox")[0].id),
              },
            ],
          },
          hints: [
            "Two elements belong together: the words, and the box to type in",
            "In the reading step the same word is in two places, town. That's what ties them together",
            "A label with for, an input with id, and the same word in both. Between the label tags comes Your name",
          ],
        },
        {
          kind: "quiz",
          title: "Neat and small",
          question:
            "Somebody leaves out the label and puts the words inside the field, as a placeholder. It saves a line. What's the problem?",
          code: {
            lang: "html",
            src: '<input placeholder="Your name">',
          },
          options: [
            "None, a placeholder is a label that sits inside the field",
            "The browser sends the words Your name as somebody's name",
            "The words are gone once you type, so you can't check what the field was for",
          ],
          answer: 2,
          why: "Think of a long form after a phone call: full fields, and none of them says what it is. The gray is hard to read too, and some people think the field is already filled in. A placeholder can show an example, next to a real label",
        },
        {
          kind: "read",
          title: "The right kind of field",
          body: 'Tell the browser what goes in a field, and it helps. With `type="email"` a phone shows a keyboard with an @. With `autocomplete="email"` the browser offers to fill it in, which saves a lot for people who type slowly or forget. A `form` holds the fields that are sent together. In there each field needs a `name`, or its answer is left behind.',
          code: {
            lang: "html",
            src: '<form>\n  <label for="tel">Phone</label>\n  <input id="tel" name="tel" type="tel" autocomplete="tel">\n  <button>Send</button>\n</form>',
          },
        },
        {
          kind: "write",
          title: "Where to write back",
          prompt:
            "He answers by email. Add a field called `Email`, where a phone shows a keyboard with an @ and the browser can fill it in. The answer has to be sent along with the name",
          lang: "html",
          before:
            '<form>\n<label for="name">Your name</label>\n<input id="name" name="name" autocomplete="name">',
          after: "<button>Sign up</button>\n</form>",
          solution:
            '<label for="email">Email</label>\n<input id="email" name="email" type="email" autocomplete="email">',
          look: {
            checks: [
              {
                say: "There should be two fields now, one for the name and one for the email",
                ok: (page) => page.role("textbox").length === 2,
              },
              {
                say: "The page doesn't say Email in plain sight",
                ok: (page) => /e-?mail/i.test(page.text()),
              },
              {
                say: "The word Email and the new field don't know each other. Click the word: nothing happens",
                ok: (page) =>
                  /^e-?mail(?: address)?\s*[:*]?$/i.test(
                    page.label(page.role("textbox")[1])
                  ),
              },
              {
                say: "A phone shows its normal keyboard here, without an @",
                ok: (page) =>
                  (page.role("textbox")[1] as HTMLInputElement).type ===
                    "email" ||
                  page.role("textbox")[1].getAttribute("inputmode") === "email",
              },
              {
                say: "The browser doesn't know what to fill in here, so people have to type all of it",
                ok: (page) =>
                  /\bemail$/i.test(
                    page.role("textbox")[1].getAttribute("autocomplete") ?? ""
                  ),
              },
              {
                say: "The form leaves this answer behind when it's sent, because it doesn't know what it's called",
                ok: (page) => !!page.role("textbox")[1].getAttribute("name"),
              },
              {
                say: "The name lost its own label. Two fields can't share one id",
                ok: (page) =>
                  /^your name$/i.test(page.label(page.role("textbox")[0])),
              },
            ],
          },
          hints: [
            "It's a label and a field again, and the field says three more things about itself",
            "The phone field in the reading step does the same for a phone number",
            "The input gets an id, name, type and autocomplete, all four with email in them. The label points to that id",
          ],
        },
        {
          kind: "write",
          title: "A small one too",
          prompt:
            "Children are welcome, but he wants to know. Add a box to tick, called `I'm bringing a child`. That's an `input` with `type=\"checkbox\"`. A label can also go around its field and its words, and then it needs no `for`",
          lang: "html",
          before:
            '<form>\n<label for="name">Your name</label>\n<input id="name" name="name" autocomplete="name">',
          after: "<button>Sign up</button>\n</form>",
          solution:
            '<label><input type="checkbox" name="child"> I\'m bringing a child</label>',
          look: {
            checks: [
              {
                say: "There's no box to tick yet",
                ok: (page) => page.role("checkbox").length === 1,
              },
              {
                say: "The box doesn't belong to the words I'm bringing a child. Click them: nothing happens",
                ok: (page) =>
                  /bringing a child/i.test(
                    page.label(page.role("checkbox")[0])
                  ),
              },
            ],
          },
          hints: [
            "A box to tick is an input too, of another type",
            "One label goes around two things. Which two belong together?",
            "A label with two things in it: first an input of the type checkbox, then the words",
          ],
        },
      ],
    },
    {
      slug: "areas",
      title: "Name the big areas",
      summary: "Let people skip the menu and go straight to what they came for",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "Four areas",
          body: "Most pages have the same areas. On top is the `header` with the name of the site. The `nav` has the links to other pages. What people came for is in `main`, and there's only one. The `footer` closes the page, with an address or small print. You see no difference. Someone who listens can jump to `main`, and skip the menu on every page.",
          code: {
            lang: "html",
            src: '<header>Sari\'s cakes</header>\n<nav><a href="/cakes">All cakes</a></nav>\n<main>\n  <h1>Lemon cake</h1>\n</main>\n<footer>14 Mill Street</footer>',
          },
        },
        {
          kind: "write",
          title: "The menu",
          prompt:
            "The site has more pages now. Add the area for finding your way, with two links in it: `Kites` goes to `/kites`, and `Workshop` goes to `/workshop`",
          lang: "html",
          before: "<header>Kites by Pak Tarno</header>",
          solution:
            '<nav>\n  <a href="/kites">Kites</a>\n  <a href="/workshop">Workshop</a>\n</nav>',
          look: {
            checks: [
              {
                say: "The page needs two links: Kites and Workshop",
                ok: (page) =>
                  page.role("link", /^kites$/i).length === 1 &&
                  page.role("link", /^workshop$/i).length === 1,
              },
              {
                say: "A link doesn't go where it should: Kites to /kites, and Workshop to /workshop",
                ok: (page) =>
                  /^(?:\.?\/)?kites\/?$/.test(
                    page.href(page.role("link", /^kites$/i)[0])
                  ) &&
                  /^(?:\.?\/)?workshop\/?$/.test(
                    page.href(page.role("link", /^workshop$/i)[0])
                  ),
              },
              {
                say: "The two links are loose, or one of them is. A screen reader doesn't call them navigation",
                ok: (page) =>
                  page.role("navigation").length === 1 &&
                  page.role(
                    "link",
                    /kites|workshop/i,
                    page.role("navigation")[0]
                  ).length === 2,
              },
            ],
          },
          hints: [
            "One element goes around both links. It says what the links are for",
            "Which of the four areas has the links to other pages?",
            "Open a nav, write two a elements with an href, and close the nav",
          ],
        },
        {
          kind: "quiz",
          title: "What you don't see",
          question:
            "In an old version of the page, all four areas were a plain `div`. You turn them into header, nav, main and footer, and the page looks exactly the same. Was it worth it?",
          options: [
            "No, if nothing looks different, nothing changed",
            "Yes, someone who listens can now jump straight to the part they want",
            "Yes, browsers show those four faster than a div",
          ],
          answer: 1,
          why: "A page is more than its looks. With divs, the menu is read again on every page before the story starts. With areas it's one key",
        },
        {
          kind: "write",
          title: "What they came for",
          prompt:
            "This page is about one kite. Put what people came for in the right area: a heading that names the page, `Dragon`, and a paragraph that says `Two meters long, and it hums`",
          lang: "html",
          before:
            '<header>Kites by Pak Tarno</header>\n<nav>\n  <a href="/kites">Kites</a>\n  <a href="/workshop">Workshop</a>\n</nav>',
          after: "<footer>Closed when it rains</footer>",
          solution:
            "<main>\n  <h1>Dragon</h1>\n  <p>Two meters long, and it hums</p>\n</main>",
          look: {
            checks: [
              {
                say: "There's no main part yet for people to jump to",
                ok: (page) => page.role("main").length === 1,
              },
              {
                say: "In the main part there's no heading called Dragon",
                ok: (page) =>
                  page.role("heading", /^dragon$/i, page.role("main")[0])
                    .length === 1,
              },
              {
                say: "Dragon is the name of this whole page, and it sounds like only a part of it. Listen to the level",
                ok: (page) =>
                  page.level(page.role("heading", /^dragon$/i)[0]) === 1,
              },
              {
                say: "The paragraph Two meters long, and it hums isn't in the main part",
                ok: (page) =>
                  page
                    .all("p", page.role("main")[0])
                    .some((p) =>
                      /^two meters long,? and it hums\.?$/i.test(page.text(p))
                    ),
              },
            ],
          },
          hints: [
            "One area goes around two elements you already know",
            "It's the area there's only one of. In it come a heading of the first level and a paragraph",
            "Open main, write an h1 and a p in it, and close main",
          ],
        },
        {
          kind: "sort",
          title: "Where does it go",
          question: "In which area does each of these belong?",
          groups: ["header", "main", "footer"],
          items: [
            {
              text: "The logo and the search field, the same on every page",
              group: 0,
              why: "It comes before everything else and is the same everywhere",
            },
            {
              text: "The rules for returning a kite, on the page about returning kites",
              group: 1,
              why: "They're rules, but on this page they're exactly what people came for",
            },
            {
              text: "The year, and a link to the privacy page",
              group: 2,
              why: "Small print that closes every page",
            },
            {
              text: "Photos of all the kites you can buy, with their prices",
              group: 1,
              why: "Take this away and the page has no reason to exist",
            },
            {
              text: "The address and the phone number, under everything on every page",
              group: 2,
              why: "It's useful, but nobody opens this page for it, and it comes last",
            },
          ],
          hint: "Is it the same on every page? If not, it's what people came for",
        },
      ],
    },
    {
      slug: "whole-page",
      title: "What goes around the page",
      summary: "The lines on top that nobody sees and everybody notices",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Facts about the page",
          body: "Until now you wrote what's on the page. A whole file has more. The first line says it's a page of today. Then comes `html`, the trunk of the tree, with its language in `lang`. It has two parts: `head` has facts about the page, like its name in `title`, and `body` has what you see. The line with `charset` makes sure every letter shows, also é and ñ.",
          code: {
            lang: "html",
            src: '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>Sari\'s cakes</title>\n</head>\n<body>\n  <h1>Fresh every morning</h1>\n</body>\n</html>',
          },
        },
        {
          kind: "write",
          title: "The name on the tab",
          prompt:
            "Look above the page: the tab says index.html, because the page has no name. That's also what a screen reader says first. Name it `Kites by Pak Tarno`",
          lang: "html",
          before:
            '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width">',
          after:
            "</head>\n<body>\n  <h1>Kites by Pak Tarno</h1>\n  <p>Every kite is made by hand</p>\n</body>\n</html>",
          solution: "<title>Kites by Pak Tarno</title>",
          look: {
            whole: true,
            checks: [
              {
                say: "The tab still says index.html",
                ok: (page) => page.title.length > 0,
              },
              {
                say: "The tab doesn't say Kites by Pak Tarno",
                ok: (page) => /^kites by pak tarno$/i.test(page.title),
              },
              {
                say: "Now the name is on the page twice. It belongs only in the head, not in what you see",
                ok: (page) =>
                  page.text().match(/kites by pak tarno/gi)?.length === 1,
              },
            ],
          },
          hints: [
            "It's a fact about the page, so it goes in the head, where you're typing",
            "Which element in the head of the cake shop has its name in it?",
            "A title element, with the name between its two tags",
          ],
        },
        {
          kind: "write",
          title: "Tiny on a phone",
          prompt:
            "Look how small the page is on this phone. A phone shows a page like on a big screen and shrinks it, until the page says it fits. A `meta` element can say so. Its `name` is `viewport`, and its `content` is `width=device-width`. It has no closing tag",
          lang: "html",
          before:
            '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Kites by Pak Tarno</title>',
          after:
            "</head>\n<body>\n  <h1>Kites by Pak Tarno</h1>\n  <p>Every kite is made by hand</p>\n</body>\n</html>",
          solution: '<meta name="viewport" content="width=device-width">',
          look: {
            whole: true,
            checks: [
              {
                say: "The page is still a tiny version of a big one",
                ok: (page) => page.fitsPhones,
              },
              {
                say: "It fits, but with this line some phones don't let people zoom in anymore. Leave that part out",
                ok: (page) => page.canZoom,
              },
            ],
          },
          hints: [
            "Everything you need is in the task. The question is where each word goes",
            "An element with two attributes. You've done that with img: a name, =, and a value in quotes",
            'It starts with <meta name="viewport" and then comes content, with width=device-width as its value',
          ],
        },
        {
          kind: "quiz",
          title: "The wrong language",
          question:
            'A page is written in Indonesian, but on top of the file it says `lang="en"`. Who notices?',
          options: [
            "Nobody, because the words on the page are the same",
            "The browser, which refuses to show the page",
            "Someone who listens: an English voice reads the Indonesian words",
          ],
          answer: 2,
          why: "Try to read Indonesian aloud with English rules, and it turns into nonsense. The browser also uses it, to offer a translation and to break words at the end of a line",
        },
        {
          kind: "write",
          title: "One line in Indonesian",
          prompt:
            "The page is in English, but he greets everyone in Indonesian. Add a paragraph `Selamat datang` that says it's in another language. The code for Indonesian is `id`. Listen to it before and after",
          lang: "html",
          before: '<html lang="en">\n<body>\n<h1>Kites by Pak Tarno</h1>',
          after: "<p>Come and make your own kite</p>\n</body>\n</html>",
          solution: '<p lang="id">Selamat datang</p>',
          look: {
            checks: [
              {
                say: "The page doesn't say Selamat datang yet",
                ok: (page) => /selamat datang/i.test(page.text()),
              },
              {
                say: "The greeting is read with an English voice",
                ok: (page) =>
                  page
                    .all("*")
                    .filter((el) =>
                      /^selamat datang[.!]?$/i.test(page.text(el))
                    )
                    .some((el) =>
                      /^id(?:-|$)/i.test(
                        el.closest("[lang]")?.getAttribute("lang") ?? ""
                      )
                    ),
              },
              {
                say: "Now the English sentence is read with an Indonesian voice too",
                ok: (page) =>
                  page
                    .all("p")
                    .filter((p) => /come and make/i.test(page.text(p)))
                    .every(
                      (p) => p.closest("[lang]")?.getAttribute("lang") === "en"
                    ),
              },
            ],
          },
          hints: [
            "The language of the whole page is on the html element. A smaller element can have its own",
            "It's the same attribute, on the paragraph",
            "A p with lang set to id in its first tag",
          ],
        },
      ],
    },
    {
      slug: "pick-and-paint",
      title: "Pick and paint",
      summary: "A selector finds elements, and a rule gives them their looks",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "What it is, and how it looks",
          body: "HTML says what things are. How they look is in a second file, in CSS. The page asks for it with a `link` in its head. The file has rules. A rule starts with a selector, which says what it's about: `p` is every paragraph on the page. Between `{` and `}` come lines: a property, a colon, a value and a semicolon.",
          code: {
            lang: "css",
            src: '/* in the head: <link rel="stylesheet" href="style.css"> */\np {\n  color: navy;\n  text-align: center;\n}',
          },
        },
        {
          kind: "write",
          title: "The color of his paper",
          prompt:
            "Pak Tarno's favorite paper is dark red. Give the names of the kites, the `h2` headings, the `color` `darkred`. Write it once, for all of them",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: SHOP, folded: true }],
          solution: "h2 {\n  color: darkred;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The names of the kites aren't dark red yet",
                ok: (page) =>
                  page
                    .all("h2")
                    .every((h) => page.css(h, "color") === "rgb(139, 0, 0)"),
              },
              {
                say: "Other text turned dark red too. The rule should only be about the names of the kites",
                ok: (page) =>
                  page
                    .all("h1, p")
                    .every((h) => page.css(h, "color") !== "rgb(139, 0, 0)"),
              },
            ],
          },
          hints: [
            "First say what the rule is about, then say what changes",
            "The rule in the reading step is about every p. What are the names of the kites?",
            "h2, then {, then color with a colon, darkred and a semicolon, then }",
          ],
        },
        {
          kind: "read",
          title: "Some, not all",
          body: "What if only the prices should be green, and not every paragraph? Give those elements a `class` in the HTML, a name you make up. In CSS a class starts with a dot. So `.price` finds every element with the class price, whatever its tag is. Name it after what it is, not after how it looks, because looks change.",
          code: {
            lang: "css",
            src: '/* finds <p class="price">$12</p> */\n.price {\n  color: green;\n}',
          },
        },
        {
          kind: "write",
          title: "Only the note",
          prompt:
            "The last line of the page is a small note. It has the class `note`. Show it in italics, with `font-style` set to `italic`, and leave the other paragraphs alone",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: SHOP }],
          solution: ".note {\n  font-style: italic;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The note isn't in italics yet",
                ok: (page) =>
                  page.css(page.one(".note"), "font-style") === "italic",
              },
              {
                say: "Other text turned italic too. Pick only the note",
                ok: (page) =>
                  page
                    .all("h1, h2, p:not(.note)")
                    .every((p) => page.css(p, "font-style") === "normal"),
              },
            ],
          },
          hints: [
            "The note is a paragraph, but not every paragraph is a note",
            "In the HTML the note has a class. How does CSS write a class?",
            "The selector is .note with a dot, and in the rule comes font-style with italic",
          ],
        },
        {
          kind: "write",
          title: "Gray in the sun",
          prompt:
            "How far a text's color is from what's behind it is called contrast. It goes from 1 to 21, and small text needs at least 4.5. The note has 1.9, so in the sun it's gone. Its color `#bbb` is a gray between `#000`, which is black, and `#fff`, which is white. Give the note a gray that people can read. A later rule wins from the one above",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: SHOP, folded: true }],
          before: ".note {\n  color: #bbb;\n}",
          solution: ".note {\n  color: #555;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The note still has the color it had",
                ok: (page) =>
                  page.css(page.one(".note"), "color") !== "rgb(187, 187, 187)",
              },
              {
                say: "The note is still too light to read easily. Its contrast is under 4.5",
                ok: (page) => page.contrast(page.one(".note")) >= 4.5,
              },
              {
                say: "The other text got harder to read",
                ok: (page) =>
                  page.all("h1, h2, p").every((p) => page.contrast(p) >= 4.5),
              },
            ],
          },
          hints: [
            "Lighter gray is closer to white. Which way do you have to go?",
            "Each sign goes from 0 to 9 and then from a to f. Lower is darker, and you can see it while you type",
            "A rule for .note with a color like #555",
          ],
        },
        {
          kind: "quiz",
          title: "Red means sold out",
          question:
            "Kites that are sold out get their name in red. The others stay black. Under the list it says: red is sold out. What would you change?",
          options: [
            "Write Sold out next to the name. It can be red too",
            "Use a brighter red, so nobody misses it",
            "Nothing, the line under the list explains it",
          ],
          answer: 0,
          why: "About 1 in 12 men sees red and green differently, a screen reader normally says nothing about colors, and some people print the page. A color can help, but it can't be the only one that knows",
        },
      ],
    },
    {
      slug: "sizes",
      title: "Sizes people can change",
      summary: "Let text grow for whoever needs it bigger",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Ask how big they want it",
          body: "Browsers have a setting for how big text should be, and people with tired eyes use it. `rem` follows that: `1rem` is the size they picked, and `1.5rem` is half as big again. If they never picked one, it's 16px. A size in `px` is fixed. It stays the same, whatever they asked for.",
          code: {
            lang: "css",
            src: "h1 {\n  font-size: 2.5rem;\n}\n.note {\n  font-size: 0.875rem;\n}",
          },
        },
        {
          kind: "write",
          title: "It doesn't listen",
          prompt:
            "Press Bigger text above the page. The headings grow, but the paragraphs stay small: they have a fixed `font-size`. Make the paragraphs a little bigger than what people picked, so they grow along",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: SHOP, folded: true }],
          before: "p {\n  font-size: 14px;\n}",
          solution: "p {\n  font-size: 1.125rem;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The paragraphs aren't bigger than normal text yet, which is 16px here",
                ok: (page) =>
                  page.all("p").every((p) => page.px(p, "font-size") > 16),
              },
              {
                say: "Now they're much bigger than normal text. A little is enough",
                ok: (page) =>
                  page.all("p").every((p) => page.px(p, "font-size") <= 24),
              },
              {
                text: 2,
                say: "Somebody set their text twice as big, and the paragraphs don't care",
                ok: (page) =>
                  page.all("p").every((p) => page.px(p, "font-size") > 32),
              },
            ],
          },
          hints: [
            "Which kind of size asks people what they want?",
            "1rem is exactly what they picked. A little bigger is a little more than 1",
            "A rule for p with a font-size of 1.125rem or so",
          ],
        },
        {
          kind: "quiz",
          title: "The same for everybody",
          question:
            "A designer says: use px everywhere. It's precise, and then the page is the same for everybody. What do you answer?",
          options: [
            "Right, a rem is only a guess and a px is exact",
            "That's the problem: also for people who asked for bigger text",
            "Right, because people can still zoom",
          ],
          answer: 1,
          why: "A rem is just as exact, it only starts from the size somebody chose. Zooming works with px too, but then everything grows, also the pictures and the gaps",
        },
        {
          kind: "read",
          title: "Lines you can follow",
          body: "On a wide screen, a line of text can get so long that your eyes lose the way back. `ch` is as wide as one 0. Most letters are narrower, so in `max-width: 60ch` about 75 of them fit. Max means never wider, so on a phone it can still be less. `line-height: 1.5` gives every line one and a half times its size, without a unit, so it grows along.",
          code: {
            lang: "css",
            src: "article {\n  max-width: 60ch;\n  line-height: 1.5;\n}",
          },
        },
        {
          kind: "write",
          title: "From edge to edge",
          prompt:
            "On a laptop, his story runs from edge to edge. Let `main` never get wider than about `60ch`, and give every line 1.5 times its size. Drag the screen to a phone too: nothing may stick out",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: SHOP, folded: true }],
          solution: "main {\n  max-width: 60ch;\n  line-height: 1.5;\n}",
          look: {
            quiet: true,
            widths: [320, 800],
            checks: [
              {
                say: "The page is wider than the screen, so people have to scroll sideways",
                ok: (page) => page.fits(),
              },
              {
                at: 800,
                say: "The lines are still too long, or they got very short",
                ok: (page) =>
                  page.box(page.one("main")).width < 660 &&
                  page.box(page.one("main")).width > 330,
              },
              {
                say: "The lines are still close together",
                ok: (page) =>
                  page.px(page.one("p"), "line-height") >=
                  page.px(page.one("p"), "font-size") * 1.5 - 0.5,
              },
              {
                text: 2,
                say: "With bigger text, the lines run into each other",
                ok: (page) =>
                  page
                    .all("h1, p")
                    .every(
                      (p) =>
                        page.css(p, "line-height") === "normal" ||
                        page.px(p, "line-height") >=
                          page.px(p, "font-size") * 1.1
                    ),
              },
            ],
          },
          hints: [
            "Two lines in one rule: how wide it may get, and how high a line is",
            "Never wider, but narrower is fine. Which property in the reading step says that?",
            "A rule for main with max-width 60ch, and line-height 1.5 without a unit",
          ],
        },
      ],
    },
    {
      slug: "boxes",
      title: "Every element is a box",
      summary: "Find out which of two gaps is the wrong one",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Like a picture on a wall",
          body: "Every element is a box, like a framed picture. The space between the picture and the frame is `padding`. The frame is the `border`. The empty wall between two frames is `margin`. The color of a box, its `background`, fills the padding too, and stops where the margin starts. So padding has the color of the box, and margin doesn't.",
          figure: "wall",
          code: {
            lang: "css",
            src: ".photo {\n  padding: 1rem;\n  border: 2px solid gray;\n  margin: 2rem;\n}",
          },
        },
        {
          kind: "write",
          title: "No room to breathe",
          prompt:
            "Every kite has a yellow card, and the words are stuck to its edge. Give the words about `1rem` of space on all sides, in the color of the card",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: CARDS, folded: true }],
          before: ".card {\n  background: #fbe3a6;\n}",
          solution: ".card {\n  padding: 1rem;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The words are still stuck to the edge of their card",
                ok: (page) =>
                  page.all(".card").every((c) => page.room(c).left >= 8),
              },
              {
                say: "There's space next to the words, but not above and below them",
                ok: (page) =>
                  page
                    .all(".card")
                    .every(
                      (c) => page.room(c).top >= 8 && page.room(c).bottom >= 8
                    ),
              },
              {
                say: "The cards lost their color",
                ok: (page) =>
                  page
                    .all(".card")
                    .every((c) => page.between(page.behind(c), "white") > 1.1),
              },
            ],
          },
          hints: [
            "Is the space inside the frame, or on the wall around it?",
            "The space has the color of the card. Only one of the two kinds of space has that",
            "A rule for .card with a padding of 1rem",
          ],
        },
        {
          kind: "write",
          title: "One big block",
          prompt:
            "Now the words have room, but the cards are stuck together and look like one. Put white space between them, and don't make the cards themselves any bigger",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: CARDS, folded: true }],
          before: ".card {\n  background: #fbe3a6;\n  padding: 1rem;\n}",
          solution: ".card {\n  margin-bottom: 1rem;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The cards still touch each other",
                ok: (page) => {
                  const [a, b, c] = page.all(".card")
                  return page.gap(a, b) >= 1 && page.gap(b, c) >= 1
                },
              },
              {
                say: "There's space now, but so little that they still look like one",
                ok: (page) => {
                  const [a, b, c] = page.all(".card")
                  return page.gap(a, b) >= 5 && page.gap(b, c) >= 5
                },
              },
              {
                say: "The cards got bigger. The space should be around them, not in them",
                ok: (page) =>
                  page.all(".card").every((c) => page.room(c).top < 22),
              },
            ],
          },
          hints: [
            "This space doesn't have the color of the cards",
            "It's the wall between two frames",
            "A rule for .card with a margin. margin-bottom is only the space below it",
          ],
        },
        {
          kind: "quiz",
          title: "The wrong gap",
          question:
            "A button says Order, and the word touches its edges. A teammate adds `margin: 1rem` to the button. What do you see?",
          options: [
            "The word gets space, because margin is space",
            "The button moves away from what's around it, and the word still touches its edges",
            "Nothing, because a button can't have a margin",
          ],
          answer: 1,
          why: "Margin is on the outside, so it pushes other things away. For space between the word and the edge it has to be padding. That also makes the button bigger, and easier to hit with a thumb",
        },
        {
          kind: "write",
          title: "In the middle",
          prompt:
            "On a laptop, `main` sticks to the left. Put it in the middle. A margin can be `auto`: then it takes what's left, and two of them share it fairly. `margin-inline` is the space on the left and the right",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: CARDS, folded: true }],
          before:
            "main {\n  max-width: 30rem;\n}\n.card {\n  background: #fbe3a6;\n  padding: 1rem;\n  margin-bottom: 1rem;\n}",
          solution: "main {\n  margin-inline: auto;\n}",
          look: {
            quiet: true,
            widths: [320, 800],
            checks: [
              {
                at: 800,
                say: "The page isn't in the middle: one side has more space than the other",
                ok: (page) => {
                  const { left, right } = page.box(page.one("main"))
                  return (
                    left > 100 && Math.abs(left - (page.width - right)) < 20
                  )
                },
              },
              {
                say: "The page is wider than the screen now",
                ok: (page) => page.fits(),
              },
              {
                at: 320,
                say: "On a phone it lost its room",
                ok: (page) => page.box(page.one("main")).width > 270,
              },
            ],
          },
          hints: [
            "The space left and right should always be the same, on every screen",
            "A number would only be right on one screen. What takes whatever is left?",
            "A rule for main with margin-inline set to auto",
          ],
        },
      ],
    },
    {
      slug: "in-a-row",
      title: "In a row",
      summary:
        "Put a name on the left, a menu on the right, and survive a phone",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "The box around them decides",
          body: "Most elements, like headings, paragraphs and lists, take a whole line for themselves. Want them in a row? Tell the box around them: `display: flex`. Everything directly in it becomes part of one row. `gap` is the space between them, and `justify-content` says what happens with space that's left.",
          code: {
            lang: "css",
            src: ".buttons {\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n}",
          },
        },
        {
          kind: "write",
          title: "The menu lies down",
          prompt:
            "The links of the menu are below each other. Put them in a row, with about `1rem` between them",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<nav>\n  <ul class="menu">\n    <li><a href="/kites">Kites</a></li>\n    <li><a href="/workshop">Workshop</a></li>\n    <li><a href="/map">Map</a></li>\n  </ul>\n</nav>',
            },
          ],
          before: ".menu {\n  list-style: none;\n  padding: 0;\n}",
          solution: ".menu {\n  display: flex;\n  gap: 1rem;\n}",
          look: {
            checks: [
              {
                say: "The links are still below each other",
                ok: (page) => page.row(page.role("link")),
              },
              {
                say: "They're in a row, but so close together that a thumb hits two at once",
                ok: (page) => {
                  const [a, b, c] = page.role("link")
                  return page.gap(a, b) >= 10 && page.gap(b, c) >= 10
                },
              },
              {
                say: "A menu that's wider than a phone doesn't help anyone",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Who decides how the links stand: the links, or the box around them?",
            "Each link is in an li. Which element has all the li elements directly in it?",
            "A rule for .menu with display flex, and a gap of 1rem",
          ],
        },
        {
          kind: "quiz",
          title: "Nothing moved",
          question:
            "Three cards are in a `div` with the class `cards`. Somebody wants them in a row and writes this. Nothing moves. Why?",
          code: {
            lang: "css",
            src: ".card {\n  display: flex;\n}",
          },
          options: [
            "Flex only works in a nav",
            "It also needs a gap, or they stay where they are",
            "It's about what's inside each card. The box around the cards has to say it",
          ],
          answer: 2,
          why: "Flex works one level down: it puts the children of a box in a row. Each card now has its own words in a row, and the cards are where they were",
        },
        {
          kind: "write",
          title: "Name left, menu right",
          prompt:
            "On top comes the name of the shop on the left, and the menu on the right. With `space-between`, all the space that's left goes between them. The name is bigger, so line up their middles: `align-items` says how high things in a row stand, and `center` is the middle",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<header class="top">\n  <strong class="name">Pak Tarno</strong>\n  <nav><a href="/kites">Kites</a> <a href="/map">Map</a></nav>\n</header>',
            },
          ],
          before: ".name {\n  font-size: 1.75rem;\n}",
          solution:
            ".top {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}",
          look: {
            widths: [320, 800],
            checks: [
              {
                say: "The name and the menu aren't next to each other yet",
                ok: (page) => page.row([page.one(".name"), page.one("nav")]),
              },
              {
                say: "The menu doesn't reach the right side",
                ok: (page) =>
                  page.width - page.box(page.one("nav")).right < 30 &&
                  page.box(page.one(".name")).left < 30,
              },
              {
                say: "The name and the menu don't line up in the middle. One stands higher than the other",
                ok: (page) => {
                  // The words, because a box can be higher than what's in it.
                  const [a, b] = [".name", "nav a"].map((sel) => {
                    const { top, bottom } = page.box(page.one(sel))
                    const { top: over, bottom: under } = page.room(
                      page.one(sel)
                    )
                    return (top + over + bottom - under) / 2
                  })
                  return Math.abs(a - b) < 4
                },
              },
              {
                say: "The page is wider than the screen now",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "It's one box with two things in it. The box decides everything here",
            "You need three lines: one for the row, one for the space that's left, one for how high they stand",
            "A rule for .top with display flex, justify-content space-between and align-items center",
          ],
        },
        {
          kind: "write",
          title: "Six colors of paper",
          prompt:
            "People can pick a color of paper. The six buttons are in a row already, and on a phone they stick out. Let the ones that don't fit go to a next line. `flex-wrap` can be `wrap`, and without it, it's `nowrap`. Give them about `0.75rem` of space too, also between two lines. Try it with bigger text",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<h2>Pick your paper</h2>\n<div class="colors">\n  <button>Dark red</button>\n  <button>Sun yellow</button>\n  <button>Leaf green</button>\n  <button>Sky blue</button>\n  <button>Night blue</button>\n  <button>White</button>\n</div>',
              folded: true,
            },
          ],
          before:
            "button {\n  font-size: 1rem;\n  padding: 0.5rem 1rem;\n  white-space: nowrap;\n}\n.colors {\n  display: flex;\n}",
          solution: ".colors {\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}",
          look: {
            quiet: true,
            widths: [320, 800],
            checks: [
              {
                at: 800,
                say: "On a laptop there's room for all six in one row",
                ok: (page) => page.row(page.role("button")),
              },
              {
                say: "Some colors stick out of the screen, so people don't see them",
                ok: (page) =>
                  page.fits() &&
                  page
                    .role("button")
                    .every((b) => page.box(b).right <= page.width),
              },
              {
                say: "The buttons almost touch each other. Give them about 0.75rem of space, also between two lines",
                ok: (page) => {
                  const all = page.role("button")
                  return all.every((a, i) =>
                    all.slice(i + 1).every((b) => page.gap(a, b) >= 6)
                  )
                },
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text, some colors stick out again",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "The row is there already. Say what happens when it's full",
            "It takes two lines: one for going to a next line, and one for the space",
            "A rule for .colors with flex-wrap wrap and a gap",
          ],
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The bicycle doctor",
      summary: "Build a page that all of Nisa's neighbors can use",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Nisa needs a page",
          body: "Nisa repairs bicycles in a garage behind the station. Neighbors keep asking the same things: what does it cost, and can you call me when it's done? She wants one small page that answers them. Her best customer is Budi. He's blind, and his phone reads everything aloud. Most of the others look at it on the street, on a small phone in the sun.",
        },
        {
          kind: "write",
          title: "What does it cost",
          prompt:
            "Start with an empty page. The heading that names it is `Bicycle doctor`. Below that is a part called `Prices`, with a list of two: `Flat tire, $5` and `New brakes, $12`. Budi wants to jump straight to the part he came for, past everything that may come above it later",
          lang: "html",
          solution:
            "<main>\n  <h1>Bicycle doctor</h1>\n  <h2>Prices</h2>\n  <ul>\n    <li>Flat tire, $5</li>\n    <li>New brakes, $12</li>\n  </ul>\n</main>",
          look: {
            checks: [
              {
                say: "Budi hears no heading that names the page Bicycle doctor",
                ok: (page) =>
                  page.role("heading", /^bicycle doctor$/i).length === 1 &&
                  page.level(page.role("heading", /^bicycle doctor$/i)[0]) ===
                    1,
              },
              {
                say: "Budi jumps from heading to heading, and Prices isn't there as a part of the page",
                ok: (page) =>
                  page.role("heading", /^prices$/i).length === 1 &&
                  page.level(page.role("heading", /^prices$/i)[0]) === 2,
              },
              {
                say: "Budi doesn't hear a list with two things on it",
                ok: (page) => {
                  const items = page.role("listitem").map((i) => page.text(i))
                  return (
                    page.role("list").length === 1 &&
                    items.length === 2 &&
                    /flat tire.*5/i.test(items[0]) &&
                    /new brakes.*12/i.test(items[1])
                  )
                },
              },
              {
                say: "Budi can't jump straight to the prices: they're not in a main part",
                ok: (page) =>
                  page.role("main").length === 1 &&
                  page.role("heading", /^prices$/i, page.role("main")[0])
                    .length === 1 &&
                  page.role("list", undefined, page.role("main")[0]).length ===
                    1,
              },
              {
                say: "The order is off. First comes the name of the page, then Prices, then the list",
                ok: (page) => {
                  const [name, prices] = page.role("heading")
                  return (
                    /bicycle/i.test(page.name(name)) &&
                    page.column([name, prices, page.role("list")[0]])
                  )
                },
              },
            ],
          },
          hints: [
            "Four kinds of elements: an area around it all, two headings of different levels, and a list",
            "Listen to your own page. Does it say everything a neighbor would want to know?",
            "main around it all, then h1, h2 and a ul with two li elements",
          ],
        },
        {
          kind: "write",
          title: "Call me when it's done",
          prompt:
            "Now people leave their number. The field is called `Phone number`, a phone shows its number keys for it, and the browser can fill it in. Then comes something to press that says `Call me`, and the number has to be sent along",
          lang: "html",
          before: "<h2>Is my bicycle ready?</h2>\n<form>",
          after: "</form>",
          solution:
            '<label for="phone">Phone number</label>\n<input id="phone" name="phone" type="tel" autocomplete="tel">\n<button>Call me</button>',
          look: {
            checks: [
              {
                say: "There's no field to type in",
                ok: (page) => page.all("input:not([type=submit])").length > 0,
              },
              {
                say: "A phone number isn't an amount: with this type it loses the 0 in front",
                ok: (page) => page.role("spinbutton").length === 0,
              },
              {
                say: "There should be one field to type in",
                ok: (page) => page.role("textbox").length === 1,
              },
              {
                say: "The field has no label that says Phone number and stays there while people type",
                ok: (page) =>
                  /^phone number\s*[:*]?$/i.test(
                    page.label(page.role("textbox")[0])
                  ),
              },
              {
                say: "A phone shows letters here, and people need numbers",
                ok: (page) =>
                  (page.role("textbox")[0] as HTMLInputElement).type ===
                    "tel" ||
                  /^(?:tel|numeric)$/.test(
                    page.role("textbox")[0].getAttribute("inputmode") ?? ""
                  ),
              },
              {
                say: "The browser knows their number, but this field doesn't ask for it",
                ok: (page) =>
                  /\btel(?:-national)?$/i.test(
                    page.role("textbox")[0].getAttribute("autocomplete") ?? ""
                  ),
              },
              {
                say: "The number is left behind when the form is sent, because nothing says what it's called",
                ok: (page) => !!page.role("textbox")[0].getAttribute("name"),
              },
              {
                say: "Budi hears nothing he can press that says Call me, or he can't get to it",
                ok: (page) =>
                  page
                    .role("button", /call me/i)
                    .some(
                      (b) =>
                        b.tabIndex >= 0 && !b.matches(":disabled, [type=reset]")
                    ),
              },
            ],
          },
          hints: [
            "Three elements: the words, the field, and something that does something",
            "A phone number has its own type. The same word also tells the browser what to fill in",
            "A label with for, an input with id, name, type tel and autocomplete tel, and a button",
          ],
        },
        {
          kind: "write",
          title: "On the street",
          prompt:
            "Now the looks. The words on the card are too light for the sun and touch its edge. Give them more contrast, and space on all sides. The two buttons go next to each other when they fit, and below each other when they don't, with space between them. Everything follows the text size people picked",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<main>\n  <h1>Bicycle doctor</h1>\n  <p class="card">Flat tire, $5. New brakes, $12.</p>\n  <div class="buttons">\n    <button>Is my bicycle ready?</button>\n    <button>Ask Nisa something</button>\n  </div>\n</main>',
            },
          ],
          before:
            "button {\n  font-size: 1rem;\n}\n.card {\n  background: #dff0ea;\n  color: #8fb8a9;\n  font-size: 14px;\n}",
          solution:
            ".card {\n  color: #123c2e;\n  font-size: 1.125rem;\n  padding: 1rem;\n}\n.buttons {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}",
          look: {
            widths: [320, 800],
            checks: [
              {
                say: "The words on the card are still hard to read. Their contrast is under 4.5",
                ok: (page) => page.contrast(page.one(".card")) >= 4.5,
              },
              {
                say: "The words on the card still touch its edge",
                ok: (page) => {
                  const { left, top, bottom } = page.room(page.one(".card"))
                  return left >= 8 && top >= 8 && bottom >= 8
                },
              },
              {
                at: 800,
                say: "On a laptop the two buttons fit next to each other",
                ok: (page) => page.row(page.role("button")),
              },
              {
                say: "The two buttons are too close to each other",
                ok: (page) => {
                  const [a, b] = page.role("button")
                  return page.gap(a, b) >= 7
                },
              },
              {
                say: "Something sticks out of the screen",
                ok: (page) => page.fits(),
              },
              {
                text: 2,
                say: "Somebody set their text twice as big, and the card stays small",
                ok: (page) => page.px(page.one(".card"), "font-size") >= 28,
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text on a small phone, something sticks out",
                ok: (page) => page.fits(),
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text on a small phone, the two buttons squeeze each other. When they don't fit, one should go below the other",
                ok: (page) => page.column(page.role("button")),
              },
            ],
          },
          hints: [
            "Two rules: one for the card, and one for the box around the buttons",
            "For the card, think of color, size and space inside. For the buttons: a row, and what happens when it's full",
            "Give .card a dark color, a font-size in rem and padding. Give .buttons display flex, flex-wrap wrap and a gap",
          ],
        },
        {
          kind: "essay",
          title: "It looks right",
          question:
            "Nisa's nephew also made a version. He says: mine looks exactly the same. The name of the page is a div with big letters. The photo of the garage has no alt. The phone field has no label, only a placeholder. Explain to him what Budi hears, and what he should change.",
          code: {
            lang: "html",
            src: '<div class="big">Bicycle doctor</div>\n<img src="garage.jpg">\n<input placeholder="Phone number">',
          },
          points: [
            "The div is only text for a screen reader, so Budi can't find or jump to it: it has to be an h1",
            "Without alt Budi hears nothing useful about the photo, or the name of the file: it needs alt with what it shows (or an empty alt when it's only decoration)",
            "A placeholder disappears once you type and isn't a real label, even though Budi may hear it: the field needs a label with for and id",
          ],
          sample:
            "Budi can't see that the letters are big. He hears Bicycle doctor as ordinary text and never lands on it when he jumps between headings, so make it an h1. At the photo his phone says something like garage.jpg. Give it an alt that says how to recognize the garage. He may hear the words in the phone field, but they're gone once somebody types, so nobody can check what it was for. Give it a label that belongs to it, with for and id. It'll look the same, and it'll work for everyone.",
        },
      ],
    },
  ],
})
