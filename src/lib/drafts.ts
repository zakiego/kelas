import { sha256 } from "@/lib/sha256"
import type { Block, SortBlock } from "@/lessons/types"

// What the learner typed on a step that isn't right yet. It stays in this browser
// until the answer is right, and never goes in a cookie or to the account.
export type Draft = {
  text: string
  // Code and sorting steps: the wrong answers so far, because each one earned help.
  wrongs?: string[]
  // Code steps: the wrong answer this text was formatted from.
  from?: string
  // Essay steps: real tries so far.
  tries?: number
}

const PREFIX = "kelas:draft:"

// Holds drafts while the page is open when the browser blocks storage or it's full.
const unsaved = new Map<string, Draft>()

const strings = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((s) => typeof s === "string")

export function readDraft(key: string): Draft | null {
  const held = unsaved.get(key)
  if (held) return held
  try {
    const raw = JSON.parse(localStorage.getItem(PREFIX + key) ?? "null")
    if (typeof raw?.text !== "string") return null
    return {
      text: raw.text,
      wrongs: strings(raw.wrongs) ? raw.wrongs : undefined,
      from: typeof raw.from === "string" ? raw.from : undefined,
      tries: typeof raw.tries === "number" ? raw.tries : undefined,
    }
  } catch {
    return null
  }
}

// Runs on every key. A draft is tiny, so that's quicker than keeping a timer, and
// nothing is left to save when the tab closes or iOS puts the browser away.
export function saveDraft(key: string, draft: Draft) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(draft))
    unsaved.delete(key)
  } catch {
    unsaved.set(key, draft)
  }
}

// False while something typed would be gone after a reload.
export const draftsSaved = () => unsaved.size === 0

export function dropDraft(key: string) {
  unsaved.delete(key)
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {}
}

// The part of a step that makes it a different question when it changes. It's the
// same in every language, and fixing a typo in the words doesn't touch it.
function question(block: Block) {
  switch (block.kind) {
    case "write":
      return block.solution
    case "essay":
      return block.points.join("\n")
    // Swapping a card for another in the same group keeps the key. Change the order
    // of the cards too, and the old draft is gone.
    case "sort":
      return `${block.groups.length} ${block.items.map((i) => i.group).join("")}`
    // Another crowd or another goal makes it another question.
    case "load":
      return JSON.stringify([block.world, block.goals, block.knobs])
    case "trace":
      return JSON.stringify([
        block.code.src,
        block.asks.map((a) => [a.line, a.round, a.value]),
      ])
    case "order":
      return JSON.stringify([
        block.start,
        block.pieces.map((p) => p.needs),
        block.run && block.pieces.map((p) => p.text),
      ])
    case "hash-lab":
      return `${block.goal} ${block.word}`
    case "token-lab":
      return String(block.pieces)
    default:
      return ""
  }
}

// Like "auth/flags:1:5f3a90c2". When a release swaps the question, the key changes
// too, so an old draft never lands under a new question.
export const stepDraftKey = (lesson: string, index: number, block: Block) =>
  `${lesson}:${index}:${sha256(question(block)).slice(0, 8)}`

// Runs while the page is still loading, long before React, so the draft is in the
// first thing the learner sees. The field holds the text. In the code editor that
// text is see-through, so the colored layer before it shows a plain copy.
export const earlyDraft = (key: string) => `(() => {
  const field = document.currentScript.parentElement.querySelector("textarea, input")
  const layer = field.previousElementSibling
  const show = () => layer?.matches("pre") && (layer.dataset.early = field.value + "\\n")
  field.oninput = show
  try {
    const { text } = JSON.parse(localStorage.getItem(${JSON.stringify(PREFIX + key)}))
    if (text) {
      field.value = text
      show()
    }
  } catch {}
})()`

// Which group each card is in, or null while it waits. Saved as one character a card,
// like "01-1-".
export type Sorted = (number | null)[]
export const writeSort = (sorted: Sorted) =>
  sorted.map((group) => group ?? "-").join("")
export function readSort(text: string, block: SortBlock): Sorted | null {
  const sorted = [...text].map((c) => (c === "-" ? null : Number(c)))
  return sorted.length === block.items.length &&
    sorted.every((g) => g === null || g in block.groups)
    ? sorted
    : null
}

// The same as `earlyDraft`, for a sorting step: puts the cards in their groups and
// raises the first one that waits.
export const earlySort = (key: string) => `(() => {
  try {
    const { text } = JSON.parse(localStorage.getItem(${JSON.stringify(PREFIX + key)}))
    const cards = document.currentScript.parentElement.querySelectorAll("[data-card]")
    if (text.length !== cards.length || /[^0-2-]/.test(text)) return
    cards.forEach((card, i) => {
      if (text[i] !== "-") card.dataset.group = text[i]
      if (i === text.indexOf("-")) card.dataset.held = "true"
      else delete card.dataset.held
    })
  } catch {}
})()`
