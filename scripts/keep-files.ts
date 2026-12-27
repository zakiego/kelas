import { mkdir, writeFile } from "node:fs/promises"
import { join } from "node:path"
import type { Plugin } from "vite"

// Cloudflare drops a file from /assets/ when the next release doesn't have it, and a
// page that's still open may need it later. So a release also carries the files of the
// ones before it, for this long after they were replaced.
const KEEP = 2 * 24 * 60 * 60_000
const SITE = "https://kelas.zakiego.com"

type Release = {
  // The entry file. Its name changes with every release, so an open page can tell
  // from it that it's old, see src/lib/release.ts.
  page: string
  // Every file in /assets/, with when it was replaced. 0 is still in use.
  files: Record<string, number>
}

async function get(url: string) {
  // A path the site doesn't have can redirect to the login page.
  const res = await fetch(url, {
    redirect: "error",
    signal: AbortSignal.timeout(60_000),
  })
  if (!res.ok) throw new Error(`${res.status} for ${url}`)
  return res
}

export function keepFiles(): Plugin {
  // Only the real deploy looks at the live site. The variable is for trying it out.
  const from =
    process.env.KEEP_FILES_FROM ?? (process.env.WORKERS_CI ? SITE : undefined)

  return {
    name: "kelas:keep-files",
    apply: "build",
    applyToEnvironment: (env) => env.name === "client",
    async writeBundle({ dir }, bundle) {
      const now = Date.now()
      const files: Release["files"] = {}
      let page = ""
      for (const file of Object.values(bundle)) {
        if (!file.fileName.startsWith("assets/")) continue
        const name = file.fileName.slice("assets/".length)
        files[name] = 0
        if (
          file.type === "chunk" &&
          file.moduleIds.some((id) => id.endsWith("/src/router.tsx"))
        )
          page = name
      }
      if (!page) this.error("No file has src/router.tsx in it")

      // A release without the old files still works, so problems here only warn.
      let live: Release | undefined
      if (from) {
        try {
          const res = await get(`${from}/release.json`)
          live = JSON.parse(await res.text()) as Release
        } catch (e) {
          this.warn(`No old files kept: ${(e as Error).message}`)
        }
      }
      const queue = Object.entries(live?.files ?? {})
        .map(([name, at]) => ({ name, at: at || now }))
        .filter(
          ({ name, at }) =>
            /^[\w-][\w.-]*$/.test(name) && !(name in files) && now - at < KEEP
        )

      let kept = 0
      await mkdir(join(dir!, "assets"), { recursive: true })
      const work = async () => {
        for (let next = queue.pop(); next; next = queue.pop()) {
          try {
            const res = await get(`${from}/assets/${next.name}`)
            const body = new Uint8Array(await res.arrayBuffer())
            await writeFile(join(dir!, "assets", next.name), body)
            files[next.name] = next.at
            kept++
          } catch (e) {
            this.warn(`Not kept: ${(e as Error).message}`)
          }
        }
      }
      await Promise.all(Array.from({ length: 8 }, work))
      if (from) this.info(`Kept ${kept} files from earlier releases`)

      const release: Release = { page, files }
      await writeFile(join(dir!, "release.json"), JSON.stringify(release))
    },
  }
}
