import { lex } from "./code-tokens"
import { fail, FAIL_RUNTIME, faultOf } from "./fault"
import { runReact, type Needs } from "./react-runner"
import {
  importsOf,
  loadSucrase,
  ownNames,
  type Files,
  type ReadyFile,
  type ScriptResult,
} from "./run-code"
import { WEB_RUNTIME } from "./web-lite"
import type { WriteBlock } from "@/lessons/types"

const APP = "App.jsx"

// Sucrase doesn't mind a <p> that ends with </div>. React's own tools do.
function checkTags(src: string) {
  const open: string[] = []
  const toks = lex(src, "jsx").filter((t) => t.t !== "com")
  let ended = false
  // A tag that starts a line, or stands behind an if, was meant to be given back.
  const lost = toks.some((t, i) => {
    const next = toks.at(i + 1)
    const last = toks.at(i - 1)
    if (!i || t.v !== "<" || next?.t !== "id" || next.s !== t.e) return false
    return t.nl || (last?.v === ")" && last.e < t.s)
  })
  if (lost) fail("tagNoReturn")
  toks.forEach((t, i) => {
    if (t.t !== "op") return
    if (t.v === "/>") {
      open.pop()
      ended = true
    }
    if (t.v !== "<" && t.v !== "</") return
    const next = toks.at(i + 1)
    // `<>` and `</>` have no name, and `a < b` isn't a tag.
    const name = next?.t === "tag" ? next.v : ""
    if (!name && !(next?.v === ">" && next.s === t.e)) return
    if (t.v === "<") {
      // Right behind another one that just ended, with nothing around the two.
      const last = toks.at(i - 1)
      if (i && !open.length && last?.v === ">" && ended) fail("tagsTogether")
      return void open.push(name)
    }
    const was = open.pop()
    ended = true
    if (was === undefined) fail("tagExtra", name)
    if (was !== name) fail("tagMismatch", was, name)
  })
  const left = open.pop()
  if (left !== undefined) fail("tagOpen", left)
}

type Program = {
  // The given code and the learner's, together.
  src: string
  block: Pick<WriteBlock, "lang" | "app" | "uses" | "sim" | "loose" | "ssr">
  // The other files of the step.
  files: Files
  web?: string
}

export const needsOf = ({ lang, ssr }: Program["block"]): Needs => ({
  server: ssr !== undefined,
  ui: lang === "tsx",
})

// The files as the worker takes them. Shows the component of the step, and `sim` is the
// step's own JavaScript that uses it. A mistake in the code comes back as a fault.
export async function readyReact(
  { src, block, files, web }: Program,
  sim = ""
) {
  const { transform } = await loadSucrase()
  const { app, uses = "", lang, loose, ssr } = block
  const typed = lang === "tsx" ? (["typescript"] as const) : []
  const change = (text: string) =>
    transform(text, {
      transforms: [...typed, "jsx", "imports"],
      jsxRuntime: "automatic",
      production: true,
      disableESTransforms: true,
    }).code
  const on = (html = "undefined") =>
    `\nconst app = await $mount(${app}, ${!loose}, ${html})`
  // With `ssr` a server draws it first, and then the browser joins.
  const show = !app
    ? ""
    : ssr === undefined
      ? on()
      : `\nconst $html = $react.onServer(${app})\n${ssr}${on("$html")}`
  const ready: Record<string, ReadyFile> = {}
  try {
    checkTags(src)
    for (const [name, text] of Object.entries(files))
      ready[name] = { src: change(text), imports: importsOf(text) }
    // Its own lines first, so a mistake is reported where the learner wrote it.
    change(src)
    ready[APP] = {
      src: [
        // Like every module.
        '"use strict"',
        FAIL_RUNTIME,
        // The same small web that http steps have, so `fetch` gets an answer.
        web === undefined ? "" : `${WEB_RUNTIME}\n${web}`,
        change([src, uses + show, sim].join("\n")),
      ].join("\n"),
      imports: importsOf(`${src}\n${uses}`),
    }
  } catch (err) {
    return { error: faultOf(err) }
  }
  return { files: ready, main: APP }
}

// Rejects only when the app itself failed.
export async function runComponent(
  program: Program,
  limit = 2000
): Promise<ScriptResult> {
  const made = await readyReact(program, program.block.sim)
  if (made.error) return { logs: [], error: made.error }
  const res = await runReact(
    made.files,
    made.main,
    limit,
    needsOf(program.block)
  )
  if (res.error && "text" in res.error)
    res.error.text = ownNames(res.error.text)
  return res
}
