// The colors of code, in samples and in the editor. The values are in styles.css, one for
// a light page and one for a dark one. They're Vitesse's, some of them darker or lighter,
// because text has to stand out 4.5 to 1 and its comments only did 2.1. `pnpm check:colors`
// measures them.
export type CodeColor =
  | "text"
  | "sign"
  | "name"
  | "string"
  | "operator"
  | "call"
  | "keyword"
  | "number"
  | "comment"
  | "type"
  | "property"
  | "other"
  | "error"
  | "said"

export const codeColor = (name: CodeColor) => `var(--syntax-${name})`

// Vitesse Light's colors by name, for the samples that get theirs while building.
const VITESSE: Record<string, CodeColor> = {
  "#393a34": "text",
  "#999999": "sign",
  "#b07d48": "name",
  "#b56959": "string",
  "#ab5959": "operator",
  "#59873a": "call",
  "#1e754f": "keyword",
  "#2f798a": "number",
  "#a0ada0": "comment",
  "#2e8f82": "type",
  "#998418": "property",
  "#a65e2b": "other",
  "#b31d28": "error",
}
export function nameOfColor(hex: string) {
  // Some have two more digits, for how see-through they are.
  const name = VITESSE[hex.slice(0, 7).toLowerCase()] as CodeColor | undefined
  if (!name)
    throw new Error(`${hex} has no name in code-colors.ts and styles.css`)
  return name
}

// What the editor uses, by sugar-high's names.
export const CODE_COLORS: Record<string, string> = {
  keyword: codeColor("keyword"),
  string: codeColor("string"),
  class: codeColor("number"),
  entity: codeColor("call"),
  property: codeColor("property"),
  sign: codeColor("sign"),
  comment: codeColor("comment"),
}
