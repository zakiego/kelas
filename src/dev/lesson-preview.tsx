import { useEffect, useState } from "react"
import { FocusPlayer } from "@/components/lesson/focus-player"
import { LangProvider, loadLang } from "@/i18n"
import type { Lang } from "@/i18n/lang"
import { setPageKit } from "@/lib/page"
import { loadSteps, stepsOf } from "@/lessons/text"
import type { Block, PageBlock } from "@/lessons/types"

// Any lesson without signing in, on any step: ?only=id/html/wrap/3. And the html steps
// below: ?only=en/dev/pages/1.
export function LessonPreview({ at }: { at: string }) {
  const [lang, path, lesson, step = "1"] = at.split("/")
  const [blocks, setBlocks] = useState<Block[]>()
  useEffect(() => {
    const load = async () => {
      await loadLang(lang as Lang)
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
        onExit={() => {}}
        next={null}
        finishTitle="Done"
      />
    </LangProvider>
  )
}

const hints: PageBlock["hints"] = ["One", "Two", "Three"]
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
