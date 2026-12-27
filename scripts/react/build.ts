import { fileURLToPath } from "node:url"
import { build } from "vite"

const ENTRY = fileURLToPath(
  new URL("../../src/lib/react/engine.ts", import.meta.url)
)

let made: Promise<string> | undefined

// React and the page it draws on, as the body of one function that gives back what
// engine.ts exports. It's React's development build, because that's the one that says
// what's wrong in words, and the one people run on their own computer.
export const reactFile = () => (made ??= bundle())

async function bundle() {
  const result = await build({
    configFile: false,
    logLevel: "error",
    define: { "process.env.NODE_ENV": '"development"' },
    build: {
      write: false,
      minify: true,
      target: "es2022",
      lib: { entry: ENTRY, formats: ["iife"], name: "kit" },
    },
  })
  const [{ output }] = result as unknown as { output: { code: string }[] }[]
  return `${output[0].code}\nreturn kit`
}
