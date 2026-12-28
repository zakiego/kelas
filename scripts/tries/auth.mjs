// Other answers to these steps. Every right one has to pass and every wrong one has to be
// refused. A token is refused from the second in its exp on, not one later.
export default {
  "auth/refresh step 3": {
    right: [
      '  if (now < pass.exp) return "ok"\n  return now < card.exp ? "refresh" : "log in"',
      '  if (pass.exp <= now && card.exp <= now) return "log in"\n  if (pass.exp <= now) return "refresh"\n  return "ok"',
    ],
    wrong: [
      '  if (now <= pass.exp) return "ok"\n  if (now <= card.exp) return "refresh"\n  return "log in"',
      '  if (card.exp <= now) return "log in"\n  if (pass.exp <= now) return "refresh"\n  return "ok"',
    ],
  },
  "auth/checkpoint-advanced step 3": {
    right: [
      "  if (pass.exp <= now || blocked.has(pass.login)) return 401\n  return 200",
      "  return now < pass.exp && !blocked.get(pass.login) ? 200 : 401",
    ],
    wrong: [
      "  if (now > pass.exp || blocked.has(pass.login)) return 401\n  return 200",
      "  if (blocked.has(pass.login)) return 401\n  return 200",
    ],
  },
}
