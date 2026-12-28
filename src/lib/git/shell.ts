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
  | { is: "sign"; sign: string }
  // The prompt itself, copied along.
  | { is: "prompt" }
  // echo 6>file is something else than echo 6 > file.
  | { is: "number"; sign: string }
  | { is: "open"; quote: string }

const ENDS: Record<string, Command["when"]> = {
  "&&": "worked",
  "||": "failed",
  ";": "always",
}

export function readLine(typed: string): Command[] | Unread {
  const [line, ...more] = typed.split("\n")
  if (/^\s*\$\s/.test(line)) return { is: "prompt" }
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
      if (word !== undefined && !quoted && /^\d+$/.test(word))
        return { is: "number", sign: `${word}>` }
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

type Piece =
  | { is: "star" | "deep" | "dirs" | "one" }
  | { is: "set"; of: string; not: boolean }

function piecesOf(glob: string, deep: boolean): Piece[] {
  const out: Piece[] = []
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i]
    const close = c === "[" ? glob.indexOf("]", i + 2) : -1
    if (glob.startsWith("**/", i) && (!i || glob[i - 1] === "/")) {
      out.push({ is: "dirs" })
      i += 2
    } else if (c === "*") {
      const whole = deep || glob[i + 1] === "*"
      while (glob[i + 1] === "*") i++
      out.push({ is: whole ? "deep" : "star" })
    } else if (c === "?") out.push({ is: "one" })
    else if (close > 0) {
      const inside = glob.slice(i + 1, close)
      const not = /^[!^]/.test(inside)
      const of = inside
        .slice(not ? 1 : 0)
        .replace(/(.)-(.)/g, (_, from: string, to: string) => {
          let all = ""
          for (let n = from.charCodeAt(0); n <= to.charCodeAt(0); n++)
            all += String.fromCharCode(n)
          return all
        })
      out.push({ is: "set", of, not })
      i = close
    } else {
      if (c === "\\" && i + 1 < glob.length) i++
      out.push({ is: "set", of: glob[i], not: false })
    }
  }
  return out
}

// What *, ? and [] stand for in the name of a file. It keeps every place in the name it
// could be at, so a long pattern never takes long.
export function pattern(glob: string, deep = false) {
  const pieces = piecesOf(glob, deep)
  return (name: string) => {
    let places = new Set([0])
    for (const piece of pieces) {
      const next = new Set<number>()
      for (const at of places) {
        const c = name.at(at)
        if (piece.is === "one") {
          if (at < name.length && c !== "/") next.add(at + 1)
        } else if (piece.is === "set") {
          if (at < name.length && piece.of.includes(c!) !== piece.not)
            next.add(at + 1)
        } else
          for (let to = at; to <= name.length; to++) {
            if (next.has(to) && to > at) break
            if (piece.is !== "dirs" || to === at || name[to - 1] === "/")
              next.add(to)
            if (piece.is === "star" && name[to] === "/") break
          }
      }
      places = next
    }
    return places.has(name.length)
  }
}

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
