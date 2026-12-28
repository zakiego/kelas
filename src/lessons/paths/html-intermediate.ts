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
  goal: "lay out a page that works on every width, with longer text, bigger text and only a keyboard",
  needs: "HTML and CSS Basic",
  lessons: [
    {
      slug: "who-wins",
      title: "Which CSS rule wins",
      summary: "Find out why a rule does nothing, and write one that works",
      blocks: [
        {
          kind: "read",
          title: "The more specific selector wins",
          body: "Two rules can give the same element a different color. The browser uses the rule with the more specific selector, and this is called specificity. It doesn't show an error for the other rule, so it looks as if that rule does nothing.\n\nCount the classes first. One class beats any number of tags, and two classes beat one. `.card .sale` has two classes. The space means: an element with the class `sale`, somewhere inside an element with the class `card`. If two selectors are equally specific, the rule that comes later wins.\n\nIn the drawing, the notes on the board are rules and the kites are `p` elements. The kite in the middle also has the class `sale`.",
          figure: "two-notes",
        },
        {
          kind: "quiz",
          title: "Predict the color of the price",
          question:
            'The page has `<p class="price">$12</p>`, and these are the two rules for it. What color is the price?',
          code: {
            lang: "css",
            src: ".price {\n  color: green;\n}\np {\n  color: black;\n}",
          },
          options: [
            "Black, because the last rule always wins",
            "Green, because a class is more specific than a tag",
            "Neither of them, because the two rules cancel each other out",
          ],
          answer: 1,
          why: "`.price` has a class and `p` is only a tag, so `.price` wins, wherever it is in the file. Coming later only helps when two selectors are equally specific. That's why moving a rule to the end of the file often changes nothing. An `id` in a selector is even more specific than a class, so for styles most people avoid it",
        },
        {
          kind: "write",
          title: "Fix a rule that does nothing",
          prompt:
            "The Dragon is on sale, so its price should be dark red, `#b00020`. The rule for `.sale` in the given code tries that, but the price stays gray. Write a rule below it that works, and leave the price of the Fish gray. Don't use `!important`, which makes a value win from all normal rules",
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
                say: "The price of the Dragon is still gray. Another rule is more specific, or yours doesn't select this price",
                ok: (page) =>
                  page.css(page.one(".sale"), "color") !== "rgb(68, 68, 68)",
              },
              {
                say: "The color changed, but it isn't #b00020",
                ok: (page) =>
                  page.css(page.one(".sale"), "color") === "rgb(176, 0, 32)",
              },
              {
                say: "The price of the Fish is red now too, and the Fish isn't on sale",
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
                say: "The price is red, but only because of !important. A later rule for another color would then need it too",
                ok: (page) =>
                  page.css(page.one(".sale"), "color") === "rgb(1, 2, 3)",
              },
            ],
          },
          hints: [
            "The gray comes from the first rule. How many classes does its selector have?",
            "That selector has two classes, and .sale is only one. If yours has two as well, it wins because it comes later",
            "Put the class of the card before .sale, with a space between them. You can also write .price.sale without a space, for one element with both classes",
          ],
        },
        {
          kind: "sort",
          title: "Compare two selectors",
          question:
            "Each card shows the selectors of two rules that color the same price, in the order they're in the file. Which rule wins?",
          groups: ["The top one", "The bottom one"],
          items: [
            {
              text: "`p`, and below it `.price`",
              group: 1,
              why: "One has a class and the other is only a tag. The class wins, wherever it is in the file",
            },
            {
              text: "`.card .price`, and below it `.price`",
              group: 0,
              why: "It's two classes against one, so the order in the file doesn't matter",
            },
            {
              text: "`.price`, and below it another `.price`",
              group: 1,
              why: "Both have one class, so they're equally specific. Then the one that comes later wins",
            },
            {
              text: "`.card .sale`, and below it `.card p`",
              group: 0,
              why: "It's two classes against one class and a tag, so the order in the file doesn't matter",
            },
            {
              text: "`main div p`, and below it `.sale`",
              group: 1,
              why: "It's three tags against one class, and one class beats any number of tags",
            },
            {
              text: "`.card p`, and below it `.card p`",
              group: 1,
              why: "The selectors are the same, so they're equally specific. Then the one that comes later wins",
            },
          ],
          hint: "Compare the number of classes first. If that's equal, compare the number of tags. If that's equal too, the order in the file decides",
        },
        {
          kind: "quiz",
          title: "Using !important every time",
          question:
            "When a rule does nothing, a teammate adds `!important` to it, and then it works. They do that every time. What happens after a while?",
          options: [
            "The page gets slower with every `!important`",
            "Nothing, because the rules keep working",
            "New rules need `!important` too, and nobody can tell why a rule wins",
          ],
          answer: 2,
          why: "A value with `!important` beats every normal rule. So whoever wants another color later has to write `!important` too, and then specificity decides again between those. It's better to look up which selector wins now, and to write one that's just as specific",
        },
      ],
    },
    {
      slug: "one-place",
      title: "Colors and fonts in one place",
      summary: "Use inheritance and variables to change a whole site at once",
      blocks: [
        {
          kind: "read",
          title: "Elements inherit values from the element around them",
          body: "When you set `color` on `body`, the text in all elements inside it gets that color. This is called inheritance. Properties for text, like `color` and `font-family`, are inherited. Properties for the box, like `padding` and `border`, aren't.\n\nYou can also make a property of your own, a CSS variable. Its name starts with two dashes, and it's inherited too. So if you set it on `:root`, which is the `html` element, every element on the page can use it. You read its value with `var()`.\n\nIn the code below, `--leaf` is set once and the `h2` headings use it. When you change `darkgreen`, everything with `var(--leaf)` gets the new color.",
          code: {
            lang: "css",
            src: ":root {\n  --leaf: darkgreen;\n}\nh2 {\n  color: var(--leaf);\n}",
          },
        },
        {
          kind: "write",
          title: "Give the shop its color",
          prompt:
            "The header, the price and the buttons all use `var(--brand)`, but nothing sets `--brand` yet. In the given code, a comma between two selectors means that the rule is for both. Set `--brand` once for the whole page, to a color you like. The header and the buttons have white text, so choose a color dark enough for a contrast of at least 4.5",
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
                say: "The header has no background color yet",
                ok: (page) =>
                  !/^rgba\(.*, 0\)$/.test(
                    page.css(page.one(".top"), "background-color")
                  ),
              },
              {
                say: "The header has your color, but the price or a button doesn't. Set it on an element that's around all of them",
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
                say: "White text on this color is hard to read. Its contrast is under 4.5",
                ok: (page) =>
                  [...page.all(".top a"), ...page.all("button")].every(
                    (el) => page.contrast(el) >= 4.5
                  ),
              },
            ],
          },
          hints: [
            "Every element that uses the variable has to be inside the element that sets it",
            "In the reading step, --leaf is set in the first rule. Which element is that rule for?",
            "Write a rule for :root, with --brand, a colon and a dark color",
          ],
        },
        {
          kind: "quiz",
          title: "Color and border on the body",
          question:
            "A page has only headings and paragraphs. You give `body` two lines: `color: teal` and `border: 1px solid`. What do you see?",
          options: [
            "All text is teal, and there's one border around the whole page",
            "All text is teal, and every element has a border of its own",
            "Only text directly in `body` is teal, and there's one border around the whole page",
          ],
          answer: 0,
          why: "`color` is a property for text, so the headings and paragraphs inherit it. `border` is a property for the box, so only `body` gets it. If borders were inherited too, there would be a line around every heading and every paragraph",
        },
        {
          kind: "write",
          title: "Another color inside one card",
          prompt:
            "The Dragon is on sale. Its card has the class `sale`, and in that card the price and the button should be dark red. Both already use `--brand`, so one rule with one property is enough. The rest of the shop keeps its color",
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
                say: "The color changed, but it isn't red",
                ok: (page) => {
                  const [r, g, b] = (
                    page.behind(page.one(".sale button")).match(/\d+/g) ?? []
                  ).map(Number)
                  return r > 100 && r > g * 2 && r > b * 2
                },
              },
              {
                say: "The price is hard to read on this background",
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
                say: "White text on this red is hard to read. Its contrast is under 4.5",
                ok: (page) => page.contrast(page.one(".sale button")) >= 4.5,
              },
            ],
          },
          hints: [
            "A variable can be set again on an element further down the page. What does that change for the elements inside it?",
            "Everything in the sale card inherits --brand from the nearest element around it that sets it",
            "Write a rule for .sale that sets --brand to a dark red like #b00020",
          ],
        },
        {
          kind: "write",
          title: "Make a button use the font of the page",
          prompt:
            "The text in `main` has its own font and size, but the button doesn't use them. That's because browsers give buttons a `font` of their own. The value `inherit` tells a property to use the value of the element around it. Make the button use the same font and the same size as the text above it",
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
                say: "The text on the button is still smaller than the text above it",
                ok: (page) =>
                  page.px(page.one("button"), "font-size") >=
                  page.px(page.one("p"), "font-size") - 0.5,
              },
              {
                say: "The size is right, but the button still has a different font",
                ok: (page) =>
                  page.css(page.one("button"), "font-family") ===
                  page.css(page.one("p"), "font-family"),
              },
              {
                say: "The heading changed its size. Only the button should change",
                ok: (page) =>
                  page.px(page.one("h1"), "font-size") >
                  page.px(page.one("p"), "font-size") * 1.2,
              },
              {
                text: 2,
                say: "For someone who made the text in their browser twice as big, the text on the button stays small",
                ok: (page) =>
                  page.px(page.one("button"), "font-size") >=
                  page.px(page.one("p"), "font-size") - 0.5,
              },
            ],
          },
          hints: [
            "The button doesn't inherit the font by itself, because the browser already set one for it",
            "You don't have to repeat Georgia and 1.25rem. Which value means: use what the element around it has?",
            "Write a rule for button that sets font to inherit",
          ],
        },
      ],
    },
    {
      slug: "photos-that-fit",
      title: "Photos that fit every screen",
      summary: "Make photos shrink without changing how they look",
      blocks: [
        {
          kind: "read",
          title: "A photo can be wider than the page",
          body: "Without any CSS, a photo is shown in its own size. A photo from a camera is often thousands of pixels wide, so it sticks out of a phone, and people have to scroll sideways. With `max-width: 100%` a photo never gets wider than the box it's in.\n\nThe `width` and `height` in the HTML have another job. They tell the browser the shape of the photo before the file has arrived, so it can keep that space free. Without them, the text moves down when the photo appears, just when people started to read.\n\nIn the code below, the photo is 1200 pixels wide and 900 high, so the browser knows the shape is 4 to 3.",
          code: {
            lang: "html",
            src: '<img src="lemon.jpg" alt="Lemon cake"\n  width="1200" height="900">',
          },
        },
        {
          kind: "write",
          title: "Make a big photo fit",
          prompt:
            "This photo is 1600 pixels wide, so it sticks out of the page. Write a rule for all photos: they never get wider than their box, and the kite keeps its shape. The HTML also sets a height of 1200, and that stays the same when only the width shrinks. With `height: auto` the height follows the width",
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
                say: "On a laptop there's room for a much bigger photo. A fixed width is only right for one screen",
                ok: (page) =>
                  page.box(page.one("img")).width > page.width * 0.8,
              },
              {
                say: "The photo fits, but the kite looks squeezed, because the height didn't shrink along with the width",
                ok: (page) => {
                  const { width, height } = page.box(page.one("img"))
                  return Math.abs(width / height - 4 / 3) < 0.05
                },
              },
            ],
          },
          hints: [
            "Two things have to change: how wide the photo can get, and what its height does then",
            "Which property from the reading step keeps a photo inside its box? And how does the height follow?",
            "Write a rule for img with max-width 100% and height auto",
          ],
        },
        {
          kind: "quiz",
          title: "A box that's too wide for the page",
          question:
            "This box should be exactly as wide as the page, but on a phone it sticks out a little on the right. Why?",
          code: {
            lang: "css",
            src: ".story {\n  width: 100%;\n  padding: 1rem;\n}",
          },
          options: [
            "`100%` is the width of the screen, and not of the page",
            "The `width` is only for the content, and the padding is added to it",
            "The padding pushes the whole page to the right",
          ],
          answer: 1,
          why: "On a page of 320 pixels, the content is 320 wide. The padding adds 16 pixels on each side, so the box is 320 + 32 = 352 wide. With `box-sizing: border-box` the width includes the padding and the border, so the box stays 320. Many sites set that for every element, with `* { box-sizing: border-box; }`. The `*` selects all elements",
        },
        {
          kind: "read",
          title: "Give every photo the same shape",
          body: "Photos often have different shapes, and in a list that looks messy. `aspect-ratio` sets the shape of the box: `4 / 3` is 4 wide and 3 high, and `1` is a square. It only works with `height: auto`, because otherwise the height from the HTML is used.\n\nA photo with another shape gets stretched or squeezed to fill that box. With `object-fit: cover` it keeps its own shape. It becomes just big enough to fill the box, and the browser cuts off what sticks out.\n\nSo the code below makes every `.portrait` as wide as the element around it, and square. The face isn't squeezed, but the edges of the photo can be missing.",
          code: {
            lang: "css",
            src: ".portrait {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 1;\n  object-fit: cover;\n}",
          },
        },
        {
          kind: "write",
          title: "Two photos with different shapes",
          prompt:
            "One of these photos is wide and the other is tall. Make both as wide as their card, with the shape `4 / 3`. The kites shouldn't look stretched or squeezed, but a part of the photo can be cut off",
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
                say: "The photos don't both have the shape 4 / 3 yet, 4 wide and 3 high",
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
                say: "The purple kite looks squeezed, because its photo has another shape than the box",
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
            "Think of four things: the width, the height, the shape, and what happens to a photo with another shape",
            "The rule for .portrait in the last reading step has the same four properties. Which value is different here?",
            "Write a rule for img with width 100%, height auto, aspect-ratio 4 / 3 and object-fit cover",
          ],
        },
      ],
    },
    {
      slug: "rows-and-columns",
      title: "Rows and columns with grid",
      summary: "Line things up next to each other and below each other",
      blocks: [
        {
          kind: "read",
          title: "Grid divides a box into columns",
          body: "Flex puts things in one row. With `display: grid` you make rows and columns, so things also line up with what's below them. Like flex, you set it on the element around them.\n\n`grid-template-columns` lists the width of each column. The unit `fr` is a share of the space that's there. `1fr 1fr` makes two columns with one share each, so they're equally wide. In `2fr 1fr` the first column gets two of the three shares, so it's twice as wide as the second.\n\nIn the code below, the first two elements in `.menu-card` form the first row, the next two form the second row, and so on. `gap` is the space between the columns and between the rows.",
          code: {
            lang: "css",
            src: ".menu-card {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}",
          },
        },
        {
          kind: "write",
          title: "Show six kites in three columns",
          prompt:
            "The six kites are below each other. Show them in three columns of the same width, so there are two rows of three. Put about `1rem` of space between the columns and between the rows",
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
                say: "The fourth kite should start a new row, right below the first kite",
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
                say: "There's too little space between the kites. Look at the space between the rows too",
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
            "You set the columns on the element that's around all the kites, and not on the kites",
            "The code in the reading step makes two equal columns. What do you add for a third one?",
            "Write a rule for .kites with display grid, grid-template-columns 1fr 1fr 1fr and a gap of 1rem",
          ],
        },
        {
          kind: "quiz",
          title: "Calculate the width of a column",
          question:
            "A box is 800px wide, and there's no gap. Its columns are `grid-template-columns: 200px 1fr 2fr`. How wide is the last column?",
          options: ["533px", "600px", "400px"],
          answer: 2,
          why: "The column of 200px is taken off first, so 800 - 200 = 600px is left. `1fr` and `2fr` are three shares together, and each share is 600 / 3 = 200px. The last column gets two shares, so 400px. For 533px you'd divide the full 800px into three shares, but `fr` only divides what's left",
        },
        {
          kind: "write",
          title: "A photo that's twice as wide as the text",
          prompt:
            "Put the photo of the Dragon next to its heading and text, with the photo on the left. The column of the photo is twice as wide as the column of the text, and there's `1rem` of space between them",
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
                say: "The photo and the text aren't next to each other yet",
                ok: (page) => page.row([page.one("img"), page.one("div")]),
              },
              {
                say: "The column of the photo isn't twice as wide as the column of the text",
                ok: (page) => {
                  const ratio =
                    page.box(page.one("img")).width /
                    page.box(page.one("div")).width
                  return ratio > 1.85 && ratio < 2.2
                },
              },
              {
                say: "The text touches the photo",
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
            "You need two columns. How many shares does each of them get?",
            "Look at the HTML. Which element has both the photo and the div with the text directly inside it?",
            "Write a rule for .kite with display grid, grid-template-columns 2fr 1fr and a gap of 1rem",
          ],
        },
        {
          kind: "write",
          title: "A heading over both columns",
          prompt:
            "The heading is directly inside the grid now, so it only gets the first column, and the photo and the text moved. Let the heading go over both columns, with the photo and the text below it. `grid-column` says at which line of the grid an element starts and ends. Lines are counted from the left, from 1, and `-1` is the last one. So `1 / -1` goes from the first line to the last",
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
                say: "The heading is still in only one column",
                ok: (page) =>
                  page.box(page.one("h1")).width >
                  page.box(page.one(".kite")).width - 4,
              },
              {
                say: "The photo and the text should be next to each other, below the heading",
                ok: (page) =>
                  page.row([page.one("img"), page.one("p")]) &&
                  page.column([page.one("h1"), page.one("img")]),
              },
            ],
          },
          hints: [
            "This time you style one element inside the grid. The grid itself can stay as it is",
            "Two columns have three lines: one on the left, one between them and one on the right. Where does the heading start, and where does it end?",
            "Write a rule for h1 that sets grid-column to 1 / -1",
          ],
        },
      ],
    },
    {
      slug: "as-many-as-fit",
      title: "As many columns as fit",
      summary: "Write one grid rule that works on a phone and on a laptop",
      blocks: [
        {
          kind: "read",
          title: "The browser can work out the number of columns",
          body: "Three columns look fine on a laptop, but on a phone they're much too narrow. So instead of the number of columns, you tell the browser how wide a column has to be at least.\n\n`minmax(12rem, 1fr)` is a column that's at least `12rem` wide and takes a share of the space that's left. `repeat(auto-fit, ...)` makes as many of those columns as fit next to each other.\n\nNormally `12rem` is 12 × 16 = 192 pixels. In a box of 600 pixels without a gap, three of them fit, because 3 × 192 = 576. The 24 pixels that are left get divided, so each column is 200 wide. In a box of 320 pixels only one fits.",
          code: {
            lang: "css",
            src: ".cakes {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(12rem, 1fr));\n}",
          },
        },
        {
          kind: "write",
          title: "A gallery for every screen",
          prompt:
            "Let the browser work out how many kites fit next to each other. Each column is at least `14rem` wide, the columns share the space that's left, and the gap is `1rem`. Drag the edge of the screen to see the number of columns change",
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
                say: "On a wide screen three kites should fit next to each other",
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
                say: "On a screen between those two, two kites should fit next to each other",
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
            "You don't write down how many columns there are. What do you tell the browser about one column?",
            "The rule for the cakes in the reading step does this too. The least width is different here, and there's a gap",
            "Write a rule for .kites with display grid, grid-template-columns repeat(auto-fit, minmax(14rem, 1fr)) and a gap of 1rem",
          ],
        },
        {
          kind: "quiz",
          title: "The gallery with bigger text",
          question:
            "On a laptop, three columns of at least `14rem` fit next to each other. Somebody makes the text in their browser twice as big. What happens to the columns?",
          options: [
            "There are fewer next to each other, because `14rem` is twice as wide now",
            "There are still three, and the names are cut off",
            "There are more next to each other, because the photos get smaller",
          ],
          answer: 0,
          why: "A `rem` follows the text size. `14rem` is normally 14 × 16 = 224 pixels, and with text that's twice as big it's 14 × 32 = 448. So fewer columns fit, but each one is wide enough for the bigger names. With a least width in `px` there would still be three, and the names would hardly fit",
        },
        {
          kind: "write",
          title: "A column that's wider than the phone",
          prompt:
            "These columns are at least `24rem` wide, which is 384 pixels, and many phones are narrower. So the kites stick out there. With bigger text the same happens to smaller columns. Change the columns so that the least width is `24rem`, but never more than the width of the box around them. `min(100%, 24rem)` gives the smaller of its two values",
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
                say: "On a wide screen two kites should fit next to each other",
                ok: (page) => page.row(page.all(".card").slice(0, 2)),
              },
              {
                at: 900,
                say: "On a wide screen the columns are narrower than 24rem now",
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
            "Look at the columns in the given code. Which value is too big on a phone?",
            "The first value of minmax is the least width. What should go there, so that it's smaller when the box is narrow?",
            "Write a rule for .kites with the same columns, but with minmax(min(100%, 24rem), 1fr)",
          ],
        },
        {
          kind: "sort",
          title: "One row or a table of rows and columns",
          question: "What would you use for each of these?",
          groups: ["Flexbox", "Grid"],
          items: [
            {
              text: "Tags under a story, like wind, paper and festival, each as wide as its word",
              group: 0,
              why: "They only have to follow each other. If they lined up with the tags below, there would be big spaces between short words",
            },
            {
              text: "Forty photos that line up next to each other and below each other",
              group: 1,
              why: "The photos have to line up in two directions, so every row needs the same columns",
            },
            {
              text: "A logo at one end of the header and the menu at the other",
              group: 0,
              why: "It's one row with two things in it, and the space that's left goes between them",
            },
            {
              text: "A month on a calendar, with the days of the week on top",
              group: 1,
              why: "Every Monday has to be right below the Monday before it, so every row needs the same columns",
            },
            {
              text: "An icon and a word next to each other in a button",
              group: 0,
              why: "It's one row with two things in it, and there's nothing below that they have to line up with",
            },
            {
              text: "Price cards that are all equally wide, also when the last row isn't full",
              group: 1,
              why: "The cards in the last row have to stay as wide as the ones above them, so they need the same columns",
            },
          ],
          hint: "Do the things in the second row have to line up with the things in the first row?",
        },
      ],
    },
    {
      slug: "more-room",
      title: "Another layout on a wide screen",
      summary: "Use a media query to change the page when there's more space",
      blocks: [
        {
          kind: "read",
          title: "A media query checks the width of the screen",
          body: "Sometimes a page needs a different layout on a wide screen, for example two parts next to each other instead of below each other. For that you use a media query. The rules inside `@media (width >= 45rem)` only count when the screen is at least `45rem` wide, which is normally 45 × 16 = 720 pixels.\n\nWrite the rules for a phone first. That's little work, because elements already go below each other by themselves. After that, put only what changes on a wide screen inside the media query.\n\nIn the code below, `.recipe` gets two columns from `45rem` on. On a narrower screen the browser skips that rule, so its parts stay below each other.",
          code: {
            lang: "css",
            src: "@media (width >= 45rem) {\n  .recipe {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}",
          },
        },
        {
          kind: "write",
          title: "Move the menu to the left",
          prompt:
            "On a phone the menu is above the text, and that can stay. On a screen of `45rem` and wider, put the menu on the left in a column of `12rem`, and let the text have the rest of the width",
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
                say: "On a phone the menu is next to the text, and then there's too little space to read. It should be above the text there",
                ok: (page) => page.column([page.one("nav"), page.one("main")]),
              },
              {
                at: 640,
                say: "It changes too early. At 640px, which is 40rem, the menu should still be above the text",
                ok: (page) => page.column([page.one("nav"), page.one("main")]),
              },
              {
                at: 740,
                say: "It changes too late. A screen of 740px is already wider than 45rem",
                ok: (page) => page.row([page.one("nav"), page.one("main")]),
              },
              {
                at: 900,
                say: "The column of the menu is too wide. It should be about 12rem",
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
            "The page is already right on a phone, so you only write what changes on a wide screen",
            "You need a rule inside a media query. Which element has both the menu and the text directly inside it?",
            "Write @media (width >= 45rem), and in it a rule for .page with display grid and the columns 12rem 1fr",
          ],
        },
        {
          kind: "quiz",
          title: "Choose the width where the layout changes",
          question:
            "How do you find out at which width a layout should change, like the `45rem` in the last exercise?",
          options: [
            "Look up the screen sizes of the phones and tablets that sell best",
            "Make the window slowly wider, and see when there's enough space for the new layout",
            "Always use the same three widths, for phones, tablets and laptops",
          ],
          answer: 1,
          why: "There are phones and tablets of many sizes, new ones keep coming, and a window on a laptop can have any width. So a list of devices is never complete. But you do know your own content: the menu needs about `12rem`, and the text next to it needs enough space to read well. The width where both fit is the right one",
        },
        {
          kind: "write",
          title: "A wide button on a phone",
          prompt:
            "On a phone, the order button should be as wide as the page, so people can easily press it with either thumb. On a screen of `40rem` and wider, it should only be as wide as its text. For that, `width` has the value `auto`",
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
                say: "It changes too early. A screen of 600px is narrower than 40rem, so the button should still be as wide as the page",
                ok: (page) =>
                  page.box(page.one("button")).width >
                  page.box(page.one("main")).width - 4,
              },
              {
                at: 660,
                say: "On a screen wider than 40rem the button is still as wide as the page. Which of your rules comes last?",
                ok: (page) => page.box(page.one("button")).width < 300,
              },
              {
                at: 800,
                say: "On a wide screen the button is still as wide as the page. Which of your rules comes last?",
                ok: (page) => page.box(page.one("button")).width < 300,
              },
              {
                say: "Something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "You need two rules for the button: one for every screen, and one only for wide screens",
            "A media query doesn't make a selector more specific. So of the two rules, the one that comes later wins",
            "First write a rule for button with width 100%. Below it comes @media (width >= 40rem), and in it a rule for button with width auto",
          ],
        },
        {
          kind: "quiz",
          title: "Hide the opening hours on a phone",
          question:
            "There's little space on a phone, so a teammate hides the opening hours there with `display: none`. What do you say?",
          options: [
            "That's fine, because people who need them can open the page on a laptop",
            "That's fine, because a screen reader still reads them aloud",
            "Don't do it. Make them shorter or move them, because people who are on their way need them too",
          ],
          answer: 2,
          why: "Someone on the street looks up the opening hours on a phone, and may not have a laptop at all. With `display: none` the text is gone for everyone on that screen, also for a screen reader. If people really can do without something on a phone, ask yourself if the page needs it on a laptop",
        },
      ],
    },
    {
      slug: "ask-the-box",
      title: "Change a card by the width of its box",
      summary: "Use a container query for a card that's used in several places",
      blocks: [
        {
          kind: "read",
          title: "A container query checks the width of a box",
          body: "The same card can be used in the middle of a page and in a narrow column next to it. `@media` can't tell those two apart, because it only looks at the screen, and that's the same for both cards.\n\n`@container` looks at the width of a box around the element. This is called a container query. First you have to say which box may be measured, with `container-type: inline-size`. `inline-size` is the size in the direction of the text, so normally it's the width.\n\nIn the code below, `.place` is the box around the cake. When that box is at least `20rem` wide, the parts of `.cake` go next to each other. In a narrower box they stay below each other.",
          code: {
            lang: "css",
            src: ".place {\n  container-type: inline-size;\n}\n@container (width >= 20rem) {\n  .cake {\n    display: flex;\n  }\n}",
          },
        },
        {
          kind: "write",
          title: "Two cards in boxes of different widths",
          prompt:
            "The Dragon is in the wide column and the Fish is in the narrow one. The boxes around the cards are a `main` and an `aside`, an element for things next to the main content. Both have the class `place`. When the box around a card is at least `22rem` wide, put the photo and the text of that card next to each other. In a narrower box they stay below each other",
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
                say: "There's room for the Dragon, but its photo and text are still below each other. May the box around the card be measured?",
                ok: (page) =>
                  page.row([page.one("main img"), page.one("main .card div")]),
              },
              {
                at: 900,
                say: "The column of the Fish is too narrow for a photo next to text, so there they should be below each other",
                ok: (page) =>
                  page.column([
                    page.one("aside img"),
                    page.one("aside .card div"),
                  ]),
              },
              {
                at: 320,
                say: "On a phone both boxes are narrower than 22rem, so the photo and the text should be below each other",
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
                say: "The two cards overlap each other",
                ok: (page) =>
                  page.column([
                    page.one("main .card div"),
                    page.one("aside img"),
                  ]),
              },
              {
                at: 600,
                say: "On a screen of 600px both boxes are wider than 22rem, so in both cards the photo and the text should be next to each other",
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
            "You need two rules. The first says which boxes may be measured, and the second says what changes in a wide box",
            "The box that's measured is .place. The element that changes is .card, which is inside it",
            "Give .place container-type inline-size. Then write @container (width >= 22rem), and in it a rule for .card with display grid and two columns",
          ],
        },
        {
          kind: "quiz",
          title: "A container query that never does anything",
          question:
            "Somebody writes this, and `.card` is the only element with a `container-type`. The card never changes, however wide it gets. Why not?",
          code: {
            lang: "css",
            src: ".card {\n  container-type: inline-size;\n}\n@container (width >= 20rem) {\n  .card {\n    display: flex;\n  }\n}",
          },
          options: [
            "A card can't react to its own width, only to the width of a box around it",
            "A box can only be measured when it has a `height` too",
            "`display: flex` only works inside `@media`, because it depends on the screen",
          ],
          answer: 0,
          why: "`@container` looks for a box around the card that has a `container-type`, and here there is none. If an element could react to its own width, the change could make it narrower again, and then the rule wouldn't count anymore. So put `container-type` on an element around the card",
        },
        {
          kind: "sort",
          title: "Measure the screen or the box",
          question:
            "Each of these changes when there's more space. Which width should decide that?",
          groups: ["The screen", "The box"],
          items: [
            {
              text: "The whole page gets a second column on a laptop",
              group: 0,
              why: "This is the layout of the page itself, so it depends on the width of the window",
            },
            {
              text: "A search field that's used in the header and in a small panel on the same page",
              group: 1,
              why: "Both fields are visible at the same time, and only one of them has little space",
            },
            {
              text: "A calendar that other teams put on their own pages, in any place",
              group: 1,
              why: "You don't know how much space it gets on those pages, so it has to follow the place it's put in",
            },
            {
              text: "The main menu, which becomes a row at the top when there's room",
              group: 0,
              why: "There's only one main menu, and it's always as wide as the window",
            },
            {
              text: "A news item that's large on the front page and small in a list next to it",
              group: 1,
              why: "The large one and the small one are in the same window, so the width of the window is the same for both",
            },
          ],
          hint: "Can the same thing be wide in one place and narrow in another, at the same moment?",
        },
      ],
    },
    {
      slug: "order-you-hear",
      title: "The order on the screen and in the HTML",
      summary:
        "Keep the page logical for someone with a keyboard or a screen reader",
      blocks: [
        {
          kind: "read",
          title: "CSS only changes the order on the screen",
          body: "CSS can show elements in a different order than the HTML. `order` moves an element forward or back in a flex or grid box, and `flex-direction: row-reverse` turns a row around.\n\nThe HTML itself doesn't change. The Tab key and a screen reader still follow the order in the HTML. So someone who uses the Tab key sees the focus, the line around the element they're at, jump from one side to the other. That's why the right order belongs in the HTML.\n\nIn the drawing, the kites are three elements. The string is the order in the HTML, and Budi follows it with his screen reader. Ana looks at the places in the sky, which is the order on the screen.",
          figure: "string",
        },
        {
          kind: "quiz",
          title: "Tab in a reversed row",
          question:
            "In the HTML the buttons are Save, Delete, Back. With `flex-direction: row-reverse` the screen shows Back, Delete, Save. Somebody presses the Tab key once. Which button do they get to?",
          options: [
            "Back, the first one from the left",
            "Save, the last one on the right",
            "Delete, because it's in the middle in both orders",
          ],
          answer: 1,
          why: "The Tab key follows the HTML, and Save comes first there. On the screen that's the button on the right, so with each press the focus moves to the left. Someone who has zoomed in on the left side of the page doesn't even see where it is",
        },
        {
          kind: "write",
          title: "Put the name first again",
          prompt:
            "Elements with a lower `order` come first, and without it the value is `0`. Somebody used it here, so the screen shows the button, then the price, then the name. The HTML has them in the logical order. Write rules that make the screen show that order again: the name, the price, the button",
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
                say: "The screen doesn't show the name, then the price, then the button yet. Are your rules specific enough to win from the ones above?",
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
            "Without any order in the CSS, the elements would be in the order of the HTML. Which value is the same as having none?",
            "Elements with the same number keep the order of the HTML. Your selectors have to be as specific as the given ones",
            "Use the three selectors from the given code again, and give all of them order 0",
          ],
        },
        {
          kind: "write",
          title: "Write the card in the right order",
          prompt:
            "The card for a new kite is still empty. Write the HTML in the order people should read it: the name `Bird` as a heading of level 2, then a paragraph with the price `$18`, then a button that says `Order Bird`. The given CSS already puts them in a row",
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
                say: "There's no heading of level 2 called Bird yet",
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
                say: "The order isn't right. A screen reader should say the name first, then the price, then the button",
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
            "You need three elements. A screen reader reads them in the order you write them",
            "The name is a heading, the price is ordinary text, and the last one is something people press",
            "Write an h2 with Bird, a p with $18, and a button with Order Bird",
          ],
        },
        {
          kind: "essay",
          title: "Explain what order does to the pay button",
          question:
            "On the page of the basket, the HTML has the total, then the rules for returns with a link in them, then the button Pay now. A teammate wants people to pay faster, so they give the button `order: -1`. Now it's at the top of the screen. Explain what changes for someone with a keyboard and for someone with a screen reader. What would you do instead?",
          points: [
            "order only changes the picture: Tab and the screen reader still follow the HTML, so the button still comes last for them",
            "What people see and where the keyboard goes no longer match, so the focus jumps around and is confusing",
            "Move the button in the HTML itself (if it really belongs first), so everybody gets the same order",
          ],
          sample:
            "The order property only changes the place on the screen. A screen reader still reads the total, then all the rules, and only then the button. Someone with a keyboard sees the button at the top and presses Tab, but gets to the link in the rules first. After another press the focus jumps up to the button, which is confusing. If people should be able to pay first, move the button in the HTML. Then the screen, the keyboard and the screen reader all have the same order, and you don't need the line with order.",
        },
      ],
    },
    {
      slug: "longer-words",
      title: "Leave room for longer text",
      summary:
        "Keep a page whole with long names, translations and bigger text",
      blocks: [
        {
          kind: "read",
          title: "A fixed height is too small for longer text",
          body: "You test a card with a short name like Fish. Later there's a kite with a long name, somebody translates the page, or a visitor makes the text bigger. Then the text needs more lines.\n\nA box with a fixed `height` doesn't grow, so the extra lines come out at the bottom or get cut off. Without a `height`, a box is always as high as its content. If it also needs a certain height when there's little text, use `min-height`. The box is then at least that high, and still grows with the text.\n\nIn the drawing, the first board has a fixed `height`. The last one has a `min-height`.",
          figure: "sign",
        },
        {
          kind: "write",
          title: "A card that cuts off a long name",
          prompt:
            "This card fits a short name like Fish. With the name The Great Dragon of the Southern Sea, half of the name is gone, because `overflow: hidden` hides everything that doesn't fit in the box. Make the card grow with its text, whatever the name is. With a short name it should still be at least `6rem` high",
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
                say: "A long name doesn't fit in the card. Words are cut off, or they come out of it",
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
                say: "This name fits now, but an even longer one is cut off again. There's no fixed height that's right for every name",
                ok: (page) => {
                  const card = page.one(".card")
                  return card.scrollHeight <= card.clientHeight + 1
                },
              },
              {
                say: "With a short name, the card is less than 6rem high now",
                ok: (page) => page.box(page.one(".card")).height >= 95,
              },
              {
                swap: [["Fish", "The Great Dragon of the Southern Sea"]],
                say: "The text of the card covers the text below it",
                ok: (page) =>
                  page.gap(page.one(".card p"), page.all("p").at(-1)!) >= 0,
              },
              {
                at: 320,
                say: "The card is wider than a phone now",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "One property in the given code keeps the card from growing. Which one is it?",
            "The value auto lets the height follow the content again. Which property sets the least height?",
            "Write a rule for .card with height auto and min-height 6rem",
          ],
        },
        {
          kind: "write",
          title: "An address without spaces",
          prompt:
            "On a phone this email address sticks out of the page. A browser normally goes to the next line only at a space or a hyphen, and this address has neither. The property `overflow-wrap` is normally `normal`. With `anywhere`, the browser may break a word at any place if it doesn't fit otherwise. Make the address fit, and keep all of it readable",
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
                say: "The address isn't on the page anymore",
                ok: (page) => page.box(page.one("p")).height > 2,
              },
              {
                say: "The address still sticks out of the page",
                ok: (page) => page.fits(),
              },
              {
                say: "A part of the address is hidden, or people have to scroll sideways to read it",
                ok: (page) => {
                  const p = page.one("p")
                  return (
                    p.scrollWidth <= p.clientWidth + 1 &&
                    page.box(p).right <= page.width + 1
                  )
                },
              },
              {
                say: "The address fits now, but the letters are too small to read",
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
            "You don't need more than one property, and its name and value are in the task",
            "Look at the HTML. Which element has the address in it?",
            "Write a rule for p that sets overflow-wrap to anywhere",
          ],
        },
        {
          kind: "read",
          title: "Pages that run from right to left",
          body: "Arabic and Hebrew are read from right to left, so a line starts on the right. A page in Arabic is mirrored: what's on the left in English is on the right there. If your CSS says `margin-left`, someone has to change that for the Arabic page.\n\nCSS also has names that follow the direction of the text. `start` is the side where a line starts, and `end` is where it ends. `inline` means along the line, and `block` means from one line to the next.\n\nIn the code below, `margin-inline-start: 2rem` is space on the left in English and on the right in Arabic. `text-align: start` puts the text against the side where the line starts.",
          code: {
            lang: "css",
            src: ".tip {\n  margin-inline-start: 2rem;\n  padding-inline-end: 1rem;\n  text-align: start;\n}",
          },
        },
        {
          kind: "write",
          title: "A line at the start of a note",
          prompt:
            "Give the note a line on the side where its text starts, with `border-inline-start` and the value `4px solid teal`. Put `1rem` of space between the line and the text. In English the line is on the left, and in the Arabic version it should be on the right without another rule",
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
                say: "There's no line at the start of the note yet",
                ok: (page) =>
                  page.px(page.one(".note"), "border-left-width") >= 2,
              },
              {
                say: "The text touches the line",
                ok: (page) =>
                  page.room(page.one(".note")).left >=
                  page.px(page.one(".note"), "border-left-width") + 8,
              },
              {
                say: "The line should only be on the side where the text starts, and not all around the note",
                ok: (page) =>
                  page.px(page.one(".note"), "border-right-width") === 0,
              },
              {
                swap: [['dir="ltr"', 'dir="rtl"']],
                say: "In the version that's read from right to left, the line is on the side where the text ends",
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
            "You need two properties: one for the line, and one for the space between the line and the text",
            "The space is between the content and the border. Is that padding or margin? And on which side is it?",
            "Write a rule for .note with border-inline-start 4px solid teal and padding-inline-start 1rem",
          ],
        },
      ],
    },
    {
      slug: "stay-in-view",
      title: "Keep a header on the screen",
      summary: "Use sticky without covering the text",
      blocks: [
        {
          kind: "read",
          title: "Sticky and fixed stay in view in different ways",
          body: "An element with `position: sticky` scrolls along with the page until it reaches an edge of the screen. Then it stays there, as long as the element around it is still on the screen. You have to say which edge that is, for example with `top: 0` or `bottom: 0`.\n\nAn element with `position: fixed` is always at the same place on the screen. The difference is the space on the page. A sticky element keeps its own space. A fixed one doesn't, so the rest of the page moves up and it covers a part of that.\n\nIn the code below, `.day` is the date above a list of messages, for example. It stays at the top while you scroll through that day.",
          code: {
            lang: "css",
            src: ".day {\n  position: sticky;\n  top: 0;\n}",
          },
        },
        {
          kind: "write",
          title: "Keep the menu in view while scrolling",
          prompt:
            "When you scroll this page, the header with the menu disappears. Keep it at the top of the screen while people scroll. At the start of the page, it shouldn't cover the heading below it",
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
                say: "The header disappears when you scroll",
                ok: (page) =>
                  page.scrolled(300, () => {
                    const { top, bottom } = page.seen(page.one(".top"))
                    return top > -2 && top < 40 && bottom > 10
                  }),
              },
              {
                say: "Before you scroll, the header already covers the heading of the page",
                ok: (page) =>
                  page.gap(page.one(".top"), page.one("h1")) >= 0 &&
                  page.box(page.one("h1")).top > page.box(page.one(".top")).top,
              },
              {
                say: "The header takes most of the screen",
                ok: (page) => page.box(page.one(".top")).height < 160,
              },
              {
                say: "While you scroll, the text goes over the header",
                ok: (page) =>
                  page.scrolled(300, () => page.onTop(page.one(".top"))),
              },
              {
                say: "While you scroll, you can see the text through the header",
                ok: (page) => page.contrast(page.one(".top a")) >= 4.5,
              },
            ],
          },
          hints: [
            "The header has to keep its own space on the page. Which of the two kinds of position does that?",
            "You need two properties: one for the kind of position, and one for the edge where it stays",
            "Write a rule for .top with position sticky and top 0",
          ],
        },
        {
          kind: "quiz",
          title: "A sticky header that still scrolls away",
          question:
            "Somebody writes only `position: sticky` in the rule for the header. It still scrolls away with the rest of the page. What's missing?",
          options: [
            "A `background`, so the browser knows which part has to stay",
            "A fixed `height`, so the browser knows how much space to keep free",
            "The edge where it has to stay, like `top: 0`",
          ],
          answer: 2,
          why: "A sticky element stays when it reaches the edge you named. Without `top` or `bottom`, there's no edge for a page that scrolls up and down, so it never stops. The browser shows no error for that. A `background` is useful, because otherwise you see the text through the header, but it doesn't make it stay",
        },
        {
          kind: "write",
          title: "A heading that's hidden behind the header",
          prompt:
            "Press Care in the header. That link jumps to the heading Taking care of it, but the heading ends up behind the header. `scroll-padding-top` on the `html` element tells the browser how much space to keep free at the top when it jumps somewhere. The header is about `3.5rem` high. Make sure the heading is visible below it, with bigger text too",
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
                say: "After the jump, the heading is still hidden behind the header",
                ok: (page) =>
                  page.jumped(
                    page.one("#care"),
                    () =>
                      page.seen(page.one("#care")).top >=
                      page.seen(page.one(".top")).bottom - 1
                  ),
              },
              {
                say: "After the jump, the heading is too far down the screen, because too much space is kept free",
                ok: (page) =>
                  page.jumped(
                    page.one("#care"),
                    () => page.seen(page.one("#care")).top < 220
                  ),
              },
              {
                say: "The heading is visible, but the header doesn't stay on the screen anymore, so people lose the menu",
                ok: (page) =>
                  page.scrolled(
                    300,
                    () => Math.abs(page.seen(page.one(".top")).top) < 2
                  ),
              },
              {
                text: 2,
                say: "With bigger text the header is higher, and the heading is hidden behind it again",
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
            "How much space does the header take at the top of the screen? At least that much has to stay free",
            "Keep a bit more free than the header needs. Which unit gets bigger along with the text?",
            "Write a rule for html that sets scroll-padding-top to about 4.5rem",
          ],
        },
        {
          kind: "quiz",
          title: "A high header on a small screen",
          question:
            "A header stays at the top of the screen. It has a logo, a search field and two rows of links. Somebody holds their phone sideways and has set their text bigger. What happens?",
          options: [
            "Nothing special, because a header has the same height on every screen",
            "The header takes up most of the screen, so there's hardly any space left to read",
            "The browser hides the header by itself when there's little space",
          ],
          answer: 1,
          why: "A phone held sideways has a low screen, and bigger text makes the header higher. Because it stays there, it takes that space all the time. Keep such a header to one low row, or make it sticky only on a screen that's high enough, with `@media (height >= 30rem)`",
        },
      ],
    },
    {
      slug: "where-am-i",
      title: "Focus, hover and links that are easy to press",
      summary: "Help people who use a keyboard or a thumb",
      blocks: [
        {
          kind: "read",
          title: "Focus shows where the keyboard is",
          body: "Someone without a mouse goes from link to link with the Tab key. The browser draws a line around the element they're at. That element has the focus, and the line is called an outline. If you remove it, they can't see where they are.\n\nYou can style two moments in CSS. `:hover` is for when the mouse is above an element. `:focus-visible` is for when an element has the focus and people need to see it, like with the Tab key. A finger on a phone can't hover, so nothing important should depend on `:hover` alone.\n\nThe code below removes the underline of a link when the mouse is above it. With the Tab key, the link gets a dark blue outline of 3 pixels.",
          code: {
            lang: "css",
            src: "a:hover {\n  text-decoration: none;\n}\na:focus-visible {\n  outline: 3px solid navy;\n}",
          },
        },
        {
          kind: "write",
          title: "Bring back the focus outline",
          prompt:
            "Somebody removed the outline of all links and buttons with `outline: none`. Click on the page and press Tab, and you can't see where you are. Give links and buttons an outline again, but only when the keyboard is on them. Make it at least `2px` thick, in a color that stands out on white",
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
                say: "When the keyboard is on a link, nothing shows it",
                ok: (page) => page.all("a").every((a) => page.ring(a).px > 0),
              },
              {
                say: "The links have an outline, but when the keyboard is on the button, nothing shows it",
                ok: (page) => page.ring(page.one("button")).px > 0,
              },
              {
                say: "The line is there all the time, so it doesn't show where the keyboard is",
                ok: (page) =>
                  page.all("a, button").every((el) => !page.ring(el).always),
              },
              {
                say: "The outline is so thin that people can easily miss it",
                ok: (page) =>
                  page.all("a, button").every((el) => page.ring(el).px >= 2),
              },
              {
                say: "The color of the outline is too close to the white around it",
                ok: (page) =>
                  page
                    .all("a, button")
                    .every((el) => page.ring(el).contrast >= 3),
              },
            ],
          },
          hints: [
            "The outline should only appear at a certain moment. Which part of a selector says that?",
            "In the reading step only links get an outline. For links and buttons in one rule, put a comma between the two selectors",
            "Write a rule for a:focus-visible, button:focus-visible with outline 3px solid and a dark color",
          ],
        },
        {
          kind: "quiz",
          title: "A price that only shows on hover",
          question:
            "A page with photos shows the price of a kite only when the mouse is above its photo. Who may never see a price?",
          options: [
            "Nobody, because on a phone it shows when you press the photo for long",
            "Only people with an old browser",
            "People on a phone, and people who use a keyboard",
          ],
          answer: 2,
          why: "On a phone there's no mouse that can be above a photo, and a keyboard goes from link to link without hovering. So show the price all the time. You can still use `:hover` for something extra, like a darker border",
        },
        {
          kind: "write",
          title: "Show a link that skips the menu",
          prompt:
            "The first link on this page lets people with a keyboard skip the menu and go straight to the kites. The given rule puts it `10rem` above the top of the screen, so nobody sees it. Bring the link onto the screen when the keyboard is on it, and only then",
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
                say: "When the keyboard is on the link, it's still above the top of the screen",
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
                say: "The link is in the right place, but you can't read its text",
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
                say: "The link is always on the screen now. It should only show when the keyboard is on it",
                ok: (page) => page.seen(page.one(".skip")).bottom <= 0,
              },
              {
                say: "Nobody can get to the link anymore, not with a keyboard and not with a screen reader",
                ok: (page) => page.role("link", /skip/i).length === 1,
              },
            ],
          },
          hints: [
            "You need a rule for the same link that only counts when it has the focus",
            "In the given rule, top is -10rem, so that's above the screen. Which value puts it at the edge of the screen?",
            "Write a rule for .skip:focus-visible that sets top to 0",
          ],
        },
        {
          kind: "write",
          title: "Make small links easier to press",
          prompt:
            "These links go to page 1, 2 and 3 of the shop. They're so small that people on a phone often press the wrong one. Make every link at least `2.75rem` wide and high. A link is part of a line of text, and there `min-width` and `min-height` do nothing. With `display: inline-grid` they do work, and the links stay next to each other. `place-items: center` puts the number in the middle",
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
                say: "The links are still too small to press with a thumb",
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
            "Every link needs a least width and a least height. What do you have to change first, so that they work?",
            "You need four properties in one rule, and the task names all four",
            "Write a rule for a with display inline-grid, place-items center, and 2.75rem for min-width and min-height",
          ],
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Fix the page of a plant shop",
      summary: "Make a page work that was only tested on one big screen",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "What Dewi's customers complain about",
          body: "Dewi sells plants. Her cousin built the site on a big screen, and there it looks good. Now the first customers write that things go wrong.\n\nOn a phone, the page of a plant is wider than the screen, so they have to scroll sideways. In the list of plants, a long name gets cut off. The bar with the order button hides the last line of the page. And people who use a keyboard can't see which link or button they're at.\n\nThe cousin is on holiday, so you fix it. First you make the page of one plant fit, then the list, and then the bar and the outline. At the end you answer three ideas the cousin has.",
        },
        {
          kind: "write",
          title: "Make the page of one plant fit",
          prompt:
            "The two columns have fixed widths, and the photo is very big. On a phone, the photo and the text should be below each other, and nothing should stick out of the page. On a screen of `45rem` and wider they should be next to each other, in two columns of the same width. The plant in the photo shouldn't look squeezed",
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
                say: "Something still sticks out of the page. Look at the columns and at the photo",
                ok: (page) =>
                  page.fits() && page.box(page.one("img")).width > 100,
              },
              {
                at: 320,
                say: "On a phone the photo and the text should be below each other",
                ok: (page) =>
                  page.column([page.one("img"), page.one(".plant div")]),
              },
              {
                at: 900,
                say: "On a wide screen the photo and the text should be next to each other",
                ok: (page) =>
                  page.row([page.one("img"), page.one(".plant div")]),
              },
              {
                at: 900,
                say: "The column of the photo and the column of the text aren't equally wide",
                ok: (page) =>
                  Math.abs(
                    page.box(page.one("img")).width -
                      page.box(page.one(".plant div")).width
                  ) < 8,
              },
              {
                say: "The plant looks squeezed, because the height of the photo didn't follow its width",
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
                say: "It changes too early. A screen of 640px is only 40rem wide",
                ok: (page) =>
                  page.column([page.one("img"), page.one(".plant div")]),
              },
              {
                at: 320,
                text: 2,
                say: "With bigger text on a phone, something sticks out of the page",
                ok: (page) => page.fits(),
              },
            ],
          },
          hints: [
            "There are three things to change: the photo, the columns on a phone, and the columns on a wide screen",
            "Start with a rule for the phone, with one column. The photo needs a width it can't go over, and a height that follows",
            "Give img max-width 100% and height auto, and .plant one column. In @media (width >= 45rem), give .plant two columns of 1fr",
          ],
        },
        {
          kind: "write",
          title: "Make the list of plants fit",
          prompt:
            "The list always has three columns, and every card is `13rem` high, whatever its name is. Let the browser work out how many cards fit next to each other, with columns of at least `12rem`. Let every card get as high as its text needs, also for a plant called Philodendron xanadu variegata. On a phone with bigger text nothing should stick out either",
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
                say: "On a phone the plants are still next to each other, and there's too little space for that",
                ok: (page) => page.column(page.all(".card")),
              },
              {
                at: 900,
                say: "On a wide screen all three plants should fit next to each other",
                ok: (page) => page.row(page.all(".card")),
              },
              {
                at: 480,
                say: "On a screen of 480px, two plants should fit next to each other",
                ok: (page) =>
                  page.row(page.all(".card").slice(0, 2)) &&
                  page.column([page.all(".card")[0], page.all(".card")[2]]),
              },
              {
                swap: [["<h2>Fern", "<h2>Philodendron xanadu variegata"]],
                say: "A long name is cut off at the bottom of its card",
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
                say: "An even longer name is still cut off. The height of a card should follow its text",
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
            "You need two rules: one for the columns of the list, and one for the height of the cards",
            "A column has a least width, but it should never be wider than the box around it. And which property keeps the cards from growing?",
            "Give .plants the columns repeat(auto-fit, minmax(min(100%, 12rem), 1fr)), and .card the height auto",
          ],
        },
        {
          kind: "write",
          title: "Fix the bar and the outline",
          prompt:
            "The bar with the button should stay at the bottom of the screen while people read. At the end of the page, it shouldn't hide the last line, also with bigger text. And someone with a keyboard has to see clearly when they're at the link and when they're at the button",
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
                say: "At the end of the page, the line about Friday is hidden behind the bar",
                ok: (page) =>
                  page.scrolled(
                    100000,
                    () =>
                      page.seen(page.one(".last")).bottom <=
                      page.seen(page.one(".bar")).top + 1
                  ),
              },
              {
                say: "When the keyboard is on the link or on the button, it's hard to see",
                ok: (page) =>
                  page
                    .all("a, button")
                    .every(
                      (el) => page.ring(el).px >= 2 && !page.ring(el).always
                    ),
              },
              {
                say: "The color of the outline is too close to the color around it",
                ok: (page) =>
                  page
                    .all("a, button")
                    .every((el) => page.ring(el).contrast >= 3),
              },
              {
                text: 2,
                say: "With bigger text the bar is higher, and it hides the line about Friday again",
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
            "The bar covers the last line because it has no space of its own on the page. Which kind of position keeps that space?",
            "The bottom: 0 in the given code can stay. For the keyboard, look at what the last given rule removes",
            "Give .bar position sticky. Give a:focus-visible and button:focus-visible an outline of 3px in a dark color",
          ],
        },
        {
          kind: "essay",
          title: "Answer three ideas from the cousin",
          question:
            "The cousin is back, looks at your version and has three ideas. Put `!important` on the colors, because some of them did nothing. Use `order` to show the button above the photo. And set all text in `px`, so it looks the same for everybody. For each idea, explain what goes wrong and what to do instead.",
          points: [
            "!important: find out which selector is more exact and write one that's just as exact, because otherwise the next rule needs !important too",
            "order only changes the picture: keyboard and screen reader still follow the HTML, so move the button in the HTML",
            "px ignores the text size people chose in their browser: use rem so that text grows for whoever needs it",
          ],
          sample:
            "A color did nothing because another rule has a more specific selector, for example two classes against one. Write a selector that's just as specific and put your rule below it. With !important, the next rule for that color needs it too. The order property only moves the button on the screen. For someone with a keyboard or a screen reader it still comes last, so move it in the HTML if it should be first. And text in px ignores the size people chose in their browser. Dewi's mother has set her text bigger, and she'd get the small text again. With rem it's bigger for her, and it stays the same for everyone who didn't change anything.",
        },
      ],
    },
  ],
})
