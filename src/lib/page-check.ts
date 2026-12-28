import type { PageBlock, PageCheck } from "@/lessons/types"
import { joinCode } from "./grade-write"
import { EMPTY_PAGE, hrefOf, readPage, showPage, titleOf } from "./page-dom"
import { findFaults, isBroken, lostRule, type PageFault } from "./page-lint"
import { PICS } from "./page-pics"
import { clean, isHidden, levelOf, nameOf, roleOf } from "./page-reader"

// Asks a learner's page what's in it, what it's called for a screen reader and where it
// is. The page is laid out for real, in a frame nobody sees, so every way to write it
// that ends up the same passes.

type State = "hover" | "focus" | "focus-visible" | "active"
type Many = readonly Element[]

export type Page = {
  // How wide the screen is, in px.
  width: number
  // What the tab says, and the page's language.
  title: string
  lang: string
  // Whether the page asks a phone to use its own width.
  fitsPhones: boolean
  // Whether everyone can still zoom in on it.
  canZoom: boolean
  // Elements by CSS selector. `one` gives the first, or an element that isn't on the page.
  all: (selector: string, inside?: Element) => HTMLElement[]
  one: (selector: string, inside?: Element) => HTMLElement
  // What a screen reader finds: "heading", "link", "textbox". Hidden ones don't count.
  role: (role: string, name?: RegExp, inside?: Element) => HTMLElement[]
  name: (el: Element) => string
  level: (el: Element) => number
  // A label people can see, that belongs to this field.
  label: (el: Element) => string
  text: (el?: Element) => string
  href: (el: Element) => string
  // Where it is on the page.
  box: (el: Element) => DOMRect
  // The final value of a CSS property, and the same as a number of px.
  css: (el: Element, property: string) => string
  px: (el: Element, property: string) => number
  // How far the text's color is from what's behind it, from 1 to 21.
  contrast: (el: Element) => number
  // The same for any two colors.
  between: (a: string, b: string) => number
  // The color behind something, with see-through ones mixed in.
  behind: (el: Element) => string
  // Nothing sticks out, so nobody has to scroll sideways.
  fits: () => boolean
  // All next to each other, or all below each other, in the order they're written.
  row: (els: Many) => boolean
  column: (els: Many) => boolean
  // The space between two things, sideways or up and down, whichever is there.
  gap: (a: Element, b: Element) => number
  // The space between something's edges and the words in it.
  room: (el: Element) => {
    left: number
    right: number
    top: number
    bottom: number
  }
  // Runs `ask` while the pointer or the keyboard is on something.
  during: <T>(state: State, el: Element, ask: () => T) => T
  // What shows that the keyboard is on something: how thick it is in px, and how far its
  // color is from what's around it. `always` is when it's there without the keyboard too.
  ring: (el: Element) => { px: number; contrast: number; always: boolean }
  // Whether it's on top of what's in the same place, so people really see it.
  onTop: (el: Element) => boolean
  // Runs `ask` after scrolling down this many px.
  scrolled: <T>(y: number, ask: () => T) => T
  // Runs `ask` after a link jumped to something, or the keyboard got there.
  jumped: <T>(to: Element, ask: () => T) => T
  // Where it is on the screen right now, so after scrolling too.
  seen: (el: Element) => DOMRect
}

export type LookGrade =
  | { ok: true }
  // `at` is the check that said no, `width` the screen it went wrong on,
  // and there's no `at` when only the markup is broken.
  | { ok: false; at?: number; width: number; faults: PageFault[] }

const SCREEN = 360
// What a phone pretends to be for a page that doesn't say it fits phones.
export const TINY_DESKTOP = 980
const TALL = 800
const STYLE = "style.css"

// Which of the two files the learner writes.
export const writesCss = (block: PageBlock) => block.file === STYLE

const given = (block: PageBlock, name: string) =>
  block.files?.find((f) => f.name === name)?.src ?? ""

// Both files of a step with the learner's part in it.
export function filesOf(block: PageBlock, mine: string) {
  const whole = joinCode(block.before, mine, block.after)
  return writesCss(block)
    ? { html: given(block, "index.html"), css: whole }
    : { html: whole, css: given(block, STYLE) }
}

export const swapped = (html: string, swap: PageCheck["swap"] = []) =>
  swap.reduce((all, [from, to]) => all.split(from).join(to), html)

// Somebody with bigger text has it as the browser's own size, so a page that sets its own
// size on <html> in px doesn't follow. Nothing here moves while it's measured.
const settings = (text: number) =>
  `@layer kelas-settings { html { font-size: ${text * 100}% } }`

// The browser's own size is what a % or a word like "large" on <html> starts from, and
// that can't be set from here. So those are worked out.
const WORD_SIZES: Record<string, number> = {
  "xx-small": 0.5625,
  "x-small": 0.625,
  small: 0.8125,
  medium: 1,
  large: 1.125,
  "x-large": 1.5,
  "xx-large": 2,
}
function rootSizes(css: string, text: number) {
  const sheet = new CSSStyleSheet()
  sheet.replaceSync(css)
  const walk = (rules: CSSRuleList) => {
    for (const rule of rules) {
      // In @media, a rem is always the browser's own size, whatever the page says.
      if ("media" in rule) {
        const { media } = rule as CSSMediaRule
        media.mediaText = media.mediaText.replace(
          /([\d.]+)r?em\b/g,
          (_, n: string) => `${Number(n) * text}em`
        )
      }
      if ("cssRules" in rule) walk(rule.cssRules as CSSRuleList)
      if (!("selectorText" in rule)) continue
      const { selectorText, style } = rule as CSSStyleRule
      const size = style.fontSize
      const root = /(?:^|,)\s*(?:html|:root)\s*(?:,|$)/.test(selectorText)
      // On <html> itself, Safari takes 16px for this one, whatever its size is.
      if (root)
        for (const name of [...style]) {
          if (!name.startsWith("scroll-padding")) continue
          const rem = /^([\d.]+)rem$/.exec(style.getPropertyValue(name))?.[1]
          if (rem) style.setProperty(name, `${Number(rem) * 16 * text}px`)
        }
      if (!size) continue
      if (!root) {
        if (size in WORD_SIZES)
          style.fontSize = `${WORD_SIZES[size] * text * 16}px`
        continue
      }
      if (size in WORD_SIZES)
        style.fontSize = `${WORD_SIZES[size] * text * 100}%`
      else if (/%|em/.test(size)) style.fontSize = `calc((${size}) * ${text})`
    }
  }
  walk(sheet.cssRules)
  return [...sheet.cssRules].map((r) => r.cssText).join("\n")
}

// The page's styles for somebody with text this many times bigger.
export const withText = (css: string, text: number) =>
  text === 1 ? css : `${settings(text)}\n${rootSizes(css, text)}`

const STILL =
  "*, *::before, *::after { transition: none !important; animation: none !important; scroll-behavior: auto !important }"

// A pointer can't be put on something from here, so the page's rules for it also listen
// to an attribute. An attribute weighs as much as a pseudo-class.
const STATES = /:(hover|focus-visible|focus-within|focus|active)(?![\w-])/g
const mark = (state: string) => `data-kelas-${state}`
const listen = (css: string) =>
  css
    // The browser's own ring only shows for a real keyboard.
    .replace(/(outline(?:-style)?\s*:\s*)revert(?:-layer)?/g, "$1auto")
    .replace(STATES, (all, state: string) => `:is(${all}, [${mark(state)}])`)

const styled = (css: string, text: number) =>
  `${listen(withText(css, text))}\n${STILL}`

// --- Frames to measure in ---

let bench: Promise<HTMLIFrameElement> | undefined

// One frame is enough, because checks run one after the other.
const benchFrame = () =>
  (bench ??= new Promise((done) => {
    const frame = document.createElement("iframe")
    frame.setAttribute("sandbox", "allow-same-origin")
    frame.setAttribute("aria-hidden", "true")
    frame.tabIndex = -1
    frame.style.cssText = `position:fixed;top:0;left:-9999px;height:${TALL}px;border:0;visibility:hidden;pointer-events:none`
    frame.addEventListener("load", () => done(frame), { once: true })
    frame.srcdoc = EMPTY_PAGE
    document.body.appendChild(frame)
  }))

// Pictures have no size until they're read, also the ones that are in the page itself.
// A browser that keeps one waiting can't keep the check waiting.
const pictures = (doc: Document) =>
  Promise.race([
    Promise.all(
      [...doc.images].map((img) => (img.src ? img.decode().catch(() => {}) : 0))
    ),
    new Promise((done) => setTimeout(done, 1000)),
  ])

type Setting = Required<Pick<PageCheck, "text">> & {
  width: number
  swap?: PageCheck["swap"]
  whole?: true
}

async function openPage(
  { html, css }: { html: string; css: string },
  { width, text, swap, whole }: Setting
): Promise<Page> {
  const frame = await benchFrame()
  const doc = frame.contentDocument!
  const page = readPage(swapped(html, swap))
  if (whole && !usesPhoneWidth(page)) width = TINY_DESKTOP
  for (const style of page.querySelectorAll("style"))
    style.textContent = listen(style.textContent)
  frame.style.width = `${width}px`
  doc.getElementById("css")!.textContent = styled(css, text)
  showPage(doc, page, PICS)
  await pictures(doc)
  return askPage(frame, page)
}

// --- What can be asked ---

type Rgb = [r: number, g: number, b: number, a: number]

let paint: CanvasRenderingContext2D | undefined
// Any CSS color as red, green, blue and how solid it is. The browser does the reading.
function rgb(color: string): Rgb {
  paint ??= Object.assign(document.createElement("canvas"), {
    width: 1,
    height: 1,
  }).getContext("2d", { willReadFrequently: true })!
  paint.clearRect(0, 0, 1, 1)
  paint.fillStyle = "#000"
  paint.fillStyle = color
  paint.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = paint.getImageData(0, 0, 1, 1).data
  return [r, g, b, a / 255]
}
const over = ([r, g, b, a]: Rgb, [r2, g2, b2]: Rgb): Rgb => [
  r * a + r2 * (1 - a),
  g * a + g2 * (1 - a),
  b * a + b2 * (1 - a),
  1,
]
// WCAG's relative luminance.
function light([r, g, b]: Rgb) {
  const [x, y, z] = [r, g, b].map((v) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * x + 0.7152 * y + 0.0722 * z
}
const ratio = (a: Rgb, b: Rgb) => {
  const [low, high] = [light(a), light(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

const PIXEL = 1

function askPage(frame: HTMLIFrameElement, source: Document): Page {
  const doc = frame.contentDocument!
  const win = frame.contentWindow!
  // Taken once, because an element of the page can hide the document's own names.
  const { body, documentElement: root } = doc
  const style = (el: Element) => win.getComputedStyle(el)
  const all: Page["all"] = (selector, inside = body) => [
    ...inside.querySelectorAll<HTMLElement>(selector),
  ]
  const box: Page["box"] = (el) => {
    const r = el.getBoundingClientRect()
    return new DOMRect(r.x + win.scrollX, r.y + win.scrollY, r.width, r.height)
  }

  const behindOf = (el: Element): Rgb => {
    const own = rgb(style(el).backgroundColor)
    if (own[3] === 1) return own
    const under = el.parentElement ? behindOf(el.parentElement) : null
    return over(own, under ?? [255, 255, 255, 1])
  }

  const overlap = (a: DOMRect, b: DOMRect, way: "x" | "y") =>
    way === "x"
      ? Math.min(a.right, b.right) - Math.max(a.left, b.left)
      : Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
  const inOrder = (els: Many, way: "x" | "y") =>
    els.length > 1 &&
    els.slice(1).every((el, i) => {
      const [a, b] = [box(els[i]), box(el)]
      const across = way === "x" ? "y" : "x"
      return (
        overlap(a, b, across) > PIXEL &&
        (way === "x" ? b.left - a.right : b.top - a.bottom) > -PIXEL
      )
    })

  const during: Page["during"] = (state, el, ask) => {
    const names =
      state === "focus-visible" || state === "focus"
        ? ["focus", "focus-visible"]
        : state === "active"
          ? ["active", "hover"]
          : ["hover"]
    const inside: Element[] = []
    for (let at: Element | null = el; at; at = at.parentElement) inside.push(at)
    for (const name of names) el.setAttribute(mark(name), "")
    if (names[0] === "focus")
      for (const at of inside) at.setAttribute(mark("focus-within"), "")
    const answer = ask()
    for (const name of names) el.removeAttribute(mark(name))
    for (const at of inside) at.removeAttribute(mark("focus-within"))
    return answer
  }

  // Everything around an element that can be a ring, as [thickness, color].
  const rings = (el: Element): [px: number, color: string][] => {
    const s = style(el)
    const [, shadow, spread] =
      /^((?:rgb|oklch|color|lab|hsl)[^)]*\)|#\w+|\w+)\s+\S+\s+\S+\s+\S+\s+([\d.]+)px(?!.*inset)/.exec(
        s.boxShadow
      ) ?? []
    return [
      s.outlineStyle === "auto"
        ? [3, "black"]
        : [
            s.outlineStyle === "none" ? 0 : parseFloat(s.outlineWidth),
            s.outlineColor,
          ],
      [shadow ? parseFloat(spread) : 0, shadow ?? "transparent"],
      [
        s.borderTopStyle === "none" ? 0 : parseFloat(s.borderTopWidth),
        s.borderTopColor,
      ],
    ]
  }

  return {
    width: frame.clientWidth,
    title: titleOf(source),
    lang: clean(root.getAttribute("lang")),
    fitsPhones: usesPhoneWidth(source),
    canZoom:
      !/user-scalable\s*=\s*(?:no|0|false)|maximum-scale\s*=\s*[01](?:\.\d+)?\s*(?:[,;]|$)/i.test(
        viewportOf(source)
      ),
    all,
    one: (selector, inside) =>
      all(selector, inside).at(0) ?? doc.createElement("kelas-nothing"),
    role: (role, name, inside = body) =>
      all("*", inside).filter(
        (el) =>
          roleOf(el) === role &&
          !isHidden(el) &&
          (!name || name.test(nameOf(el)))
      ),
    name: nameOf,
    level: levelOf,
    label: (el) =>
      clean(
        [
          ...((el as HTMLInputElement).labels ?? []),
          ...(el.getAttribute("aria-labelledby") ?? "")
            .split(/\s+/)
            .flatMap((id) => all(`[id="${CSS.escape(id)}"]`)),
        ]
          .filter((l) => {
            const { width, height } = l.getBoundingClientRect()
            // One that's only there for screen readers is a pixel big.
            return !isHidden(l) && width > 2 && height > 2
          })
          .map((l) => l.textContent)
          .join(" ")
      ),
    text: (el = body) => clean((el as HTMLElement).innerText),
    href: (el) => hrefOf(el) ?? "",
    box,
    css: (el, property) => style(el).getPropertyValue(property).trim(),
    px: (el, property) => parseFloat(style(el).getPropertyValue(property)) || 0,
    contrast: (el) => {
      const under = behindOf(el)
      const [r, g, b, a] = rgb(style(el).color)
      let seen = a
      for (let at: Element | null = el; at; at = at.parentElement)
        seen *= Number(style(at).opacity)
      return ratio(over([r, g, b, seen], under), under)
    },
    between: (a, b) => ratio(rgb(a), rgb(b)),
    behind: (el) => {
      const [r, g, b] = behindOf(el).map(Math.round)
      return `rgb(${r}, ${g}, ${b})`
    },
    fits: () => {
      const end = frame.clientWidth + PIXEL
      if (Math.max(root.scrollWidth, body.scrollWidth) > end) return false
      return all("*").every((el) => {
        const { left, right, width } = el.getBoundingClientRect()
        // Hidden behind an edge is as lost as sticking out. One pixel is what people
        // make of words that are only for a screen reader.
        if (width <= 1 || (left > -PIXEL && right <= end)) return true
        for (
          let at = el.parentElement;
          at && at !== body;
          at = at.parentElement
        )
          if (/auto|scroll/.test(style(at).overflowX)) return true
        return false
      })
    },
    row: (els) => inOrder(els, "x"),
    column: (els) => inOrder(els, "y"),
    gap: (a, b) => {
      const [p, q] = [box(a), box(b)]
      return Math.max(
        q.left - p.right,
        p.left - q.right,
        q.top - p.bottom,
        p.top - q.bottom
      )
    },
    room: (el) => {
      const edge = el.getBoundingClientRect()
      const words: DOMRect[] = []
      const walk = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        if (!clean(node.nodeValue)) continue
        const range = doc.createRange()
        range.selectNodeContents(node)
        words.push(...range.getClientRects())
      }
      const least = (side: (r: DOMRect) => number) =>
        words.length ? Math.min(...words.map(side)) : 0
      return {
        left: least((r) => r.left - edge.left),
        right: least((r) => edge.right - r.right),
        top: least((r) => r.top - edge.top),
        bottom: least((r) => edge.bottom - r.bottom),
      }
    },
    during,
    ring: (el) => {
      const before = rings(el)
      const around = behindOf(el.parentElement ?? el)
      const now = during("focus-visible", el, () => rings(el)).map(
        ([px, color], i) => {
          const always = String([px, color]) === String(before[i])
          return {
            // A button has a border by itself, and nobody takes that for a ring.
            px: always && i === 2 ? 0 : px,
            contrast: ratio(over(rgb(color), around), around),
            always,
          }
        }
      )
      // The one that says the most about where the keyboard is.
      const worth = (r: (typeof now)[number]) =>
        r.px ? Number(!r.always) * 100 + r.contrast : 0
      return now.sort((a, b) => worth(b) - worth(a))[0]
    },
    onTop: (el) => {
      const { left, top, width, height } = el.getBoundingClientRect()
      const hit = doc.elementFromPoint(left + width / 2, top + height / 2)
      return !!hit && (el.contains(hit) || hit.contains(el))
    },
    seen: (el) => el.getBoundingClientRect(),
    jumped: (to, ask) => {
      // Something near the end can't get to the top of a high screen. More page can.
      const more = doc.createElement("div")
      more.style.height = "2000px"
      body.appendChild(more)
      to.scrollIntoView({ block: "start", behavior: "instant" })
      const answer = ask()
      more.remove()
      win.scrollTo({ top: 0, behavior: "instant" })
      return answer
    },
    scrolled: (y, ask) => {
      win.scrollTo({ top: y, behavior: "instant" })
      const answer = ask()
      win.scrollTo({ top: 0, behavior: "instant" })
      return answer
    },
  }
}

const viewportOf = (page: Document) =>
  page.documentElement
    .querySelector('meta[name="viewport" i]')
    ?.getAttribute("content") ?? ""

export const usesPhoneWidth = (page: Document) =>
  /(?:^|[,;\s])width\s*=\s*device-width/i.test(viewportOf(page))

// --- Grading ---

let last: Promise<unknown> = Promise.resolve()

// One at a time, because they share a frame.
export function checkPage(block: PageBlock, mine: string): Promise<LookGrade> {
  const next = last.then(() => check(block, mine))
  last = next.catch(() => {})
  return next
}

async function check(block: PageBlock, mine: string): Promise<LookGrade> {
  const { checks, widths = [SCREEN], whole } = block.look
  const files = filesOf(block, mine)
  const lang = writesCss(block) ? "css" : "html"
  const faults = findFaults(mine, lang, block)
  // Opening a page costs more than asking it something, so one that's the same as
  // before stays open.
  let open: { key: string; page: Page } | undefined
  for (const [at, one] of checks.entries()) {
    for (const width of one.at ? [one.at] : widths) {
      const setting = {
        width,
        text: one.text ?? 1,
        swap: one.swap,
        whole,
      }
      const key = JSON.stringify(setting)
      if (open?.key !== key)
        open = { key, page: await openPage(files, setting) }
      let ok = false
      // A check that trips over a page it didn't expect is a no.
      try {
        ok = one.ok(open.page)
      } catch {}
      if (ok) continue
      const { page } = open
      const finds = (selector: string) => {
        try {
          return (
            page.all(`:is(${selector})`).length ||
            +/^(?:html|body)/.test(selector)
          )
        } catch {
          return 0
        }
      }
      return {
        ok: false,
        at,
        width,
        faults:
          faults.length || lang === "html" ? faults : lostRule(mine, finds),
      }
    }
  }
  const broken = lang === "html" ? faults.filter(isBroken) : []
  return broken.length
    ? { ok: false, width: widths[0], faults: broken }
    : { ok: true }
}
