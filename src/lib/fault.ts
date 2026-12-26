import type { Ui } from "@/i18n/en"

type Faults = Ui["faults"]
export type FaultKey = keyof Faults

// Why code didn't run. Our own messages travel as a key, so they show in whatever
// language is set right now. `text` is from the browser's JavaScript engine.
export type Fault = { key: FaultKey; args: string[] } | { text: string }

class LearnerError extends Error {
  fault: Fault
  constructor(key: FaultKey, args: string[]) {
    super(key)
    this.fault = { key, args }
  }
}

export function fail<K extends FaultKey>(
  key: K,
  ...args: Parameters<Faults[K]>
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

export const faultText = (t: Ui, fault: Fault) =>
  "text" in fault
    ? t.engine(fault.text)
    : (t.faults[fault.key] as (...args: string[]) => string)(...fault.args)
