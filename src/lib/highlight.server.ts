import { createHighlighterCoreSync } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import bash from "shiki/dist/langs/bash.mjs"
import go from "shiki/dist/langs/go.mjs"
import javascript from "shiki/dist/langs/javascript.mjs"
import rust from "shiki/dist/langs/rust.mjs"
import tsx from "shiki/dist/langs/tsx.mjs"
import vitesseLight from "shiki/dist/themes/vitesse-light.mjs"
import type { CodeLines } from "./highlight"

const highlighter = createHighlighterCoreSync({
  themes: [vitesseLight],
  langs: [bash, go, javascript, rust, tsx],
  engine: createJavaScriptRegexEngine(),
})

const LANGS = new Set(["bash", "go", "javascript", "js", "rust", "tsx"])

export function tokenize(src: string, lang: string): CodeLines {
  const l = lang === "js" ? "javascript" : lang
  if (!LANGS.has(l)) return src.split("\n").map((line) => [[line]])
  const { tokens } = highlighter.codeToTokens(src, {
    lang: l,
    theme: "vitesse-light",
  })
  return tokens.map((line) =>
    line.map((t) => (t.color ? [t.content, t.color] : [t.content]))
  )
}
