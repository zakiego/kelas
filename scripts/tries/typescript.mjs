// Other answers to these steps, most of them reported by people who tried them. Every
// right one has to pass and every wrong one has to be refused.
export default {
  "typescript/checkpoint-basic step 3": {
    right: [
      "const loadWeight = (parcels: Parcel[]): number => parcels.reduce((sum, p) => sum + p.weight, 0)",
      `function loadWeight(parcels: Array<Parcel>): number {
  let total = 0
  parcels.forEach((p) => { total += p.weight })
  return total
}`,
    ],
    wrong: [
      `function loadWeight(parcels: Parcel[]) {
  let sum = 0
  for (const parcel of parcels) sum = sum + parcel.weight
  return sum
}`,
      `function loadWeight(parcels: any): number {
  let sum = 0
  for (const parcel of parcels) sum += parcel.weight
  return sum
}`,
    ],
  },
  "typescript/unknown step 3": {
    right: [
      `if (typeof error === "string") return error
return error instanceof Error ? error.message : "Something went wrong"`,
      `switch (true) {
  case error instanceof Error:
    return (error as Error).message
  case typeof error === "string":
    return error as string
  default:
    return "Something went wrong"
}`,
    ],
    wrong: [
      `if (typeof error === "string") return error
if (error && typeof error === "object" && "message" in error) return String(error.message)
return "Something went wrong"`,
      `if (error instanceof Error) return error.message
return String(error)`,
    ],
  },
  "typescript/checkpoint-intermediate step 4": {
    right: [
      `if (
  typeof data === "object" &&
  data !== null &&
  "amount" in data &&
  typeof data.amount === "number" &&
  "receipt" in data &&
  typeof data.receipt === "string"
) {
  return { ...data, amount: data.amount, receipt: data.receipt, status: "paid" }
}
return { status: "waiting" }`,
      `const d = data as { amount?: unknown; receipt?: unknown } | null
if (typeof d?.receipt === "string" && typeof d?.amount === "number") {
  return { status: "paid", receipt: d.receipt, amount: d.amount }
}
return { status: "waiting" }`,
    ],
    wrong: [
      `if (typeof data === "object" && data !== null && "amount" in data && typeof data.amount === "number" && "receipt" in data && typeof data.receipt === "string") {
  return { status: "paid", amount: data.amount, receipt: data.receipt }
}
return { status: "failed", reason: "Bad data" }`,
      `const d = data as { amount?: unknown; receipt: string } | null
if (d && typeof d.amount === "number") return { status: "paid", amount: d.amount, receipt: d.receipt }
return { status: "waiting" }`,
    ],
  },
  "typescript/checkpoint-advanced step 5": {
    right: [
      `// @ts-expect-error too many names
const c = get("/orders/:id", { id: "o-7", user: "u-1" })
// @ts-expect-error a list isn't one order
const d: { total: number } = get("/orders", {})`,
      `// @ts-expect-error
const a: string = get("/orders/:id", { id: "o-7" })
// @ts-expect-error
const b = get("/orders/:id", { id: "o-7", name: "Ana" })`,
    ],
    wrong: [
      `// @ts-expect-error the answer of an order isn't text
const notText: string = get("/orders/:id", { id: "o-7" })
// @ts-expect-error there's no name in params called user
const wrongName = get("/orders/:id", { user: "u-1" })`,
      `// @ts-expect-error wrong address
const e = get("/order/:id", { id: "o-7" })
// @ts-expect-error wrong name
const f = get("/orders/:id", { id: "o-7", user: "u-1" })`,
    ],
  },
}
