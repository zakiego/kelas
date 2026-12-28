import { readFile, stat } from "node:fs/promises"
import type { Plugin } from "vite"
import { pythonFiles } from "./build-lib.ts"

const ID = "virtual:python-files"
// Where the files are while developing. Vite would rewrite their code otherwise.
const DEV = "/@python/"

const TYPES = {
  loader: "text/javascript",
  glue: "text/javascript",
  wasm: "application/wasm",
  lib: "application/zip",
  numpy: "application/zip",
}
type Name = keyof typeof TYPES
const NAMES = Object.keys(TYPES) as Name[]
// Not part of Python itself, so it only loads for a lesson that needs it.
const EXTRA: Name = "numpy"

// The addresses and sizes of Python's own files. They're served from our site, with a
// hash in their names like every other file in /assets/. The server never runs Python,
// so it gets none.
export function pythonAssets(): Plugin {
  return {
    name: "python-files",
    configureServer(server) {
      server.middlewares.use(DEV, async (req, res, next) => {
        const name = NAMES.find((n) => req.url === `/${n}`)
        if (!name) return next()
        const paths = await pythonFiles()
        res.setHeader("content-type", TYPES[name])
        res.end(await readFile(paths[name]))
      })
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return
      if (this.environment.config.consumer !== "client")
        return "export const files = {}, numpy = {}, info = {}"
      const paths = await pythonFiles()
      const dev = this.environment.mode === "dev"
      // Pyodide checks that this fits before it starts.
      const { info } = JSON.parse(await readFile(paths.lock, "utf8")) as {
        info: object
      }
      const imports: string[] = []
      const files: string[] = []
      let extra = ""
      for (const name of NAMES) {
        const { size } = await stat(paths[name])
        const url = dev ? JSON.stringify(DEV + name) : `${name}Url`
        if (!dev)
          imports.push(
            `import ${name}Url from ${JSON.stringify(`${paths[name]}?url`)}`
          )
        const file = `{ url: ${url}, size: ${size}, type: ${JSON.stringify(TYPES[name])} }`
        if (name === EXTRA) extra = file
        else files.push(`${name}: ${file}`)
      }
      return [
        ...imports,
        `export const files = { ${files.join(", ")} }`,
        `export const ${EXTRA} = ${extra}`,
        `export const info = ${JSON.stringify(info)}`,
      ].join("\n")
    },
  }
}
