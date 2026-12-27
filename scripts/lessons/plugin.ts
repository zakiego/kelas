import { runnerImport, type Plugin } from "vite"
import type * as Build from "./build"

const OURS = /^virtual:(outline\/\w+|lesson-files|lesson-steps\/.+)$/

// Turns the lessons into the files the app loads: an outline per language, and the
// steps of each path on their own. Code samples get their colors here too, so no page
// waits for a server to do it and Shiki stays out of the browser.
export function lessonFiles(): Plugin {
  let result:
    Promise<{ modules: Record<string, string>; from: string[] }> | undefined

  const build = async () => {
    const { module, dependencies } = await runnerImport<typeof Build>(
      "/scripts/lessons/build.ts",
      {
        configFile: false,
        logLevel: "error",
        resolve: { tsconfigPaths: true },
      }
    )
    return { modules: module.buildFiles(), from: dependencies }
  }

  return {
    name: "lesson-files",
    resolveId: (id) => (OURS.test(id) ? `\0${id}` : undefined),
    async load(id) {
      if (!id.startsWith("\0virtual:")) return
      const name = id.slice("\0virtual:".length)
      if (!OURS.test(id.slice(1))) return
      // The browser and the server build share one run.
      const { modules, from } = await (result ??= build())
      for (const file of from) this.addWatchFile(file)
      if (!(name in modules)) throw new Error(`No lesson file called ${name}`)
      return modules[name]
    },
    watchChange() {
      result = undefined
    },
  }
}
