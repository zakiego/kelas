// Other answers to the steps about logging in with another site. Every right one has to
// pass and every wrong one has to be refused.
export default {
  "log-in-with-another-site/round-trip step 3": {
    right: [
      '  if (query.get("code")) return query.get("code")\n  return "no access"',
      '  const code = query.get("code")\n  if (code === null) return "no access"\n  return code',
      '  return query.get("code") ?? "no access"',
      '  if (query.has("error")) return "no access"\n  return query.get("code")',
    ],
    wrong: [
      '  return query.get("code")',
      '  if (query.get("error") === "access_denied") return "no access"\n  return query.get("code")',
      '  return "c_71d0"',
      "  return query.code",
    ],
  },
  "log-in-with-another-site/state step 2": {
    right: [
      '  if (!query.state) return "stop"\n  if (query.state !== cookie.state) return "stop"\n  return "go on"',
      '  if (cookie.state && cookie.state === query.state) return "go on"\n  return "stop"',
      '  return query.state !== undefined && query.state === cookie.state ? "go on" : "stop"',
    ],
    wrong: [
      '  if (query.state === cookie.state) return "go on"\n  return "stop"',
      '  if (query.state) return "go on"\n  return "stop"',
      '  if (cookie.state) return "go on"\n  return "stop"',
      '  if (query.state || cookie.state) return "go on"\n  return "stop"',
    ],
  },
  "log-in-with-another-site/stolen-code step 2": {
    right: [
      '  if (saved.used) return "no"\n  if (hash(secret) === saved.print) {\n    saved.used = true\n    return "token"\n  }\n  return "no"',
      '  const print = hash(secret)\n  if (!saved.used && print === saved.print) {\n    saved.used = true\n    return "token"\n  }\n  return "no"',
    ],
    wrong: [
      '  if (hash(secret) !== saved.print) return "no"\n  return "token"',
      '  if (saved.used || secret !== saved.print) return "no"\n  saved.used = true\n  return "token"',
      '  if (saved.used) return "no"\n  saved.used = true\n  if (hash(secret) !== saved.print) return "no"\n  return "token"',
      '  if (saved.used) return "no"\n  saved.used = true\n  return "token"',
    ],
  },
  "log-in-with-another-site/id-token step 2": {
    right: [
      '  if (token.iss === site && token.aud === "prints" && token.exp > now) return token.sub\n  return "no"',
      '  if (token.iss !== site || token.aud !== "prints" || token.exp <= now) {\n    return "no"\n  }\n  return token.sub',
    ],
    wrong: [
      '  if (token.iss !== site) return "no"\n  if (token.aud !== "prints") return "no"\n  if (now > token.exp) return "no"\n  return token.sub',
      `if (!token.iss.includes("photos.example")) return "no"
if (token.aud !== "prints") return "no"
if (token.exp <= now) return "no"
return token.sub`,
      '  if (token.iss !== site) return "no"\n  if (token.aud !== "prints") return "no"\n  return token.sub',
      '  if (token.aud !== "prints") return "no"\n  if (token.exp <= now) return "no"\n  return token.sub',
      '  if (token.iss !== site) return "no"\n  if (token.exp <= now) return "no"\n  return token.sub',
      '  if (token.iss !== site && token.aud !== "prints" && token.exp <= now) return "no"\n  return token.sub',
    ],
  },
  "log-in-with-another-site/ask-for-less step 2": {
    right: [
      '  const list = token.scope.split(" ")\n  if (!list.includes(needed)) return 403\n  return 200',
      '  for (const s of token.scope.split(" ")) {\n    if (s === needed) return 200\n  }\n  return 403',
      '  return token.scope.split(" ").includes(needed) ? 200 : 403',
    ],
    wrong: [
      "  if (token.scope.includes(needed)) return 200\n  return 403",
      '  if (token.scope.split(" ").includes(needed)) return 200\n  return 401',
      "  if (token.scope === needed) return 200\n  return 403",
      '  if (needed === "photos.read") return 200\n  return 403',
    ],
  },
  "log-in-with-another-site/checkpoint-intermediate step 2": {
    right: [
      '  if (query.state && query.state === cookie.state && query.code) return query.code\n  return "stop"',
      '  if (query.error) return "stop"\n  if (!cookie.state) return "stop"\n  if (query.state !== cookie.state) return "stop"\n  return query.code',
    ],
    wrong: [
      '  if (query.state !== cookie.state) return "stop"\n  return query.code',
      '  if (query.error) return "stop"\n  return query.code',
      '  if (query.state !== cookie.state || query.error) return "stop"\n  return query.code',
      '  if (!query.state || query.state !== cookie.state) return "stop"\n  return query.code',
    ],
  },
  "log-in-with-another-site/checkpoint-intermediate step 4": {
    right: [
      '  if (token.iss !== site) return "stop"\n  if (token.aud !== "library") return "stop"\n  if (token.exp <= now) return "stop"\n  const found = members.find((m) => m.iss === token.iss && m.sub === token.sub)\n  return found ? found.card : "new member"',
      '  if (token.iss === site && token.aud === "library" && token.exp > now) {\n    for (const m of members) {\n      if (m.iss === site && m.sub === token.sub) return m.card\n    }\n    return "new member"\n  }\n  return "stop"',
    ],
    wrong: [
      `if (!token.iss.includes("photos.example") || token.aud !== "library") return "stop"
if (token.exp <= now) return "stop"
const m = members.find((x) => x.iss === site && x.sub === token.sub)
return m ? m.card : "new member"`,
      '  if (token.iss !== site || token.aud !== "library" || token.exp <= now) return "stop"\n  for (const m of members) {\n    if (m.sub === token.sub) return m.card\n  }\n  return "new member"',
      '  for (const m of members) {\n    if (m.iss === token.iss && m.sub === token.sub) return m.card\n  }\n  return "new member"',
      '  if (token.exp <= now) return "stop"\n  for (const m of members) {\n    if (m.sub === token.sub) return m.card\n  }\n  return "new member"',
      '  if (token.iss !== site || token.aud !== "library" || token.exp <= now) return "stop"\n  for (const m of members) {\n    if (m.sub === token.sub) return m.card\n    return "new member"\n  }',
      '  if (token.iss !== site || token.exp <= now) return "stop"\n  for (const m of members) {\n    if (m.sub === token.sub) return m.card\n  }\n  return "new member"',
    ],
  },
}
