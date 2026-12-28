// Other answers to the password steps. Every right one has to pass and every wrong one
// has to be refused.
export default {
  "passwords/plain-hash step 2": {
    right: [
      "for (const user of users) {\n  if (user.hash == leaked) {\n    console.log(user.name)\n  }\n}",
      "for (let i = 0; i < users.length; i++) {\n  if (users[i].hash === leaked) console.log(users[i].name)\n}",
      "users.filter((u) => u.hash === leaked).forEach((u) => console.log(u.name))",
    ],
    wrong: [
      'console.log("Ana")\nconsole.log("Siti")',
      "for (const user of users) console.log(user.name)",
      "for (const user of users) {\n  if (user.name === leaked) console.log(user.name)\n}",
      "for (const user of users) {\n  if (user.hash !== leaked) console.log(user.name)\n}",
    ],
  },
  "passwords/salt step 2": {
    right: [
      "  return { name, salt, hash: slowHash(salt + password) }",
      "  const card = { name: name, salt: salt }\n  card.hash = slowHash(`${salt}${password}`)\n  return card",
      "  const hash = slowHash(salt + password)\n  return { hash, salt, name }",
    ],
    wrong: [
      "  return { name: name, salt: salt, hash: slowHash(password) }",
      "  return { name: name, salt: salt, hash: slowHash(password + salt) }",
      "  return { name: name, salt: salt, password: password, hash: slowHash(salt + password) }",
      "  return { name: name, salt: salt, hash: salt + password }",
      "  return slowHash(salt + password)",
    ],
  },
  "passwords/salt step 3": {
    right: [
      '  const again = slowHash(user.salt + typed)\n  if (again !== user.hash) return "try again"\n  return "welcome"',
      '  return slowHash(user.salt + typed) === user.hash ? "welcome" : "try again"',
      '  if (user.hash === slowHash(`${user.salt}${typed}`)) {\n    return "welcome"\n  } else {\n    return "try again"\n  }',
    ],
    wrong: [
      '  if (user.hash.includes(typed)) return "welcome"\n  return "try again"',
      '  if (user.hash.endsWith(typed)) return "welcome"\n  return "try again"',
      '  if (slowHash(typed) === user.hash) return "welcome"\n  return "try again"',
      '  if (typed === user.hash) return "welcome"\n  return "try again"',
      '  if (typed === "sunflower") return "welcome"\n  return "try again"',
      '  if (slowHash(typed + user.salt) === user.hash) return "welcome"\n  return "try again"',
    ],
  },
  "passwords/slow step 2": {
    right: [
      "  const seconds = guesses / perSecond\n  return seconds / 86400",
      "  return guesses / (perSecond * 60 * 60 * 24)",
      "  const day = 24 * 60 * 60\n  return guesses / perSecond / day",
    ],
    wrong: [
      "  return guesses / perSecond",
      "  return guesses / perSecond / 60 / 60",
      "  return (guesses * perSecond) / 86400",
      "  return 1",
    ],
  },
  "passwords/strong step 2": {
    right: [
      '  if (password.length >= 15) {\n    if (common.includes(password)) return "too common"\n    return "ok"\n  }\n  return "too short"',
      '  if (password.length <= 14) return "too short"\n  for (const c of common) if (c === password) return "too common"\n  return "ok"',
      '  return password.length < 15 ? "too short" : common.includes(password) ? "too common" : "ok"',
    ],
    wrong: [
      '  if (password.length <= 15) return "too short"\n  if (common.includes(password)) return "too common"\n  return "ok"',
      '  if (password.length < 8) return "too short"\n  if (common.includes(password)) return "too common"\n  return "ok"',
      '  if (common.includes(password)) return "too common"\n  return "ok"',
      '  if (password.length < 15) return "too short"\n  return "ok"',
    ],
  },
  "passwords/reset step 2": {
    right: [
      '  if (link.used) return "ask for a new link"\n  if (now > link.expires) return "ask for a new link"\n  link.used = true\n  return "saved"',
      '  if (!link.used && now <= link.expires) {\n    link.used = true\n    return "saved"\n  }\n  return "ask for a new link"',
    ],
    wrong: [
      '  if (link.used || now > link.expires) return "ask for a new link"\n  return "saved"',
      '  if (link.used) return "ask for a new link"\n  link.used = true\n  return "saved"',
      '  if (link.used && now > link.expires) return "ask for a new link"\n  link.used = true\n  return "saved"',
      '  link.used = true\n  if (link.used || now > link.expires) return "ask for a new link"\n  return "saved"',
    ],
  },
  "passwords/tries step 2": {
    right: [
      "  if (fails < 4) return 0\n  return Math.min((fails - 3) * 30, 3600)",
      "  let seconds = 0\n  for (let i = 4; i <= fails; i++) seconds += 30\n  if (seconds > 3600) seconds = 3600\n  return seconds",
      "  if (fails > 122) return 3600\n  if (fails > 3) return 30 * (fails - 3)\n  return 0",
    ],
    wrong: [
      "  if (fails <= 3) return 0\n  return (fails - 3) * 30",
      "  if (fails <= 3) return 0\n  return 30",
      "  const seconds = (fails - 3) * 30\n  if (seconds > 3600) return 3600\n  return seconds",
      "  if (fails <= 3) return 0\n  const seconds = fails * 30\n  if (seconds > 3600) return 3600\n  return seconds",
    ],
  },
  "passwords/second-lock step 2": {
    right: [
      "  const n = now / 30\n  return Math.floor(n)",
      "  return (now - (now % 30)) / 30",
      "  return Math.trunc(now / 30)",
    ],
    wrong: [
      "  return now / 30",
      "  return Math.round(now / 30)",
      "  return Math.floor(now) / 30",
      "  return 2",
    ],
  },
  "passwords/checkpoint-basic step 2": {
    right: [
      '  if (password.length >= 15) {\n    return { name, salt, hash: slowHash(salt + password) }\n  }\n  return "too short"',
      '  if (password.length < 15) return "too short"\n  const hash = slowHash(`${salt}${password}`)\n  return { name: name, salt: salt, hash: hash }',
    ],
    wrong: [
      '  if (password.length < 9) return "too short"\n  return { name, salt, hash: slowHash(salt + password) }',
      '  if (password.length < 12) return "too short"\n  return { name, salt, hash: slowHash(salt + password) }',
      '  if (password.length < 14) return "too short"\n  return { name, salt, hash: slowHash(salt + password) }',
      '  if (!/^[a-z ]+$/.test(password)) return "too short"\n  return { name, salt, hash: slowHash(salt + password) }',
      '  if (password.length < 8) return "too short"\n  return { name, salt, hash: slowHash(salt + password) }',
      '  if (password.length <= 15) return "too short"\n  return { name, salt, hash: slowHash(salt + password) }',
      '  if (password.length < 15) return "too short"\n  return { name, salt, password, hash: slowHash(salt + password) }',
      '  if (password.length < 15) return "too short"\n  return { name, salt, hash: slowHash(password) }',
    ],
  },
  "passwords/checkpoint-basic step 4": {
    right: [
      '  if (reset.fails >= 5) return "ask for a new code"\n  if (now > reset.expires) return "ask for a new code"\n  if (typed !== reset.code) {\n    reset.fails++\n    return "wrong code"\n  }\n  return "saved"',
      '  if (now <= reset.expires && reset.fails < 5) {\n    if (typed === reset.code) return "saved"\n    reset.fails += 1\n    return "wrong code"\n  }\n  return "ask for a new code"',
    ],
    wrong: [
      '  if (now > reset.expires || reset.fails >= 5) return "ask for a new code"\n  if (typed === reset.code) return "saved"\n  return "wrong code"',
      '  if (typed === reset.code) return "saved"\n  if (now > reset.expires || reset.fails >= 5) return "ask for a new code"\n  reset.fails = reset.fails + 1\n  return "wrong code"',
      '  if (now > reset.expires || reset.fails > 5) return "ask for a new code"\n  if (typed === reset.code) return "saved"\n  reset.fails = reset.fails + 1\n  return "wrong code"',
      '  if (reset.fails >= 5) return "ask for a new code"\n  if (typed === reset.code) return "saved"\n  reset.fails = reset.fails + 1\n  return "wrong code"',
    ],
  },
}
