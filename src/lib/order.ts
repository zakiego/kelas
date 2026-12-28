import type { OrderBlock } from "@/lessons/types"

// The line in the list that says what's under it isn't needed.
export const LINE = -1

// What an order does when it runs: how many of its pieces work from the top, and what
// stops it there.
export type Played = {
  works: number
  // The piece that goes wrong, by its place in `pieces` and then `extra`. Nothing when
  // the list ends too early.
  stops?: number
  right: boolean
}

export const partsOf = ({ pieces, extra = [] }: OrderBlock) => [
  ...pieces,
  ...extra,
]

// The pieces that have to come before this one.
export const needsOf = ({ pieces }: OrderBlock, i: number) =>
  pieces[i].needs ?? (i > 0 ? [i - 1] : [])

// What's above the line.
export const usedIn = (order: readonly number[]) => {
  const end = order.indexOf(LINE)
  return end < 0 ? [...order] : order.slice(0, end)
}

// Plays the steps from the top, until one comes before something it needs.
export function play(block: OrderBlock, order: readonly number[]): Played {
  const used = usedIn(order)
  const done = new Set<number>()
  for (const [works, i] of used.entries()) {
    const ready =
      i < block.pieces.length && needsOf(block, i).every((n) => done.has(n))
    if (!ready) return { works, stops: i, right: false }
    done.add(i)
  }
  return { works: used.length, right: done.size === block.pieces.length }
}

// The code of an order, with what's around it.
export function programOf(block: OrderBlock, order: readonly number[]) {
  const parts = partsOf(block)
  const { before, after } = block.run?.lang === "js" ? block.run : {}
  return [before, ...usedIn(order).map((i) => parts[i].text), after]
    .filter((part) => part !== undefined)
    .join("\n")
}

export const startOf = ({ start, extra }: OrderBlock) =>
  extra ? [...start, LINE] : [...start]

export const writeOrder = (order: readonly number[]) => order.join(" ")
export function readOrder(text: string, block: OrderBlock) {
  const order = text.split(" ").map(Number)
  const same = (a: readonly number[]) => [...a].sort((x, y) => x - y).join()
  return same(order) === same(startOf(block)) ? order : null
}

export const moved = (order: readonly number[], from: number, to: number) => {
  const next = [...order]
  next.splice(to, 0, ...next.splice(from, 1))
  return next
}
