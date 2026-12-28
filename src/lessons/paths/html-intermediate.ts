import { defineLevel } from "../types"

// Pak Tarno's site from Basic is a real shop now, and this level lays it out at any
// width. Checks run at a phone's width and a laptop's, and for somebody with big text.
const KITES = `<h1>Kites</h1>
<div class="kites">
  <article class="card">
    <img src="red-kite.jpg" alt="Red and yellow kite" width="320" height="240">
    <h2>Red diamond</h2>
  </article>
  <article class="card">
    <img src="fish-kite.jpg" alt="Orange kite with stripes" width="320" height="240">
    <h2>Fish</h2>
  </article>
  <article class="card">
    <img src="bird-kite.jpg" alt="Blue kite with wide wings" width="320" height="240">
    <h2>Bird</h2>
  </article>
  <article class="card">
    <img src="green-kite.jpg" alt="Green and white kite" width="320" height="240">
    <h2>Green diamond</h2>
  </article>
  <article class="card">
    <img src="dragon-kite.jpg" alt="Kite with a red dragon head" width="320" height="240">
    <h2>Dragon</h2>
  </article>
  <article class="card">
    <img src="tall-kite.jpg" alt="Purple kite, high in the sky" width="240" height="400">
    <h2>Purple rain</h2>
  </article>
</div>`

const SALE = `<div class="card">
  <h2>Fish</h2>
  <p class="price">$15</p>
</div>
<div class="card">
  <h2>Dragon</h2>
  <p class="price sale">$24</p>
</div>`

const BRAND = `<header class="top">
  <a href="/">Pak Tarno</a>
</header>
<div class="card">
  <h2>Fish</h2>
  <p class="price">$15</p>
  <button>Order Fish</button>
</div>
<div class="card sale">
  <h2>Dragon</h2>
  <p class="price">$24</p>
  <button>Order Dragon</button>
</div>`

const LONG = `<header class="top">
  <a href="/">Pak Tarno</a>
  <a href="#care">Care</a>
</header>
<main>
  <h1>Dragon</h1>
  <p>The dragon is two meters long. I make its head from red paper and its tail from twelve round pieces, and every piece has its own small frame of bamboo.</p>
  <p>It needs a good wind. On a quiet day it only looks at you from the grass. On a windy day two people have to hold the string.</p>
  <img src="dragon-kite.jpg" alt="Kite with a red dragon head">
  <p>My father made the first one in 1961, for the festival. It flew for four hours and came down in the river.</p>
  <h2 id="care">Taking care of it</h2>
  <p>Keep it dry, and hang it up. Paper that lies on the floor gets damp, and then it tears.</p>
  <p>A small hole is no problem. Put a round piece of paper on both sides, with a little glue, and wait a day.</p>
  <p>Never fly it near power lines, and never in a storm.</p>
  <p>If the bamboo breaks, bring it to me. I repair it while you drink a cup of tea.</p>
  <p>Questions? I'm in the workshop every Sunday from 9 to 4.</p>
</main>`

const PLANT = `<main>
  <article class="plant">
    <img src="monstera.jpg" alt="Monstera with big split leaves in a clay pot" width="1200" height="900">
    <div>
      <h1>Monstera</h1>
      <p>Likes a light corner without direct sun. Water it once a week.</p>
    </div>
  </article>
</main>`

export const htmlIntermediate = defineLevel({
  id: "intermediate",
  goal: "lay out a real page at any width, for anyone who opens it",
  needs: "HTML and CSS Basic",
  lessons: [
    {
      slug: "who-wins",
      title: "Who wins",
      summary: "Why a style sometimes does nothing, and what to do about it",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Two notes for one kite",
          body: "Two rules can want something else for the same element. Then the more exact selector wins. One class beats any number of tags, and two classes beat one. `.card .sale` has two: the space means a `.sale` somewhere in a `.card`. Only on a tie does the later rule win. The line that loses isn't an error. It's skipped without a word.",
          figure: "two-notes",
        },
        {
          kind: "quiz",
          title: "Green or black",
          question:
            'The page has `<p class="price">$12</p>`. What color is it?',
          code: {
            lang: "css",
            src: ".price {\n  color: green;\n}\np {\n  color: black;\n}",
          },
          options: [
            "Black, because the last rule always wins",
            "Green, because a class is more exact than a tag",
            "Neither, because the two rules cancel each other out",
          ],
          answer: 1,
          why: "Being later only helps when two selectors are equally exact. This is why moving a rule to the end of the file often changes nothing. An `id` is more exact still, so hardly anybody uses one for looks",
        },
        {
          kind: "write",
          title: "The sale nobody sees",
          prompt:
            "The dragon is on sale, so its price has to be `#b00020`, a dark red. The rule at the bottom of the given code tries, and nothing happens. Write one that works, without `!important`",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: SALE }],
          before:
            ".card .price {\n  color: #444;\n}\n.sale {\n  color: #b00020;\n}",
          solution: ".card .sale {\n  color: #b00020;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The price of the dragon is still gray. A more exact rule wins, or yours doesn't find the price",
                ok: (page) =>
                  page.css(page.one(".sale"), "color") !== "rgb(68, 68, 68)",
              },
              {
                say: "The color changed, but it isn't #b00020",
                ok: (page) =>
                  page.css(page.one(".sale"), "color") === "rgb(176, 0, 32)",
              },
              {
                say: "Now the fish looks like it's on sale too",
                ok: (page) =>
                  page
                    .all(".price:not(.sale)")
                    .every((p) => page.css(p, "color") === "rgb(68, 68, 68)"),
              },
              {
                swap: [
                  [
                    'class="price sale"',
                    'class="price sale" style="color: rgb(1, 2, 3)"',
                  ],
                ],
                say: "It works, but with !important. The next person who wants another color has to shout even louder",
                ok: (page) =>
                  page.css(page.one(".sale"), "color") === "rgb(1, 2, 3)",
              },
            ],
          },
          hints: [
            "Count the classes in the selector that wins now",
            "It has two classes, and the one for the sale has one. Make yours just as exact, and it wins because it comes later",
            "The selector .card .sale has two classes too. Or .price.sale, without a space: both classes on one element",
          ],
        },
        {
          kind: "sort",
          title: "Which one counts",
          question:
            "On each card are two rules about the same price, in this order. Which one wins?",
          groups: ["The top one", "The bottom one"],
          items: [
            {
              text: "`p`, and below it `.price`",
              group: 1,
              why: "A class is more exact than a tag. It would win from either place",
            },
            {
              text: "`.card .price`, and below it `.price`",
              group: 0,
              why: "Two classes against one. Coming later doesn't help",
            },
            {
              text: "`.price`, and below it another `.price`",
              group: 1,
              why: "Equally exact, so now the order in the file decides",
            },
            {
              text: "`.card .sale`, and below it `.card p`",
              group: 0,
              why: "Two classes against one class and a tag",
            },
            {
              text: "`main div p`, and below it `.sale`",
              group: 1,
              why: "Three tags sound like a lot, but one class beats any number of them",
            },
            {
              text: "`.card p`, and below it `.card p`",
              group: 1,
              why: "A tie, whatever they're made of. Then the order decides",
            },
          ],
          hint: "Count the classes first. Only on a tie count the tags, and only then look at the order",
        },
        {
          kind: "quiz",
          title: "The loudest rule",
          question:
            "A teammate adds `!important` to every rule that does nothing, and it always works. What happens in the long run?",
          options: [
            "The page gets slower with every important rule",
            "Nothing, because an important rule wins anyway",
            "The next rule needs it too, and nobody can tell anymore why something wins",
          ],
          answer: 2,
          why: "It beats every normal rule, so only another !important can beat it. It hides the question that would have helped: which selector wins now, and why?",
        },
      ],
    },
    {
      slug: "one-place",
      title: "A color with a name",
      summary: "Change the look of a whole site in one place",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Handed down",
          body: "Some properties are handed down. Set `color` or `font-family` on `body`, and everything in it has them. `padding` and `border` stay where you put them. A property you make up is handed down too. Its name starts with two dashes. Put it on `:root`, the trunk of the page, and use it anywhere with `var()`.",
          code: {
            lang: "css",
            src: ":root {\n  --leaf: darkgreen;\n}\nh2 {\n  color: var(--leaf);\n}",
          },
        },
        {
          kind: "write",
          title: "His own color",
          prompt:
            "The header, the prices and the buttons all use `var(--brand)`, and nobody ever said what that is. Pick a color for the whole page. The words on it are white, so it has to be dark enough",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: BRAND, folded: true }],
          before:
            ".top,\nbutton {\n  background: var(--brand);\n}\n.top a,\nbutton {\n  color: white;\n}\n.price {\n  color: var(--brand);\n}",
          solution: ":root {\n  --brand: #0b6b63;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The header has no color yet",
                ok: (page) =>
                  !/^rgba\(.*, 0\)$/.test(
                    page.css(page.one(".top"), "background-color")
                  ),
              },
              {
                say: "The header has your color, but the price or a button doesn't. It has to come from a place that's around all of them",
                ok: (page) => {
                  const brand = page.css(page.one(".top"), "background-color")
                  return (
                    page
                      .all("button")
                      .every(
                        (b) => page.css(b, "background-color") === brand
                      ) &&
                    page
                      .all(".price")
                      .every((p) => page.css(p, "color") === brand)
                  )
                },
              },
              {
                say: "White words on this color are hard to read. Their contrast is under 4.5",
                ok: (page) =>
                  [...page.all(".top a"), ...page.all("button")].every(
                    (el) => page.contrast(el) >= 4.5
                  ),
              },
            ],
          },
          hints: [
            "The name is used in three places. It needs a value in one place, above all of them",
            "In the reading step, --leaf gets its color at the very top of the page",
            "A rule for :root with --brand, a colon and a dark color",
          ],
        },
        {
          kind: "quiz",
          title: "What comes along",
          question:
            "A page has only headings and paragraphs. You give `body` two lines: `color: teal` and `border: 1px solid`. What do you see?",
          options: [
            "All text is teal, and only the page as a whole has a border",
            "All text is teal, and every element has a border",
            "Only text that's directly in body is teal, and the page has a border",
          ],
          answer: 0,
          why: "What's about text is handed down, or you'd have to repeat it for every element. What's about the box isn't, or a page would be full of frames",
        },
        {
          kind: "write",
          title: "Red for the sale",
          prompt:
            "The price and the button on the card with the class `sale` should be dark red. You need only one line in one rule, because both of them already ask for `--brand`",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: BRAND, folded: true }],
          before:
            ":root {\n  --brand: #0b6b63;\n}\n.top,\nbutton {\n  background: var(--brand);\n}\n.top a,\nbutton {\n  color: white;\n}\n.price {\n  color: var(--brand);\n}",
          solution: ".sale {\n  --brand: #b00020;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The button and the price on the sale card still have the color of the shop",
                ok: (page) =>
                  page.css(page.one(".sale button"), "background-color") !==
                    "rgb(11, 107, 99)" &&
                  page.css(page.one(".sale .price"), "color") !==
                    "rgb(11, 107, 99)",
              },
              {
                say: "The button and the price on the sale card should have the same color",
                ok: (page) =>
                  page.css(page.one(".sale button"), "background-color") ===
                  page.css(page.one(".sale .price"), "color"),
              },
              {
                say: "They changed, but this isn't red",
                ok: (page) => {
                  const [r, g, b] = (
                    page.behind(page.one(".sale button")).match(/\d+/g) ?? []
                  ).map(Number)
                  return r > 100 && r > g * 2 && r > b * 2
                },
              },
              {
                say: "The price can't be read on this background",
                ok: (page) => page.contrast(page.one(".sale .price")) >= 4.5,
              },
              {
                say: "The rest of the shop changed color too",
                ok: (page) =>
                  page.css(page.one(".top"), "background-color") ===
                    "rgb(11, 107, 99)" &&
                  page.css(page.one(".card:not(.sale) .price"), "color") ===
                    "rgb(11, 107, 99)",
              },
              {
                say: "White words on this red are hard to read. Their contrast is under 4.5",
                ok: (page) => page.contrast(page.one(".sale button")) >= 4.5,
              },
            ],
          },
          hints: [
            "Something that's handed down can be changed halfway",
            "Everything in the sale card takes --brand from the nearest element that sets it",
            "A rule for .sale with --brand and a dark red like #b00020",
          ],
        },
        {
          kind: "write",
          title: "The button that doesn't listen",
          prompt:
            "The text has a size and a font of its own, but the button doesn't follow, because browsers give buttons their own `font`. The value `inherit` means: take it from what's around you",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: "<main>\n  <h1>Fish</h1>\n  <p>Orange paper with white stripes</p>\n  <button>Order Fish</button>\n</main>",
            },
          ],
          before:
            "main {\n  font-family: Georgia, serif;\n  font-size: 1.25rem;\n}",
          solution: "button {\n  font: inherit;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The letters on the button are still smaller than the text above it",
                ok: (page) =>
                  page.px(page.one("button"), "font-size") >=
                  page.px(page.one("p"), "font-size") - 0.5,
              },
              {
                say: "The size is right, but the button still has its own font",
                ok: (page) =>
                  page.css(page.one("button"), "font-family") ===
                  page.css(page.one("p"), "font-family"),
              },
              {
                say: "The heading lost its size. Only the button should change",
                ok: (page) =>
                  page.px(page.one("h1"), "font-size") >
                  page.px(page.one("p"), "font-size") * 1.2,
              },
              {
                text: 2,
                say: "Somebody has their text twice as big, and the button stays small",
                ok: (page) =>
                  page.px(page.one("button"), "font-size") >=
                  page.px(page.one("p"), "font-size") - 0.5,
              },
            ],
          },
          hints: [
            "The text is handed down to everything, but the button got something else from the browser",
            "You don't have to repeat the size and the name of the font. One word says: the same as around me",
            "A rule for button with font set to inherit",
          ],
        },
      ],
    },
    {
      slug: "photos-that-fit",
      title: "Photos that fit",
      summary: "Let any photo behave, whatever size it was made in",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "As wide as it was made",
          body: "A photo shows as wide as it was made. One from a camera is wider than any phone, and pushes the whole page sideways. `max-width: 100%` says: never wider than the box you're in. The page also needs to know the shape before the photo arrives, or the text jumps down when it does. That's what `width` and `height` in the HTML are for.",
          code: {
            lang: "html",
            src: '<img src="lemon.jpg" alt="Lemon cake"\n  width="1200" height="900">',
          },
        },
        {
          kind: "write",
          title: "Straight from the camera",
          prompt:
            "This photo is 1600 wide, so people have to scroll sideways to see it all. Make every photo fit in its box, without squeezing it. Its height is in the HTML too, and with `height: auto` it follows the width",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<h1>Red diamond</h1>\n<img src="red-kite-large.jpg" alt="Red and yellow kite in a blue sky" width="1600" height="1200">\n<p>It flies in the softest wind</p>',
            },
          ],
          solution: "img {\n  max-width: 100%;\n  height: auto;\n}",
          look: {
            quiet: true,
            widths: [320, 800],
            checks: [
              {
                say: "The photo still sticks out of the page",
                ok: (page) =>
                  page.fits() && page.box(page.one("img")).width > 100,
              },
              {
                at: 800,
                say: "On a laptop there's room for a much bigger photo. A fixed width is only right on one screen",
                ok: (page) =>
                  page.box(page.one("img")).width > page.width * 0.8,
              },
              {
                say: "It fits, but the kite is squeezed. The height didn't follow the width",
                ok: (page) => {
                  const { width, height } = page.box(page.one("img"))
                  return Math.abs(width / height - 4 / 3) < 0.05
                },
              },
            ],
          },
          hints: [
            "There are two problems: how wide it may get, and what the height does then",
            "The width has a property that means never wider than. The height has to follow by itself",
            "A rule for img with max-width 100% and height auto",
          ],
        },
        {
          kind: "quiz",
          title: "Wider than all of it",
          question:
            "This box should be exactly as wide as its page. On a phone it sticks out a little on the right. Why?",
          code: {
            lang: "css",
            src: ".story {\n  width: 100%;\n  padding: 1rem;\n}",
          },
          options: [
            "100% is the width of the screen, not of the page",
            "The width is only for what's inside, and the padding comes on top",
            "Padding pushes the page itself to the right",
          ],
          answer: 1,
          why: "With `box-sizing: border-box`, the width is the whole box, padding and border too. Most sites give it to everything, with `* { box-sizing: border-box; }` on top of the file. The star means every element",
        },
        {
          kind: "read",
          title: "One shape for all",
          body: "Not every photo has the same shape, and next to each other that looks messy. `aspect-ratio` gives a box a shape, like `4 / 3`. It needs `height: auto`, or the height in the HTML wins. A photo gets squeezed into it, unless you add `object-fit: cover`. Then it fills the box, and what sticks out is cut off.",
          code: {
            lang: "css",
            src: ".portrait {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 1;\n  object-fit: cover;\n}",
          },
        },
        {
          kind: "write",
          title: "One of them is tall",
          prompt:
            "Two photos, and one was made with the phone held upright. Give both the shape `4 / 3`, as wide as their card, without squeezing a kite",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<div class="card">\n  <img src="fish-kite.jpg" alt="Orange kite with stripes" width="320" height="240">\n  <h2>Fish</h2>\n</div>\n<div class="card">\n  <img src="tall-kite.jpg" alt="Purple kite, high in the sky" width="240" height="400">\n  <h2>Purple rain</h2>\n</div>',
              folded: true,
            },
          ],
          before: ".card {\n  width: 15rem;\n}",
          solution:
            "img {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "Not every photo is as wide as its card",
                ok: (page) =>
                  page
                    .all("img")
                    .every(
                      (i) =>
                        Math.abs(
                          page.box(i).width -
                            page.box(i.closest(".card") ?? i).width
                        ) < 2
                    ),
              },
              {
                say: "The photos don't have the same shape yet, 4 wide and 3 high",
                ok: (page) =>
                  page
                    .all("img")
                    .every(
                      (i) =>
                        Math.abs(
                          page.box(i).width / page.box(i).height - 4 / 3
                        ) < 0.03
                    ),
              },
              {
                say: "The purple kite is squeezed flat now",
                ok: (page) =>
                  page
                    .all("img")
                    .every((i) =>
                      /cover|contain|none/.test(page.css(i, "object-fit"))
                    ),
              },
            ],
          },
          hints: [
            "How wide, how high, what shape, and what to do when the photo has another one",
            "The portrait in the reading step has the same four lines, with another shape",
            "A rule for img with width 100%, height auto, aspect-ratio 4 / 3 and object-fit cover",
          ],
        },
      ],
    },
    {
      slug: "rows-and-columns",
      title: "Rows and columns",
      summary: "Lay things out in both directions at once",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "A sheet with lines on it",
          body: "Flexbox makes one row. Grid is a sheet with lines on it: things line up next to each other and below each other. `grid-template-columns` lists the columns. `1fr` is one share of the space there is. So `1fr 1fr` makes two equal columns, as long as what's in them can shrink. In `2fr 1fr` the first is twice as wide.",
          code: {
            lang: "css",
            src: ".menu-card {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}",
          },
        },
        {
          kind: "write",
          title: "Six kites, three columns",
          prompt:
            "Show the kites in three columns of the same width, with about `1rem` between them, also between the rows",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: KITES, folded: true }],
          before:
            "img {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}",
          solution:
            ".kites {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 1rem;\n}",
          look: {
            quiet: true,
            widths: [800],
            checks: [
              {
                say: "The first three kites aren't next to each other",
                ok: (page) => page.row(page.all(".card").slice(0, 3)),
              },
              {
                say: "The fourth kite should start a new row, right below the first",
                ok: (page) => {
                  const cards = page.all(".card")
                  return (
                    page.column([cards[0], cards[3]]) &&
                    Math.abs(page.box(cards[0]).x - page.box(cards[3]).x) < 2
                  )
                },
              },
              {
                say: "The columns don't have the same width",
                ok: (page) => {
                  const wide = page.all(".card").map((c) => page.box(c).width)
                  return Math.max(...wide) - Math.min(...wide) < 2
                },
              },
              {
                say: "There's too little space between the kites. Look between the rows too",
                ok: (page) => {
                  const [a, b, , d] = page.all(".card")
                  return page.gap(a, b) >= 8 && page.gap(a, d) >= 8
                },
              },
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "The box around the kites decides. It needs to be a grid, with three columns",
            "In the reading step there are two equal columns. What do you add for a third?",
            "A rule for .kites with display grid, grid-template-columns 1fr 1fr 1fr and a gap",
          ],
        },
        {
          kind: "quiz",
          title: "What's left",
          question:
            "A box is 800px wide, without a gap. It says `grid-template-columns: 200px 1fr 2fr`. How wide is the last column?",
          options: ["533px", "600px", "400px"],
          answer: 2,
          why: "The fixed column takes its 200px first. The 600px that are left make three shares of 200px, and the last column gets two of them",
        },
        {
          kind: "write",
          title: "The photo gets more",
          prompt:
            "On the page of one kite, the photo and the words stand next to each other. Give the photo twice as much room as the words, with a gap of `1rem`",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<article class="kite">\n  <img src="dragon-kite.jpg" alt="Kite with a red dragon head">\n  <div>\n    <h1>Dragon</h1>\n    <p>Two meters long, and it hums</p>\n  </div>\n</article>',
            },
          ],
          before: "img {\n  width: 100%;\n}",
          solution:
            ".kite {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1rem;\n}",
          look: {
            widths: [800],
            checks: [
              {
                say: "The photo and the words aren't next to each other",
                ok: (page) => page.row([page.one("img"), page.one("div")]),
              },
              {
                say: "The photo doesn't have twice as much room as the words",
                ok: (page) => {
                  const ratio =
                    page.box(page.one("img")).width /
                    page.box(page.one("div")).width
                  return ratio > 1.85 && ratio < 2.2
                },
              },
              {
                say: "The words are stuck to the photo",
                ok: (page) =>
                  page.gap(page.one("img"), page.one("div")) +
                    page.room(page.one("div")).left >=
                  8,
              },
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Two columns, and the first one gets two shares",
            "Which element is directly around the photo and the words?",
            "A rule for .kite with display grid, grid-template-columns 2fr 1fr and a gap",
          ],
        },
        {
          kind: "write",
          title: "From edge to edge",
          prompt:
            "The heading is in the same grid now, so it sits in the first column only. Let it go across both. `grid-column` says from which line to which line: `1 / -1` is from the first to the last",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<article class="kite">\n  <h1>Dragon, the one from the festival</h1>\n  <img src="dragon-kite.jpg" alt="Kite with a red dragon head">\n  <p>Two meters long, and it hums</p>\n</article>',
            },
          ],
          before:
            "img {\n  width: 100%;\n}\n.kite {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1rem;\n}",
          solution: "h1 {\n  grid-column: 1 / -1;\n}",
          look: {
            widths: [800],
            checks: [
              {
                say: "The heading still has only one column",
                ok: (page) =>
                  page.box(page.one("h1")).width >
                  page.box(page.one(".kite")).width - 4,
              },
              {
                say: "The photo and the words should still be next to each other, below the heading",
                ok: (page) =>
                  page.row([page.one("img"), page.one("p")]) &&
                  page.column([page.one("h1"), page.one("img")]),
              },
            ],
          },
          hints: [
            "This time it's about one thing in the grid, not about the grid itself",
            "A grid with two columns has three lines: left, middle and right. The heading goes from the first to the last",
            "A rule for h1 with grid-column set to 1 / -1",
          ],
        },
      ],
    },
    {
      slug: "as-many-as-fit",
      title: "As many as fit",
      summary: "One rule for a phone, a laptop and everything in between",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Let the browser count",
          body: "Three columns are nice on a laptop and far too thin on a phone. Say how wide a column has to be at least, and the browser works out how many fit. `minmax(12rem, 1fr)` is a column of at least `12rem` that takes a share of what's left. `repeat(auto-fit, ...)` makes as many of those as there's room for.",
          code: {
            lang: "css",
            src: ".cakes {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(12rem, 1fr));\n}",
          },
        },
        {
          kind: "write",
          title: "On any screen",
          prompt:
            "Let the browser decide how many kites go next to each other: columns of at least `14rem`, with a gap of `1rem`. Drag the screen and watch them move",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: KITES, folded: true }],
          before:
            "img {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}",
          solution:
            ".kites {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));\n  gap: 1rem;\n}",
          look: {
            quiet: true,
            widths: [320, 800],
            checks: [
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
              {
                at: 800,
                say: "On a wide screen there's room for three next to each other",
                ok: (page) => {
                  const cards = page.all(".card")
                  return (
                    page.row(cards.slice(0, 3)) &&
                    page.column([cards[0], cards[3]])
                  )
                },
              },
              {
                at: 320,
                say: "On a phone there's only room for one, so they should be below each other",
                ok: (page) => page.column(page.all(".card")),
              },
              {
                at: 560,
                say: "In between, two should fit next to each other",
                ok: (page) => {
                  const cards = page.all(".card")
                  return (
                    page.row(cards.slice(0, 2)) &&
                    page.column([cards[0], cards[2]])
                  )
                },
              },
              {
                at: 800,
                say: "The kites touch each other",
                ok: (page) => {
                  const [a, b, , d] = page.all(".card")
                  return page.gap(a, b) >= 8 && page.gap(a, d) >= 8
                },
              },
            ],
          },
          hints: [
            "You don't say how many columns there are, only how small one may get",
            "The cakes in the reading step do the same. Two things are different here",
            "A rule for .kites with display grid, repeat(auto-fit, minmax(14rem, 1fr)) as its columns, and a gap",
          ],
        },
        {
          kind: "quiz",
          title: "Twice as big",
          question:
            "On this laptop three kites fit next to each other. Somebody sets their text twice as big. What does the gallery do?",
          options: [
            "It shows fewer next to each other, because 14rem is twice as wide now",
            "It still shows three, and the names are cut off",
            "It shows more, because the photos get smaller",
          ],
          answer: 0,
          why: "The least width is in rem, so it grows with their text, and the words keep their room",
        },
        {
          kind: "write",
          title: "Too wide for a phone",
          prompt:
            "These cards need at least `24rem`. That's wider than a phone, so there they stick out, and with big text even `14rem` does. A column should never be wider than its box: `min(100%, 24rem)` is the smaller one of the two",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: KITES, folded: true }],
          before:
            "img {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}\n.kites {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(24rem, 1fr));\n  gap: 1rem;\n}",
          solution:
            ".kites {\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));\n}",
          look: {
            quiet: true,
            widths: [320, 900],
            checks: [
              {
                say: "The kites stick out of the page",
                ok: (page) => page.fits(),
              },
              {
                at: 900,
                say: "On a wide screen two should fit next to each other",
                ok: (page) => page.row(page.all(".card").slice(0, 2)),
              },
              {
                at: 900,
                say: "The columns got narrower than 24rem on a wide screen",
                ok: (page) =>
                  page.all(".card").every((c) => page.box(c).width >= 380),
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text on a phone, the kites stick out again",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Only one number in the given code is the problem. What should go in its place?",
            "minmax takes two values, and the first is the least width. Put the smaller of two widths there",
            "The same columns again, with minmax(min(100%, 24rem), 1fr)",
          ],
        },
        {
          kind: "sort",
          title: "One row, or a sheet",
          question: "What would you use for each of these?",
          groups: ["Flexbox", "Grid"],
          items: [
            {
              text: "Words under a story, like wind, paper and festival, each as wide as itself",
              group: 0,
              why: "They only follow each other. Lining up below each other would leave odd gaps",
            },
            {
              text: "Forty photos that have to line up both ways",
              group: 1,
              why: "Both ways is what a sheet with lines is for",
            },
            {
              text: "A logo at one end of the header and the menu at the other",
              group: 0,
              why: "One line, and what's left goes in between",
            },
            {
              text: "A month on a calendar, with the days of the week on top",
              group: 1,
              why: "Every Monday stands under the Monday before it",
            },
            {
              text: "An icon and a word next to each other in a button",
              group: 0,
              why: "Two things on one line. There's no second row to line up with",
            },
            {
              text: "Price cards whose edges are straight, also in the last row",
              group: 1,
              why: "When a line wraps on its own, the last cards stretch or shrink. Here they have to keep their column",
            },
          ],
          hint: "Do things in the second row have to line up with the first?",
        },
      ],
    },
    {
      slug: "more-room",
      title: "When there's more room",
      summary: "Start with the phone, and add when it gets wider",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "First the small one",
          body: "Not everything can be counted by the browser. Sometimes a page needs another layout when there's room. Write the narrow one first: things below each other, which is what a page does by itself. Then add what changes in `@media (width >= 45rem)`. The rules in it only count on a screen at least that wide. Everything else stays as it was.",
          code: {
            lang: "css",
            src: "@media (width >= 45rem) {\n  .recipe {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}",
          },
        },
        {
          kind: "write",
          title: "The menu moves aside",
          prompt:
            "On a phone the menu stands above the text, and that's fine. From `45rem` there's room to put it on the left, in a column of `12rem`, with the text next to it",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<div class="page">\n  <nav>\n    <a href="/kites">Kites</a>\n    <a href="/workshop">Workshop</a>\n    <a href="/map">Map</a>\n  </nav>\n  <main>\n    <h1>How it started</h1>\n    <p>My father made kites, and his father too. I was six when I got my first knife and my first piece of bamboo.</p>\n  </main>\n</div>',
              folded: true,
            },
          ],
          before: "nav a {\n  display: block;\n  padding: 0.5rem 0;\n}",
          solution:
            "@media (width >= 45rem) {\n  .page {\n    display: grid;\n    grid-template-columns: 12rem 1fr;\n  }\n}",
          look: {
            widths: [320, 900],
            checks: [
              {
                at: 900,
                say: "On a wide screen the menu isn't next to the text",
                ok: (page) => page.row([page.one("nav"), page.one("main")]),
              },
              {
                at: 320,
                say: "On a phone the menu takes the room of the text. There it should stay above it",
                ok: (page) => page.column([page.one("nav"), page.one("main")]),
              },
              {
                at: 640,
                say: "It changes too early. At 640px, which is 40rem, the menu should still be above the text",
                ok: (page) => page.column([page.one("nav"), page.one("main")]),
              },
              {
                at: 740,
                say: "It changes too late. At 740px there's more than 45rem already",
                ok: (page) => page.row([page.one("nav"), page.one("main")]),
              },
              {
                at: 900,
                say: "The menu takes too much room. It needs about 12rem",
                ok: (page) =>
                  page.box(page.one("main")).width >
                  page.box(page.one("nav")).width * 2.5,
              },
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "The phone already looks right, so only write what changes when there's more room",
            "A rule inside a rule. The outer one asks how wide the screen is, the inner one is a grid",
            "@media (width >= 45rem) with .page in it, display grid, and the columns 12rem 1fr",
          ],
        },
        {
          kind: "quiz",
          title: "Which number",
          question:
            "Where does the `45rem` come from? How do you pick the width at which a layout changes?",
          options: [
            "Look up the sizes of the phones and tablets that sell best",
            "Make the window wider, and see when the layout has room for the next one",
            "Always take the same three widths, for phone, tablet and laptop",
          ],
          answer: 1,
          why: "New devices come out every month, and a window on a laptop can have any width. Your content is what doesn't change: the text needs a certain room, and that's your number",
        },
        {
          kind: "write",
          title: "A button for thumbs",
          prompt:
            "On a phone the order button should be as wide as the page, easy to hit with either thumb. From `40rem` it's only as wide as its words, which is `width: auto`",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: "<main>\n  <h1>Fish</h1>\n  <p>Orange paper with white stripes</p>\n  <button>Order Fish</button>\n</main>",
            },
          ],
          before:
            "* {\n  box-sizing: border-box;\n}\nbutton {\n  font: inherit;\n  padding: 0.75rem 1.5rem;\n}",
          solution:
            "button {\n  width: 100%;\n}\n@media (width >= 40rem) {\n  button {\n    width: auto;\n  }\n}",
          look: {
            widths: [320, 800],
            checks: [
              {
                at: 320,
                say: "On a phone the button isn't as wide as the page yet",
                ok: (page) =>
                  page.box(page.one("button")).width >
                  page.box(page.one("main")).width - 4,
              },
              {
                at: 600,
                say: "It changes too early. At 600px there's less than 40rem, so it should still be as wide as the page",
                ok: (page) =>
                  page.box(page.one("button")).width >
                  page.box(page.one("main")).width - 4,
              },
              {
                at: 660,
                say: "On a wide screen the button is still huge. From 40rem, which rule comes last?",
                ok: (page) => page.box(page.one("button")).width < 300,
              },
              {
                at: 800,
                say: "On a wide screen the button is still huge. Which rule comes last?",
                ok: (page) => page.box(page.one("button")).width < 300,
              },
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Two rules about the same button. The first is for every screen",
            "The one in @media is just as exact, so it only wins when it comes later",
            "First button with width 100%, and below it @media (width >= 40rem) with button and width auto",
          ],
        },
        {
          kind: "quiz",
          title: "Gone on a phone",
          question:
            "The page is full on a phone, so a teammate hides the opening hours there with `display: none`. What do you say?",
          options: [
            "Fine, whoever needs them opens the page on a laptop",
            "Fine, a screen reader still reads what's hidden like that",
            "Not fine: people on the street need them most. Move them or make them shorter, but keep them",
          ],
          answer: 2,
          why: "A small screen isn't a smaller need. With display none it's gone for everybody, for the ear too. If something can be missed on a phone, ask if the laptop needs it",
        },
      ],
    },
    {
      slug: "ask-the-box",
      title: "Ask the box, not the screen",
      summary: "One card that works in a wide place and in a narrow one",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "The same card, two places",
          body: "A card can be in the middle of a page and in a thin column next to it, on the same screen. `@media` only knows the screen, so it's no help. `@container` asks the box around the card. First that box has to say that it can be asked, with `container-type: inline-size`. Inline is the direction in which text runs, so that's its width.",
          code: {
            lang: "css",
            src: ".place {\n  container-type: inline-size;\n}\n@container (width >= 20rem) {\n  .cake {\n    display: flex;\n  }\n}",
          },
        },
        {
          kind: "write",
          title: "Wide here, narrow there",
          prompt:
            "The dragon is in the middle, the fish in the thin column. When the box around a card is at least `22rem` wide, put its photo and its words next to each other. When it isn't, leave them below each other. Both boxes have the class `place`",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<div class="page">\n  <main class="place">\n    <article class="card">\n      <img src="dragon-kite.jpg" alt="Kite with a red dragon head">\n      <div><h2>Dragon</h2><p>Two meters long, and it hums</p></div>\n    </article>\n  </main>\n  <aside class="place">\n    <article class="card">\n      <img src="fish-kite.jpg" alt="Orange kite with stripes">\n      <div><h2>Fish</h2><p>For children from six</p></div>\n    </article>\n  </aside>\n</div>',
            },
          ],
          before:
            "img {\n  width: 100%;\n}\n.page {\n  display: grid;\n  gap: 1.5rem;\n}\n@media (width >= 45rem) {\n  .page {\n    grid-template-columns: 2fr 1fr;\n  }\n}",
          solution:
            ".place {\n  container-type: inline-size;\n}\n@container (width >= 22rem) {\n  .card {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 1rem;\n  }\n}",
          look: {
            widths: [320, 900],
            checks: [
              {
                at: 900,
                say: "There's room for the dragon, but its photo and words are still below each other. Can the box around the card be asked?",
                ok: (page) =>
                  page.row([page.one("main img"), page.one("main .card div")]),
              },
              {
                at: 900,
                say: "The fish is squeezed: its thin column has no room for a photo next to words",
                ok: (page) =>
                  page.column([
                    page.one("aside img"),
                    page.one("aside .card div"),
                  ]),
              },
              {
                at: 320,
                say: "On a phone no box is wide enough, so everything should be below each other",
                ok: (page) =>
                  page.column([
                    page.one("main img"),
                    page.one("main .card div"),
                  ]) &&
                  page.column([
                    page.one("aside img"),
                    page.one("aside .card div"),
                  ]),
              },
              {
                at: 320,
                say: "The two cards lie on top of each other",
                ok: (page) =>
                  page.column([
                    page.one("main .card div"),
                    page.one("aside img"),
                  ]),
              },
              {
                at: 600,
                say: "On a screen of 600px both boxes are wide, so both cards have room",
                ok: (page) =>
                  page.row([
                    page.one("aside img"),
                    page.one("aside .card div"),
                  ]),
              },
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Two rules: one lets the boxes be asked, the other one asks",
            "The question is about .place. What changes is .card, which is in it",
            ".place with container-type inline-size, then @container (width >= 22rem) with .card in it as a grid of two columns",
          ],
        },
        {
          kind: "quiz",
          title: "Nobody answers",
          question:
            "Somebody writes this. The card never changes, however wide it gets. Why?",
          code: {
            lang: "css",
            src: ".card {\n  container-type: inline-size;\n}\n@container (width >= 20rem) {\n  .card {\n    display: flex;\n  }\n}",
          },
          options: [
            "The card can't ask itself, and no box around it said that it can be asked",
            "A container needs a height too, or it has no size",
            "It has to be @media, because flex depends on the screen",
          ],
          answer: 0,
          why: "An element can't ask itself: the answer could change its own size, and then the answer would be wrong again. So it's always a box around it that gets asked",
        },
        {
          kind: "sort",
          title: "Who do you ask",
          question: "What decides in each of these?",
          groups: ["The screen", "The box"],
          items: [
            {
              text: "The whole page gets a second column on a laptop",
              group: 0,
              why: "It's about the page itself, and nothing on it is around it",
            },
            {
              text: "A search field that's used in the header and in a small panel",
              group: 1,
              why: "Both are open at the same time, and only one of them is narrow",
            },
            {
              text: "A calendar that other teams can put anywhere",
              group: 1,
              why: "You don't know where it ends up, so it can only look at its own surroundings",
            },
            {
              text: "The main menu becomes a row on top when there's room",
              group: 0,
              why: "There's one of it, always at the same spot, and as wide as the window",
            },
            {
              text: "A news item that's big on the front page and small in a list",
              group: 1,
              why: "The same window shows both, so the window can't tell them apart",
            },
          ],
          hint: "Could the same thing be wide and narrow at the same moment?",
        },
      ],
    },
    {
      slug: "order-you-hear",
      title: "The order you hear",
      summary: "What moves on the screen doesn't move for everyone",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Kites on one string",
          body: "CSS can show things in another order: `order` moves something forward or back, and `row-reverse` turns a row around. Only the picture changes. The Tab key and a screen reader still follow the HTML, like beads on a string. If the screen says something else, the ring that shows where you are jumps around. So put things in the right order in the HTML.",
          figure: "string",
        },
        {
          kind: "quiz",
          title: "Three buttons",
          question:
            "In the HTML it's Save, Delete, Back. With `flex-direction: row-reverse` the screen shows Back, Delete, Save. Somebody presses Tab once. Where are they?",
          options: [
            "At Back, the first one on the left",
            "At Save, all the way on the right",
            "At Delete, because it's in the middle both ways",
          ],
          answer: 1,
          why: "Tab goes by the HTML, and Save comes first there. Press again and you go left. Somebody who zoomed in on the left side sees nothing happen at all",
        },
        {
          kind: "write",
          title: "The name comes first",
          prompt:
            "Somebody moved things around with `order`: the lowest number comes first, and without one it's `0`. Now the button is on top, then the price, then the name. The screen reader says it in the order that makes sense. Bring the screen back in line with it",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<article class="kite">\n  <h2>Fish</h2>\n  <p>$15</p>\n  <button>Order Fish</button>\n</article>',
            },
          ],
          before:
            ".kite {\n  display: grid;\n  justify-items: start;\n}\n.kite h2 {\n  order: 3;\n}\n.kite p {\n  order: 2;\n}\n.kite button {\n  order: 1;\n}",
          solution: ".kite h2,\n.kite p,\n.kite button {\n  order: 0;\n}",
          look: {
            checks: [
              {
                say: "On the screen it isn't the name, then the price, then the button yet. Does your rule win from the ones above?",
                ok: (page) =>
                  page.column([
                    page.one("h2"),
                    page.one("p"),
                    page.one("button"),
                  ]),
              },
            ],
          },
          hints: [
            "Without order, everything stands in the order of the HTML",
            "Things with the same number keep the order they're written in. But your rule has to win",
            "The same three selectors as in the given code, all with order 0",
          ],
        },
        {
          kind: "write",
          title: "Write it the way it's read",
          prompt:
            "The file for one kite is still empty. In this order, for the eye and the ear: the name `Bird` as a heading of level 2, then the price `$18`, then a button `Order Bird`. The CSS puts them in a row, so you don't have to",
          lang: "html",
          before: '<h1>Kites</h1>\n<article class="kite">',
          after: "</article>",
          files: [
            {
              name: "style.css",
              src: ".kite {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  align-items: center;\n}\n.kite button {\n  margin-inline-start: auto;\n}",
            },
          ],
          solution: "<h2>Bird</h2>\n<p>$18</p>\n<button>Order Bird</button>",
          look: {
            checks: [
              {
                say: "There's no heading called Bird, as a part of this page",
                ok: (page) =>
                  page.role("heading", /^bird$/i).length === 1 &&
                  page.level(page.role("heading", /^bird$/i)[0]) === 2,
              },
              {
                say: "There's no button that says Order Bird",
                ok: (page) => page.role("button", /^order bird$/i).length === 1,
              },
              {
                say: "The price isn't on the page",
                ok: (page) => /\$ ?18/.test(page.text()),
              },
              {
                say: "Listen to the order: first the name, then the price, then the button",
                ok: (page) => {
                  const all = page.all("*", page.one(".kite"))
                  const at = [
                    all.indexOf(page.role("heading", /bird/i)[0]),
                    all.findLastIndex((el) => /18/.test(page.text(el))),
                    all.indexOf(page.role("button", /order/i)[0]),
                  ]
                  return at[0] >= 0 && at[0] < at[1] && at[1] < at[2]
                },
              },
            ],
          },
          hints: [
            "Three elements below each other. The order you type them in is the order people get them",
            "The heading of the page is level 1. What does that make this one?",
            "An h2 with Bird, a p with $18, and a button with Order Bird",
          ],
        },
        {
          kind: "essay",
          title: "The button on top",
          question:
            "In the shop, the HTML goes: the total, the rules for sending things back, the button Pay now. A teammate wants people to pay faster and gives the button `order: -1`, so it's on top of the screen. It took one line. Explain what somebody who only uses a keyboard, or only listens, gets now. What would you do instead?",
          points: [
            "order only changes the picture: Tab and the screen reader still follow the HTML, so the button still comes last for them",
            "What people see and where the keyboard goes no longer match, so the focus jumps around and is confusing",
            "Move the button in the HTML itself (if it really belongs first), so everybody gets the same order",
          ],
          sample:
            "That line only moves the picture. Somebody who listens still hears the total, then all the rules, and only then the button. Somebody with a keyboard sees the button on top, presses Tab, and lands on a link in the rules. A few presses later the ring suddenly jumps up. If paying should come first, move the button in the HTML. Then the eye, the ear and the keyboard all get the same order, and you don't need the line.",
        },
      ],
    },
    {
      slug: "longer-words",
      title: "Room for other words",
      summary: "Names, translations and bigger text that don't break the page",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "A sign painted for one word",
          body: "You test with Fish. Then comes The Great Dragon of the Southern Sea, the page gets translated, or a visitor makes the text bigger. A box with a fixed `height` can't grow, so the words run out of it or get cut off. Let words decide how high a box is. Use `min-height` for at least this, and more when needed.",
          figure: "sign",
        },
        {
          kind: "write",
          title: "The name got longer",
          prompt:
            "The card looks fine with Fish. The next kite is called The Great Dragon of the Southern Sea, and half of its name is gone. Let the card grow with its words, and keep it at least `6rem` high",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<div class="card">\n  <h2>Fish</h2>\n  <p>$15</p>\n</div>\n<p>All prices are without the string</p>',
            },
          ],
          before:
            ".card {\n  background: #fbe3a6;\n  width: 12rem;\n  padding: 0.5rem 1rem;\n  height: 6rem;\n  overflow: hidden;\n}\n.card h2 {\n  margin: 0;\n}",
          solution: ".card {\n  height: auto;\n  min-height: 6rem;\n}",
          look: {
            quiet: true,
            checks: [
              {
                swap: [["Fish", "The Great Dragon of the Southern Sea"]],
                say: "The long name doesn't fit in the card: words are cut off, or run out of it",
                ok: (page) => {
                  const card = page.one(".card")
                  return (
                    page.room(card).bottom >= 0 &&
                    card.scrollHeight <= card.clientHeight + 1
                  )
                },
              },
              {
                swap: [
                  [
                    "Fish",
                    "The Great Dragon of the Southern Sea that Flew for Four Whole Days without Ever Coming Down",
                  ],
                ],
                say: "This name fits now, and an even longer one is cut off again. No fixed height is right for every name",
                ok: (page) => {
                  const card = page.one(".card")
                  return card.scrollHeight <= card.clientHeight + 1
                },
              },
              {
                say: "With a short name the card got lower than 6rem",
                ok: (page) => page.box(page.one(".card")).height >= 95,
              },
              {
                swap: [["Fish", "The Great Dragon of the Southern Sea"]],
                say: "The words run over what's below the card",
                ok: (page) =>
                  page.gap(page.one(".card p"), page.all("p").at(-1)!) >= 0,
              },
              {
                at: 320,
                say: "Now the card is wider than a phone",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "One line in the given code stops the card from growing",
            "Set the height back to what it is by itself, and say what it is at least",
            "A rule for .card with height auto and min-height 6rem",
          ],
        },
        {
          kind: "write",
          title: "A word without end",
          prompt:
            "On a phone this address sticks out, because in English a browser only goes to a next line at a space or a hyphen. Let it break in the middle of a word when there's no other way. `overflow-wrap` is `normal`, and it can be `anywhere`",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: "<main>\n  <h1>Write to me</h1>\n  <p>paktarnokitesfromthesmallworkshopnexttothestation@example.com</p>\n</main>",
            },
          ],
          solution: "p {\n  overflow-wrap: anywhere;\n}",
          look: {
            quiet: true,
            widths: [320, 800],
            checks: [
              {
                say: "The address is gone",
                ok: (page) => page.box(page.one("p")).height > 2,
              },
              {
                say: "The address still sticks out of the page",
                ok: (page) => page.fits(),
              },
              {
                say: "Part of the address is hidden, or people have to scroll to it",
                ok: (page) => {
                  const p = page.one("p")
                  return (
                    p.scrollWidth <= p.clientWidth + 1 &&
                    page.box(p).right <= page.width + 1
                  )
                },
              },
              {
                say: "Now it fits because the letters are tiny, and nobody can read them",
                ok: (page) => page.px(page.one("p"), "font-size") >= 14,
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text the address sticks out again",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Everything you need is in the task. It's one line in one rule",
            "Which element holds the long word?",
            "A rule for p with overflow-wrap set to anywhere",
          ],
        },
        {
          kind: "read",
          title: "Start and end",
          body: "Arabic and Hebrew run from right to left, and their pages are mirrored: the menu is on the other side, and so is the line in front of a note. If you write `left`, somebody has to fix every line. Write `start` and `end`, and it turns by itself. `inline` is the way text runs, `block` is the way lines pile up.",
          code: {
            lang: "css",
            src: ".tip {\n  margin-inline-start: 2rem;\n  padding-inline-end: 1rem;\n  text-align: start;\n}",
          },
        },
        {
          kind: "write",
          title: "A line in front",
          prompt:
            "Give the note a line in front of it: `border-inline-start`, with `4px solid teal`. Add `1rem` of space between the line and the words. It has to work for the Arabic version too, where in front is on the right",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<html dir="ltr">\n<body>\n  <h1>Dragon</h1>\n  <p class="note">Never fly it near power lines</p>\n</body>\n</html>',
            },
          ],
          solution:
            ".note {\n  border-inline-start: 4px solid teal;\n  padding-inline-start: 1rem;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "There's no line in front of the note yet",
                ok: (page) =>
                  page.px(page.one(".note"), "border-left-width") >= 2,
              },
              {
                say: "The words are stuck to the line",
                ok: (page) =>
                  page.room(page.one(".note")).left >=
                  page.px(page.one(".note"), "border-left-width") + 8,
              },
              {
                say: "There should only be a line in front, not around it",
                ok: (page) =>
                  page.px(page.one(".note"), "border-right-width") === 0,
              },
              {
                swap: [['dir="ltr"', 'dir="rtl"']],
                say: "In the version that runs from right to left, the line is at the end of the words",
                ok: (page) =>
                  page.px(page.one(".note"), "border-right-width") >= 2 &&
                  page.px(page.one(".note"), "border-left-width") === 0,
              },
              {
                swap: [['dir="ltr"', 'dir="rtl"']],
                say: "In the version that runs from right to left, the space is on the wrong side",
                ok: (page) =>
                  page.room(page.one(".note")).right >=
                  page.px(page.one(".note"), "border-right-width") + 8,
              },
            ],
          },
          hints: [
            "Two lines in one rule: the line, and the space between it and the words",
            "The space is inside the border. Which of the two spaces is that, and at which side?",
            "A rule for .note with border-inline-start 4px solid teal and padding-inline-start 1rem",
          ],
        },
      ],
    },
    {
      slug: "stay-in-view",
      title: "Stay in view",
      summary: "Keep a header on the screen without covering the text",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "It stops at the edge",
          body: "`position: sticky` lets something scroll along until it reaches an edge. There it stays, as long as the box around it is on the screen. You have to say which edge: `top: 0`, or `bottom: 0`. It keeps its own place on the page. `position: fixed` looks similar, but gives its place away. The rest moves up, and it covers what's there.",
          code: {
            lang: "css",
            src: ".day {\n  position: sticky;\n  top: 0;\n}",
          },
        },
        {
          kind: "write",
          title: "The header comes along",
          prompt:
            "Scroll the page: the header with the menu disappears. Let it stay at the top of the screen, without covering the start of the page",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: LONG, folded: true }],
          before:
            "body {\n  margin: 0;\n}\n.top {\n  background: #0b6b63;\n  padding: 1rem;\n}\n.top a {\n  color: white;\n}\nmain {\n  padding: 1rem;\n}",
          solution: ".top {\n  position: sticky;\n  top: 0;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "After scrolling, the header is gone",
                ok: (page) =>
                  page.scrolled(300, () => {
                    const { top, bottom } = page.seen(page.one(".top"))
                    return top > -2 && top < 40 && bottom > 10
                  }),
              },
              {
                say: "Before you scroll, the header already covers the name of the kite",
                ok: (page) =>
                  page.gap(page.one(".top"), page.one("h1")) >= 0 &&
                  page.box(page.one("h1")).top > page.box(page.one(".top")).top,
              },
              {
                say: "The header takes most of the screen",
                ok: (page) => page.box(page.one(".top")).height < 160,
              },
              {
                say: "While you scroll, the text slides over the header",
                ok: (page) =>
                  page.scrolled(300, () => page.onTop(page.one(".top"))),
              },
              {
                say: "The text shows through the header while you scroll",
                ok: (page) => page.contrast(page.one(".top a")) >= 4.5,
              },
            ],
          },
          hints: [
            "It should keep its own place, and stop at an edge",
            "Two lines: what kind of position, and which edge",
            "A rule for .top with position sticky and top 0",
          ],
        },
        {
          kind: "quiz",
          title: "It just scrolls away",
          question:
            "Somebody writes `position: sticky` and nothing else. The header scrolls away as if nothing happened. What's missing?",
          options: [
            "A background, so the browser knows what has to stay",
            "A fixed height, so the browser knows how much room to keep",
            "The edge where it should stop, like top: 0",
          ],
          answer: 2,
          why: "Without an edge there's no moment to stop at. And like so many things in CSS, nobody tells you: it's not an error, it just does nothing",
        },
        {
          kind: "write",
          title: "Under the header",
          prompt:
            "Press Care in the header. The page jumps to Taking care of it, and the heading is hidden behind the header. `scroll-padding-top` on `html` keeps the top of the screen free, for a jump and for the Tab key. The header is about `3.5rem` high",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: LONG, folded: true }],
          before:
            "body {\n  margin: 0;\n}\n.top {\n  position: sticky;\n  top: 0;\n  background: #0b6b63;\n  padding: 1rem;\n}\n.top a {\n  color: white;\n}\nmain {\n  padding: 1rem;\n}",
          solution: "html {\n  scroll-padding-top: 4.5rem;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "After the jump, the heading is still behind the header",
                ok: (page) =>
                  page.jumped(
                    page.one("#care"),
                    () =>
                      page.seen(page.one("#care")).top >=
                      page.seen(page.one(".top")).bottom - 1
                  ),
              },
              {
                say: "The heading ends up far down the screen now, so people don't see where they are",
                ok: (page) =>
                  page.jumped(
                    page.one("#care"),
                    () => page.seen(page.one("#care")).top < 220
                  ),
              },
              {
                say: "The header doesn't stay in view anymore. That solves it, but people lose the menu",
                ok: (page) =>
                  page.scrolled(
                    300,
                    () => Math.abs(page.seen(page.one(".top")).top) < 2
                  ),
              },
              {
                text: 2,
                say: "Somebody has bigger text, so the header is higher, and the heading is behind it again",
                ok: (page) =>
                  page.jumped(
                    page.one("#care"),
                    () =>
                      page.seen(page.one("#care")).top >=
                      page.seen(page.one(".top")).bottom - 1
                  ),
              },
            ],
          },
          hints: [
            "The header is on top of the page, so the top of the screen isn't free",
            "Keep free what the header takes, and a little more. In which unit does it grow along?",
            "A rule for html with scroll-padding-top set to about 4.5rem",
          ],
        },
        {
          kind: "quiz",
          title: "Half the screen",
          question:
            "A header with a logo, a search field and two rows of links stays in view. Somebody holds their phone sideways, with big text. What happens?",
          options: [
            "Nothing, because a header has the same height everywhere",
            "The header takes most of the screen, and there's hardly room left to read",
            "The browser hides the header by itself when there's little room",
          ],
          answer: 1,
          why: "What stays in view costs room all the time. Keep it to one small row, or let it stay only when the screen is high enough: @media (height >= 30rem)",
        },
      ],
    },
    {
      slug: "where-am-i",
      title: "Show where you are",
      summary: "A ring for the keyboard, and room for a thumb",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "The keyboard's pointer",
          body: "With a mouse you see the arrow. With a keyboard you see a ring around the link or button you're at, and that's all you have. `:focus-visible` is a rule for that moment. `:hover` is for a mouse above something, and a finger can't hover. So never let hover be the only one that shows something, and never take the ring away.",
          code: {
            lang: "css",
            src: "a:hover {\n  text-decoration: none;\n}\na:focus-visible {\n  outline: 3px solid navy;\n}",
          },
        },
        {
          kind: "write",
          title: "The missing ring",
          prompt:
            "Somebody thought the ring was ugly and removed it. Click on the page, press Tab, and you're lost. Give links and buttons a ring again when the keyboard is on them: at least `2px`, in a color you can see on white. With a comma between them, two selectors share one rule, like above",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<nav>\n  <a href="/kites">Kites</a>\n  <a href="/map">Map</a>\n</nav>\n<h1>Fish</h1>\n<button>Order Fish</button>',
            },
          ],
          before: "a,\nbutton {\n  outline: none;\n}",
          solution:
            "a:focus-visible,\nbutton:focus-visible {\n  outline: 3px solid #0b6b63;\n  outline-offset: 2px;\n}",
          look: {
            quiet: true,
            checks: [
              {
                say: "The keyboard is on a link, and nothing shows it",
                ok: (page) => page.all("a").every((a) => page.ring(a).px > 0),
              },
              {
                say: "The links have a ring, but on the button nothing shows",
                ok: (page) => page.ring(page.one("button")).px > 0,
              },
              {
                say: "There's a line around them all the time, so it doesn't say where the keyboard is",
                ok: (page) =>
                  page.all("a, button").every((el) => !page.ring(el).always),
              },
              {
                say: "The ring is so thin that it's easy to miss",
                ok: (page) =>
                  page.all("a, button").every((el) => page.ring(el).px >= 2),
              },
              {
                say: "The ring is there, but its color hardly differs from the white around it",
                ok: (page) =>
                  page
                    .all("a, button")
                    .every((el) => page.ring(el).contrast >= 3),
              },
            ],
          },
          hints: [
            "The ring is an outline. It should only be there when the keyboard is on something",
            "In the reading step links get one. Here it's about buttons too, and two selectors can share a rule with a comma",
            "a:focus-visible, button:focus-visible with outline 3px solid and a dark color",
          ],
        },
        {
          kind: "quiz",
          title: "Only on hover",
          question:
            "On each photo, the price shows when the mouse is above it. It looks calm and clean. Who can't count on seeing a price?",
          options: [
            "Nobody, a phone shows it after a long press",
            "Only people with an old browser",
            "People on a phone, and people who use a keyboard",
          ],
          answer: 2,
          why: "A finger touches or it doesn't, and a keyboard goes from link to link. Hover can make something nicer, but what people need has to be there without it",
        },
        {
          kind: "write",
          title: "Straight to the kites",
          prompt:
            "The first link on the page lets people skip the menu. It's above the edge of the screen, so nobody sees it, also not when the keyboard is on it. Bring it into view at that moment, and only then",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<a class="skip" href="#kites">Skip to the kites</a>\n<nav>\n  <a href="/workshop">Workshop</a>\n  <a href="/map">Map</a>\n</nav>\n<main id="kites">\n  <h1>Kites</h1>\n</main>',
            },
          ],
          before:
            ".skip {\n  position: absolute;\n  top: -10rem;\n  background: white;\n  padding: 1rem;\n}",
          solution: ".skip:focus-visible {\n  top: 0;\n}",
          look: {
            checks: [
              {
                say: "The keyboard is on the link, and it's still above the edge of the screen",
                ok: (page) => {
                  const skip = page.one(".skip")
                  return page.during("focus-visible", skip, () => {
                    const { top, left, width } = page.seen(skip)
                    // The words, because the space around them may stick out.
                    const words = top + page.room(skip).top
                    return words >= 0 && words < 300 && left > -9 && width > 20
                  })
                },
              },
              {
                say: "It's in the right place, but you can't read it",
                ok: (page) => {
                  const skip = page.one(".skip")
                  return page.during(
                    "focus-visible",
                    skip,
                    () => page.contrast(skip) >= 4.5
                  )
                },
              },
              {
                say: "Now it's always in view. It should only show when the keyboard is on it",
                ok: (page) => page.seen(page.one(".skip")).bottom <= 0,
              },
              {
                say: "Nobody can get to it anymore, not with the keyboard and not with a screen reader",
                ok: (page) => page.role("link", /skip/i).length === 1,
              },
            ],
          },
          hints: [
            "Something about .skip changes while the keyboard is on it",
            "It's 10rem above the edge now. Where should it be at that moment?",
            "A rule for .skip:focus-visible with top set to 0",
          ],
        },
        {
          kind: "write",
          title: "Three tiny numbers",
          prompt:
            "The pages of the shop are 1, 2 and 3, and on a phone you always hit the wrong one. Make each link at least `2.75rem` wide and high. A link in a line of text ignores that, so make it an `inline-grid`, and `place-items: center` puts the number in the middle",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<nav aria-label="Pages">\n  <a href="?page=1">1</a>\n  <a href="?page=2">2</a>\n  <a href="?page=3">3</a>\n</nav>',
            },
          ],
          solution:
            "a {\n  display: inline-grid;\n  place-items: center;\n  min-width: 2.75rem;\n  min-height: 2.75rem;\n}",
          look: {
            widths: [320],
            checks: [
              {
                say: "The links are still too small for a thumb",
                ok: (page) =>
                  page
                    .all("a")
                    .every(
                      (a) => page.box(a).width >= 43 && page.box(a).height >= 43
                    ),
              },
              {
                say: "The number isn't in the middle of its link",
                ok: (page) =>
                  page.all("a").every((a) => {
                    const { left, right, top, bottom } = page.room(a)
                    return (
                      Math.abs(left - right) < 4 && Math.abs(top - bottom) < 6
                    )
                  }),
              },
              {
                text: 2,
                say: "With bigger text the numbers don't fit in their links, or they stick out of the page",
                ok: (page) =>
                  page.fits() &&
                  page.all("a").every((a) => page.room(a).top >= 0),
              },
            ],
          },
          hints: [
            "At least this wide and at least this high. And first it has to be something with a size",
            "Four lines in one rule, and all four are in the task",
            "A rule for a with display inline-grid, place-items center, min-width and min-height 2.75rem",
          ],
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Dewi's plants",
      summary: "Fix a page that only works on its maker's laptop",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "It looked great at home",
          body: "Dewi sells plants. Her cousin built the site on a big screen, and there it's beautiful. Then the first customers wrote. On a phone they scroll sideways. A plant with a long name breaks the list. Somebody without a mouse has no idea where they are. And the bar with the order button hides the last lines. The cousin is on holiday. You aren't.",
        },
        {
          kind: "write",
          title: "The page of one plant",
          prompt:
            "The given columns are far too wide. On a phone everything goes below each other and nothing sticks out, the photo neither. From `45rem` the photo and the words stand next to each other, as wide as each other. Don't squeeze the photo",
          lang: "html",
          file: "style.css",
          files: [{ name: "index.html", src: PLANT }],
          before:
            "body {\n  margin: 0;\n}\n.plant {\n  display: grid;\n  grid-template-columns: 1200px 400px;\n  gap: 1.5rem;\n}",
          solution:
            "img {\n  max-width: 100%;\n  height: auto;\n}\n.plant {\n  grid-template-columns: 1fr;\n}\n@media (width >= 45rem) {\n  .plant {\n    grid-template-columns: 1fr 1fr;\n  }\n}",
          look: {
            widths: [320, 900],
            checks: [
              {
                say: "Something still sticks out of the page. Look at the columns, and at the photo",
                ok: (page) =>
                  page.fits() && page.box(page.one("img")).width > 100,
              },
              {
                at: 320,
                say: "On a phone the photo and the words should be below each other",
                ok: (page) =>
                  page.column([page.one("img"), page.one(".plant div")]),
              },
              {
                at: 900,
                say: "On a wide screen the photo and the words should be next to each other",
                ok: (page) =>
                  page.row([page.one("img"), page.one(".plant div")]),
              },
              {
                at: 900,
                say: "The photo and the words don't have the same width",
                ok: (page) =>
                  Math.abs(
                    page.box(page.one("img")).width -
                      page.box(page.one(".plant div")).width
                  ) < 8,
              },
              {
                say: "The plant is squeezed. Its height didn't follow its width",
                ok: (page) => {
                  const { width, height } = page.box(page.one("img"))
                  return (
                    Math.abs(width / height - 4 / 3) < 0.05 ||
                    /cover|contain/.test(
                      page.css(page.one("img"), "object-fit")
                    )
                  )
                },
              },
              {
                at: 640,
                say: "At 640px, which is 40rem, it changes too early",
                ok: (page) =>
                  page.column([page.one("img"), page.one(".plant div")]),
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text on a phone something sticks out",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Three things: the photo, the layout on a phone, and what changes when there's room",
            "Start with one column for everybody. The photo needs two lines of its own",
            "img with max-width and height, .plant with one column, and @media (width >= 45rem) with .plant and two equal columns",
          ],
        },
        {
          kind: "write",
          title: "All the plants",
          prompt:
            "The list has a fixed number of columns and cards with a fixed height. Let the browser decide how many fit, with cards of about `12rem` at least, and let every card grow with its words. It has to fit on a phone with bigger text too. One plant is called Philodendron xanadu variegata",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<h1>Plants</h1>\n<div class="plants">\n  <article class="card">\n    <img src="monstera.jpg" alt="Monstera in a clay pot">\n    <h2>Monstera</h2>\n  </article>\n  <article class="card">\n    <img src="cactus.jpg" alt="Cactus with a pink flower">\n    <h2>Cactus</h2>\n  </article>\n  <article class="card">\n    <img src="fern.jpg" alt="Fern in a blue pot">\n    <h2>Fern</h2>\n  </article>\n</div>\n<p>We deliver on Friday</p>',
              folded: true,
            },
          ],
          before:
            "img {\n  width: 100%;\n  height: auto;\n}\n.plants {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 1rem;\n}\n.card {\n  height: 13rem;\n  overflow: hidden;\n}",
          solution:
            ".plants {\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));\n}\n.card {\n  height: auto;\n}",
          look: {
            quiet: true,
            widths: [320, 900],
            checks: [
              {
                at: 320,
                say: "On a phone the plants are still squeezed next to each other",
                ok: (page) => page.column(page.all(".card")),
              },
              {
                at: 900,
                say: "On a wide screen all three fit next to each other",
                ok: (page) => page.row(page.all(".card")),
              },
              {
                at: 480,
                say: "On a screen of 480px, two should fit next to each other",
                ok: (page) =>
                  page.row(page.all(".card").slice(0, 2)) &&
                  page.column([page.all(".card")[0], page.all(".card")[2]]),
              },
              {
                swap: [["<h2>Fern", "<h2>Philodendron xanadu variegata"]],
                say: "The long name is cut off at the bottom of its card",
                ok: (page) =>
                  page
                    .all(".card")
                    .every(
                      (c) =>
                        page.room(c).bottom >= 0 &&
                        c.scrollHeight <= c.clientHeight + 1
                    ),
              },
              {
                swap: [
                  [
                    "<h2>Fern",
                    "<h2>The very old fern from the greenhouse behind the station that everybody asks about, now with a new pot, a stick and a bag of good dark soil to grow in for many more years",
                  ],
                ],
                say: "An even longer name is cut off again. Let the words decide how high a card is",
                ok: (page) =>
                  page
                    .all(".card")
                    .every((c) => c.scrollHeight <= c.clientHeight + 1),
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text on a phone, a column gets wider than the screen",
                ok: (page) => page.fits(),
              },
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "Two rules: one for the list, one for the cards",
            "Say how small a column may get, and never more than its box. And what stops a card from growing?",
            ".plants with repeat(auto-fit, minmax(min(100%, 12rem), 1fr)), and .card with height auto",
          ],
        },
        {
          kind: "write",
          title: "The bar and the ring",
          prompt:
            "The bar with the button has to stay at the bottom of the screen while people read, and at the end of the page the last line may not be hidden behind it. And whoever uses a keyboard has to see where they are, on the link and on the button",
          lang: "html",
          file: "style.css",
          files: [
            {
              name: "index.html",
              src: '<main>\n  <h1>Monstera</h1>\n  <img src="monstera.jpg" alt="Monstera in a clay pot">\n  <p>It comes from the rain forest, where it climbs up trees. At home it climbs up a stick, or your curtains.</p>\n  <p>New leaves are light green and still closed. The holes come later, when the plant is older and gets enough light.</p>\n  <p>Water it once a week, and less in winter. Yellow leaves mean too much water.</p>\n  <img src="fern.jpg" alt="Fern in a blue pot">\n  <p>Goes well with a fern. <a href="/fern">See the fern</a></p>\n  <p class="last">We deliver on Friday, between 9 and 12</p>\n</main>\n<div class="bar">\n  <button>Order for $35</button>\n</div>',
              folded: true,
            },
          ],
          before:
            "html {\n  scroll-padding-bottom: 4rem;\n}\nbody {\n  margin: 0;\n}\nimg {\n  width: 100%;\n}\n.bar {\n  position: fixed;\n  bottom: 0;\n  width: 100%;\n  background: #dff0ea;\n}\na,\nbutton {\n  font: inherit;\n  outline: none;\n}",
          solution:
            ".bar {\n  position: sticky;\n}\na:focus-visible,\nbutton:focus-visible {\n  outline: 3px solid #123c2e;\n  outline-offset: 2px;\n}",
          look: {
            quiet: true,
            widths: [360],
            checks: [
              {
                say: "While people read, the bar isn't at the bottom of the screen",
                ok: (page) =>
                  [0, 60].every((y) =>
                    page.scrolled(y, () => {
                      const { top, bottom } = page.seen(page.one(".bar"))
                      return bottom > 780 && bottom < 802 && top > 600
                    })
                  ),
              },
              {
                say: "At the end of the page, the line about Friday is behind the bar",
                ok: (page) =>
                  page.scrolled(
                    100000,
                    () =>
                      page.seen(page.one(".last")).bottom <=
                      page.seen(page.one(".bar")).top + 1
                  ),
              },
              {
                say: "The keyboard is on the link or the button, and nothing shows it well enough",
                ok: (page) =>
                  page
                    .all("a, button")
                    .every(
                      (el) => page.ring(el).px >= 2 && !page.ring(el).always
                    ),
              },
              {
                say: "The ring hardly differs from the color around it",
                ok: (page) =>
                  page
                    .all("a, button")
                    .every((el) => page.ring(el).contrast >= 3),
              },
              {
                text: 2,
                say: "With bigger text the bar is higher, and it covers the line about Friday again",
                ok: (page) =>
                  page.scrolled(
                    100000,
                    () =>
                      page.seen(page.one(".last")).bottom <=
                      page.seen(page.one(".bar")).top + 1
                  ),
              },
            ],
          },
          hints: [
            "One of the two kinds of position keeps its own place on the page",
            "The bar comes last in the HTML, so its own place is at the end. For the ring, look at the last rule in the given code",
            ".bar with position sticky, and a:focus-visible, button:focus-visible with an outline of 3px in a dark color",
          ],
        },
        {
          kind: "essay",
          title: "The cousin is back",
          question:
            "The cousin looks at your version and has three plans. Put `!important` on the colors, because some of them did nothing. Use `order` to show the button above the photo. And set all text in `px`, so it looks the same for everybody. Answer all three, in words that he can use the next time.",
          points: [
            "!important: find out which selector is more exact and write one that's just as exact, because otherwise the next rule needs !important too",
            "order only changes the picture: keyboard and screen reader still follow the HTML, so move the button in the HTML",
            "px ignores the text size people chose in their browser: use rem so that text grows for whoever needs it",
          ],
          sample:
            "Your colors did nothing because another selector is more exact, two classes against one. Write one that's just as exact, and you don't have to shout. With !important the next person has to shout louder. The order line only moves the picture: somebody with a keyboard or a screen reader still gets the button last, so move it in the HTML if it has to come first. And looking the same for everybody is the problem with px. Dewi's mother has set her text bigger, and px ignores that. With rem it grows for her and stays the same for you.",
        },
      ],
    },
  ],
})
