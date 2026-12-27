import { readList, type TokenList } from "./pieces"
import file from "./gpt2.bin?url"

let list: Promise<TokenList> | undefined

async function load() {
  const res = await fetch(file)
  if (!res.ok) throw new Error(`The token list answered ${res.status}`)
  return readList(await res.arrayBuffer())
}

// 200 KB, so only the step that cuts text asks for it. It's a plain download and not
// an import, so one that failed can simply be tried again.
export const loadTokens = () =>
  (list ??= load().catch((err: unknown) => {
    list = undefined
    throw err
  }))
