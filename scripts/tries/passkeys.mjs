// Other answers to the passkey steps. Every right one has to pass and every wrong one has
// to be refused.
export default {
  "passkeys/sign-this step 2": {
    right: [
      '  if (session.challenge && answer.challenge === session.challenge && answer.valid) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (!session.challenge) return "no"\n  if (answer.challenge !== session.challenge) return "no"\n  if (!answer.valid) return "no"\n  session.challenge = undefined\n  return "welcome"',
      '  const ok = answer.valid && answer.challenge !== undefined && answer.challenge === session.challenge\n  delete session.challenge\n  return ok ? "welcome" : "no"',
      '  if (answer.valid && session.challenge !== undefined && answer.challenge === session.challenge) {\n    session.challenge = undefined\n    return "welcome"\n  }\n  return "no"',
      '  if (answer.valid && "challenge" in session && answer.challenge === session.challenge) {\n    delete session.challenge\n    return "welcome"\n  }\n  return "no"',
    ],
    wrong: [
      '  if (answer.challenge === session.challenge && answer.valid) return "welcome"\n  return "no"',
      '  if (session.challenge && answer.challenge === session.challenge && answer.valid) return "welcome"\n  return "no"',
      '  if (answer.challenge === session.challenge && answer.valid) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (session.challenge && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (answer.valid) return "welcome"\n  return "no"',
    ],
  },
  "passkeys/only-this-site step 2": {
    right: [
      '  if (host === name || host.endsWith("." + name)) return "yes"\n  return "no"',
      '  return `.${host}`.endsWith(`.${name}`) ? "yes" : "no"',
      '  if (host !== name && !host.endsWith(`.${name}`)) return "no"\n  return "yes"',
    ],
    wrong: [
      '  if (host.endsWith(name)) return "yes"\n  return "no"',
      '  if (host.includes(name)) return "yes"\n  return "no"',
      '  if (host === name) return "yes"\n  return "no"',
      '  if (host.endsWith("." + name)) return "yes"\n  return "no"',
      '  if (host.startsWith(name)) return "yes"\n  return "no"',
    ],
  },
  "passkeys/add-one step 2": {
    right: [
      '  if (minutes <= 5) {\n    account.keys.push(key)\n    account.mails.push("a passkey was added")\n    return "added"\n  }\n  return "prove it first"',
      '  if (minutes > 5) return "prove it first"\n  account.mails.push("a passkey was added")\n  account.keys = [...account.keys, key]\n  return "added"',
    ],
    wrong: [
      '  account.keys.push(key)\n  if (minutes > 5) return "prove it first"\n  account.mails.push("a passkey was added")\n  return "added"',
      '  if (minutes >= 5) return "prove it first"\n  account.keys.push(key)\n  account.mails.push("a passkey was added")\n  return "added"',
      '  if (minutes > 5) return "prove it first"\n  account.keys.push(key)\n  return "added"',
      '  account.keys.push(key)\n  account.mails.push("a passkey was added")\n  return "added"',
    ],
  },
  "passkeys/lost-phone step 4": {
    right: [
      '  if (account.keys.length < 2 && account.codes === 0) return "add another way first"\n  account.keys.splice(account.keys.indexOf(key), 1)\n  return "removed"',
      '  if (account.keys.length > 1 || account.codes > 0) {\n    account.keys = account.keys.filter((k) => k !== key)\n    return "removed"\n  }\n  return "add another way first"',
      '  if (account.keys.length === 1 && !account.codes) return "add another way first"\n  const rest = []\n  for (const k of account.keys) if (k !== key) rest.push(k)\n  account.keys = rest\n  return "removed"',
    ],
    wrong: [
      '  account.keys = account.keys.filter((k) => k !== key)\n  return "removed"',
      '  if (account.keys.length === 1) return "add another way first"\n  account.keys = account.keys.filter((k) => k !== key)\n  return "removed"',
      '  if (account.codes === 0) return "add another way first"\n  account.keys = account.keys.filter((k) => k !== key)\n  return "removed"',
      '  if (account.keys.length === 1 && account.codes === 0) return "add another way first"\n  account.keys.pop()\n  return "removed"',
      '  if (account.keys.length === 1 && account.codes === 0) return "add another way first"\n  account.keys.filter((k) => k !== key)\n  return "removed"',
    ],
  },
  "passkeys/checkpoint-intermediate step 2": {
    right: [
      '  if (answer.valid && answer.origin === site && session.challenge && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (!answer.valid) return "no"\n  if (answer.origin !== site) return "no"\n  if (!session.challenge) return "no"\n  if (answer.challenge !== session.challenge) return "no"\n  session.challenge = ""\n  return "welcome"',
      '  if (answer.valid && answer.origin === site && session.challenge !== undefined && answer.challenge === session.challenge) {\n    session.challenge = undefined\n    return "welcome"\n  }\n  return "no"',
    ],
    wrong: [
      '  if (answer.valid && answer.origin.startsWith(site) && session.challenge && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (answer.valid && answer.origin.includes("clinic.example") && session.challenge && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (answer.valid && answer.origin.endsWith("clinic.example") && session.challenge && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (answer.valid && session.challenge && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (answer.valid && answer.origin === site && session.challenge && answer.challenge === session.challenge) return "welcome"\n  return "no"',
      '  if (answer.origin === site && session.challenge && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
      '  if (answer.valid && answer.origin === site && answer.challenge === session.challenge) {\n    session.challenge = null\n    return "welcome"\n  }\n  return "no"',
    ],
  },
  "passkeys/checkpoint-intermediate step 4": {
    right: [
      "  if (!patient.used) return false\n  if (patient.keys >= 2) return true\n  return patient.keys === 1 && patient.codes > 0",
      "  const ways = patient.keys + (patient.codes > 0 ? 1 : 0)\n  return ways >= 2 && patient.used",
    ],
    wrong: [
      "  return patient.used && patient.keys + patient.codes >= 2",
      "  return patient.keys >= 2 && patient.used",
      "  let ways = patient.keys\n  if (patient.codes > 0) ways = ways + 1\n  return ways >= 2",
      "  return patient.used",
    ],
  },
}
