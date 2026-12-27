import { runnerImport, type Plugin } from "vite"
import type * as Tokenize from "./tokenize"

const ID = "virtual:code-colors"

// Colors the lessons' code samples while building, so no page waits for a server
// to do it and Shiki stays out of the browser. `src/lib/code-colors.ts` reads it.
export function codeColors(): Plugin {
  let result: Promise<{ code: string; files: string[] }> | undefined

  const build = async () => {
    const { module, dependencies } = await runnerImport<typeof Tokenize>(
      "/scripts/code-colors/tokenize.ts",
      {
        configFile: false,
        logLevel: "error",
        resolve: { tsconfigPaths: true },
      }
    )
    const { colors, samples } = module.colorSamples()
    return {
      code: `export const colors = ${JSON.stringify(colors)}\nexport const samples = ${JSON.stringify(samples)}`,
      files: dependencies,
    }
  }

  return {
    name: "code-colors",
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return
      // The browser and the server build share one run.
      const { code, files } = await (result ??= build())
      for (const file of files) this.addWatchFile(file)
      return code
    },
    watchChange() {
      result = undefined
    },
  }
}
