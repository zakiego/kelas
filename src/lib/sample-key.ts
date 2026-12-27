import type { Snippet } from "@/lessons/types"

// Finds a code sample by its own text, so moving a step can't mix up the colors.
// On its own because the build uses it before the colors exist.
export function sampleKey({ src, lang }: Snippet) {
  let h = 0xcbf29ce484222325n
  for (const c of `${lang}\n${src}`)
    h = BigInt.asUintN(64, (h ^ BigInt(c.codePointAt(0)!)) * 0x100000001b3n)
  return h.toString(36)
}
