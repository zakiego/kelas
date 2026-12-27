import type { Plugin } from "vite"
import { reactFile } from "./build.ts"

const ID = "virtual:react-file"
// Where the file is while developing.
const DEV = "/@react-kit.js"

// The address of React for the worker, see src/lib/react. It's a file of its own with
// a hash in its name, so only lessons that run React download it. The server never
// runs it.
export function reactAsset(): Plugin {
  return {
    name: "react-file",
    configureServer(server) {
      server.middlewares.use(DEV, async (_, res) => {
        res.setHeader("content-type", "text/javascript")
        res.end(await reactFile())
      })
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return
      if (this.environment.config.consumer !== "client")
        return `export const url = ""`
      if (this.environment.mode === "dev")
        return `export const url = ${JSON.stringify(DEV)}`
      const ref = this.emitFile({
        type: "asset",
        name: "react-kit.js",
        source: await reactFile(),
      })
      return `export const url = import.meta.ROLLUP_FILE_URL_${ref}`
    },
  }
}
