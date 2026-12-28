// Checks html steps where they run: in a real browser, because only a browser can lay a
// page out. It opens Chrome and Safari's engine at the same time, and in each of them it
// - tries everything a page could do to load, run or leave, and counts what gets out
// - tests what the checks, the screen reader text, the suggestions and the slips say
// - grades every html step's own solution, and the answers in scripts/tries/html.mjs
// Run it with `pnpm check:html` after changing a step, or the code behind it. For one
// lesson: `pnpm check:html --only=html/tree`. To see what your own answers get:
// `pnpm check:html --answers=file.json`, with {"html/tree step 2": "<h1>..."} in it.
import { createHash } from "node:crypto"
import { execFileSync, spawn } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs"
import { createServer as createHttp } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { build } from "vite"

const LIMIT = 45_000
const option = (name) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
const only = option("only")
const answers = option("answers")

// One file with everything the page needs, so both browsers load it at once.
const { output } = await build({
  configFile: false,
  logLevel: "error",
  resolve: { tsconfigPaths: true },
  build: {
    write: false,
    minify: false,
    rolldownOptions: {
      input: "scripts/html/page.ts",
      output: { codeSplitting: false },
    },
  },
})
const code = output.find((file) => file.type === "chunk").code

// What a page got out of its frame, for each browser.
const escaped = {}
const waiting = {}
const server = createHttp((req, res) => {
  const url = new URL(req.url, "http://localhost")
  const [, browser, what] = url.pathname.split("/")
  if (what === "hit") {
    escaped[browser].push(url.pathname)
    return res.end("a page got out")
  }
  if (what === "answers")
    return res.end(answers ? readFileSync(answers) : "null")
  if (what === "hits") return res.end(JSON.stringify(escaped[browser]))
  if (what === "done") {
    let body = ""
    req.on("data", (d) => (body += d))
    req.on("end", () => {
      res.end()
      waiting[browser](JSON.parse(body))
    })
    return
  }
  if (what === "page") {
    res.setHeader("content-type", "text/html")
    // The same as src/server.ts sends.
    res.setHeader("content-security-policy", "frame-src 'none'")
    return res.end(
      `<!doctype html><meta charset="utf-8"><title>check</title><body><script>
        // A module that can't load is only known here.
        const broke = (e) => fetch("done", { method: "POST", body: JSON.stringify({ said: [], problems: ["didn't start: " + (e.reason?.stack ?? e.message ?? e.target?.src)] }) })
        addEventListener("error", broke, true)
        addEventListener("unhandledrejection", broke)
        import("/page.js").catch((reason) => broke({ reason }))
      </script>`
    )
  }
  if (url.pathname === "/page.js") {
    res.setHeader("content-type", "text/javascript")
    return res.end(code)
  }
  res.statusCode = 404
  res.end()
})
await new Promise((ok) => server.listen(0, "127.0.0.1", ok))
const { port } = server.address()

// Safari itself can't be opened by a script without asking, but its engine can.
function webkit() {
  const source = "scripts/html/webkit.swift"
  const name = createHash("sha1").update(readFileSync(source)).digest("hex")
  const dir = join("node_modules", ".cache", "kelas")
  const file = join(dir, `webkit-${name.slice(0, 10)}`)
  if (!existsSync(file)) {
    mkdirSync(dir, { recursive: true })
    execFileSync("swiftc", ["-O", source, "-o", file], { stdio: "pipe" })
  }
  return file
}
const CHROME = [
  option("chrome"),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path))

async function visit(browser) {
  escaped[browser] = []
  const query = only ? `?only=${encodeURIComponent(only)}` : ""
  const url = `http://127.0.0.1:${port}/${browser}/page${query}`
  const profile = mkdtempSync(join(tmpdir(), "kelas-html-"))
  const child =
    browser === "safari"
      ? spawn(webkit(), [url])
      : spawn(CHROME, [
          "--headless=new",
          "--no-first-run",
          "--window-size=1280,900",
          `--user-data-dir=${profile}`,
          url,
        ])
  const gone = new Promise((ok) => child.on("exit", ok))
  const result = await new Promise((ok) => {
    waiting[browser] = ok
    child.on("error", (e) => ok({ problems: [String(e)], said: [] }))
    setTimeout(
      () => ok({ problems: [`no answer in ${LIMIT / 1000}s`], said: [] }),
      LIMIT
    ).unref()
  })
  child.kill()
  await Promise.race([gone, new Promise((ok) => setTimeout(ok, 3000))])
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 })
  return result
}

const browsers = []
if (CHROME) browsers.push("chrome")
if (process.platform === "darwin") browsers.push("safari")
if (!browsers.length) {
  console.error("There's no browser to check in. Say where with --chrome=")
  process.exit(1)
}

let failed = 0
await Promise.all(
  browsers.map(async (browser) => {
    const { problems, said } = await visit(browser)
    failed += problems.length
    // Answers get a line each, everything else fits on one.
    console.log(
      [`${browser}: ${said.join(answers ? "\n  " : ", ")}`, ...problems].join(
        "\n  "
      )
    )
  })
)
if (browsers.length < 2)
  console.log("Only one browser here, so nobody checked the other one")
process.exit(failed ? 1 : 0)
