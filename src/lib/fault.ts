import type { Ui } from "@/i18n/en"
import { meant } from "./did-you-mean"
import { go } from "./go"
import type { GoError } from "./go-engine"
import { python } from "./python"
import type { PythonError } from "./python-engine"
import { sql } from "./sql"
import type { SqlError } from "./sql-engine"

type Faults = Ui["faults"]
export type FaultKey = keyof Faults

// Why code didn't run. Our own messages travel as a key, so they show in whatever
// language is set right now. `text` is from the browser's JavaScript engine, `python`
// from Python, `sql` from SQLite and `go` from Go.
export type Fault =
  | { key: FaultKey; args: string[] }
  | { text: string }
  | { python: PythonError }
  | { sql: SqlError }
  | { go: GoError }

class LearnerError extends Error {
  fault: Fault
  constructor(key: FaultKey, args: string[]) {
    super(key)
    this.fault = { key, args }
  }
}

export function fail<TKey extends FaultKey>(
  key: TKey,
  ...args: Parameters<Faults[TKey]>
): never {
  throw new LearnerError(key, args)
}

export const faultOf = (err: unknown): Fault =>
  err instanceof LearnerError
    ? err.fault
    : { text: String((err as Error | null)?.message ?? err) }

// The same `fail`, for code that runs inside a worker as a string.
export const FAIL_RUNTIME = `
const __fail = (key, ...args) => { throw Object.assign(new Error(key), { fault: { key, args } }) }
`

export function faultText(t: Ui, fault: Fault) {
  if ("text" in fault) {
    const said = t.engine(fault.text)
    const name = meant(fault.text)
    return name ? `${said}. ${t.write.didYouMean(name)}` : said
  }
  if ("python" in fault)
    return python()?.explain(t.lang, fault.python) ?? fault.python.text
  if ("sql" in fault)
    return sql()?.explain(t.lang, fault.sql) ?? fault.sql.text ?? ""
  if ("go" in fault) return go()?.explain(t.lang, fault.go) ?? fault.go.text
  const say: (...args: string[]) => string = t.faults[fault.key]
  return say(...fault.args)
}
