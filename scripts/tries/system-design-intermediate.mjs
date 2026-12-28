// Other answers to the steps of System design Intermediate.
const p = "system-design"
export default {
  [`${p}/servers-that-forget step 3`]: {
    right: [
      "return servers[turn++ % servers.length]",
      "const at = turn\nturn = (turn + 1) % servers.length\nreturn servers[at]",
      "const server = servers[turn]\nturn = turn + 1\nif (turn === servers.length) turn = 0\nreturn server",
    ],
    wrong: [
      "return servers[turn % servers.length]",
      "turn = turn + 1\nreturn servers[turn % servers.length]",
      "const server = servers[turn]\nturn = turn + 1\nreturn server",
      "return servers[turn++ % 3]",
    ],
  },
  [`${p}/when-one-goes-quiet step 2`]: {
    right: [
      "const alive = []\nfor (const server of servers) if (server.seen >= now - 6) alive.push(server)\nreturn alive",
      "return servers.filter((s) => s.seen + 6 >= now)",
    ],
    wrong: [
      "return servers.filter((server) => now - server.seen < 6)",
      "return servers.filter((server) => now - server.seen > 6)",
      "return servers.filter((server) => server.seen >= 94)",
      "return servers.map((server) => now - server.seen <= 6)",
    ],
  },
  [`${p}/do-it-later step 4`]: {
    right: [
      'const less = done - come\nif (less > 0) return waiting / less\nreturn "never"',
      'return done > come ? waiting / (done - come) : "never"',
    ],
    wrong: [
      "return waiting / (done - come)",
      'if (done < come) return "never"\nreturn waiting / (done - come)',
      'if (done <= come) return "never"\nreturn waiting / done',
      'return "never"',
    ],
  },
  [`${p}/twice-is-normal step 3`]: {
    right: [
      "if (!done.has(message.id)) {\n  done.add(message.id)\n  charged += message.amount\n}",
      "const { id, amount } = message\nif (done.has(id)) return\ndone.add(id)\ncharged = charged + amount",
    ],
    wrong: [
      "charged = charged + message.amount\ndone.add(message.id)",
      "if (done.has(message.amount)) return\ncharged = charged + message.amount\ndone.add(message.amount)",
      "if (done.has(message.id)) return\ncharged = charged + message.amount",
      "if (done.has(message)) return\ncharged = charged + message.amount\ndone.add(message)",
    ],
  },
  [`${p}/the-last-seat step 3`]: {
    right: [
      "UPDATE seats SET buyer = 'Ana' WHERE buyer IS NULL AND id = 14;",
      "update seats set buyer = 'Ana' where id = 14 and buyer is null and show = 'Magic'",
    ],
    wrong: [
      "UPDATE seats SET buyer = 'Ana' WHERE id = 14",
      "UPDATE seats SET buyer = 'Ana' WHERE buyer IS NULL",
      "UPDATE seats SET buyer = 'Ana' WHERE id = 14 AND buyer = NULL",
      "UPDATE seats SET buyer = 'Ana' WHERE id = 14 OR buyer IS NULL",
    ],
  },
  [`${p}/the-last-seat step 5`]: {
    right: [
      "if (seat.buyer !== null) return false\nreturn now >= seat.heldUntil",
      "return !seat.buyer && !(seat.heldUntil > now)",
    ],
    wrong: [
      "return seat.buyer === null",
      "return seat.heldUntil <= now",
      "return seat.buyer === null || seat.heldUntil <= now",
      "return seat.buyer === null && seat.heldUntil > now",
    ],
  },
  [`${p}/slow-them-down step 2`]: {
    right: [
      "tokens += (now - last) * RATE\nif (tokens > SIZE) tokens = SIZE\nlast = now\nif (tokens >= 1) {\n  tokens -= 1\n  return true\n}\nreturn false",
      "const more = (now - last) * RATE\nlast = now\ntokens = Math.min(tokens + more, SIZE)\nconst ok = tokens >= 1\nif (ok) tokens--\nreturn ok",
    ],
    wrong: [
      "if (tokens < 1) return false\ntokens = tokens - 1\nreturn true",
      "tokens = tokens + (now - last) * RATE\nlast = now\nif (tokens < 1) return false\ntokens = tokens - 1\nreturn true",
      "tokens = Math.min(SIZE, tokens + (now - last) * RATE)\nif (tokens < 1) return false\nlast = now\ntokens = tokens - 1\nreturn true",
      "tokens = Math.min(SIZE, tokens + now * RATE)\nif (tokens < 1) return false\ntokens = tokens - 1\nreturn true",
      "tokens = Math.min(SIZE, tokens + (now - last) * RATE)\nlast = now\nif (tokens <= 0) return false\ntokens = tokens - 1\nreturn true",
    ],
  },
  [`${p}/copies-of-the-data step 3`]: {
    right: [
      'const at = changed.get(who)\nif (at !== undefined && at + BEHIND > now) return "main"\nreturn "copy"',
      'if (!changed.has(who)) return "copy"\nreturn now - changed.get(who) >= BEHIND ? "copy" : "main"',
      'return now - changed.get(who) < BEHIND ? "main" : "copy"',
    ],
    wrong: [
      'if (changed.has(who)) return "main"\nreturn "copy"',
      'if (changed.has(who) && now - changed.get(who) <= BEHIND) return "main"\nreturn "copy"',
      'if (now - (changed.get(who) ?? 0) < BEHIND) return "main"\nreturn "copy"',
      'return "main"',
    ],
  },
  [`${p}/when-the-copy-is-gone step 3`]: {
    right: [
      "if (coming.has(page)) return coming.get(page)\nconst answer = database(page)\ncoming.set(page, answer)\ntry {\n  return await answer\n} finally {\n  coming.delete(page)\n}",
      "let answer = coming.get(page)\nif (!answer) {\n  answer = database(page)\n  coming.set(page, answer)\n  answer.finally(() => coming.delete(page)).catch(() => {})\n}\nreturn answer",
    ],
    wrong: [
      "return database(page)",
      // A failed answer stays forever.
      "if (!coming.has(page)) coming.set(page, database(page))\nconst answer = await coming.get(page)\ncoming.delete(page)\nreturn answer",
      "if (coming.has(page)) return coming.get(page)\nconst answer = await database(page)\ncoming.set(page, answer)\nreturn answer",
      "if (!coming.has(page)) coming.set(page, database(page))\nreturn coming.get(page)",
      'if (!coming.has("shows")) coming.set("shows", database(page))\nconst answer = await coming.get("shows")\ncoming.delete("shows")\nreturn answer',
    ],
  },
  [`${p}/checkpoint-intermediate step 2`]: {
    right: [
      'if (!answers.has(id)) {\n  if (sold.has(seat)) answers.set(id, "taken")\n  else {\n    sold.set(seat, buyer)\n    answers.set(id, "yours")\n  }\n}\nreturn answers.get(id)',
      'const before = answers.get(id)\nif (before) return before\nconst answer = sold.has(seat) ? "taken" : "yours"\nif (answer === "yours") sold.set(seat, buyer)\nanswers.set(id, answer)\nreturn answer',
    ],
    wrong: [
      'if (sold.has(seat)) return "taken"\nsold.set(seat, buyer)\nreturn "yours"',
      'if (sold.get(seat) === buyer) return "yours"\nif (sold.has(seat)) return "taken"\nsold.set(seat, buyer)\nreturn "yours"',
      'if (answers.has(id)) return answers.get(id)\nif (sold.has(seat)) return "taken"\nsold.set(seat, buyer)\nanswers.set(id, "yours")\nreturn "yours"',
      'if (answers.has(id)) return answers.get(id)\nsold.set(seat, buyer)\nanswers.set(id, "yours")\nreturn "yours"',
    ],
  },
}
