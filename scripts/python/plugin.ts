import { stat } from "node:fs/promises"
import type { Plugin } from "vite"
import { pythonFiles } from "./build-lib.ts"

const ID = "virtual:python-files"

// The addresses and sizes of Python's own files. They're served from our site, with a
// hash in their names like every other file in /assets/. The server never runs Python,
// so it gets none.
export function pythonAssets(): Plugin {
  return {
    name: "python-files",
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return
      if (this.environment.config.consumer !== "client")
        return "export const files = {}"
      const { loader, glue, wasm, lib } = await pythonFiles()
      const js = "text/javascript"
      const all = [
        ["loader", loader, js],
        ["glue", glue, js],
        ["wasm", wasm, "application/wasm"],
        ["lib", lib, "application/zip"],
      ]
      const sizes = await Promise.all(all.map(([, p]) => stat(p)))
      return [
        ...all.map(
          ([name, path]) =>
            `import ${name} from ${JSON.stringify(`${path}?url`)}`
        ),
        `export const files = {${all
          .map(
            ([name, , type], i) =>
              `${name}: { url: ${name}, size: ${sizes[i].size}, type: ${JSON.stringify(type)} }`
          )
          .join(", ")}}`,
      ].join("\n")
    },
  }
}
