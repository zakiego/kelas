import { createHighlighterCoreSync } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import bash from "shiki/dist/langs/bash.mjs"
import go from "shiki/dist/langs/go.mjs"
import javascript from "shiki/dist/langs/javascript.mjs"
import rust from "shiki/dist/langs/rust.mjs"
import tsx from "shiki/dist/langs/tsx.mjs"
import vitesseLight from "shiki/dist/themes/vitesse-light.mjs"
import { lessons as indonesian } from "@/i18n/id"
import { buildCatalog, english } from "@/lessons"
import type { Snippet } from "@/lessons/types"
import { sampleKey } from "@/lib/sample-key"

const highlighter = createHighlighterCoreSync({
  themes: [vitesseLight],
  langs: [bash, go, javascript, rust, tsx],
  engine: createJavaScriptRegexEngine(),
})

const LANGS = new Set(["bash", "go", "javascript", "js", "rust", "tsx"])

// The whole sample as [length, color] pairs, spaces and line breaks included.
function colorRuns({ src, lang }: Snippet) {
  const { tokens } = highlighter.codeToTokens(src, {
    lang: lang === "js" ? "javascript" : lang,
    theme: "vitesse-light",
  })
  const runs: [length: number, color: string][] = []
  const add = (text: string, color: string) => {
    const last = runs.at(-1)
    // Spaces have no color of their own, so they join the word before them.
    if (last && (last[1] === color || !text.trim())) last[0] += text.length
    else runs.push([text.length, color])
  }
  tokens.forEach((line, i) => {
    if (i > 0) add("\n", "")
    for (const t of line) add(t.content, t.color ?? "")
  })
  return runs
}

// Every code sample of every lesson in both languages, because the comments in
// the code are translated.
export function colorSamples() {
  const colors: string[] = []
  const samples: Record<string, number[]> = {}
  const sources = new Map<string, string>()
  const blocks = [english, buildCatalog(indonesian)].flatMap((c) =>
    c.paths.flatMap((p) => p.lessons.flatMap((l) => l.blocks))
  )
  for (const b of blocks) {
    if ((b.kind !== "read" && b.kind !== "quiz") || !b.code) continue
    if (!LANGS.has(b.code.lang)) continue
    const key = sampleKey(b.code)
    const source = `${b.code.lang}\n${b.code.src}`
    if ((sources.get(key) ?? source) !== source)
      throw new Error(`Two code samples share the key ${key}`)
    sources.set(key, source)
    samples[key] = colorRuns(b.code).flatMap(([length, color]) => {
      if (!colors.includes(color)) colors.push(color)
      return [length, colors.indexOf(color)]
    })
  }
  return { colors, samples }
}
