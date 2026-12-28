// What we expect of the code behind an html step: the questions a check can ask, the
// screen reader text, the slips and the suggestions.
import type { PageBlock, PageCheck } from "@/lessons/types"
import { checkPage, type Page } from "@/lib/page-check"
import { readPage, showPage } from "@/lib/page-dom"
import { findFaults, lostRule } from "@/lib/page-lint"
import { readAloud } from "@/lib/page-reader"
import { suggestCss, suggestHtml } from "@/lib/suggest-page"
import { open } from "./escape"

const wrong: string[] = []
let asked = 0

function same(what: string, got: unknown, want: unknown) {
  asked++
  const [a, b] = [JSON.stringify(got), JSON.stringify(want)]
  if (a !== b) wrong.push(`${what}\n    is     ${a}\n    not    ${b}`)
}

// What a page answers, asked the way a step asks it.
async function ask<T>(
  html: string,
  css: string,
  question: (page: Page) => T,
  setting: Omit<PageCheck, "say" | "ok"> & { whole?: true } = {}
) {
  let answer: T | undefined
  const { whole, ...check } = setting
  const block: PageBlock = {
    kind: "write",
    lang: "html",
    title: "",
    prompt: "",
    solution: html,
    files: [{ name: "style.css", src: css }],
    hints: ["", "", ""],
    look: {
      whole,
      checks: [
        {
          say: "",
          ok: (page) => {
            answer = question(page)
            return true
          },
          ...check,
        },
      ],
    },
  }
  await checkPage(block, html)
  return answer
}

async function pages() {
  const two = `<div class="a">one</div><div class="b">two</div>`
  same(
    "blocks are below each other",
    await ask(two, "", (p) => [p.row(p.all("div")), p.column(p.all("div"))]),
    [false, true]
  )
  same(
    "a flex row, with a gap",
    await ask(two, "body { display: flex; gap: 20px }", (p) => [
      p.row(p.all("div")),
      p.gap(p.one(".a"), p.one(".b")),
    ]),
    [true, 20]
  )
  same(
    "a row the other way around isn't in order",
    await ask(two, "body { display: flex; flex-direction: row-reverse }", (p) =>
      p.row(p.all("div"))
    ),
    false
  )
  same(
    "something wide sticks out, on a phone only",
    await Promise.all(
      [320, 1000].map((at) =>
        ask(two, ".a { width: 600px }", (p) => p.fits(), { at })
      )
    ),
    [false, true]
  )
  same(
    "a wide table in a box that scrolls is fine",
    await ask(
      `<div class="box"><table><tr><td>x</table></div>`,
      ".box { overflow-x: auto } table { width: 900px }",
      (p) => p.fits()
    ),
    true
  )
  same(
    "text twice as big reaches rem and em, and not px",
    await ask(
      `<p class="a">x</p><p class="b">x</p><p>x</p>`,
      ".a { font-size: 1.5rem } .b { font-size: 24px }",
      (p) => p.all("p").map((el) => p.px(el, "font-size")),
      { text: 2 }
    ),
    [48, 24, 32]
  )
  same(
    "a page with its own size in %, em or a word does follow",
    await Promise.all(
      ["100%", "62.5%", "1.25em", "large"].map((size) =>
        ask(
          "<p>x</p>",
          `:root { font-size: ${size} }`,
          (p) => Math.round(p.px(p.one("p"), "font-size")),
          { text: 2 }
        )
      )
    ),
    [32, 20, 40, 36]
  )
  same(
    "a breakpoint in rem moves along with bigger text",
    await Promise.all(
      ["40rem", "40em", "640px"].map((width) =>
        ask(
          "<p>x</p>",
          `p { width: 1px } @media (width >= ${width}) { p { width: 2px } }`,
          (p) => p.px(p.one("p"), "width"),
          { text: 2, at: 700 }
        )
      )
    ),
    [1, 1, 2]
  )
  same(
    "a link jumps to where scroll-padding says",
    await ask(
      `<p id="a">a</p><p id="b">b</p>`,
      "html { scroll-padding-top: 50px } p { margin: 0; height: 2000px }",
      (p) => p.jumped(p.one("#b"), () => Math.round(p.seen(p.one("#b")).top))
    ),
    50
  )
  same(
    "a card asks its own box how wide it is",
    await ask(
      `<div class="wide"><p>x</p></div><div class="thin"><p>x</p></div>`,
      ".wide, .thin { container-type: inline-size } .wide { width: 600px } .thin { width: 200px } @container (width >= 25rem) { p { color: rgb(1, 2, 3) } }",
      (p) => p.all("p").map((el) => p.css(el, "color") === "rgb(1, 2, 3)"),
      { at: 800 }
    ),
    [true, false]
  )
  const ring = (css: string) =>
    ask("<p><a href='/x'>x</a></p>", `a { outline: none } ${css}`, (p) => {
      const { px, contrast, always } = p.ring(p.one("a"))
      return [px, Math.round(contrast), always]
    })
  same(
    "a ring for the keyboard, however it's made",
    [
      await ring("a:focus-visible { outline: 3px solid black }"),
      await ring("a:focus { box-shadow: 0 0 0 4px #000 }"),
      await ring("a:focus-visible { outline: revert }"),
      await ring("a:focus-visible { border: 2px solid black }"),
      await ring("a { outline: 3px solid black }"),
      await ring("a:focus-visible { outline: 3px solid rgb(0 0 0 / 0.05) }"),
      await ring("a:hover { outline: 3px solid black }"),
    ],
    [
      [3, 21, false],
      [4, 21, false],
      [3, 21, false],
      [2, 21, false],
      [3, 21, true],
      [3, 1, false],
      [0, 9, true],
    ]
  )
  same(
    "something behind the rest isn't on top",
    await Promise.all(
      ["1", "-1"].map((z) =>
        ask(
          `<div class="a">a</div><div class="b">b</div>`,
          `.a { position: absolute; inset: 0 0 auto; height: 50px; z-index: ${z} } .b { height: 50px; background: red }`,
          (p) => p.onTop(p.one(".a"))
        )
      )
    ),
    [true, false]
  )
  same(
    "faint text has less contrast",
    await ask(
      "<p>x</p>",
      "p { opacity: 0.2 }",
      (p) => p.contrast(p.one("p")) < 2
    ),
    true
  )
  same(
    "a page with its own size in px doesn't follow",
    await ask(
      "<p>x</p>",
      "html { font-size: 16px }",
      (p) => p.px(p.one("p"), "font-size"),
      { text: 2 }
    ),
    16
  )
  same(
    "contrast, also of a see-through color on a colored box",
    await ask(
      `<p class="a">x</p><p class="b">x</p><div><p class="c">x</p></div>`,
      ".a { color: #767676 } .b { color: oklch(0 0 0) } div { background: #000 } .c { color: rgb(255 255 255 / 0.5) }",
      (p) => p.all("p").map((el) => Math.round(p.contrast(el) * 10) / 10)
    ),
    [4.5, 21, 5.3]
  )
  same(
    "hover and focus styles only count during it",
    await ask(
      "<button>x</button>",
      "button { outline: none } button:hover { color: rgb(1, 2, 3) } button:focus-visible { outline: 3px solid red }",
      (p) => {
        const b = p.one("button")
        return [
          p.css(b, "color") === "rgb(1, 2, 3)",
          p.during("hover", b, () => p.css(b, "color")) === "rgb(1, 2, 3)",
          p.css(b, "outline-style"),
          p.during("focus-visible", b, () => p.css(b, "outline-style")),
        ]
      }
    ),
    [false, true, "none", "solid"]
  )
  same(
    "a sticky header stays, a normal one leaves",
    await ask(
      `<header>top</header><p>x</p>`,
      "body { margin: 0 } header { position: sticky; top: 0 } p { height: 3000px }",
      (p) =>
        p.scrolled(500, () => [
          p.one("header").getBoundingClientRect().top,
          p.one("p").getBoundingClientRect().top < -400,
        ])
    ),
    [0, true]
  )
  same(
    "a phone takes a page without a viewport line for a desktop",
    [
      await ask("<p>x</p>", "", (p) => p.width, { whole: true }),
      await ask(
        `<meta name="viewport" content="width=device-width, initial-scale=1"><p>x</p>`,
        "",
        (p) => p.width,
        { whole: true }
      ),
    ],
    [980, 360]
  )
  same(
    "the title, the language and where links go",
    await ask(
      `<!doctype html><html lang="en"><head><title> My page </title></head><body><a href="/menu">Menu</a> <a href="#order">Order</a></body></html>`,
      "",
      (p) => [p.title, p.lang, ...p.role("link").map((a) => p.href(a))]
    ),
    ["My page", "en", "/menu", "#order"]
  )
  same(
    "a label counts when it's seen and belongs to the field",
    await ask(
      `<label for="a">Name</label><input id="a"><label>Mail <input></label><input placeholder="Town"><label>Street</label><input><label for="e" hidden>Zip</label><input id="e">`,
      "",
      (p) => p.role("textbox").map((el) => p.label(el))
    ),
    ["Name", "Mail", "", "", ""]
  )
  same(
    "only what a screen reader finds has a role",
    await ask(
      `<h2>a</h2><h2 hidden>b</h2><h2 aria-hidden="true">c</h2><div role="heading" aria-level="3">d</div><a>e</a><img src="red-kite.jpg" alt=""><header>x</header><main><header>y</header></main>`,
      "",
      (p) => [
        p.role("heading").map((h) => [p.name(h), p.level(h)]),
        p.role("link").length,
        p.role("image").length,
        p.role("banner").length,
      ]
    ),
    [
      [
        ["a", 2],
        ["d", 3],
      ],
      0,
      0,
      1,
    ]
  )
  same(
    "a photo has its own size, and one that isn't there has none",
    await ask(
      `<img src="red-kite.jpg" alt="x"><img src="nothing.jpg" alt="">`,
      "",
      (p) => p.all("img").map((i) => (i as HTMLImageElement).naturalWidth)
    ),
    [320, 0]
  )
  same(
    "other words in the same page",
    await ask("<h1>Kite</h1>", "", (p) => p.text(p.one("h1")), {
      swap: [["Kite", "Dragon"]],
    }),
    "Dragon"
  )
}

async function zooming() {
  const zoom = (more: string) =>
    ask(
      `<meta name="viewport" content="width=device-width${more}"><p>x</p>`,
      "",
      (p) => p.canZoom
    )
  same(
    "a viewport line that stops people from zooming",
    [
      await zoom(""),
      await zoom(", initial-scale=1"),
      await zoom(", user-scalable=no"),
      await zoom(", maximum-scale=1"),
    ],
    [true, true, false, false]
  )
  same(
    "space inside a box, wherever it comes from",
    await ask(
      `<div class="a">x</div><div class="b"><p>x</p></div>`,
      ".a { padding: 10px } .b { border: 5px solid } p { margin: 0 7px }",
      (p) => p.all("div").map((el) => Math.round(p.room(el).left))
    ),
    [10, 12]
  )
}

async function reader() {
  const frame = await open()
  const doc = frame.contentDocument!
  const hear = (html: string) => {
    showPage(doc, readPage(html))
    return readAloud(doc.body).map((h) =>
      [
        h.role || "text",
        h.level ?? h.count,
        h.name || h.file,
        ...(h.facts ?? []),
        h.value,
        h.lang,
      ]
        .filter((x) => x !== undefined && x !== "")
        .join(" ")
    )
  }
  const cases: [string, string[]][] = [
    ["Just <b>some</b> words", ["text Just some words"]],
    [
      `<header><a href="/">Home</a></header><nav aria-label="Main"><ul><li><a href="/a">A</a></li><li><a href="/b">B</a></li></ul></nav>`,
      ["banner", "link Home", "navigation Main", "list 2", "link A", "link B"],
    ],
    [
      `<h1>Kites</h1><p>Made by <a href="/t">Tarno</a> here.</p>`,
      ["heading 1 Kites", "text Made by", "link Tarno", "text here."],
    ],
    [
      `<img src="red-kite.jpg" alt="A red kite"><img src="red-kite.jpg"><img src="wave.svg" alt="">`,
      ["image A red kite", "image red-kite.jpg"],
    ],
    [
      `<label for="n">Name</label><input id="n" required value="Ana"><label><input type="checkbox" checked> Post</label><input placeholder="Town">`,
      ["textbox Name required Ana", "checkbox Post checked", "textbox Town"],
    ],
    [
      `<fieldset><legend>Size</legend><label><input type="radio" name="s"> Big</label></fieldset>`,
      ["group Size", "radio Big unchecked"],
    ],
    [`<div onclick="x()">Order</div>`, ["text Order"]],
    [`<button>Order</button>`, ["button Order"]],
    [`<button><img src="wave.svg" alt=""></button>`, ["button"]],
    [`<p lang="id">Layang</p>`, ["text Layang id"]],
    [`<p hidden>a</p><p style="display:none">b</p><p>c</p>`, ["text c"]],
    [
      `<select aria-label="Color"><option>Red</option><option selected>Blue</option></select>`,
      ["combobox Color Blue"],
    ],
    [
      `<figure><img src="red-kite.jpg" alt="Kite"><figcaption>Up high</figcaption></figure>`,
      ["figure Up high", "image Kite"],
    ],
    [
      `<h2><a href="/x">Fish kite</a></h2>`,
      ["heading 2 Fish kite", "link Fish kite"],
    ],
  ]
  for (const [html, want] of cases) same(`heard: ${html}`, hear(html), want)
  // A page can't break the reading by using the document's own names.
  same(
    "names that hide the document's own",
    hear(
      `<form name="body" id="body"><img name="querySelectorAll" id="defaultView"><input name="getAttribute"></form><p>still here</p>`
    ).at(-1),
    "text still here"
  )
  frame.remove()
}

function slips() {
  const html: [string, string | undefined][] = [
    ["<h1>Kites", "openTag h1"],
    ["<h1>Kites<h1>", "openTag h1"],
    ["<ul><li>a<li>b</ul>", undefined],
    ["<p>a<p>b", undefined],
    ["<b><i>x</b></i>", "crossed i"],
    ["<b><i>x</b>", "openTag i"],
    ["<img></img>", "noClosing img"],
    ["<hi>x</hi>", "noTag hi"],
    ["x</p></div>", "strayTag p"],
    ['<a href="/x>Menu</a>', "quote <a"],
    ["<h1 Kites", "notClosed <h1"],
    ['<img src="a.jpg" alt="a > b"><br>', undefined],
    ["<button/>Go", "openTag button"],
    ["<!-- <h1> --><p>x</p>", undefined],
    ["", undefined],
  ]
  for (const [src, want] of html) {
    const [f] = findFaults(src, "html") as (
      { key: string; what: string } | undefined
    )[]
    same(`slip in ${src}`, f && `${f.key} ${f.what}`, want)
  }
  const css: [string, string | undefined][] = [
    ["p { color: red }", undefined],
    ["p { colour: red }", "noProperty colour"],
    ["p { color: rde }", "noValue color"],
    ["p { gap: 0,75rem }", "noValue gap"],
    ["p { color: red", "noBrace "],
    ["color: red", "noSelector "],
    ["p { padding: 1rem margin: 2rem }", "noSemicolon padding: 1rem"],
    ["p {\n  padding: 1rem\n  margin: 2rem;\n}", "noSemicolon padding: 1rem"],
    ["p { font-family: a\n, b }", undefined],
    ["p { padding 1rem }", "noProperty padding 1rem"],
    ["p { --own: 3px; color: var(--own) }", undefined],
    ["@media (width >= 40rem) { p { gap: 1rem; } }", undefined],
    ["/* p { */ p { margin: 0 !important }", undefined],
    ["a:hover { color: red }", undefined],
    ["@media (width >= 40rem) { width: auto; }", "noSelector "],
    ["@media (width >= 40rem) { p { width: auto } }", undefined],
    ["p { @media (width >= 40rem) { width: auto; } }", undefined],
  ]
  for (const [src, want] of css) {
    const [f] = findFaults(src, "css") as (
      { key: string; what: string } | undefined
    )[]
    same(`slip in ${src}`, f && `${f.key} ${f.what}`, want)
  }
  const finds = (selector: string) => (/^(?:p|\.note)$/.test(selector) ? 1 : 0)
  same(
    "a rule about nothing",
    ["p { color: red }", "note { color: red }", "h9 { color: red }"].map(
      (src) => lostRule(src, finds).at(0)?.key
    ),
    [undefined, "noDot", "noMatch"]
  )
  same(
    "a line inside a rule that's given",
    findFaults("color: red", "css", { before: "p {", after: "}" }),
    []
  )
}

function suggestions() {
  const at = (
    suggest: typeof suggestHtml,
    text: string,
    around: { before?: string; after?: string; other?: string } = {}
  ) => {
    const caret = text.indexOf("|")
    const src = text.replace("|", "")
    return suggest({ src, caret, ...around })?.names.slice(0, 2) ?? []
  }
  const html: [string, string[]][] = [
    ["<bu|", ["button"]],
    ["<h1>Kites</|", ["h1>"]],
    ["<ul><li>a</li></|", ["ul>"]],
    ["<a hr|", ["href"]],
    ['<input id="x" ty|', ["type"]],
    ['<input type="em|', ["email"]],
    ['<input id="mail"><label for="|', ["mail"]],
    ["plain wor|", []],
    ["<h1>Kit|es</h1>", []],
  ]
  for (const [text, want] of html)
    same(`suggested for ${text}`, at(suggestHtml, text), want)
  const other = `<h1 class="name">x</h1><p class="price old">y</p>`
  const css: [string, string[]][] = [
    [".pr|", ["price"]],
    ["h|", ["h1"]],
    ["p { colo|", ["color", "color-scheme"]],
    ["p { display: fl|", ["flex"]],
    ["p { color: red; pad|", ["padding", "padding-inline"]],
    [":root { --ink: #333 } p { color: var(--i|", ["--ink"]],
    ["@me|", ["@media"]],
    ["@media (width >= 40rem) { .pr|", ["price"]],
    ["p { color: red } |", []],
  ]
  for (const [text, want] of css)
    same(`suggested for ${text}`, at(suggestCss, text, { other }), want)
}

export async function engineProblems(): Promise<[number, string[]]> {
  await pages()
  await zooming()
  await reader()
  slips()
  suggestions()
  return [asked, wrong]
}
