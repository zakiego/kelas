// Other answers to these steps. Every right one has to pass and every wrong one has to be
// refused. A token is refused from the second in its exp on, not one later.
export default {
  "jwt/check step 3": {
    right: [
      '  return payload.exp <= now ? "expired" : "ok"',
      '  if (now < payload.exp) return "ok"\n  return "expired"',
    ],
    wrong: [
      '  if (now > payload.exp) return "expired"\n  return "ok"',
      '  if (payload.exp >= now) return "ok"\n  return "expired"',
      '  if (payload.exp < now) return "ok"\n  return "expired"',
    ],
  },
  "jwt/checkpoint-basic step 3": {
    right: [
      '  const parts = token.split(".")\n  if (parts[2] !== seal) return "fake"\n  return now >= exp ? "expired" : "come in"',
      '  if (!token.endsWith("." + seal)) return "fake"\n  if (now < exp) return "come in"\n  return "expired"',
    ],
    wrong: [
      '  if (token.split(".")[2] !== seal) return "fake"\n  if (now > exp) return "expired"\n  return "come in"',
      '  if (exp <= now) return "expired"\n  if (token.split(".")[2] !== seal) return "fake"\n  return "come in"',
    ],
  },
}
