// Other answers to these steps, most of them reported by people who tried them. Every
// right one has to pass and every wrong one has to be refused.
export default {
  "javascript/errors step 3": {
    right: [
      'if (!order.items.length) throw new Error("Empty order")',
      `if (order.items.length < 1) {
  throw Error("Empty order")
}`,
    ],
    wrong: [
      'if (order.items.length === 0) return "Stopped: Empty order"',
      'if (order.items.length === 0) console.log("Stopped: Empty order")',
      'throw new Error("Empty order")',
    ],
  },
  "javascript/checkpoint-intermediate step 3": {
    right: [
      "return await Promise.all(ids.map(tryLoad))",
      `const waiting = []
for (const id of ids) waiting.push(tryLoad(id))
const out = []
for (const p of waiting) out.push(await p)
return out`,
    ],
    wrong: [
      `const out = []
await Promise.all(ids.map(async (id) => { out.push(await tryLoad(id)) }))
return out`,
      `const out = []
return Promise.all(ids.map((id) => tryLoad(id).then((o) => out.push(o)))).then(() => out)`,
      `const out = []
for (const id of ids) out.push(await tryLoad(id))
return out`,
    ],
  },
}
