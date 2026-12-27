// Other answers to the steps of Algorithms Basic. `slow` ones print the right thing and
// take too many steps.
const p = "algorithms"
export default {
  [`${p}/count-the-steps step 2`]: {
    right: [
      "steps += 1\nif (name === wanted) {\n  return steps\n}",
      "steps++\nif (wanted === name) break",
      "if (name === wanted) return steps + 1\nsteps++",
    ],
    wrong: [
      "if (name === wanted) return steps\nsteps = steps + 1",
      "steps = steps + 1",
      "if (name === wanted) steps = steps + 1",
      "if (name === wanted) return 3",
    ],
  },
  [`${p}/loop-in-a-loop step 2`]: {
    right: [
      "for (const friend of mine) {\n  if (yours.includes(friend)) shared.push(friend)\n}",
      "for (const a of mine) for (const b of yours) if (b === a) shared.push(b)",
      "mine.forEach((a) => {\n  yours.forEach((b) => {\n    if (a === b) shared.push(a)\n  })\n})",
    ],
    wrong: [
      "for (const a of mine) {\n  for (const b of yours) {\n    shared.push(a)\n  }\n}",
      "for (const a of mine) {\n  if (a === yours) shared.push(a)\n}",
      "for (const b of yours) {\n  for (const a of mine) {\n    if (a === b) shared.push(a)\n  }\n}",
      'shared.push("ana")\nshared.push("cici")',
    ],
  },
  [`${p}/loop-in-a-loop step 5`]: {
    right: [
      "return n * n + n",
      "return n * (n + 1)",
      "const all = n * n\nreturn all + n",
    ],
    wrong: [
      "return n + n + n",
      "return n * n",
      "return 2 * n",
      "return n * n * n",
      "return (n + n) * n",
    ],
  },
  [`${p}/twice-the-data step 5`]: {
    right: [
      "return (second * second) / first",
      "const factor = second / first\nreturn factor * second",
    ],
    wrong: [
      "return second * 2",
      "return second + second - first",
      "return second * 4",
      "return second * (first / second)",
    ],
  },
  [`${p}/hidden-loops step 2`]: {
    right: [
      "if (taken.includes(name)) return false\nreturn true",
      "for (const t of taken) {\n  if (t === name) return false\n}\nreturn true",
      "return taken.includes(name) === false",
      "return taken.indexOf(name) === -1",
    ],
    wrong: [
      "return taken.includes(name)",
      "!taken.includes(name)",
      'return name !== "budi"',
      "return taken !== name",
    ],
  },
  [`${p}/hidden-loops step 3`]: {
    right: [
      "for (const s of signups) {\n  if (result.includes(s)) {\n  } else {\n    result.push(s)\n  }\n}",
      "for (const s of new Set(signups)) result.push(s)",
    ],
    wrong: [
      "for (const name of signups) {\n  result.push(name)\n}",
      "for (const name of signups) {\n  if (!signups.includes(name)) result.push(name)\n}",
      "for (const name of signups) {\n  if (result.includes(name)) result.push(name)\n}",
    ],
  },
  [`${p}/remember step 2`]: {
    right: [
      "if (seen.has(name)) {\n  return name\n} else {\n  seen.add(name)\n}",
      "const before = seen.has(name)\nseen.add(name)\nif (before) return name",
      "if (!seen.has(name)) seen.add(name)\nelse return name",
    ],
    wrong: [
      "seen.add(name)\nif (seen.has(name)) return name",
      "if (seen.has(name)) return name",
      "if (seen.has(name)) return true\nseen.add(name)",
    ],
    slow: [
      "let times = 0\nfor (const other of names) {\n  if (other === name) times = times + 1\n}\nif (seen.has(name)) return name\nseen.add(name)",
      "if ([...seen].includes(name)) return name\nseen.add(name)",
    ],
  },
  [`${p}/remember step 3`]: {
    right: [
      "for (const name of new Set(names)) result.push(name)",
      "return [...new Set(names)]",
      "const seen = {}\nfor (const name of names) {\n  if (!seen[name]) result.push(name)\n  seen[name] = true\n}",
      "const seen = new Set()\nfor (const name of names) {\n  if (seen.has(name)) continue\n  seen.add(name)\n  result.push(name)\n}",
      "const seen = new Map()\nfor (const name of names) {\n  if (!seen.has(name)) result.push(name)\n  seen.set(name, 1)\n}",
    ],
    wrong: [
      "const seen = new Set()\nfor (const name of names) {\n  seen.add(name)\n  if (!seen.has(name)) result.push(name)\n}",
      "const seen = new Set()\nfor (const name of names) {\n  if (!seen.has(name)) result.push(name)\n}",
      "return new Set(names)",
    ],
    slow: [
      "for (const name of names) {\n  if (!result.includes(name)) result.push(name)\n}",
      "for (const name of names) {\n  const seen = new Set(result)\n  if (!seen.has(name)) result.push(name)\n}",
      "return names.filter((n, i) => names.indexOf(n) === i)",
    ],
  },
  [`${p}/remember step 5`]: {
    right: [
      "const s = new Set(yours)\nreturn mine.filter((n) => s.has(n))",
      "const s = new Set()\nfor (const y of yours) s.add(y)\nfor (const m of mine) {\n  if (s.has(m)) shared.push(m)\n}",
    ],
    wrong: [
      "const s = new Set(mine)\nfor (const name of mine) {\n  if (s.has(name)) shared.push(name)\n}",
      "const s = new Set(yours)\nfor (const name of mine) {\n  if (s.includes(name)) shared.push(name)\n}",
      "const s = new Set(yours)\nfor (const name of mine) {\n  if (!s.has(name)) shared.push(name)\n}",
    ],
    slow: [
      "for (const a of mine) {\n  for (const b of yours) {\n    if (a === b) shared.push(a)\n  }\n}",
      "for (const a of mine) {\n  if (yours.includes(a)) shared.push(a)\n}",
      "for (const name of mine) {\n  const s = new Set(yours)\n  if (s.has(name)) shared.push(name)\n}",
    ],
  },
  [`${p}/repeat-until step 3`]: {
    right: [
      "while (n > 1) {\n  n /= 2\n  count++\n}",
      "for (let i = n; i > 1; i = i / 2) count++",
      "while (!(n <= 1)) {\n  count = count + 1\n  n = n * 0.5\n}",
    ],
    wrong: [
      "while (n >= 1) {\n  n = n / 2\n  count = count + 1\n}",
      "while (n > 1) {\n  n = n / 2\n}",
      "while (n > 1) {\n  n = n - 2\n  count = count + 1\n}",
      "while (n > 1) {\n  count = count + 1\n}",
    ],
  },
  [`${p}/repeat-until step 5`]: {
    right: [
      "while (users <= limit) {\n  months++\n  users += users\n}",
      "while (true) {\n  if (users > limit) return months\n  users = users * 2\n  months = months + 1\n}",
    ],
    wrong: [
      "while (users < limit) {\n  users = users * 2\n  months = months + 1\n}",
      "while (users <= limit) {\n  months = months + 1\n  users = users + 2\n}",
      "return limit / users",
    ],
  },
  [`${p}/cut-in-half step 3`]: {
    right: [
      "const mid = low + Math.floor((high - low) / 2)",
      "let mid = (low + high) / 2\nmid = Math.floor(mid)",
      "const sum = low + high\nconst mid = Math.floor(sum / 2)",
    ],
    wrong: [
      "const mid = (low + high) / 2",
      "const mid = Math.floor(low + high / 2)",
      "const mid = Math.floor((high - low) / 2)",
      "const mid = Math.floor(2.5)",
    ],
  },
  [`${p}/cut-in-half step 4`]: {
    right: [
      "if (names[mid] > wanted) high = mid - 1\nelse low = mid + 1",
      "if (wanted > names[mid]) {\n  low = mid + 1\n}\nif (wanted < names[mid]) {\n  high = mid - 1\n}",
    ],
    wrong: [
      "if (names[mid] < wanted) {\n  high = mid - 1\n} else {\n  low = mid + 1\n}",
      "if (names[mid] < wanted) {\n  low = mid\n} else {\n  high = mid\n}",
      "low = mid + 1",
    ],
    slow: [
      "if (names[low] === wanted) return low\nlow = low + 1",
      "if (names[mid] < wanted) low = mid + 1\nelse high = high - 1",
      'return names.includes(wanted) ? names.indexOf(wanted) : "not found"',
    ],
  },
  [`${p}/cut-in-half step 6`]: {
    right: [
      "if (!isBroken(mid)) low = mid + 1\nelse high = mid",
      "const broken = isBroken(mid)\nif (broken) {\n  high = mid\n}\nif (!broken) {\n  low = mid + 1\n}",
    ],
    wrong: [
      "if (isBroken(mid)) {\n  high = mid - 1\n} else {\n  low = mid + 1\n}",
      "if (isBroken(mid)) {\n  high = mid\n} else {\n  low = mid\n}",
      "if (isBroken(mid)) {\n  low = mid + 1\n} else {\n  high = mid\n}",
    ],
    slow: ["if (isBroken(low)) return low\nlow = low + 1"],
  },
  [`${p}/fast-enough step 4`]: {
    right: [
      "const s = new Set(ordered)\nreturn customers.filter((c) => !s.has(c))",
      "const sorted = [...ordered].sort()\nfor (const c of customers) {\n  let low = 0\n  let high = sorted.length - 1\n  let found = false\n  while (low <= high) {\n    const mid = Math.floor((low + high) / 2)\n    if (sorted[mid] === c) found = true\n    if (sorted[mid] < c) low = mid + 1\n    else high = mid - 1\n  }\n  if (!found) result.push(c)\n}",
      "const s = new Set()\nfor (const o of ordered) s.add(o)\nfor (const c of customers) {\n  if (s.has(c) === false) result.push(c)\n}",
    ],
    wrong: [
      "const s = new Set(customers)\nfor (const c of ordered) {\n  if (!s.has(c)) result.push(c)\n}",
      "const s = new Set(ordered)\nfor (const c of customers) {\n  if (s.has(c)) result.push(c)\n}",
    ],
    slow: [
      "for (const c of customers) {\n  if (!ordered.includes(c)) result.push(c)\n}",
      "for (const c of customers) {\n  if (!new Set(ordered).has(c)) result.push(c)\n}",
    ],
  },
  [`${p}/checkpoint-basic step 3`]: {
    right: [
      "const s = new Set(arrived)\nreturn guests.filter((g) => !s.has(g.name)).map((g) => g.seat)",
      "const inside = {}\nfor (const n of arrived) inside[n] = true\nconst out = []\nfor (const g of guests) {\n  if (!inside[g.name]) out.push(g.seat)\n}\nreturn out",
    ],
    wrong: [
      "const s = new Set(arrived)\nconst out = []\nfor (const g of guests) {\n  if (!s.has(g)) out.push(g.seat)\n}\nreturn out",
      "const s = new Set(arrived)\nconst out = []\nfor (const g of guests) {\n  if (!s.has(g.name)) out.push(g)\n}\nreturn out",
      "const s = new Set(arrived)\nconst out = []\nfor (const g of guests) {\n  if (s.has(g.name)) out.push(g.seat)\n}\nreturn out",
    ],
    slow: [
      "const out = []\nfor (const g of guests) {\n  if (!arrived.includes(g.name)) out.push(g.seat)\n}\nreturn out",
      "const out = []\nfor (const g of guests) {\n  if (!arrived?.includes(g.name)) out.push(g.seat)\n}\nreturn out",
    ],
  },
  [`${p}/checkpoint-basic step 4`]: {
    right: [
      "if (guest.name > name) high = mid - 1\nelse if (guest.name < name) low = mid + 1\nelse return guest.seat",
    ].concat(
      "if (guests[mid].name === name) {\n  return guests[mid].seat\n}\nif (guests[mid].name < name) low = mid + 1\nelse high = mid - 1"
    ),
    wrong: [
      "if (guest.name === name) return guest\nif (guest.name < name) low = mid + 1\nelse high = mid - 1",
      "if (guest === name) return guest.seat\nif (guest < name) low = mid + 1\nelse high = mid - 1",
      "if (guest.name < name) low = mid + 1\nelse high = mid - 1",
    ],
    slow: [
      "if (guest.name === name) return guest.seat\nif (guest.name < name) low = mid + 1\nelse high = high - 1",
      "for (const g of guests) {\n  if (g.name === name) return g.seat\n}\nlow = high + 1",
    ],
  },
  [`${p}/checkpoint-basic step 5`]: {
    right: [
      "let c = 0\nfor (let i = n; i >= 1; i = i / 2) c++\nreturn c",
      "let looks = 1\nwhile (n > 1) {\n  n = Math.floor(n / 2)\n  looks++\n}\nreturn looks",
      "return Math.floor(Math.log2(n)) + 1",
    ],
    wrong: [
      "let c = 0\nwhile (n > 1) {\n  n = n / 2\n  c = c + 1\n}\nreturn c - 1",
      "let c = 0\nwhile (n > 0) {\n  c = c + 1\n}\nreturn c",
      "let c = 0\nwhile (n > 1) {\n  n = Math.floor(n / 2)\n  c = c + 1\n}\nreturn c",
      "return n / 2",
    ],
  },
}
