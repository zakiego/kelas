// The spaces at the start of a line, which mean something in Python. The editor helps
// with them the way any Python editor does.

export const STEP = 4

const width = (line: string) => /^ */.exec(line)![0].length
// Without a comment at the end. A # inside quotes isn't one.
const bare = (line: string) =>
  line
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, "''")
    .replace(/#.*/, "")
    .trimEnd()

// How many spaces the line after this code starts with. A line that ends with a colon
// opens a block, and nothing runs after a return.
export function indentAfter(code: string) {
  const line = code.split("\n").at(-1)!
  const at = width(line)
  const text = bare(line)
  if (text.endsWith(":")) return at + STEP
  if (
    /^ *(?:return|break|continue|pass|raise)\b/.test(text) &&
    !/[([{,]$/.test(text)
  )
    return Math.max(0, at - STEP)
  return at
}

type Edit = { from: number; to: number; text: string; caret: [number, number] }

// Enter, with the spaces of the next line. What's after the caret moves along, without
// the spaces it already had.
export function openLine(src: string, from: number, to: number): Edit {
  const start = src.lastIndexOf("\n", from - 1) + 1
  const head = src.slice(start, from)
  // In front of the text of a line, Enter only moves that text down.
  const n = head.trim() ? indentAfter(head) : head.length
  const skip = head.trim() ? /^ */.exec(src.slice(to))![0].length : 0
  const text = `\n${" ".repeat(n)}`
  const caret = from + text.length
  return { from, to: to + skip, text, caret: [caret, caret] }
}

// Moves the selected lines 4 spaces to the right or back, to the nearest stop.
// Nothing comes back when there's nothing to move.
export function shiftLines(
  src: string,
  from: number,
  to: number,
  by: 1 | -1
): Edit | undefined {
  const start = src.lastIndexOf("\n", from - 1) + 1
  // Whole lines, or a caret inside the spaces would leave some of them behind.
  const cut = src.indexOf("\n", to)
  const end = cut < 0 ? src.length : cut
  const lines = src.slice(start, end).split("\n")
  const many = lines.length > 1
  // Tab in the middle of a line only adds spaces there.
  if (by > 0 && !many && src.slice(start, from).trim()) {
    const n = STEP - ((from - start) % STEP)
    return { from, to, text: " ".repeat(n), caret: [from + n, from + n] }
  }
  const moved = lines.map((line) => {
    const at = width(line)
    if (many && !line.trim()) return line
    const next =
      by > 0
        ? at - (at % STEP) + STEP
        : Math.max(0, Math.ceil(at / STEP) * STEP - STEP)
    return " ".repeat(next) + line.slice(at)
  })
  const text = moved.join("\n")
  if (text === lines.join("\n")) return
  const place = (at: number, n: number) => Math.max(start, at + n)
  return {
    from: start,
    to: end,
    text,
    caret: [
      place(from, moved[0].length - lines[0].length),
      place(to, text.length - (end - start)),
    ],
  }
}

// How many characters Backspace takes away: a whole step when there are only spaces in
// front of the caret.
export function backspace(src: string, caret: number) {
  const head = src.slice(src.lastIndexOf("\n", caret - 1) + 1, caret)
  if (!head || head.trim()) return 1
  return head.length % STEP || STEP
}
