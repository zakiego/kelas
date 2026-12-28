import { fileURLToPath } from "node:url"
import { build, type Plugin } from "vite"
import { notePackages } from "../licenses/plugin.ts"

const file = (name: string) =>
  fileURLToPath(new URL(`../../src/lib/react/${name}.ts`, import.meta.url))
const made = new Map<string, Promise<string>>()
const once = (name: string, theirs: string[] = []) => {
  const known = made.get(name) ?? bundle(file(name), theirs)
  made.set(name, known)
  return known
}

// React and the page it draws on, as the body of one function that gives back what
// engine.ts exports. It's React's development build, because that's the one that says
// what's wrong in words, and the one people run on their own computer.
export const reactFile = () => once("engine")
// The half that draws on a server. It takes React from the file above.
export const serverFile = () => once("server", ["react", "react-dom"])
// The parts of ui-sdk. The same goes for them.
export const uiFile = () =>
  once("ui", ["react", "react-dom", "react/jsx-runtime"])

// Hands these packages over instead of bundling them again, because two Reacts on one
// page don't know each other. `$modules` is what engine.ts has.
const shared = (names: string[]): Plugin => ({
  name: "shared-modules",
  enforce: "pre",
  resolveId: (id) => (names.includes(id) ? `\0shared:${id}` : undefined),
  load: (id) =>
    id.startsWith("\0shared:")
      ? `module.exports = $modules[${JSON.stringify(id.slice(8))}]`
      : undefined,
})

async function bundle(entry: string, theirs: string[]) {
  const result = await build({
    configFile: false,
    logLevel: "error",
    plugins: [shared(theirs), notePackages()],
    define: { "process.env.NODE_ENV": '"development"' },
    build: {
      write: false,
      minify: true,
      target: "es2022",
      lib: { entry, formats: ["iife"], name: "kit" },
    },
  })
  const [{ output }] = result as unknown as { output: { code: string }[] }[]
  return `${output[0].code}\nreturn kit`
}
