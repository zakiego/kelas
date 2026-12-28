// The app's own runners, by the language of a trace step.
export async function runWith({ load, loadGo, loadPython }) {
  const python = await loadPython()
  const go = await loadGo()
  const { runScript } = await load("/src/lib/run-code.ts")
  return async (lang, src) => {
    if (lang === "js") return runScript(src, "js")
    if (lang === "python") return python.run(src)
    const { text, error } = await go.run(src)
    return { logs: text.replace(/\n$/, "").split("\n"), error }
  }
}
