import type { Plugin } from "vite"
import { reactFile, serverFile } from "./build.ts"

const ID = "virtual:react-file"
// Where the files are while developing.
const DEV = "/@react-kit/"
const FILES = { url: reactFile, server: serverFile }
type Name = keyof typeof FILES
const NAMES = Object.keys(FILES) as Name[]

// The addresses of React for the worker, see src/lib/react. They're files of their own
// with a hash in their name, so only lessons that need one download it. The server never
// runs it.
export function reactAsset(): Plugin {
  return {
    name: "react-file",
    configureServer(server) {
      server.middlewares.use(DEV, async (req, res, next) => {
        const name = NAMES.find((n) => req.url === `/${n}`)
        if (!name) return next()
        res.setHeader("content-type", "text/javascript")
        res.end(await FILES[name]())
      })
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return
      const { config, mode } = this.environment
      const lines = await Promise.all(
        NAMES.map(async (name) => {
          if (config.consumer !== "client") return `export const ${name} = ""`
          if (mode === "dev")
            return `export const ${name} = ${JSON.stringify(DEV + name)}`
          const ref = this.emitFile({
            type: "asset",
            name: name === "url" ? "react-kit.js" : "react-server-kit.js",
            source: await FILES[name](),
          })
          return `export const ${name} = import.meta.ROLLUP_FILE_URL_${ref}`
        })
      )
      return lines.join("\n")
    },
  }
}
