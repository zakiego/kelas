import { GIT_COMMANDS } from "./git/play"
import type { RepoView } from "./git/view"

// Names for the word being typed at the prompt, like Tab gives in a real shell: Git's
// commands, and the branches and files on screen. It never sees a step's solution.

const MOST = 6
const PROGRAMS = [
  "git",
  "ls",
  "cat",
  "echo",
  "touch",
  "mkdir",
  "rm",
  "mv",
  "cp",
]

export function suggestGit(typed: string, view: RepoView) {
  const [, before, word] = /^([\s\S]*?)([^\s]*)$/.exec(typed)!
  const words = before.trim().split(/\s+/).filter(Boolean)
  // Nothing to finish in a message.
  if ((before.match(/["']/g) ?? []).length % 2 || /^["'-]/.test(word))
    return { from: before.length, names: [] }
  const names = !words.length
    ? word
      ? PROGRAMS
      : []
    : words[0] === "git" && words.length === 1
      ? GIT_COMMANDS
      : [
          ...(words[0] === "git"
            ? view.graph.dots.flatMap((d) =>
                d.tags.filter((t) => t.is !== "head").map((t) => t.name)
              )
            : []),
          ...view.files.map((f) => f.path),
        ]
  const hits = [...new Set(names)]
    .filter((n) => n !== word && n.startsWith(word))
    .sort()
  // Without a letter a list is only of use when it's short.
  if (!word && hits.length > MOST) return { from: before.length, names: [] }
  return { from: before.length, names: hits.slice(0, MOST) }
}

// How far Tab gets: to where the names stop being the same.
export const sameStart = (names: string[]) =>
  names.reduce((a, b) => {
    let i = 0
    while (i < a.length && a[i] === b[i]) i++
    return a.slice(0, i)
  })
