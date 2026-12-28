// Shared by the tutor window and its API route.

export type Turn = { role: "user" | "assistant"; content: string }

// What one question can cost is mostly how much is sent along with it.
export const MAX_QUESTION_CHARS = 1500
export const MAX_QUOTE_CHARS = 1500
const MAX_TURN_CHARS = 4000
const MAX_TURNS = 20
const MAX_CHARS = 12_000

// The newest part of a chat that fits. A long chat goes on, the tutor only forgets how it
// began. It always starts with the learner, because the API wants that.
export function recentTurns(all: Turn[]) {
  const turns: Turn[] = []
  let chars = 0
  for (const { role, content } of all.slice(-MAX_TURNS).reverse()) {
    const turn = { role, content: content.slice(0, MAX_TURN_CHARS) }
    chars += turn.content.length
    if (chars > MAX_CHARS) break
    turns.unshift(turn)
  }
  while (turns[0]?.role === "assistant") turns.shift()
  return turns
}
