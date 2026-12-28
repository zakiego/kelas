// Runs the code of every `trace` step and saves what happened in
// src/lessons/traces.json, where the build finds it. Run it with `pnpm record:traces`
// after writing or changing one. `pnpm check:lessons` runs them again and compares.
import { readFile, writeFile } from "node:fs/promises"
import { load, loadGo, loadPython, vite } from "./app.mjs"
import { record } from "./traces/record.mjs"
import { runWith } from "./traces/run.mjs"

const FILE = "src/lessons/traces.json"
const { buildLessons } = await load("/src/lessons/all.ts")
const { traceKey } = await load("/scripts/traces/key.ts")
const steps = buildLessons().paths.flatMap((p) =>
  p.levels.flatMap((v) =>
    v.lessons.flatMap((l) =>
      l.blocks.flatMap((block, i) =>
        block.kind === "trace"
          ? [{ where: `${p.slug}/${l.slug} step ${i + 1}`, block }]
          : []
      )
    )
  )
)
const run = await runWith({ load, loadGo, loadPython })
const before = JSON.parse(await readFile(FILE, "utf8"))
const all = {}
let failed = 0
for (const { where, block } of steps) {
  const key = traceKey(block)
  try {
    all[key] = await record(block, run)
  } catch (err) {
    failed++
    console.error(`${where}: ${err.message}`)
    continue
  }
  if (process.argv.includes("--show") || !before[key]) {
    console.log(`\n${where}`)
    const lines = block.code.src.split("\n")
    const seen = {}
    for (const { line, after, out, calls } of all[key]) {
      if (!calls) seen[line] = (seen[line] ?? 0) + 1
      const values = block.watch.map((w, i) => `${w}=${after[i] ?? "-"}`)
      console.log(
        `  ${String(line).padStart(2)}${calls ? "  " : `.${seen[line]}`}  ${lines[line - 1].trim().padEnd(36)} ${values.join("  ")}${out ? `  prints ${out.join(" / ")}` : ""}${calls ? "  (calls)" : ""}`
      )
    }
  }
}
// One run a line, so a change is easy to read.
const rows = Object.entries(all)
  .sort(([a], [b]) => (a < b ? -1 : 1))
  .map(
    ([key, moments]) => `  ${JSON.stringify(key)}: ${JSON.stringify(moments)}`
  )
await writeFile(FILE, rows.length ? `{\n${rows.join(",\n")}\n}\n` : "{}\n")
console.log(`${rows.length} runs are in ${FILE}`)
await vite.close()
process.exit(failed ? 1 : 0)
