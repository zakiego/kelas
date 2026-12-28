// Other answers to these steps, most of them reported by people who tried them. Every
// right one has to pass and every wrong one has to be refused.
export default {
  "how-the-web-works/safe-to-repeat step 4": {
    right: [
      `const key = crypto.randomUUID()
return send(amount, key).catch(() => send(amount, key))`,
      `const key = crypto.randomUUID()
let response
try {
  response = await send(amount, key)
} catch (error) {
  response = await send(amount, key)
}
return response`,
    ],
    wrong: [
      `const key = Date.now().toString()
try {
  return await send(amount, key)
} catch {
  return await send(amount, key)
}`,
      `try {
  return await send(amount, crypto.randomUUID())
} catch {
  return await send(amount, crypto.randomUUID())
}`,
      `try {
  return await send(amount, "pay-1")
} catch {
  return await send(amount, "pay-1")
}`,
    ],
  },
}
