// Other answers to the steps of System design Basic.
const p = "system-design"
export default {
  [`${p}/how-many-a-second step 2`]: {
    right: [
      "const requests = people * pages\nreturn requests / 86400",
      "return people / 86400 * pages",
      "return people * pages / (24 * 60 * 60)",
    ],
    wrong: [
      "return people / 86400",
      "return people * pages",
      "return people * pages / 3600",
      "console.log(people * pages / 86400)",
      "return 5",
    ],
  },
  [`${p}/how-many-a-second step 4`]: {
    right: [
      "const now = buyers * share\nreturn now * clicks / seconds",
      "return buyers * clicks / seconds * share",
    ],
    wrong: [
      "return buyers * clicks / seconds",
      "return buyers * share / seconds",
      "return buyers * clicks * share / 86400",
      "return buyers * clicks * share",
    ],
  },
  [`${p}/how-much-it-keeps step 2`]: {
    right: [
      "const day = photos * mb / 1000\nreturn day * 365",
      "return photos * 365 * mb / 1000",
    ],
    wrong: [
      "return photos * mb / 1000",
      "return photos * mb * 365",
      "return photos * mb * 365 * 1000",
      "return photos * mb * 365 / 1024",
    ],
  },
  [`${p}/when-the-line-grows step 2`]: {
    right: [
      "return Math.max(0, (come - done) * seconds)",
      "const more = come - done\nif (more > 0) {\n  return more * seconds\n}\nreturn 0",
      "let line = 0\nif (come > done) line = come * seconds - done * seconds\nreturn line",
    ],
    wrong: [
      "return (come - done) * seconds",
      "return come * seconds",
      "if (come < done) return 0\nreturn come - done",
      "return (done - come) * seconds",
    ],
  },
  [`${p}/the-slowest-part step 2`]: {
    right: [
      "if (first.speed > part.speed) {\n  first = part\n}",
      "if (part.speed <= first.speed) first = part",
      "first = part.speed < first.speed ? part : first",
    ],
    wrong: [
      "if (part.speed > first.speed) first = part",
      "first = part",
      "if (part.speed < 300) first = part",
      'if (part.name === "database") first = part',
    ],
  },
  [`${p}/start-small step 2`]: {
    right: ["all *= chance", "const next = all * chance\nall = next"],
    wrong: [
      "all = all + chance",
      "all = chance",
      "all = all - (1 - chance) / 2",
    ],
  },
  [`${p}/remember-the-answer step 3`]: {
    right: [
      "if (!board.has(question)) board.set(question, book(question))\nreturn board.get(question)",
      "const known = board.get(question)\nif (known !== undefined) return known\nconst found = book(question)\nboard.set(question, found)\nreturn found",
    ],
    wrong: [
      "return book(question)",
      "if (board.has(question)) return board.get(question)\nreturn book(question)",
      "board.set(question, book(question))\nreturn board.get(question)",
      "if (board.has(question)) return board.get(question)\nboard.set(question, book(question))\nreturn book(question)",
    ],
  },
  [`${p}/a-copy-you-tried step 3`]: {
    right: [
      "const seconds = gb * 1000 / speed\nreturn seconds / 60",
      "return gb * 1000 / (speed * 60)",
    ],
    wrong: [
      "return gb * 1000 / speed",
      "return gb / speed / 60",
      "return gb * 1000 / speed / 3600",
      "return gb * 1000 * speed / 60",
    ],
  },
  [`${p}/checkpoint-basic step 2`]: {
    right: [
      "const perSecond = visitors * opens * share / 3600\nconst gb = visitors * photos * mb / 1000\nconsole.log(perSecond, gb)",
      "console.log(visitors * share * opens / 3600, visitors * photos / 1000 * mb)",
      "console.log(`${visitors * opens * share / 3600} ${visitors * photos * mb / 1000}`)",
    ],
    wrong: [
      "console.log(visitors * opens / 3600, visitors * photos * mb / 1000)",
      "console.log(visitors * opens * share / 86400, visitors * photos * mb / 1000)",
      "console.log(visitors * opens * share / 3600, visitors * photos * mb)",
      "console.log(50, 120)",
    ],
  },
}
