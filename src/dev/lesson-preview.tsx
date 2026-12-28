import { useEffect, useState } from "react"
import { FocusPlayer } from "@/components/lesson/focus-player"
import { LangProvider, loadLang } from "@/i18n"
import type { Lang } from "@/i18n/lang"
import { setPageKit } from "@/lib/page"
import { setPython } from "@/lib/python"
import { loadSteps, stepsOf } from "@/lessons/text"
import type { Block, PageBlock, WriteBlock } from "@/lessons/types"

// Any lesson without signing in, on any step: ?only=id/html/wrap/3. And the steps
// below: ?only=en/dev/pages/1 for html, ?only=en/dev/charts/1 for what's drawn next to
// Python.
export function LessonPreview({ at }: { at: string }) {
  const [lang, path, lesson, step = "1"] = at.split("/")
  const [blocks, setBlocks] = useState<Block[]>()
  useEffect(() => {
    const load = async () => {
      await loadLang(lang as Lang)
      if (path === "dev" && lesson === "charts") {
        setPython((await import("@/lib/python-kit")).pythonKit)
        return CHARTS
      }
      if (path === "dev") {
        setPageKit((await import("@/lib/page-kit")).pageKit)
        return DEMO
      }
      await loadSteps(lang as Lang, path, lesson)
      return stepsOf(lang as Lang, path, lesson, "js")
    }
    void load().then(setBlocks)
  }, [lang, path, lesson])
  if (!blocks) return null
  return (
    <LangProvider lang={lang as Lang}>
      <FocusPlayer
        // From this step on, because what's done is kept in the browser.
        blocks={blocks.slice(Number(step) - 1)}
        progressKey={`dev/${at}`}
        up={<a href="/paths" />}
        page={{ name: "Preview", short: "Preview" }}
        next={null}
        finishTitle="Done"
      />
    </LangProvider>
  )
}

const hints: PageBlock["hints"] = ["One", "Two", "Three"]

const DIGITS = [
  "7007ggg8000acag2000d67d0000a1d500009ag83001cfgg50001g2300009e0000",
  "5008cec3000c5030000g2410004gecf400040088001000b5006e12f10008eg400",
  "40008e000005g719302fc0dg409gaagb004fgge100001f9000005g300000be000",
  "40005e000001f500000b9003004e108f00aecdg6005c9bf000000b9000004e100",
  "0007bf90000ff4b4003b502a007800380068004800580085001c21d00005ge300",
  "3008cce3000bbag2000009d00000egd0000088g4000300g4001g99f2001bef300",
  "8002cga0003fa7g400980ba0003fbe10000ag900000e7d40000976a00001cg500",
  "0003cb10001eef80003g25g1004g00e6004g00b8003g20a8000afdg30001fe600",
]
const CHARTS: WriteBlock[] = [
  {
    kind: "write",
    lang: "py",
    title: "Three kinds of points",
    prompt: "Give back a score for each kind",
    before: "import numpy as np\n\ndef scores(x, y):",
    after: '\nprint("done")',
    solution: "    return np.array([3 - x, x - 3, y - 2])",
    expected: "done",
    hints,
    visual: {
      kind: "plot",
      axes: ["width", "height"],
      x: [0, 6],
      y: [0, 6],
      points: [
        [1, 1, 0],
        [2, 1.5, 0],
        [1.5, 2.5, 0],
        [4.5, 1, 1],
        [5, 2.2, 1],
        [3.8, 1.8, 1],
        [3, 5, 2],
        [2.2, 4.4, 2],
        [4.2, 5.2, 2],
      ],
      kinds: ["Button", "Parasol", "Trumpet"],
      sides: "scores(x, y)",
    },
  },
  {
    kind: "write",
    lang: "py",
    title: "One picture, 64 numbers",
    prompt: "Say what you see",
    solution: 'print("done")',
    expected: "done",
    hints,
    visual: {
      kind: "pictures",
      numbers: true,
      pictures: [{ dots: DIGITS[0].slice(1) }],
    },
  },
  {
    kind: "write",
    lang: "py",
    title: "What it reads",
    prompt: "Give an answer and a chance for each picture",
    solution:
      'answers = [[n % 10, 0.5 + n / 20] for n in range(8)]\nprint("done")',
    expected: "done",
    hints,
    visual: {
      kind: "pictures",
      pictures: DIGITS.map((d) => ({ dots: d.slice(1), real: Number(d[0]) })),
      says: "answers",
    },
  },
]
const DEMO: PageBlock[] = [
  {
    kind: "write",
    lang: "html",
    title: "The name of the page",
    prompt:
      "Give the page a heading that says Kites by Pak Tarno, and a photo of a kite from `red-kite.jpg` that says what it shows",
    solution:
      '<h1>Kites by Pak Tarno</h1>\n<img src="red-kite.jpg" alt="A red and yellow kite">\n<p>I make every kite by hand, from bamboo and paper.</p>\n<a href="/map">Find me</a>',
    hints,
    look: {
      checks: [
        {
          say: "A screen reader finds no heading on this page",
          ok: (page) => page.role("heading").length > 0,
        },
        {
          say: "The photo has no words for people who can't see it",
          ok: (page) => page.role("image", /kite/i).length > 0,
        },
      ],
    },
  },
  {
    kind: "write",
    lang: "html",
    title: "Kites side by side",
    prompt:
      "Put the kites next to each other when there's room, and below each other on a phone",
    file: "style.css",
    files: [
      {
        name: "index.html",
        src: '<h1>Kites</h1>\n<div class="kites">\n  <div class="card"><img src="red-kite.jpg" alt="Red kite"><h2>Red diamond</h2></div>\n  <div class="card"><img src="fish-kite.jpg" alt="Fish kite"><h2>Fish</h2></div>\n  <div class="card"><img src="dragon-kite.jpg" alt="Dragon kite"><h2>Dragon</h2></div>\n</div>',
      },
    ],
    before: "img {\n  max-width: 100%;\n}",
    solution:
      ".kites {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));\n  gap: 1rem;\n}",
    hints,
    look: {
      widths: [320, 1000],
      checks: [
        { say: "Something sticks out of the page", ok: (page) => page.fits() },
        {
          at: 1000,
          say: "On a wide screen the kites are still below each other",
          ok: (page) => page.row(page.all(".card")),
        },
        {
          at: 320,
          text: 2,
          say: "With big text the kites don't fit anymore",
          ok: (page) => page.column(page.all(".card")) && page.fits(),
        },
      ],
    },
  },
]
