import { readFile, readdir, writeFile } from "node:fs/promises"
import { join, resolve } from "node:path"
import type { Plugin } from "vite"

// What browsers get that isn't a module of its own: fonts and styles come in through CSS.
const THROUGH_CSS = [
  "@fontsource-variable/geist",
  "@fontsource-variable/geist-mono",
  "@fontsource-variable/inter",
  "shadcn",
  "tailwindcss",
  "tw-animate-css",
]
const GPT2 = "src/lib/tokens/gpt2-license.txt"

// The folders of the packages whose code ended up in a file for the browser.
const folders = new Set<string>()

// Goes in every build that makes such a file, the ones for workers too.
export const notePackages = (): Plugin => ({
  name: "kelas:note-packages",
  generateBundle(_options, bundle) {
    // The server's own code never leaves the server.
    if (this.environment.name === "ssr") return
    for (const file of Object.values(bundle)) {
      if (file.type !== "chunk") continue
      for (const [id, { renderedLength }] of Object.entries(file.modules)) {
        // Not a cache, which is in a folder with a dot. What we keep there is on the
        // list by hand.
        const folder =
          /^\0?(.*\/node_modules\/(?:@[^/]+\/)?[^/.@][^/]*)\//.exec(id)?.[1]
        if (folder && renderedLength) folders.add(folder)
      }
    }
  },
})

type Package = {
  name: string
  version: string
  license?: string
  homepage?: string
  repository?: string | { url?: string }
}

const INDENT = /^/gm

async function licenseOf(folder: string) {
  const about = JSON.parse(
    await readFile(join(folder, "package.json"), "utf8")
  ) as Package
  const files = (await readdir(folder))
    .filter((name) => /^(licen[sc]e|copying|notice)/i.test(name))
    .sort()
  const texts = await Promise.all(
    files.map((name) => readFile(join(folder, name), "utf8"))
  )
  const { repository: from } = about
  const link =
    about.homepage ?? (typeof from === "string" ? from : from?.url) ?? ""
  return {
    title: `${about.name} ${about.version}`,
    license: about.license ?? "",
    link: link.replace(/^git\+/, "").replace(/\.git$/, ""),
    text: texts.map((t) => t.replace(/\r/g, "").trim()).join("\n\n"),
  }
}

// Adds the fonts, the token list and every package in the browser's files to
// public/licenses.txt, which has what's written by hand. Packages with the very same text
// share one copy of it.
export function licenses(): Plugin {
  let root = ""
  return {
    name: "kelas:licenses",
    apply: "build",
    applyToEnvironment: (env) => env.name === "client",
    configResolved(config) {
      root = config.root
    },
    async writeBundle({ dir }) {
      const all = [
        ...folders,
        ...THROUGH_CSS.map((name) => resolve(root, "node_modules", name)),
      ]
      const found = await Promise.all(all.map(licenseOf))
      const byText = new Map<string, Map<string, string>>()
      for (const { title, license, link, text } of found) {
        if (!license && !text) this.error(`${title} has no license`)
        const names = byText.get(text) ?? new Map<string, string>()
        names.set(title, [title, license, link].filter(Boolean).join(", "))
        byText.set(text, names)
      }
      const parts = [...byText]
        .map(([text, names]) => ({
          names: [...names.values()].sort(),
          text: text || "It comes without a text of its own.",
        }))
        .sort((a, b) => a.names[0].localeCompare(b.names[0]))
        .map(
          ({ names, text }) =>
            `${names.join("\n")}\n\n${text.replace(INDENT, "    ")}`
        )
      const [byHand, gpt2] = await Promise.all(
        ["public/licenses.txt", GPT2].map((name) =>
          readFile(resolve(root, name), "utf8")
        )
      )
      await writeFile(
        join(dir!, "licenses.txt"),
        [
          byHand.trim(),
          `GPT-2's token list, for the steps about tokens\nhttps://github.com/openai/gpt-2\nChange: packed into a smaller file.\n\n${gpt2.trim().replace(INDENT, "    ")}`,
          "These packages, fonts and styles are part of the app's own files.",
          ...parts,
        ].join(`\n\n${"-".repeat(72)}\n\n`) + "\n"
      )
      this.info(`Licenses of ${found.length} packages`)
    },
  }
}
