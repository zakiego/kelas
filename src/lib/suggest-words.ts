// What the editor can suggest besides names from the code. The order is how often
// people use each one, and it's the same in every step, so it never points at the
// answer. Only list what works in the lesson runners.

const words = (s: string) => s.split(" ")

export const JS_WORDS = words(
  "const console let if else return for of function true false null undefined typeof new while break continue Math String Number Boolean Array Object Map Set JSON Date parseInt parseFloat isNaN atob btoa in switch case default try catch finally throw Error class async await delete import export from Promise setTimeout clearTimeout setInterval clearInterval queueMicrotask this yield AbortController WeakMap test expect"
)
export const TS_WORDS = words(
  "type interface as keyof extends satisfies instanceof"
)
export const TS_TYPES = words(
  "string number boolean null undefined void unknown never keyof typeof extends Array Record Map Set Partial Pick Omit"
)
// Only what `go-lite.ts` can run.
export const GO_WORDS = words(
  "var const if else for range fmt len append true false string int int64 float64 bool"
)
export const GO_FMT = words("Println Print Printf")

// Members as name:type. A `T` is what the list or set holds, `K` and `V` are a map's
// keys and values, and a name without a type gives something we don't follow.
const members = (s: string) =>
  new Map(
    words(s).map((m) => {
      const [name, type = ""] = m.split(":")
      return [name, type]
    })
  )

export const MEMBERS: Partial<Record<string, Map<string, string>>> = {
  string: members(
    "length:number slice:string split:string[] includes:boolean toUpperCase:string toLowerCase:string trim:string replace:string replaceAll:string startsWith:boolean endsWith:boolean indexOf:number charAt:string charCodeAt:number at:string padStart:string padEnd:string repeat:string concat:string match codePointAt:number lastIndexOf:number substring:string trimStart:string trimEnd:string"
  ),
  number: members("toFixed:string toString:string toLocaleString:string"),
  boolean: members("toString:string"),
  array: members(
    "length:number push:number pop:T map:[] filter:T[] forEach find:T includes:boolean join:string slice:T[] indexOf:number at:T some:boolean every:boolean reduce concat:T[] sort:T[] toSorted:T[] reverse:T[] shift:T unshift:number splice:T[] findIndex:number keys values:T[] entries flat fill:T[]"
  ),
  map: members(
    "get:V set has:boolean delete:boolean size:number clear keys:K[] values:V[] entries forEach"
  ),
  set: members(
    "add has:boolean delete:boolean size:number clear values:T[] forEach"
  ),
  // An element from `document`, as far as `page-lite.ts` goes.
  element: members(
    "innerHTML:string innerText:string textContent:string append appendChild insertAdjacentHTML insertAdjacentText prepend replaceChildren"
  ),
  console: members("log info warn error"),
  Math: members(
    "floor:number round:number ceil:number max:number min:number random:number abs:number pow:number sqrt:number trunc:number PI:number"
  ),
  JSON: members("stringify:string parse"),
  Object: members(
    "keys:string[] values:[] entries assign fromEntries freeze create hasOwn:boolean getPrototypeOf"
  ),
  Promise: members("all race allSettled any resolve reject"),
  Array: members("from:[] isArray:boolean of:[]"),
  String: members("fromCharCode:string"),
  Number: members("isInteger:boolean isNaN:boolean isFinite:boolean"),
  Date: members("now:number"),
  document: members(
    "querySelector:element getElementById:element createElement:element createTextNode:element body:element cookie:string"
  ),
  localStorage: members(
    "getItem:string setItem removeItem clear key:string length:number"
  ),
  sessionStorage: members(
    "getItem:string setItem removeItem clear key:string length:number"
  ),
}

// Props of the components the ui-sdk path uses, in the order of the alphabet.
const COMMON = "aria-hidden aria-label className id onClick"
export const PROPS: Partial<Record<string, string>> = {
  Input: `${COMMON} defaultValue disabled name onValueChange placeholder type value`,
  Switch: `${COMMON} checked defaultChecked disabled name onCheckedChange`,
  Dialog: "defaultOpen onOpenChange open",
  // Plain tags in a React step.
  button: `${COMMON} aria-expanded aria-pressed disabled key type`,
  input: `${COMMON} checked defaultChecked defaultValue disabled key name onChange placeholder ref type value`,
  textarea: `${COMMON} defaultValue disabled name onChange placeholder ref value`,
  select: `${COMMON} defaultValue disabled name onChange value`,
  option: "key value",
  form: `${COMMON} action onSubmit`,
  label: `${COMMON} htmlFor key`,
  a: `${COMMON} href key`,
  img: "alt className height key src width",
  li: `${COMMON} key`,
  p: `${COMMON} key role`,
  div: `${COMMON} key role`,
}
export const propsOf = (tag: string) =>
  words(PROPS[tag] ?? COMMON).sort((a, b) => a.localeCompare(b))
