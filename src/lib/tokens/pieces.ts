// Cuts text into tokens the way GPT-2 does, with its real list. See gpt2-license.txt.
//
// The list is a file of pairs. Token 0 to 255 is one byte each, and pair number n says
// which two tokens token 256 + n is glued from. An earlier pair wins, because it was
// more common in the text the list was made from.

export type Piece = {
  id: number
  // A piece can be half a letter, like in an emoji. Then its text is "�".
  text: string
}
export type TokenList = {
  bytes: Uint8Array[]
  // Both halves in one number, to the token they make.
  glued: Map<number, number>
}

const FIRST = 256
const key = (a: number, b: number) => a * 65_536 + b

// The order GPT-2 gave the 256 bytes: the ones you can see first.
const seen = (b: number) =>
  (b > 32 && b < 127) || (b > 160 && b < 173) || b > 173
const ORDER = Array.from({ length: FIRST }, (_, b) => b).sort(
  (a, b) => Number(seen(b)) - Number(seen(a)) || a - b
)

export function readList(file: ArrayBuffer): TokenList {
  const pairs = new Uint16Array(file)
  const bytes = ORDER.map((b) => Uint8Array.of(b))
  const glued = new Map<number, number>()
  for (let i = 0; i < pairs.length; i += 2) {
    const [a, b] = [bytes[pairs[i]], bytes[pairs[i + 1]]]
    const both = new Uint8Array(a.length + b.length)
    both.set(a)
    both.set(b, a.length)
    glued.set(key(pairs[i], pairs[i + 1]), bytes.length)
    bytes.push(both)
  }
  return { bytes, glued }
}

// GPT-2 first cuts text into words, each with the space before it.
const WORDS =
  /'s|'t|'re|'ve|'m|'ll|'d| ?\p{L}+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu

export function piecesOf(text: string, { bytes, glued }: TokenList): Piece[] {
  const encoder = new TextEncoder()
  const decoder = new TextDecoder()
  return (text.match(WORDS) ?? []).flatMap((word) => {
    const ids = [...encoder.encode(word)].map((b) => ORDER.indexOf(b))
    for (;;) {
      let best = Infinity
      let at = -1
      for (let i = 0; i + 1 < ids.length; i++) {
        const token = glued.get(key(ids[i], ids[i + 1])) ?? Infinity
        if (token < best) [best, at] = [token, i]
      }
      if (at < 0) break
      ids.splice(at, 2, best)
    }
    return ids.map((id) => ({ id, text: decoder.decode(bytes[id]) }))
  })
}
