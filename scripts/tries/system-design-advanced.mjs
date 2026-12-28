// Other answers to the steps of System design Advanced.
const p = "system-design"
export default {
  [`${p}/split-the-data step 3`]: {
    right: [
      "const { buyer } = order\nreturn hash(buyer) % count",
      "const n = hash(order.buyer)\nreturn n - Math.floor(n / count) * count",
    ],
    wrong: [
      "return hash(order.show) % count",
      "return hash(order.id) % count",
      "return hash(order.buyer)",
      "return hash(order.buyer + order.show) % count",
      "return Math.floor(Math.random() * count)",
    ],
  },
  [`${p}/move-as-little-as-you-can step 2`]: {
    right: [
      "const from = key % old\nconst to = key % next\nif (from !== to) count++",
      "count += key % old === key % next ? 0 : 1",
    ],
    wrong: [
      "if (key % old === key % next) count = count + 1",
      "if (old !== next) count = count + 1",
      "if (key % next === 0) count = count + 1",
      "count = count + 1",
    ],
  },
  [`${p}/move-as-little-as-you-can step 3`]: {
    right: [
      "const next = ring.find((db) => db.at >= spot)\nreturn next ? next.name : ring[0].name",
      "for (const db of ring) {\n  if (spot <= db.at) {\n    return db.name\n  }\n}\nreturn ring[0].name",
    ],
    wrong: [
      "for (const db of ring) if (db.at > spot) return db.name\nreturn ring[0].name",
      "for (const db of ring) if (db.at >= spot) return db.name",
      "for (const db of ring) if (db.at <= spot) return db.name\nreturn ring[0].name",
      "return ring.find((db) => db.at >= spot).name",
      "return ring[spot % ring.length].name",
    ],
  },
  [`${p}/when-the-network-splits step 4`]: {
    right: [
      "const share = Math.floor(left / booths)\nreturn share > sold",
      "return sold + 1 <= Math.floor(left / booths)",
      "return (sold + 1) * booths <= left",
    ],
    wrong: [
      "return sold <= Math.floor(left / booths)",
      "return sold < left / booths",
      "return sold < left",
      "return sold < Math.ceil(left / booths)",
    ],
  },
  [`${p}/how-many-must-agree step 2`]: {
    right: [
      "return reads > copies - writes",
      "return copies - writes - reads < 0",
    ],
    wrong: [
      "return writes + reads >= copies",
      "return writes > copies / 2",
      "return writes === copies || reads === copies",
      "return writes + reads > 3",
    ],
  },
  [`${p}/how-many-must-agree step 3`]: {
    right: [
      "best = answer.version > best.version ? answer : best",
      "if (best.version < answer.version) {\n  best = answer\n}",
      "if (answer.version >= best.version) best = answer",
    ],
    wrong: [
      "best = answer",
      "if (answer.version < best.version) best = answer",
      'if (answer.seat !== "free") best = answer',
      "if (answer.version > answers[0].version) best = answer",
    ],
  },
  [`${p}/try-again-gently step 3`]: {
    right: [
      "let most = 2 ** tries\nif (most > MOST) most = MOST\nreturn most * dice",
      "return dice * Math.min(Math.pow(2, tries), MOST)",
    ],
    wrong: [
      "return 2 ** tries * dice",
      "return Math.min(MOST, 2 ** tries * dice)",
      "return Math.min(MOST, 2 * tries) * dice",
      "return Math.min(MOST, 2 ** tries)",
      "return Math.min(MOST, 2 ** (tries + 1)) * dice",
    ],
  },
  [`${p}/the-slowest-of-many step 2`]: {
    right: [
      "return 1 - Math.pow(chance, parts)",
      "let quick = 1\nfor (let i = 0; i < parts; i++) quick = quick * chance\nreturn 1 - quick",
    ],
    wrong: [
      "return chance ** parts",
      "return (1 - chance) * parts",
      "return 1 - chance * parts",
      "return (1 - chance) ** parts",
      "return 0.63",
    ],
  },
  [`${p}/the-slowest-of-many step 3`]: {
    right: [
      "const line = times.slice().sort((a, b) => a - b)\nconst nth = Math.ceil(line.length * share)\nreturn line[nth - 1]",
      "const sorted = times.map((t) => t)\nsorted.sort((a, b) => a - b)\nreturn sorted.at(Math.ceil(share * times.length) - 1)",
    ],
    wrong: [
      "return times[Math.ceil(times.length * share) - 1]",
      "const sorted = [...times].sort()\nreturn sorted[Math.ceil(times.length * share) - 1]",
      "const sorted = [...times].sort((a, b) => a - b)\nreturn sorted[Math.ceil(times.length * share)]",
      "const sorted = [...times].sort((a, b) => b - a)\nreturn sorted[Math.ceil(times.length * share) - 1]",
      "times.sort((a, b) => a - b)\nreturn times[Math.ceil(times.length * share) - 1]",
    ],
  },
  [`${p}/half-done-in-two-places step 2`]: {
    right: [
      'if (!step.run()) {\n  for (const old of done.reverse()) old.undo()\n  return "undone"\n}\ndone.push(step)',
      'if (step.run()) {\n  done.push(step)\n} else {\n  while (done.length) done.pop().undo()\n  return "undone"\n}',
    ],
    wrong: [
      'if (step.run()) done.push(step)\nelse {\n  for (const old of done) old.undo()\n  return "undone"\n}',
      'done.push(step)\nif (!step.run()) {\n  for (const old of done.reverse()) old.undo()\n  return "undone"\n}',
      'if (step.run()) done.push(step)\nelse return "undone"',
      "if (step.run()) done.push(step)\nelse for (const old of done.reverse()) old.undo()",
    ],
  },
  [`${p}/checkpoint-advanced step 3`]: {
    right: [
      "return safe && tries < 2 && (status === 0 || status >= 500)",
      "if (!safe) return false\nif (tries > 1) return false\nif (status === 0) return true\nreturn status > 499",
    ],
    wrong: [
      "return tries < 2 && (status === 0 || status >= 500)",
      "return safe && (status === 0 || status >= 500)",
      "return safe && tries < 2 && status >= 500",
      "return safe && tries < 2 && status >= 400",
      "return safe && tries <= 2 && (status === 0 || status >= 500)",
    ],
  },
}
