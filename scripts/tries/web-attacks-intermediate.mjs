// Other answers to the steps of Web attacks Intermediate. The headers are judged by what
// a browser then runs, so a different order or a wider rule that's still safe passes.
const CSP = "Content-Security-Policy: "
const RULE = '"script-src \'nonce-" + word + "\'"'
const TAG = "'<script nonce=\"' + word + '\">start()</script>'"

export default {
  "web-attacks/allowed-scripts step 2": {
    right: [
      CSP + "default-src 'self'",
      "content-security-policy: SCRIPT-SRC 'SELF'",
      CSP + "script-src https://paws.example",
      CSP + "script-src 'self'; object-src 'none'; base-uri 'none'",
      CSP + "img-src *; script-src-elem 'self'; script-src-attr 'none'",
    ],
    wrong: [
      "",
      CSP + "script-src self",
      CSP + "script-src 'none'",
      CSP + "script-src *",
      CSP + "script-src 'self' 'unsafe-inline'",
      CSP + "script-src https:",
      CSP + "script-src: 'self'",
      CSP + "img-src 'self'",
      CSP + "script-src-elem 'self'",
      "Content-Security-Policy-Report-Only: script-src 'self'",
      "script-src 'self'",
      "Access-Control-Allow-Origin: 'self'",
    ],
  },
  "web-attacks/allowed-scripts step 3": {
    right: [
      CSP + "script-src https://stats.example 'self'",
      CSP + "script-src 'self' stats.example",
      CSP + "script-src 'self' https://stats.example:443",
      CSP +
        "default-src 'none'; script-src 'self' https://stats.example/count.js",
      CSP + "script-src 'self' https://*.example/count.js",
    ],
    wrong: [
      CSP + "script-src 'self'",
      CSP + "script-src-elem 'self' https://stats.example",
      CSP + "script-src https://stats.example",
      CSP + "script-src 'self', https://stats.example",
      CSP + "script-src 'self'; https://stats.example",
      CSP + "script-src 'self'\n" + CSP + "script-src https://stats.example",
      CSP + "script-src 'self'; script-src https://stats.example",
      CSP + "script-src 'self' 'https://stats.example'",
      CSP + "script-src 'self' https:",
      CSP + "script-src 'self' https://*.example",
      CSP + "script-src 'self' https://stats.example 'unsafe-inline'",
    ],
  },
  "web-attacks/word-of-the-day step 2": {
    right: [
      `  const word = newWord()\n  const policy = ${RULE}\n  const script = '<script nonce="' + word + '">start();</script>'`,
      "  const word = newWord()\n  const policy = `script-src 'nonce-${word}'`\n  const script = `<script nonce=\"${word}\">start()</script>`",
      `  const word = newWord()\n  const policy = "default-src 'none'; script-src 'nonce-" + word + "'"\n  const script = "<script nonce='" + word + "'>start()</script>"`,
      `  const word = newWord()\n  const policy = "script-src 'nonce-" + word + "' 'strict-dynamic'; object-src 'none'; base-uri 'none'"\n  const script = ${TAG}`,
    ],
    wrong: [
      `  const word = newWord()\n  const policy = "script-src https: 'nonce-" + word + "'"\n  const script = ${TAG}`,
      `  const word = newWord()\n  const policy = "script-src-elem 'nonce-" + word + "'"\n  const script = ${TAG}`,
      `  const word = "k3v9"\n  const policy = ${RULE}\n  const script = ${TAG}`,
      `  const word = newWord()\n  const policy = "script-src 'nonce-" + newWord() + "'"\n  const script = ${TAG}`,
      `  const word = newWord()\n  const policy = "script-src nonce-" + word\n  const script = ${TAG}`,
      `  const word = newWord()\n  const policy = ${RULE}\n  const script = "<script>start()</script>"`,
      `  const word = newWord()\n  const policy = "script-src 'unsafe-inline'"\n  const script = ${TAG}`,
      `  const word = newWord()\n  const policy = "script-src 'self'"\n  const script = ${TAG}`,
      `  const word = newWord()\n  const policy = "script-src '" + word + "'"\n  const script = ${TAG}`,
    ],
  },
  "web-attacks/send-the-server step 3": {
    right: [
      '  if (protocol !== "https:") return false\n  return allowed.includes(host)',
      '  if (protocol === "https:") {\n    for (const name of allowed) {\n      if (name === host) return true\n    }\n  }\n  return false',
    ],
    wrong: [
      '  return protocol === "https:" && allowed.some((a) => host.endsWith(a))',
      "  return allowed.includes(host)",
      '  return protocol === "https:"',
      '  return protocol === "https" && allowed.includes(host)',
      '  return protocol === "https:" && address.includes("photos.example")',
      '  return address.startsWith("https://photos.example")',
      '  return protocol === "https:" && host !== "10.0.0.5"',
      '  return protocol === "https:" || allowed.includes(host)',
      '  return protocol === "https:" && host === "photos.example"',
      '  protocol === "https:" && allowed.includes(host)',
    ],
  },
  "web-attacks/send-the-server step 5": {
    right: [
      '  const ip = lookUp(host)\n  return isInside(ip) ? "refused" : connect(ip)',
      '  const number = lookUp(host)\n  if (!isInside(number)) return connect(number)\n  return "refused"',
    ],
    wrong: [
      '  const ip = lookUp(host)\n  const found = connect(ip)\n  if (isInside(ip)) return "refused"\n  return found',
      '  const ip = lookUp(host)\n  if (ip.startsWith("10.")) return "refused"\n  return connect(ip)',
      "  return connect(lookUp(host))",
      '  if (isInside(lookUp(host))) return "refused"\n  return connect(lookUp(host))',
      '  if (isInside(host)) return "refused"\n  return connect(lookUp(host))',
      '  const ip = lookUp(host)\n  if (isInside(ip)) return "refused"\n  return connect(host)',
      '  const ip = lookUp(host)\n  if (isInside(ip)) "refused"\n  return connect(ip)',
      '  const ip = lookUp(host)\n  if (isInside(ip)) return connect(ip)\n  return "refused"',
    ],
  },
  "web-attacks/fewer-keys step 4": {
    right: [
      "  const { name, age } = cat\n  return { name, age }",
      "  const sent = {}\n  sent.age = cat.age\n  sent.name = cat.name\n  return sent",
    ],
    wrong: [
      "  return cat",
      "  const { phone, ...rest } = cat\n  return rest",
      "  const { id, owner, phone, address, ...rest } = cat\n  return rest",
      "  delete cat.phone\n  delete cat.owner\n  delete cat.id\n  return cat",
      "  return { ...cat, phone: undefined }",
      "  return { name: cat.name }",
      '  return { name: "Luna", age: 4 }',
    ],
  },
  "web-attacks/write-it-down step 3": {
    right: [
      "  const { time, user, action, ok } = event\n  return { time, user, action, ok }",
      "  const line = {}\n  line.time = event.time\n  line.user = event.user\n  line.action = event.action\n  line.ok = event.ok\n  return line",
    ],
    wrong: [
      "  return event",
      "  const { password, session, ...rest } = event\n  return rest",
      "  const { password, session, card, ...rest } = event\n  return rest",
      '  return { ...event, password: "***" }',
      "  delete event.password\n  delete event.session\n  return event",
      "  return { user: event.user, action: event.action, ok: event.ok }",
      '  return { time: "03:12", user: "Ana", action: "login", ok: false }',
    ],
  },
  "web-attacks/write-it-down step 4": {
    right: [
      "let text = JSON.stringify(entry)",
      "const text = JSON.stringify({ action: entry.action, user: entry.user })",
      "const text = JSON.stringify(entry.user) + JSON.stringify(entry.action)",
    ],
    wrong: [
      'const text = entry.user + " " + entry.action',
      "const text = `${entry.user}: ${entry.action}`",
      'const text = entry.user.replace("\\n", " ") + " " + entry.action',
      'const text = entry.user.replaceAll("\\n", " ") + " " + entry.action',
      "const text = entry",
      "const text = JSON.stringify(entry, null, 2)",
      "const text = entry.action",
      'const text = "Zed login"',
    ],
  },
  "web-attacks/checkpoint-intermediate step 4": {
    right: [
      CSP + "form-action 'self'; script-src https://stats.example 'self'",
      CSP +
        "default-src 'self'; script-src 'self' https://stats.example; object-src 'none'; form-action https://paws.example",
      CSP +
        "script-src 'self' https://stats.example\n" +
        CSP +
        "form-action 'self'",
    ],
    wrong: [
      "",
      CSP + "script-src 'self' https://stats.example",
      CSP + "default-src 'self' https://stats.example",
      CSP + "script-src 'self'; form-action 'self'",
      CSP + "script-src 'self' https://stats.example; form-action 'none'",
      CSP + "script-src 'self' https://stats.example form-action 'self'",
      CSP +
        "script-src 'self' 'unsafe-inline' https://stats.example; form-action 'self'",
      CSP + "script-src self https://stats.example; form-action 'self'",
      CSP + "script-src *; form-action 'self'",
      "Content-Security-Policy-Report-Only: script-src 'self' https://stats.example; form-action 'self'",
      CSP +
        "script-src 'self' https://stats.example https://evil.example; form-action 'self'",
    ],
  },
  "web-attacks/checkpoint-intermediate step 5": {
    right: [
      '  if (user.role === "boss") {\n    return members.map(({ name, cat }) => ({ name, cat }))\n  }\n  return null',
      '  if (user.role !== "boss") return null\n  const list = []\n  for (const m of members) list.push({ cat: m.cat, name: m.name })\n  return list',
    ],
    wrong: [
      "  return members.map((m) => ({ name: m.name, cat: m.cat }))",
      '  if (user.role === "staff") return null\n  return members.map((m) => ({ name: m.name, cat: m.cat }))',
      '  if (user.role !== "boss") return null\n  return members',
      '  if (user.role !== "boss") return null\n  return members.map(({ mail, phone, ...rest }) => rest)',
      '  if (user.role === "boss") return null\n  return members.map((m) => ({ name: m.name, cat: m.cat }))',
      '  if (user.role !== "boss") return null\n  return members.map((m) => ({ name: m.name }))',
      '  if (user.role !== "boss") return []\n  return members.map((m) => ({ name: m.name, cat: m.cat }))',
    ],
  },
}
