// Reads what someone types at the prompt. Only what the lessons need of a shell: words,
// quotes, *, > and >>, a text with <<, and commands joined with && ; or ||.

export type Command = {
  words: string[]
  // Which words had quotes, so "*.txt" stays as it is.
  quoted: boolean[]
  // Where the output goes, instead of the screen.
  into?: { path: string; add: boolean }
  // The text after <<.
  given?: string
  // When to run it, after the one before.
  when: "always" | "worked" | "failed"
}
export type Unread =
  // Something a real shell can do and this one can't.
  { is: "sign"; sign: string } | { is: "open"; quote: string }

const ENDS: Record<string, Command["when"]> = {
  "&&": "worked",
  "||": "failed",
  ";": "always",
}

export function readLine(typed: string): Command[] | Unread {
  const [line, ...more] = typed.split("\n")
  const out: Command[] = []
  let now: Command = { words: [], quoted: [], when: "always" }
  let word: string | undefined
  let quoted = false
  // What the next word is for, after > or <<.
  let next: "into" | "add" | "given" | undefined
  const close = () => {
    if (word === undefined) return
    if (next === "given") {
      const end = more.indexOf(word)
      now.given = more
        .slice(0, end < 0 ? more.length : end)
        .map((l) => `${l}\n`)
        .join("")
    } else if (next) now.into = { path: word, add: next === "add" }
    else {
      now.words.push(word)
      now.quoted.push(quoted)
    }
    word = undefined
    quoted = false
    next = undefined
  }
  const finish = () => {
    close()
    if (now.words.length || now.into) out.push(now)
  }
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    const two = line.slice(i, i + 2)
    if (/\s/.test(c)) close()
    else if (c === "'" || c === '"') {
      const end = endOf(line, i)
      if (end < 0) return { is: "open", quote: c }
      const inside = line.slice(i + 1, end)
      if (c === '"' && /[$`]/.test(inside.replace(/\\./g, "")))
        return { is: "sign", sign: /[$`]/.exec(inside)![0] }
      word =
        (word ?? "") +
        (c === '"' ? inside.replace(/\\(["\\$`])/g, "$1") : inside)
      quoted = true
      i = end
    } else if (c === "\\" && i + 1 < line.length) {
      word = (word ?? "") + line[++i]
      quoted = true
    } else if (c === "#" && word === undefined) break
    else if (two in ENDS || c === ";") {
      finish()
      now = { words: [], quoted: [], when: ENDS[two] ?? ENDS[c] }
      if (two in ENDS) i++
    } else if (two === "<<") {
      close()
      next = "given"
      i++
    } else if (c === ">") {
      close()
      next = two === ">>" ? "add" : "into"
      if (two === ">>") i++
    } else if (
      "|&<`$()".includes(c) ||
      (c === "!" && word === undefined && line[i + 1] !== " ")
    )
      return { is: "sign", sign: c }
    else word = (word ?? "") + c
  }
  finish()
  return out
}

function endOf(line: string, from: number) {
  const quote = line[from]
  for (let i = from + 1; i < line.length; i++) {
    if (quote === '"' && line[i] === "\\") i++
    else if (line[i] === quote) return i
  }
  return -1
}

// What * and ? stand for in the name of a file.
export const pattern = (glob: string, deep = false) =>
  new RegExp(
    `^${glob
      .replace(/[.+^${}()|[\]\\]/g, "\\$&")
      .replace(/\*\*\//g, "\0")
      .replace(/\*/g, deep ? ".*" : "[^/]*")
      .replace(/\?/g, "[^/]")
      .replace(/\0/g, "(?:.*/)?")}$`
  )

// Several commands, one a line, with the lines of a << text kept together. That's how a
// lesson and a draft have them.
export function splitLines(src: string) {
  const out: string[] = []
  const lines = src.split("\n")
  for (let i = 0; i < lines.length; i++) {
    const end = /<<\s*(['"]?)(\w+)\1/.exec(lines[i])?.[2]
    let one = lines[i]
    const last = end ? lines.indexOf(end, i + 1) : -1
    if (last > 0) {
      one = lines.slice(i, last + 1).join("\n")
      i = last
    }
    if (one.trim() && !one.trim().startsWith("#")) out.push(one)
  }
  return out
}
