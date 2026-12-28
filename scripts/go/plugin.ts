import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Plugin } from "vite"
import info from "./files/info.json" with { type: "json" }

const ID = "virtual:go-files"
// Where the files are while developing.
const DEV = "/@go/"
export const FILES = join(import.meta.dirname, "files")
const NAMES = Object.keys(info.files) as (keyof typeof info.files)[]

// The addresses and sizes of Go's compiler and packages, see scripts/go/build.mjs.
// They're saved compressed as small as it gets, because Cloudflare squeezes less and
// takes no file over 25 MB. The address without ".br" is served by src/server.ts, which
// tells the browser it's compressed.
export function goAssets(): Plugin {
  return {
    name: "go-files",
    configureServer(server) {
      server.middlewares.use(DEV, async (req, res, next) => {
        const name = NAMES.find((n) => req.url === `/${n}`)
        if (!name) return next()
        res.setHeader("content-type", "application/octet-stream")
        res.setHeader("content-encoding", "br")
        res.end(await readFile(join(FILES, `go-${name}.br`)))
      })
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    load(id) {
      if (id !== `\0${ID}`) return
      if (this.environment.config.consumer !== "client")
        return "export const files = {}"
      const dev = this.environment.mode === "dev"
      const imports = NAMES.map(
        (name) =>
          `import ${name}Url from ${JSON.stringify(`${join(FILES, `go-${name}.br`)}?url`)}`
      )
      const files = NAMES.map((name) => {
        const url = dev
          ? JSON.stringify(DEV + name)
          : `${name}Url.replace(/\\.br$/, "")`
        return `${name}: { url: ${url}, size: ${info.files[name].size}, download: ${info.files[name].download} }`
      })
      return [
        ...(dev ? [] : imports),
        `export const files = { ${files.join(", ")} }`,
      ].join("\n")
    },
  }
}
