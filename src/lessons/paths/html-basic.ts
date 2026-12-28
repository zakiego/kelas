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
  goal: "build a small page that people can use on a phone, with bigger text and with a screen reader",
  lessons: [
    {
      slug: "tree",
      title: "Build a page from elements",
      summary: "Use tags to say what each piece of text is",
      blocks: [
        {
          kind: "read",
          title: "Tags say what each piece of text is",
          body: "A web page is a text file written in HTML, a language that tells the browser what each piece of text is. You do that with tags. A tag is a name between `<` and `>`. One tag goes where the text starts, and one where it ends. The closing tag has a `/` before the name.\n\nThe two tags and everything between them are called an element. The name says what kind it is. `h1` is the main heading of the page, and `p` is a paragraph, an ordinary piece of text.\n\nThe code below has two elements. The browser shows `Sari's cakes` as a big heading, and `Fresh every morning` as normal text below it. The tags themselves don't show up on the page.",
          code: {
            lang: "html",
            src: "<h1>Sari's cakes</h1>\n<p>Fresh every morning</p>",
          },
        },
        {
          kind: "write",
          title: "Give the page a heading",
          prompt:
            "Pak Tarno makes kites, and this is his page. It's still empty. Give it a main heading that says `Kites by Pak Tarno`. While you type, you see the page, and below it the words a screen reader says. A screen reader is a program that reads a page aloud, for example for people who can't see it",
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
                say: "It's a heading, but not the main heading of the page. Look at the level the screen reader says: it isn't 1",
                ok: (page) =>
                  page.level(page.role("heading", /kites/i)[0]) === 1,
              },
            ],
          },
          hints: [
            "Without tags, the browser doesn't know that this text is a heading. What goes before the text, and what goes after it?",
            "Look at the code in the reading step. Which tags are around the name of the cake shop?",
            "Start with <h1>, then type the name. End with the same tag, but with a slash before h1",
          ],
        },
        {
          kind: "read",
          title: "Elements can contain other elements",
          body: "An element can have other elements inside it. A list is a `ul`, and each thing on the list is an `li` inside that `ul`. In the code below, the second `li` contains a `strong`, which marks words as important. Browsers show those in bold.\n\nThe element you open last is closed first. `strong` is opened inside the `li`, so `</strong>` comes before `</li>`.\n\nBecause elements sit inside each other, people call a page a tree. It starts with one element, `body`, and the others branch off from it. In the drawing, the big bamboo pole is the `body`. Everything that hangs from a pole is inside that element, so it moves along when the pole moves.",
          figure: "mobile",
          code: {
            lang: "html",
            src: "<ul>\n  <li>Lemon cake</li>\n  <li>Plum pie, <strong>sold out</strong></li>\n</ul>",
          },
        },
        {
          kind: "write",
          title: "Add a list of kites",
          prompt:
            "Pak Tarno sells three kites: `Red diamond`, `Fish` and `Dragon`. Put them in a list below the heading, in which each kite is a separate item. A screen reader should say that the list has 3 items",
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
                say: "The list should have three items, one for each kite. Look at how many items the screen reader says",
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
            "You need two kinds of elements: one for the whole list, and one for each kite on it",
            "Look at the list of cakes. Which element is there once for every cake, and which one is around all of them?",
            "Open a ul, write three li elements with one name in each, and close the ul",
          ],
        },
        {
          kind: "write",
          title: "Mark the important words",
          prompt:
            "Add a paragraph below the list that says `Every kite is made by hand`. The words `by hand` are the most important ones, so mark only those two as important",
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
                say: "The words by hand aren't marked as important yet, or other words are marked too",
                ok: (page) =>
                  page
                    .all("p strong, p em")
                    .some((s) => /^by hand\.?$/i.test(page.text(s))),
              },
            ],
          },
          hints: [
            "You need two elements, and one of them is inside the other, in the middle of the sentence",
            "In the reading step, the words sold out are marked as important inside a list item. This time they're inside a paragraph",
            "Open a p and type the first words. Open strong before the last two words, and after them close strong first and then p",
          ],
        },
        {
          kind: "quiz",
          title: "A page without an error message",
          question:
            "Somebody wrote this line. The page looks fine, and there's no error message anywhere. What would you do?",
          code: {
            lang: "html",
            src: "<p>Open on <strong>Sunday</p></strong>",
          },
          options: [
            "Leave it, because the browser shows an error when HTML is wrong",
            "Move `</strong>` so it comes before `</p>`",
            "Move both `strong` tags outside the paragraph",
          ],
          answer: 1,
          why: "`strong` was opened inside the `p`, so it has to be closed before the `p` is. The browser doesn't show an error when HTML is wrong. It guesses what you meant, and when it guesses wrong, the text after this line can turn bold too",
        },
      ],
    },
    {
      slug: "headings",
      title: "Headings and their levels",
      summary: "Divide a page into parts that people can jump to",
      blocks: [
        {
          kind: "read",
          title: "Headings divide a page into parts",
          body: "When a page has several parts, each part gets a heading. The number in the tag is the level. `h1` is the heading of the whole page, `h2` is the heading of a part, and `h3` is the heading of a smaller part inside that one. The levels go on to `h6`.\n\nHeadings help people find things. You see them when you scroll. Someone with a screen reader can jump from one heading to the next with a key. That only works with heading tags, because big text without one is read as ordinary text.\n\nIn the drawing, each stall is a part of a page, and the sign above it is the heading. Budi is blind, and his phone reads the signs to him.",
          figure: "market",
        },
        {
          kind: "write",
          title: "Add a part with opening hours",
          prompt:
            "The page has one part, about the kites. Add a second part below it, on the same level, with the heading `Opening hours`. Under that heading comes a paragraph: `Every Sunday from 9 to 4`",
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
                say: "Opening hours should be a part of the page, just like Kites. Now their levels aren't the same",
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
            "You need two elements, one below the other. Only the first one is a heading",
            "The new part is as important as the part about the kites. Which level does that heading have?",
            "Write an h2 with Opening hours in it, and below it a p with the times",
          ],
        },
        {
          kind: "quiz",
          title: "Changing h2 to h4 for smaller text",
          question:
            "The page has an `h1`, and below it the parts have `h2` headings. Pak Tarno thinks their text is too big, so he changes every `h2` to `h4`. What happens for someone with a screen reader?",
          options: [
            "Nothing changes, because the text only gets smaller",
            "The screen reader reads those headings more quietly",
            "It sounds as if parts are missing, because level 4 comes right after level 1",
          ],
          answer: 2,
          why: "The number says where a part belongs, and has nothing to do with how big the text should be. After level 1 they hear level 4, so they may start looking for levels 2 and 3. The size of text is set with CSS, which comes later in this level",
        },
        {
          kind: "write",
          title: "Add a smaller part inside a part",
          prompt:
            "Pak Tarno wants to add something about rain to his opening hours. Add a heading `When it rains` that belongs inside the part `Opening hours`. Below it comes a paragraph: `Closed, because paper gets wet`",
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
                say: "When it rains should belong inside Opening hours. Now it sounds like a new part of the page, or like a level is missing",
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
            "Which part does the new heading belong to, and what's the level of that part?",
            "Opening hours has level 2. A smaller part inside it is one level deeper",
            "Write an h3 with When it rains in it, and below it a p with the reason",
          ],
        },
        {
          kind: "sort",
          title: "Which texts should be headings",
          question: "Which of these should be a heading?",
          groups: ["Heading", "Just text"],
          items: [
            {
              text: "Small gray text, Getting here, right above the bus times",
              group: 0,
              why: "The letters are small, but the text names what's below it. Someone looking for the bus wants to jump to it",
            },
            {
              text: "The price of a kite, in the biggest letters on the page",
              group: 1,
              why: "It's a fact about one kite. The big letters make it stand out, but there's no part of the page below it that it names",
            },
            {
              text: "The words What visitors say, above twelve short stories",
              group: 0,
              why: "The words name the twelve stories below them, so people can jump there or skip them all",
            },
            {
              text: "A bold sentence in the middle of a story: never fly near power lines",
              group: 1,
              why: "It's important, but it's one sentence in the story and doesn't start a new part. Mark it with strong",
            },
            {
              text: "Thank you for visiting, in curly letters at the very end",
              group: 1,
              why: "Nothing comes after it, so someone who jumps there finds nothing to read",
            },
            {
              text: "The name of each kite, above its photo, its size and its story",
              group: 0,
              why: "Each name starts a small part about one kite, and people want to jump to the kite they're looking for",
            },
          ],
          hint: "Is there something below the text that belongs to it, so that people would want to jump there?",
        },
      ],
    },
    {
      slug: "link-or-button",
      title: "Links and buttons",
      summary: "Pick the right element for something people can press",
      blocks: [
        {
          kind: "read",
          title: "A link goes somewhere, a button does something",
          body: "A link takes people to another place, usually another page. It's an `a` element, and `href` holds the address. `href` is an attribute: extra information in the opening tag, written as a name, `=` and a value in quotes. A `button` element does something on the page itself, like opening a menu.\n\nIn most browsers you can reach both with the Tab key and press them with Enter. A screen reader also says that it's a link or a button.\n\nThe drawing shows why you need the real element. One kite is a `button`. The other is a `div`, an element without a meaning, painted to look the same. The bamboo on the back stands for everything the browser adds to a real button.",
          figure: "twins",
          code: {
            lang: "html",
            src: '<a href="/cakes">See all cakes</a>\n<button>Light the candles</button>',
          },
        },
        {
          kind: "write",
          title: "Link to the page with the map",
          prompt:
            "There's a map on the page `/map`. Add something that takes people to that page. A screen reader can show a list of all links on a page, without the text around them. So choose words that say where this link goes, even when you read only those words",
          lang: "html",
          before: HOURS,
          solution: '<a href="/map">Map to the workshop</a>',
          look: {
            checks: [
              {
                say: "There's nothing on the page yet that takes people to another page. A screen reader should say link",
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
                say: "Someone who only sees a list of links can't tell from these words where this one goes",
                ok: (page) =>
                  !/^(?:(?:click|press|tap|go|see|look|read|open|learn|find|out|to|for|me|on|here|there|this|it|more|details|info|link|page|button)[\s.!,]*)+$/i.test(
                    page.name(page.role("link")[0])
                  ),
              },
              {
                say: "There's a button inside the link now. It can only be one of the two",
                ok: (page) =>
                  page.all("button, a, input", page.role("link")[0]).length ===
                  0,
              },
            ],
          },
          hints: [
            "It takes people to another page. Is that what a link does, or a button?",
            "The link to the cakes has two parts: the address in the opening tag, and the words between the two tags",
            "Write an a element with href set to /map, and words like Map to the workshop between its tags",
          ],
        },
        {
          kind: "write",
          title: "Play the sound of the wind",
          prompt:
            "On the page about the Dragon, people should be able to hear how the kite sounds in the wind. Add something they can press that says `Hear the wind`. The sound plays on this page, so it doesn't take them anywhere else. You only make the element, the sound itself isn't part of this exercise",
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
                say: "A screen reader calls it a link, and a link takes people somewhere else. This one stays on the page",
                ok: (page) => page.role("link").length === 0,
              },
              {
                say: "The words are there, but nothing says that you can press them, and the Tab key skips them",
                ok: (page) =>
                  page
                    .role("button", /hear the wind/i)
                    .some((b) => b.tabIndex >= 0 && !b.matches(":disabled")),
              },
            ],
          },
          hints: [
            "Does it take people to another place, or does it do something on this page?",
            "In the reading step, one of the two elements lights the candles. This is the same kind",
            "Write a button element with only the words Hear the wind in it",
          ],
        },
        {
          kind: "quiz",
          title: "A div that works like a button",
          question:
            "A `div` is an element without a meaning. Somebody made one look like a button. `onclick` runs some code when you click it, so with a mouse it works. What's wrong with it?",
          code: {
            lang: "html",
            src: '<div onclick="order()">Order</div>',
          },
          options: [
            "The Tab key skips it, and a screen reader doesn't say it's a button",
            "Nothing, because everything you can click is a button",
            "The browser stops accepting clicks on a `div` after a while",
          ],
          answer: 0,
          why: "Without a mouse you can't get to it, because Tab only stops at elements that are made to be used, like links, buttons and fields. A screen reader only says Order, so nobody hears that it can be pressed. A `button` element does both by itself, and Enter and the space bar press it",
        },
        {
          kind: "sort",
          title: "Which should be a link and which a button",
          question:
            "People can press all of these. Which element fits each one?",
          groups: ["Link", "Button"],
          items: [
            {
              text: "Photos of last year's festival, on a page of their own",
              group: 0,
              why: "The photos have an address of their own, so you could send it to a friend",
            },
            {
              text: "Show the password I'm typing",
              group: 1,
              why: "You stay on the same page, and only the field changes",
            },
            {
              text: "Put this kite in the basket",
              group: 1,
              why: "You stay on the page and the basket changes. Opening this in a new tab would make no sense",
            },
            {
              text: "Skip to the prices, further down this page",
              group: 0,
              why: "It takes you to another place. That place is on the same page, but it still has an address",
            },
            {
              text: "A colorful block that says Kites and opens the kites page",
              group: 0,
              why: "It takes you to another address. It doesn't matter that it looks like a colorful block",
            },
            {
              text: "Three lines in the corner that open the menu",
              group: 1,
              why: "You stay on the page, and the menu opens and closes there",
            },
          ],
          hint: "Would it make sense to open it in a new tab, or to send it to a friend?",
        },
        {
          kind: "essay",
          title: "Explain the problem to a teammate",
          question:
            "A teammate built every button on the order page as a `div` that you can click. They say it looks exactly like the design, they tested it, and it works. Explain which people can't use it and why, and what you'd change.",
          points: [
            "People who use a keyboard instead of a mouse can't reach a div: the Tab key skips it and Enter does nothing",
            "People who use a screen reader only hear the text, not that it's a button they can press",
            "Use a real button element (or a link when it goes somewhere), because it does all of that by itself and can look the same",
          ],
          sample:
            "It works for people who use a mouse and can see the page. But try it with only the keyboard: Tab skips every one of those divs, so somebody who can't use a mouse can't order. With a screen reader you hear Order, but not that it's a button, so you don't know you can press it. Change the divs to button elements. Then Tab, Enter and the word button work by themselves, and with CSS they can look exactly like the design.",
        },
      ],
    },
    {
      slug: "pictures",
      title: "Describe a picture in words",
      summary: "Write a text for people who can't see the picture",
      blocks: [
        {
          kind: "read",
          title: "The alt text says what's in a picture",
          body: "An `img` element puts a picture on the page. Nothing goes inside it, so it has no closing tag. `src` is the name of the picture file, and `alt` is a text that says what's in the picture.\n\nA screen reader reads the `alt` aloud. Browsers also show it when the file can't be loaded, for example on a bad connection. In both cases people still learn what the picture shows.\n\nWrite what matters about the picture in one sentence, as if you describe it to a friend on the phone. In the code below that's `Lemon cake with one slice missing`. You don't have to add that it's a photo, because a screen reader already says it's an image.",
          code: {
            lang: "html",
            src: '<img src="lemon.jpg" alt="Lemon cake with one slice missing">',
          },
        },
        {
          kind: "write",
          title: "Add a photo of the Dragon",
          prompt:
            "The file `dragon-kite.jpg` is a photo of a kite with the red head of a dragon, and a tail of green and yellow circles. Show the photo below the heading, and describe it for someone who can't see it",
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
                say: "A screen reader doesn't say yet what's in the photo, so someone who can't see it doesn't know",
                ok: (page) => page.role("image", /\w{3,}/).length > 0,
              },
              {
                say: "The description is only the name of the file, and that doesn't tell what's in the photo",
                ok: (page) =>
                  !/\.(?:jpe?g|png|svg)|_|^dragon-kite$/i.test(
                    page.name(page.role("image")[0])
                  ),
              },
              {
                say: "The heading already says Dragon. Someone who can't see the photo still doesn't know what this kite looks like",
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
            "The element needs two attributes: one for the name of the file, and one for the description",
            "Look at the photo of the lemon cake. What would you tell a friend on the phone about this kite?",
            "Write an img with src set to dragon-kite.jpg. In alt, describe the head, the tail and their colors",
          ],
        },
        {
          kind: "read",
          title: "Pictures that need no description",
          body: "Some pictures don't tell people anything new. They only decorate the page, or they repeat what the words next to them already say. Describing those costs time for someone who listens, and they learn nothing from it.\n\nFor such a picture, write an empty `alt`: two quotes with nothing between them. A screen reader then skips the picture. In the code below, `crumbs.svg` is a line of crumbs that's only there to look nice.\n\nAn empty `alt` isn't the same as no `alt`. When you leave the attribute out, a screen reader can't know if the picture matters. Many of them then read the name of the file, so people hear something like crumbs dot svg.",
          code: {
            lang: "html",
            src: '<img src="crumbs.svg" alt="">',
          },
        },
        {
          kind: "write",
          title: "Add a line of clouds as decoration",
          prompt:
            "Put the drawing `wave.svg`, a line of clouds, between the paragraph and the heading. It's only decoration, so it should be visible on the page, but a screen reader should skip it",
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
                say: "Between the paragraph and the heading, a screen reader still says something about the clouds",
                ok: (page) => page.role("image").length === 0,
              },
            ],
          },
          hints: [
            "The picture has to be on the page, and the screen reader should say nothing about it. Which attribute decides what it says?",
            "The crumbs in the last reading step are skipped too. How is their alt written?",
            "Write an img with src set to wave.svg, and an alt with nothing between the quotes",
          ],
        },
        {
          kind: "sort",
          title: "Which pictures need a description",
          question: "What should go in the `alt` of each picture?",
          groups: ["A description", "Nothing"],
          items: [
            {
              text: "The photo of the one kite you can order on this page",
              group: 0,
              why: "People decide by its looks if they want to order it, so someone who can't see it needs to know them too",
            },
            {
              text: "A curly line under every heading, the same on every page",
              group: 1,
              why: "It's only decoration. Someone who listens would hear about it at every heading and learn no more",
            },
            {
              text: "A drawn map with the way from the station",
              group: 0,
              why: "The map says which street to take and where to turn. Someone who can't see it needs to know that too",
            },
            {
              text: "A small telephone icon, right before the text Call us",
              group: 1,
              why: "The text already says it. If the icon said it too, people would hear the same thing twice",
            },
            {
              text: "A telephone icon without any text, that you press to call",
              group: 0,
              why: "There's no text next to it, so without words in the alt nobody hears what this button is for",
            },
          ],
          hint: "Imagine that the picture is gone. Do people miss any information then?",
        },
      ],
    },
    {
      slug: "forms",
      title: "Forms with a label on every field",
      summary: "Make fields that people understand and can fill in quickly",
      blocks: [
        {
          kind: "read",
          title: "A label gives a field its name",
          body: "An `input` is a field people can type in. Like `img`, it has no closing tag. On its own it's only an empty box, and a screen reader says text field, so nobody knows what to type there.\n\nA `label` has the words that belong to a field. To connect them, give the field an `id`, a name you make up, without spaces. Then write the same name in the `for` of the label. In the code below that name is `town`.\n\nNow a screen reader says Your town when someone gets to the field. It also helps people who can see it: when they click or tap the words, the cursor goes into the field.",
          code: {
            lang: "html",
            src: '<label for="town">Your town</label>\n<input id="town">',
          },
        },
        {
          kind: "write",
          title: "Ask for a name",
          prompt:
            "On Sundays Pak Tarno teaches people to make a kite. To sign up, they type their name. Below the heading, add a field to type in, with the label `Your name`. The label has to stay visible, and clicking it has to put the cursor in the field",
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
                say: "The words Your name aren't on the page, or they disappear when somebody types in the field",
                ok: (page) => /your name/i.test(page.text()),
              },
              {
                say: "The words and the field aren't connected yet, so nothing happens when you click the words",
                ok: (page) =>
                  /^your name\s*[:*]?$/i.test(
                    page.label(page.role("textbox")[0])
                  ),
              },
              {
                say: "The id has a space in it, and an id has to be one word",
                ok: (page) => !/\s/.test(page.role("textbox")[0].id),
              },
            ],
          },
          hints: [
            "You need two elements that belong together: one for the words, and one to type in",
            "In the reading step, the word town is in two places. That connects the label and the field",
            "Write a label with for and an input with id, and use the same word in both. Your name goes between the label tags",
          ],
        },
        {
          kind: "quiz",
          title: "A placeholder without a label",
          question:
            "A `placeholder` is gray text that the browser shows inside an empty field. Somebody uses it for the name of the field and leaves out the label, because that saves a line. What goes wrong?",
          code: {
            lang: "html",
            src: '<input placeholder="Your name">',
          },
          options: [
            "Nothing, because a placeholder is a label inside the field",
            "The browser sends Your name when people leave the field empty",
            "The words disappear once people type, so they can't check what the field is for",
          ],
          answer: 2,
          why: "When a long form is filled in, every field has an answer and none of them says what the question was. The gray text is often hard to read too, and some people think the field is already filled in. You can use a placeholder for an example, together with a real label. It's never sent as an answer",
        },
        {
          kind: "read",
          title: "Tell the browser what goes in a field",
          body: 'Some attributes of `input` make a field easier to fill in. With `type="tel"` a phone shows number keys, and with `type="email"` a keyboard with an @. `autocomplete` says which information belongs here, so the browser can offer what it saved before.\n\nFields that are sent together go inside a `form`. When someone presses the button, the browser sends each answer with the `name` of its field. An answer without a `name` isn\'t sent.\n\nThat\'s why `tel` is in the field below four times: `id` connects the label, `name` goes along with the answer, `type` picks the keyboard, and `autocomplete` tells the browser what it can fill in.',
          code: {
            lang: "html",
            src: '<form>\n  <label for="tel">Phone</label>\n  <input id="tel" name="tel" type="tel" autocomplete="tel">\n  <button>Send</button>\n</form>',
          },
        },
        {
          kind: "write",
          title: "Ask for an email address",
          prompt:
            "Pak Tarno answers by email. Add a field below the name, with the label `Email`. On a phone it should show a keyboard with an @, the browser should be able to fill it in, and the address has to be sent when someone presses `Sign up`",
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
                say: "The word Email isn't on the page, or it disappears when somebody types in the field",
                ok: (page) => /e-?mail/i.test(page.text()),
              },
              {
                say: "The word Email and the new field aren't connected yet, so nothing happens when you click the word",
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
                say: "The browser can't fill in the address, because the field doesn't say what it wants",
                ok: (page) =>
                  /\bemail$/i.test(
                    page.role("textbox")[1].getAttribute("autocomplete") ?? ""
                  ),
              },
              {
                say: "The address isn't sent along with the form, because this field has no name to send it with",
                ok: (page) => !!page.role("textbox")[1].getAttribute("name"),
              },
              {
                say: "The label Your name belongs to the wrong field now. Two fields can't have the same id",
                ok: (page) =>
                  /^your name$/i.test(page.label(page.role("textbox")[0])),
              },
            ],
          },
          hints: [
            "You need a label and a field again. The field also has attributes for the keyboard, for filling in and for sending",
            "The phone field in the last reading step has four attributes. Which ones do you need here, with another value?",
            "Give the input an id, name, type and autocomplete, all with the value email. Point the for of the label to that id",
          ],
        },
        {
          kind: "write",
          title: "Add a checkbox",
          prompt:
            "Pak Tarno wants to know if people bring a child. Add a box they can tick, with the label `I'm bringing a child`. Such a box is an `input` with `type=\"checkbox\"`. Give it the `name` `child`, so the answer is sent. You can put the field and its words together inside one label. Then they're connected without `for` and `id`",
          lang: "html",
          before:
            '<form>\n<label for="name">Your name</label>\n<input id="name" name="name" autocomplete="name">',
          after: "<button>Sign up</button>\n</form>",
          solution:
            '<label><input type="checkbox" name="child"> I\'m bringing a child</label>',
          look: {
            checks: [
              {
                say: "There's no box to tick on the page yet",
                ok: (page) => page.role("checkbox").length === 1,
              },
              {
                say: "The box and the words I'm bringing a child aren't connected yet, so nothing happens when you click the words",
                ok: (page) =>
                  /bringing a child/i.test(
                    page.label(page.role("checkbox")[0])
                  ),
              },
            ],
          },
          hints: [
            "The box is an input too, but with another type than the fields above it",
            "One label goes around everything that belongs together. Which two things are that here?",
            "Open a label. Put an input of the type checkbox in it, then the words, and close the label",
          ],
        },
      ],
    },
    {
      slug: "areas",
      title: "The four main areas of a page",
      summary: "Let people skip the menu and go straight to the content",
      blocks: [
        {
          kind: "read",
          title: "HTML has an element for each area",
          body: "Most pages have the same four areas, and HTML has an element for each. `header` is the top, with the name of the site. `nav` has the links to other pages. `main` has what people came for, so there's only one on a page. `footer` is the bottom, with things like an address.\n\nThese elements don't change how the page looks. They tell a screen reader where each area starts, so people can jump straight to the one they want.\n\nThe page in the code is about a lemon cake, so its heading is inside `main`. The name of the shop, the menu and the address are the same on every page, so they're in the other three areas.",
          code: {
            lang: "html",
            src: '<header>Sari\'s cakes</header>\n<nav><a href="/cakes">All cakes</a></nav>\n<main>\n  <h1>Lemon cake</h1>\n</main>\n<footer>14 Mill Street</footer>',
          },
        },
        {
          kind: "write",
          title: "Add a menu",
          prompt:
            "The site has more pages now. Below the header, add the area for links to other pages, with two links in it: `Kites` goes to `/kites`, and `Workshop` goes to `/workshop`",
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
                say: "One of the links goes to the wrong address. Kites should go to /kites, and Workshop to /workshop",
                ok: (page) =>
                  /^(?:\.?\/)?kites\/?$/.test(
                    page.href(page.role("link", /^kites$/i)[0])
                  ) &&
                  /^(?:\.?\/)?workshop\/?$/.test(
                    page.href(page.role("link", /^workshop$/i)[0])
                  ),
              },
              {
                say: "The links aren't both inside the area for links to other pages, so a screen reader doesn't call them navigation",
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
            "You need one element around both links. It tells a screen reader what these links are for",
            "Look at the four areas in the reading step. Which one is made for links to other pages?",
            "Open a nav, write two a elements that each have an href, and close the nav",
          ],
        },
        {
          kind: "quiz",
          title: "Four divs become four areas",
          question:
            "In an old version of the page, all four areas were a `div`, the element without a meaning. You change them to `header`, `nav`, `main` and `footer`. The page looks exactly the same. Did it help anyone?",
          options: [
            "No, because nothing changed on the screen",
            "Yes, people with a screen reader can now jump straight to the area they want",
            "Yes, for everyone, because browsers show these elements faster than a `div`",
          ],
          answer: 1,
          why: "A `div` tells a screen reader nothing. So on every page, people first had to listen to the menu, or look for a way around it. Now the screen reader knows where `main` starts and can go there at once. The page doesn't get faster, because the browser does the same work for a `div`",
        },
        {
          kind: "write",
          title: "Put the content in the right area",
          prompt:
            "This page is about one kite, the Dragon, but the information about it is still missing. Between the menu and the footer, add the area for what people came for. In it come the main heading of the page, `Dragon`, and a paragraph: `Two meters long, and it hums`",
          lang: "html",
          before:
            '<header>Kites by Pak Tarno</header>\n<nav>\n  <a href="/kites">Kites</a>\n  <a href="/workshop">Workshop</a>\n</nav>',
          after: "<footer>Closed when it rains</footer>",
          solution:
            "<main>\n  <h1>Dragon</h1>\n  <p>Two meters long, and it hums</p>\n</main>",
          look: {
            checks: [
              {
                say: "The page has no main part yet that people can jump to",
                ok: (page) => page.role("main").length === 1,
              },
              {
                say: "In the main part there's no heading called Dragon",
                ok: (page) =>
                  page.role("heading", /^dragon$/i, page.role("main")[0])
                    .length === 1,
              },
              {
                say: "Dragon should be the main heading of the page. Look at the level the screen reader says: it isn't 1",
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
            "You need one area, and inside it two elements you've used before",
            "It's the area that a page has only one of. The heading in it is the heading of the whole page",
            "Open main, write an h1 and a p in it, and close main",
          ],
        },
        {
          kind: "sort",
          title: "Which area does it belong in",
          question: "In which area does each of these belong?",
          groups: ["header", "main", "footer"],
          items: [
            {
              text: "The logo and the search field, the same on every page",
              group: 0,
              why: "It's the first thing on the page, and it's the same on every page",
            },
            {
              text: "The rules for returning a kite, on the page about returning kites",
              group: 1,
              why: "People open this page to read these rules. On another page, a link to them would be enough",
            },
            {
              text: "The year, and a link to the privacy page, in small letters",
              group: 2,
              why: "It's the same small text on every page, and few people come for it, so it goes at the end",
            },
            {
              text: "Photos of all the kites you can buy, with their prices",
              group: 1,
              why: "These photos are the reason people open this page. Without them there's nothing left to visit",
            },
            {
              text: "The address and the phone number, below everything else on every page",
              group: 2,
              why: "It's useful, but it's the same on every page and comes after everything else",
            },
          ],
          hint: "Is it the same on every page? If it isn't, people came to this page for it. If it is, does it come first or last?",
        },
      ],
    },
    {
      slug: "whole-page",
      title: "A complete HTML file",
      summary: "Give the page a name, a language and the right size on a phone",
      blocks: [
        {
          kind: "read",
          title: "What's around the content of a page",
          body: 'Until now you only wrote the content of a page. A complete HTML file has a few lines around it. `<!doctype html>` tells the browser to use today\'s rules for HTML and CSS. After that, one `html` element contains everything, and its `lang` says in which language the page is written. `en` is English.\n\nInside `html` there are two parts. `head` has information about the page, and `body` has everything people see on the page itself.\n\nThe `head` below has two elements. `title` is the name of the page, which you see on the browser tab. `<meta charset="utf-8">` tells the browser how the letters are stored in the file, so that é and ñ are shown right too.',
          code: {
            lang: "html",
            src: '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>Sari\'s cakes</title>\n</head>\n<body>\n  <h1>Fresh every morning</h1>\n</body>\n</html>',
          },
        },
        {
          kind: "write",
          title: "Name the browser tab",
          prompt:
            "The tab above the page says index.html, the name of the file, because the page has no name yet. A screen reader often says that name first when a page opens. Name this page `Kites by Pak Tarno`",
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
                say: "The name is on the page itself twice now. It should be in the heading once, and the other one belongs on the tab",
                ok: (page) =>
                  page.text().match(/kites by pak tarno/gi)?.length === 1,
              },
            ],
          },
          hints: [
            "The name is information about the page. That's why you're typing inside the head here",
            "Look at the head of the cake shop. Which element has the name of the page in it?",
            "Write a title element, with the name between its two tags",
          ],
        },
        {
          kind: "write",
          title: "Make the page fit a phone",
          prompt:
            "On this phone the text is tiny. Without extra information, a phone lays the page out for a wide screen and then shrinks it. Add a `meta` element that tells it to use the width of the phone. Its `name` is `viewport`, and its `content` is `width=device-width`. Like the `meta` with `charset`, it has no closing tag",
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
                say: "The phone still shows a page for a wide screen and shrinks it",
                ok: (page) => page.fitsPhones,
              },
              {
                say: "The page fits now, but this line also stops some phones from zooming in. People who need bigger text can't read it then",
                ok: (page) => page.canZoom,
              },
            ],
          },
          hints: [
            "The task has all the words you need. You only have to put them in one element, in the right order",
            "The element has two attributes. You write them like the src and alt of an img: a name, =, and a value in quotes",
            'Start with <meta name="viewport", then add content with width=device-width as its value, and close the tag with >',
          ],
        },
        {
          kind: "quiz",
          title: "A page with the wrong language",
          question:
            'A page is written in Indonesian, but its `html` element says `lang="en"`. Who notices that?',
          options: [
            "Nobody, because the words on the page stay the same",
            "Everyone, because the browser refuses to show the page",
            "People with a screen reader, because an English voice reads the Indonesian words",
          ],
          answer: 2,
          why: "A screen reader uses `lang` to choose a voice. An English voice reads Indonesian words with English sounds, and then they're hard to understand. For other people the page looks almost normal, but the browser also uses `lang`, for example to decide if it offers a translation",
        },
        {
          kind: "write",
          title: "Add a sentence in another language",
          prompt:
            "The page is in English, but Pak Tarno greets people in Indonesian. Add a paragraph `Selamat datang` below the heading, and make sure a screen reader reads only that paragraph with an Indonesian voice. The code for Indonesian is `id`",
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
                say: "A screen reader still reads the greeting with an English voice",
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
                say: "The sentence in English is now read with an Indonesian voice too",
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
            "The html element sets the language of the whole page. An element inside it can have a language of its own",
            "Use the same attribute as on the html element, but put it on the new paragraph",
            "Write a p with lang set to id in its opening tag, and the greeting between the tags",
          ],
        },
      ],
    },
    {
      slug: "pick-and-paint",
      title: "Style elements with CSS",
      summary: "Choose elements with a selector and change how they look",
      blocks: [
        {
          kind: "read",
          title: "A CSS rule changes how elements look",
          body: "HTML says what each thing on the page is. How it looks is written in CSS, usually in a separate file. A `link` element in the `head` tells the browser which file that is.\n\nA CSS file has rules in it. A rule starts with a selector, which says which elements it's about. Between `{` and `}` you write what changes: a property, a colon, a value and a semicolon.\n\nIn the code below the selector is `p`, so the rule is about every paragraph. `color: navy` makes the text dark blue, and `text-align: center` puts it in the middle. The first line is a comment, a note for people. Browsers skip everything between `/*` and `*/`.",
          code: {
            lang: "css",
            src: '/* in the head: <link rel="stylesheet" href="style.css"> */\np {\n  color: navy;\n  text-align: center;\n}',
          },
        },
        {
          kind: "write",
          title: "Color the names of the kites",
          prompt:
            "The names of the kites are `h2` headings. Give all of them the `color` `darkred` with one rule. The other text on the page keeps its color",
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
                say: "Other text turned dark red too. Only the names of the kites should change",
                ok: (page) =>
                  page
                    .all("h1, p")
                    .every((h) => page.css(h, "color") !== "rgb(139, 0, 0)"),
              },
            ],
          },
          hints: [
            "A rule has two parts: first which elements it's about, and then what changes about them",
            "The rule in the reading step is about every p. Which element are the names of the kites?",
            "Write h2 and {, then color, a colon, darkred and a semicolon, and close the rule with }",
          ],
        },
        {
          kind: "read",
          title: "A class selects only some elements",
          body: "The selector `p` is about every paragraph. If only the prices should be green, you need another way to select them. Give those elements a `class` in the HTML. That's an attribute with a name you make up, and you can use the same class on many elements.\n\nIn CSS you write a dot before the name of a class. So `.price` selects every element with the class `price`, whatever its tag is. In the code below, the comment shows such an element, and the rule makes its text green.\n\nChoose a name that says what the element is, like `price`, and not how it looks, like `green`. If the prices turn blue later, the name still fits.",
          code: {
            lang: "css",
            src: '/* finds <p class="price">$12</p> */\n.price {\n  color: green;\n}',
          },
        },
        {
          kind: "write",
          title: "Style only the note",
          prompt:
            "The last paragraph on the page is a note, and it has the class `note`. Give only that paragraph italic text, with the property `font-style` and the value `italic`",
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
                say: "Other text turned italic too. Only the note should change",
                ok: (page) =>
                  page
                    .all("h1, h2, p:not(.note)")
                    .every((p) => page.css(p, "font-style") === "normal"),
              },
            ],
          },
          hints: [
            "The note is a p, but there are other p elements on the page. What does only the note have?",
            "In the HTML the note has a class. How do you write a class in CSS?",
            "Use .note as the selector, with the dot, and set font-style to italic in the rule",
          ],
        },
        {
          kind: "write",
          title: "Make the note easier to read",
          prompt:
            "The note is light gray on white, and in sunlight you can hardly read it. How much a text differs from its background is called contrast. It goes from 1 to 21, and small text needs at least 4.5. This note has 1.9. Its color `#bbb` is a gray between `#000`, which is black, and `#fff`, which is white.\n\nAdd a second rule that gives the note a gray with enough contrast. When two rules with the same selector set the same property, the last one counts",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: SHOP, folded: true }],
          before: ".note {\n  color: #bbb;\n}",
          solution: ".note {\n  color: #555;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The note still has the same light gray color",
                ok: (page) =>
                  page.css(page.one(".note"), "color") !== "rgb(187, 187, 187)",
              },
              {
                say: "The note is still too light to read easily. Its contrast is under 4.5",
                ok: (page) => page.contrast(page.one(".note")) >= 4.5,
              },
              {
                say: "Other text on the page got harder to read",
                ok: (page) =>
                  page.all("h1, h2, p").every((p) => page.contrast(p) >= 4.5),
              },
            ],
          },
          hints: [
            "The note is on a white background. Should its gray be closer to white or closer to black?",
            "Each character after the # goes from 0 to 9 and then from a to f. The lower it is, the darker the gray",
            "Write a rule for .note that sets color to a darker gray, for example #555",
          ],
        },
        {
          kind: "quiz",
          title: "Information that's only in a color",
          question:
            "The names of sold out kites are red, and the other names are black. Below the list it says that red means sold out. What would you change?",
          options: [
            "Write Sold out next to the name, which can still be red",
            "Use a brighter red, so nobody misses it",
            "Nothing, because the line below the list explains it",
          ],
          answer: 0,
          why: "About 1 in 12 men has trouble telling some colors apart, often red and green. A screen reader normally doesn't mention colors, and on a black and white print they're gone. The line below the list doesn't help those people, because they still can't tell which names are red. The words Sold out work for everyone",
        },
      ],
    },
    {
      slug: "sizes",
      title: "Text that people can make bigger",
      summary: "Use sizes that follow the setting in someone's browser",
      blocks: [
        {
          kind: "read",
          title: "rem follows the text size people chose",
          body: "Every browser has a setting for the size of text. People who can't read small text well make it bigger. If nobody changed it, normal text is `16px`. A `px`, or pixel, is a small fixed unit.\n\nCSS also has the unit `rem`. `1rem` is the text size that's set in the browser. So `2.5rem` is normally 2.5 × 16 = 40 pixels. For someone who set the text to 24, it's 2.5 × 24 = 60. A size in `px` ignores the setting and stays the same for everyone.\n\nIn the code below, `font-size` is the size of the text. The heading is two and a half times the normal size, and the note is a bit smaller than normal. Both follow the setting.",
          code: {
            lang: "css",
            src: "h1 {\n  font-size: 2.5rem;\n}\n.note {\n  font-size: 0.875rem;\n}",
          },
        },
        {
          kind: "write",
          title: "Paragraphs that stay small",
          prompt:
            "Press Bigger text above the page. The headings grow, but the paragraphs don't, because their `font-size` is a fixed number of pixels. Add a rule that makes all paragraphs a little bigger than the text size people chose, so they grow along with it",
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
                say: "The paragraphs are much bigger than normal text now. A little bigger is enough",
                ok: (page) =>
                  page.all("p").every((p) => page.px(p, "font-size") <= 24),
              },
              {
                text: 2,
                say: "For someone who made the text in their browser twice as big, the paragraphs are still too small",
                ok: (page) =>
                  page.all("p").every((p) => page.px(p, "font-size") > 32),
              },
            ],
          },
          hints: [
            "The paragraphs are set in px now. Which unit follows the setting of the browser?",
            "1rem is exactly the size people chose. Which number is a little bigger than that?",
            "Write a rule for p that sets font-size to about 1.125rem",
          ],
        },
        {
          kind: "quiz",
          title: "A designer who wants px everywhere",
          question:
            "A designer says: use `px` for all text. It's exact, and the page is the same for everybody. What do you answer?",
          options: [
            "That's right, because a `rem` is only an estimate and a `px` is exact",
            "That's the problem, because it's also the same for people who asked for bigger text",
            "That's right, because people who want bigger text can zoom",
          ],
          answer: 1,
          why: "A `rem` is exact too. It's calculated from the size people chose, for example 1.5 × 20 = 30 pixels. Zooming does work with `px`, but it makes everything bigger, also the pictures and the space between things. Someone who only set bigger text would get nothing",
        },
        {
          kind: "read",
          title: "Shorter lines with space between them",
          body: "A long line of text is hard to read. At the end of it, your eyes have to find the start of the next line, and with long lines they often land on the wrong one.\n\n`max-width` sets how wide an element can get. On a small screen it can still be narrower. The unit `ch` is the width of the character 0. Most letters are narrower than that, so about 75 of them fit in `60ch`.\n\n`line-height` sets how high each line is. `1.5` means one and a half times the size of the text. Because it's a number without a unit, the lines get higher when the text gets bigger. The code below sets both for an `article`, an element for a story or a news item.",
          code: {
            lang: "css",
            src: "article {\n  max-width: 60ch;\n  line-height: 1.5;\n}",
          },
        },
        {
          kind: "write",
          title: "Make the story easier to read",
          prompt:
            "On a laptop, the lines of this page run over the whole screen. Write a rule for `main`: it never gets wider than about `60ch`, and every line is 1.5 times as high as the text. Try the phone too, because nothing should stick out of the screen there",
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
                say: "On a laptop the lines are still too long, or they've become very short",
                ok: (page) =>
                  page.box(page.one("main")).width < 660 &&
                  page.box(page.one("main")).width > 330,
              },
              {
                say: "The lines are still too close together",
                ok: (page) =>
                  page.px(page.one("p"), "line-height") >=
                  page.px(page.one("p"), "font-size") * 1.5 - 0.5,
              },
              {
                text: 2,
                say: "With bigger text, the lines overlap each other",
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
            "You need two properties in one rule: one for how wide main can get, and one for how high the lines are",
            "On a phone main has to be able to get narrower. Which property in the last reading step allows that?",
            "Write a rule for main with max-width set to 60ch, and line-height set to 1.5 without a unit",
          ],
        },
      ],
    },
    {
      slug: "boxes",
      title: "Padding, border and margin",
      summary: "Put space inside an element or around it",
      blocks: [
        {
          kind: "read",
          title: "Every element is a box with space around it",
          body: "The browser draws every element as a box. You can set three things around what's in it. `padding` is the space between the content and the edge of the box. `border` is a line along that edge. `margin` is the space outside the box, between it and other elements.\n\nIf the box has a `background`, a color, the padding gets that color too. The margin doesn't, because it's outside the box.\n\nIn the drawing, a picture in its frame is one element. The yellow edge around the picture is the padding, the frame is the border, and the wall between two frames is the margin. In the code, `2px solid gray` is a gray line of 2 pixels without gaps.",
          figure: "wall",
          code: {
            lang: "css",
            src: ".photo {\n  padding: 1rem;\n  border: 2px solid gray;\n  margin: 2rem;\n}",
          },
        },
        {
          kind: "write",
          title: "Text that touches the edge of its card",
          prompt:
            "Every kite has a yellow card, and its text touches the edge. Give each card about `1rem` of space between the text and the edge, on all four sides. That space has to be yellow too",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: CARDS, folded: true }],
          before: ".card {\n  background: #fbe3a6;\n}",
          solution: ".card {\n  padding: 1rem;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The text still touches the edge of its card",
                ok: (page) =>
                  page.all(".card").every((c) => page.room(c).left >= 8),
              },
              {
                say: "There's space to the left and right of the text, but not above and below it",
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
            "Does the space belong inside the card, or outside it?",
            "The space should have the color of the card. Which of the two kinds of space gets the background color?",
            "Write a rule for .card that sets padding to 1rem",
          ],
        },
        {
          kind: "write",
          title: "Cards that touch each other",
          prompt:
            "The text has space now, but the cards touch, so they look like one big card. Put white space between them. The cards themselves have to keep their size",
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
                say: "There's space between the cards now, but so little that they still look like one",
                ok: (page) => {
                  const [a, b, c] = page.all(".card")
                  return page.gap(a, b) >= 5 && page.gap(b, c) >= 5
                },
              },
              {
                say: "The cards got bigger. The space should be outside them",
                ok: (page) =>
                  page.all(".card").every((c) => page.room(c).top < 22),
              },
            ],
          },
          hints: [
            "The space should be white, and the cards are yellow. So is it inside or outside the cards?",
            "In the drawing, this is the wall between two frames",
            "Write a rule for .card with a margin. With margin-bottom you only set the space below each card",
          ],
        },
        {
          kind: "quiz",
          title: "A margin on a button",
          question:
            "A button says Order, and the word touches the edge of the button. A teammate adds `margin: 1rem` to the button. What do you see?",
          options: [
            "There's space between the word and the edge of the button",
            "The button moves away from the elements around it, and the word still touches the edge",
            "Nothing changes, because a button can't have a margin",
          ],
          answer: 1,
          why: "Margin is outside the box, so it only makes space between the button and other elements. Space between the word and the edge is padding. That also makes the button itself bigger, so it's easier to hit with a thumb",
        },
        {
          kind: "write",
          title: "Center the page on a laptop",
          prompt:
            "On a laptop, `main` is at the left of the screen. Put it in the middle, with the same space on both sides. `margin-inline` sets the margin on the left and the right. If its value is `auto`, the browser divides the space that's left equally between the two sides",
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
                say: "The page isn't in the middle, because one side has more space than the other",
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
                say: "On a phone the page became too narrow",
                ok: (page) => page.box(page.one("main")).width > 270,
              },
            ],
          },
          hints: [
            "The space on the left and on the right has to be the same on every screen, wide or narrow",
            "A fixed margin is only right for one width. Which value lets the browser work it out?",
            "Write a rule for main that sets margin-inline to auto",
          ],
        },
      ],
    },
    {
      slug: "in-a-row",
      title: "Put elements in a row with flex",
      summary: "Make a menu, a header and buttons that also fit a phone",
      blocks: [
        {
          kind: "read",
          title: "Flex puts everything in a box in a row",
          body: "Headings, paragraphs and lists normally go below each other, because each of them takes up a whole line. To put elements next to each other, you add `display: flex` to the element around them.\n\nFlex works on the elements directly inside that box. If a `div` has three buttons in it, you set flex on the `div`, and the three buttons go in a row. Elements inside a button don't move.\n\nTwo more properties say where the space goes. `gap` is the space between the elements. `justify-content` says what happens with the space that's left in the row. In the code below that's `center`, so the buttons are in the middle, with `1rem` between them.",
          code: {
            lang: "css",
            src: ".buttons {\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n}",
          },
        },
        {
          kind: "write",
          title: "Put the links of a menu in a row",
          prompt:
            "The three links of the menu are below each other. Put them next to each other, with about `1rem` of space between them. The given rule only removes the dots in front of the links",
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
                say: "The links are in a row, but so close together that people press the wrong one with their thumb",
                ok: (page) => {
                  const [a, b, c] = page.role("link")
                  return page.gap(a, b) >= 10 && page.gap(b, c) >= 10
                },
              },
              {
                say: "The menu is wider than a phone now, so part of it is off the screen",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Do you set this on the links themselves, or on the element around them?",
            "Look at the HTML. Every link is inside an li. Which element has all three li elements directly inside it?",
            "Write a rule for .menu with display set to flex, and a gap of 1rem",
          ],
        },
        {
          kind: "quiz",
          title: "Three cards that don't move",
          question:
            "Three cards, each with the class `card`, are inside a `div` with the class `cards`. Somebody wants the cards in a row and writes this rule. The cards don't move. Why not?",
          code: {
            lang: "css",
            src: ".card {\n  display: flex;\n}",
          },
          options: [
            "Flex only works inside a `nav`",
            "Without a `gap`, elements don't go in a row",
            "The rule is for what's inside each card, and not for the box around the cards",
          ],
          answer: 2,
          why: "Flex puts the elements directly inside a box in a row. Here the box is a single card, so its own content goes in a row and the card stays where it is. The rule should be for `.cards`, because the three cards are directly inside that. `gap` only adds space, so the row works without it too",
        },
        {
          kind: "write",
          title: "A header with a name and a menu",
          prompt:
            "Put the name of the shop at the left of the header, and the menu at the right in the same row. For `justify-content`, the value `space-between` puts all the space that's left between the elements. The name has bigger letters than the menu, so line up the middle of both. For that there's `align-items`, which says how high the elements in a row are, and it can be `center` too",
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
                say: "The middle of the name and the middle of the menu aren't at the same height",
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
            "The name and the menu are directly inside one element. You set everything on that element",
            "You need three properties: one for the row, one for the space that's left, and one for the height",
            "Write a rule for .top with display flex, justify-content space-between and align-items center",
          ],
        },
        {
          kind: "write",
          title: "Six buttons that don't fit a phone",
          prompt:
            "People choose a color of paper with one of these six buttons. In the given code, `white-space: nowrap` keeps the words of one button on one line. On a laptop they fit in one row, but on a phone some are off the screen.\n\nMake the buttons that don't fit go to the next line. The property `flex-wrap` decides that. It's `nowrap` when you don't write it, and it can be `wrap`. Also put about `0.75rem` of space between the buttons, and between the lines. Try it with bigger text too",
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
                say: "On a laptop all six buttons fit in one row, but now they're on more than one line",
                ok: (page) => page.row(page.role("button")),
              },
              {
                say: "On a phone some buttons are off the screen, so people don't see those colors",
                ok: (page) =>
                  page.fits() &&
                  page
                    .role("button")
                    .every((b) => page.box(b).right <= page.width),
              },
              {
                say: "The buttons are too close together. They need about 0.75rem of space, also between two lines",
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
                say: "With bigger text, some buttons are off the screen again",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "The buttons are in a row already. You only have to say what happens when the row is full",
            "You need two properties: one that lets buttons go to the next line, and one for the space",
            "Write a rule for .colors with flex-wrap set to wrap, and a gap of 0.75rem",
          ],
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "A page for a bicycle repair shop",
      summary: "Build a small page that all of Nisa's customers can use",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "What Nisa needs",
          body: "Nisa repairs bicycles in a garage behind the station. She calls it Bicycle doctor. Her customers keep asking the same two things: what does a repair cost, and can you call me when it's done? She wants a small page that answers both.\n\nHer best customer is Budi. He's blind, and his phone reads pages aloud. Most of the others open the page on the street, on a small phone in the sun. Some of them have set their text bigger.\n\nIn this checkpoint you make the page with the prices, then the form where people leave their phone number, and then you style a card and two buttons.",
        },
        {
          kind: "write",
          title: "Make the page with the prices",
          prompt:
            "The page is still empty. Its main heading is `Bicycle doctor`. Below that comes a part with the heading `Prices`, and in it a list with two items: `Flat tire, $5` and `New brakes, $12`. Later there will be a menu above all this, and Budi wants to skip it. So put everything in the area his screen reader can jump to",
          lang: "html",
          solution:
            "<main>\n  <h1>Bicycle doctor</h1>\n  <h2>Prices</h2>\n  <ul>\n    <li>Flat tire, $5</li>\n    <li>New brakes, $12</li>\n  </ul>\n</main>",
          look: {
            checks: [
              {
                say: "Budi doesn't hear a main heading that says Bicycle doctor",
                ok: (page) =>
                  page.role("heading", /^bicycle doctor$/i).length === 1 &&
                  page.level(page.role("heading", /^bicycle doctor$/i)[0]) ===
                    1,
              },
              {
                say: "Budi jumps from heading to heading, but he doesn't find Prices as a part of the page",
                ok: (page) =>
                  page.role("heading", /^prices$/i).length === 1 &&
                  page.level(page.role("heading", /^prices$/i)[0]) === 2,
              },
              {
                say: "Budi doesn't hear a list with the two prices as its items",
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
                say: "Budi can't jump straight to the prices, because they aren't in the main part of the page",
                ok: (page) =>
                  page.role("main").length === 1 &&
                  page.role("heading", /^prices$/i, page.role("main")[0])
                    .length === 1 &&
                  page.role("list", undefined, page.role("main")[0]).length ===
                    1,
              },
              {
                say: "The order isn't right. First comes the name of the page, then Prices, and then the list",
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
            "You need an area around everything, two headings on different levels, and a list",
            "Read what the screen reader says. Do you hear the main part, the level of both headings and the number of items?",
            "Open main. Write an h1, an h2 and a ul with two li elements in it, and close main",
          ],
        },
        {
          kind: "write",
          title: "Ask for a phone number",
          prompt:
            "People leave their number, so Nisa can call them when the bicycle is ready. Inside the form, add a field with the label `Phone number`. On a phone it shows number keys, and the browser can fill it in. Below it comes a button that says `Call me`. When someone presses it, the number has to be sent",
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
                say: "This field is made for amounts, so the 0 at the start of a phone number can get lost",
                ok: (page) => page.role("spinbutton").length === 0,
              },
              {
                say: "There should be exactly one field to type in",
                ok: (page) => page.role("textbox").length === 1,
              },
              {
                say: "The field has no label Phone number that stays visible while people type",
                ok: (page) =>
                  /^phone number\s*[:*]?$/i.test(
                    page.label(page.role("textbox")[0])
                  ),
              },
              {
                say: "On a phone this field shows a keyboard with letters, and people only need numbers",
                ok: (page) =>
                  (page.role("textbox")[0] as HTMLInputElement).type ===
                    "tel" ||
                  /^(?:tel|numeric)$/.test(
                    page.role("textbox")[0].getAttribute("inputmode") ?? ""
                  ),
              },
              {
                say: "The browser can't fill in the number, because the field doesn't say what it wants",
                ok: (page) =>
                  /\btel(?:-national)?$/i.test(
                    page.role("textbox")[0].getAttribute("autocomplete") ?? ""
                  ),
              },
              {
                say: "The number isn't sent along with the form, because this field has no name to send it with",
                ok: (page) => !!page.role("textbox")[0].getAttribute("name"),
              },
              {
                say: "Budi can't find a button that says Call me, or he can't get to it",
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
            "You need three elements: one for the words, one to type in, and one to press",
            "The field needs attributes for the keyboard, for filling in and for sending. A phone number has a type of its own",
            "Write a label with for, an input with id, name, type tel and autocomplete tel, and then a button",
          ],
        },
        {
          kind: "write",
          title: "Style the card and the buttons",
          prompt:
            "The card's text is too light to read in the sun, and it touches the edge. Give it a contrast of at least 4.5, and space on all four sides. Its size has to follow the text size people chose. The two buttons should be next to each other when they fit, and below each other when they don't, with space between them. Nothing should stick out of a phone, also with bigger text",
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
                say: "The text on the card is still hard to read. Its contrast is under 4.5",
                ok: (page) => page.contrast(page.one(".card")) >= 4.5,
              },
              {
                say: "The text on the card still touches the edge",
                ok: (page) => {
                  const { left, top, bottom } = page.room(page.one(".card"))
                  return left >= 8 && top >= 8 && bottom >= 8
                },
              },
              {
                at: 800,
                say: "On a laptop there's room for the two buttons next to each other, but they aren't",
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
                say: "For someone who made the text in their browser twice as big, the text on the card stays small",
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
                say: "On a small phone with bigger text, the two buttons get squeezed. When they don't fit, one should go below the other",
                ok: (page) => page.column(page.role("button")),
              },
            ],
          },
          hints: [
            "You need two rules: one for the card, and one for the element around the two buttons",
            "The card needs another color, another unit for its text size, and space inside. The buttons need a row, and a way to go to the next line",
            "Give .card a dark color, a font-size in rem and padding. Give .buttons display flex, flex-wrap wrap and a gap",
          ],
        },
        {
          kind: "essay",
          title: "Explain what Budi hears",
          question:
            "Nisa's nephew made a version of the page too, and he says it looks exactly the same as yours. These are three lines from it. Explain to him what Budi hears at each line, and what he should change.",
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
            "Budi can't see that the first line has big letters. His phone reads Bicycle doctor as ordinary text, and he never gets there when he jumps between headings. Make it an h1. The photo has no alt, so his phone may read the name of the file, garage.jpg. Give it an alt that says what the photo shows. The words in the phone field may be read to him, but they disappear once somebody types, so nobody can check what the field was for. Give it a label, connected with for and id. The page can look the same, and then Budi can use it too.",
        },
      ],
    },
  ],
})
