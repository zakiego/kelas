import type { PythonVersion } from "../types"

// The Python of How LLMs work Basic, by lesson and step number. The words are in
// how-llms-work.ts, where `{{append|push}}` is what differs. Every output comes from
// running it.

const WORDS =
  'words = [\n    "the", "cat", "sat", "on", "the", "mat",\n    "and", "the", "cat", "ate", "the", "fish",\n]'
const collect = (word: string, words = WORDS) =>
  `${words}\nword = "${word}"\nnext_words = []\n\nfor i in range(len(words) - 1):`

type Pair = [word: string, next: string, times: number]
const PAIRS: Pair[] = [
  ["the", "mat", 1],
  ["the", "cat", 2],
  ["the", "fish", 1],
  ["cat", "sat", 1],
  ["cat", "ate", 1],
  ["sat", "on", 1],
  ["on", "the", 1],
  ["mat", "and", 1],
  ["and", "the", 1],
  ["ate", "the", 1],
]
const pairs = (rows: Pair[]) =>
  `pairs = [\n${rows
    .map(
      ([word, next, times]) =>
        `    {"word": "${word}", "next": "${next}", "times": ${times}},`
    )
    .join("\n")}\n]`
const GUESS_TOP = `def guess(word):
    best = ""
    most = 0
    for pair in pairs:`
const GUESS_MIDDLE = `        if pair["word"] == word and pair["times"] > most:
            best = pair["next"]
            most = pair["times"]`
const GUESS_END = "    return best"
const MODEL = [pairs(PAIRS), "", GUESS_TOP, GUESS_MIDDLE, GUESS_END].join("\n")
const chain = (word: string, times: number) =>
  `${MODEL}\n\nword = "${word}"\nstory = word\n\nfor step in range(${times}):`

const LAND = `options = [
    {"name": "Luna", "chance": 60},
    {"name": "Milo", "chance": 30},
    {"name": "Kevin", "chance": 10},
]

def land(spin):
    edge = 0
    for option in options:`
const landOn = (...spins: number[]) =>
  `\n${spins.map((n) => `print(land(${n}))`).join("\n")}`

const cool = (chances: number[]) => `chances = [${chances.join(", ")}]
total = 0
for chance in chances:
    total = total + chance * chance
sharper = []
`

const SEND = "\nfor paper in desk:\n    print(paper)"
const fits = (room: number) => `room = ${room}
newest_first = [
    {"says": "What about dessert?", "tokens": 20},
    {"says": "Here's a full dinner menu", "tokens": 45},
    {"says": "Six people are coming", "tokens": 25},
    {"says": "I'm allergic to nuts", "tokens": 30},
]
desk = []
used = 0
`

const CAPITALS = `# made-up counts of how often each city was named
seen = [
    {"country": "France", "city": "Paris", "times": 900},
    {"country": "Australia", "city": "Canberra", "times": 20},
    {"country": "Australia", "city": "Sydney", "times": 50},
]
favorite = "Paris"

def capital(country):
    best = ""
    most = 0
    for row in seen:
        if row["country"] == country and row["times"] > most:
            best = row["city"]
            most = row["times"]`
const askFor = (...countries: string[]) =>
  `\n${countries
    .map((c) => `print(f"The capital of ${c} is {capital('${c}')}")`)
    .join("\n")}`

const botLog = (room: number) => `room = ${room}
log = [
    {"says": "So where is it now?", "tokens": 40},
    {"says": "It's order 5521, thanks", "tokens": 30},
    {"says": "A long story about the lamp", "tokens": 160},
    {"says": "Send it to my new address", "tokens": 60},
    {"says": "Hi, I moved last week", "tokens": 50},
]
used = 0
`
const days = (rows: [days: number, times: number][]) =>
  `options = [\n${rows
    .map(([n, times]) => `    {"days": ${n}, "times": ${times}},`)
    .join("\n")}\n]`

const PIECES = 'pieces = ["I ", "straw", "like ", "berry", " jam"]'

export const pythonSteps: Record<string, Record<number, PythonVersion>> = {
  tokens: {
    3: {
      before: `${PIECES}\nids = [0, 2, 1, 3, 4]\nanswer = ""\n`,
      after: "\nprint(answer)",
      solution: "for id in ids:\n    answer = answer + pieces[id]",
      expected: "I like strawberry jam",
      cases: [
        {
          before: `${PIECES}\nids = [1, 3]\nanswer = ""\n`,
          expected: "strawberry",
        },
      ],
    },
    6: {
      before: "def count(word, wanted):",
      after: '\nprint(count("strawberry", "r"))',
      solution:
        "    found = 0\n    for one in word:\n        if one == wanted:\n            found = found + 1\n    return found",
      expected: "3",
      cases: [
        { after: '\nprint(count("banana", "a"))', expected: "3" },
        { after: '\nprint(count("tea", "z"))', expected: "0" },
      ],
    },
  },
  "what-comes-next": {
    2: {
      before: collect("the"),
      after: "\nprint(next_words)",
      solution:
        "    if words[i] == word:\n        next_words.append(words[i + 1])",
      expected: "['cat', 'mat', 'cat', 'fish']",
      cases: [
        { before: collect("cat"), expected: "['sat', 'ate']" },
        {
          before: collect("hot", 'words = ["hot", "tea", "or", "hot", "milk"]'),
          expected: "['tea', 'milk']",
        },
      ],
    },
    3: {
      before: `${pairs(PAIRS)}\n\n${GUESS_TOP}`,
      after: `${GUESS_END}\n\nprint(guess("the"))\nprint(guess("mat"))`,
      solution: GUESS_MIDDLE,
      expected: "cat\nand",
      cases: [
        { after: `${GUESS_END}\n\nprint(guess("sat"))`, expected: "on" },
        { after: `${GUESS_END}\n\nprint(guess("and"))`, expected: "the" },
        {
          before: `${pairs([
            ["hot", "tea", 5],
            ["hot", "milk", 2],
            ["cold", "milk", 9],
          ])}\n\n${GUESS_TOP}`,
          after: `${GUESS_END}\n\nprint(guess("hot"))`,
          expected: "tea",
        },
      ],
    },
    4: {
      fold: MODEL,
      before: chain("the", 6),
      after: "\nprint(story)",
      solution: '    word = guess(word)\n    story = f"{story} {word}"',
      expected: "the cat sat on the cat sat",
      cases: [{ before: chain("mat", 4), expected: "mat and the cat sat" }],
    },
  },
  "spin-the-wheel": {
    2: {
      before: LAND,
      after: landOn(10, 75, 95),
      solution:
        '        edge = edge + option["chance"]\n        if spin < edge:\n            return option["name"]',
      expected: "Luna\nMilo\nKevin",
      cases: [{ after: landOn(59, 60), expected: "Luna\nMilo" }],
    },
    3: {
      before: cool([60, 30, 10]),
      after: "\nfor chance in sharper:\n    print(round(chance))",
      solution:
        "for chance in chances:\n    sharper.append(chance * chance / total * 100)",
      expected: "78\n20\n2",
      cases: [
        { before: cool([50, 50]), expected: "50\n50" },
        { before: cool([90, 10]), expected: "99\n1" },
      ],
    },
  },
  "the-desk": {
    2: {
      before: `chat = [
    "You: I'm allergic to nuts",
    "Bot: Thanks for telling me!",
]
question = "You: What should I bake?"
desk = []
`,
      after: SEND,
      solution:
        "for message in chat:\n    desk.append(message)\ndesk.append(question)",
      expected:
        "You: I'm allergic to nuts\nBot: Thanks for telling me!\nYou: What should I bake?",
      cases: [
        {
          before:
            'chat = []\nquestion = "You: What should I bake?"\ndesk = []\n',
          expected: "You: What should I bake?",
        },
      ],
    },
    4: {
      before: fits(100),
      after: SEND,
      solution:
        'for message in newest_first:\n    if used + message["tokens"] <= room:\n        desk.append(message["says"])\n        used = used + message["tokens"]',
      expected:
        "What about dessert?\nHere's a full dinner menu\nSix people are coming",
      cases: [
        {
          before: fits(120),
          expected:
            "What about dessert?\nHere's a full dinner menu\nSix people are coming\nI'm allergic to nuts",
        },
        { before: fits(20), expected: "What about dessert?" },
      ],
    },
  },
  "sure-and-wrong": {
    2: {
      before: CAPITALS,
      after: askFor("France", "Australia", "Zanovia"),
      solution: '    if best == "":\n        return favorite\n    return best',
      expected:
        "The capital of France is Paris\nThe capital of Australia is Sydney\nThe capital of Zanovia is Paris",
      cases: [
        {
          after: askFor("Atlantis"),
          expected: "The capital of Atlantis is Paris",
        },
      ],
    },
  },
  "checkpoint-basic": {
    2: {
      before: botLog(240),
      solution:
        'for message in log:\n    if used + message["tokens"] <= room:\n        used = used + message["tokens"]\n    else:\n        print(message["says"])',
      expected: "Send it to my new address\nHi, I moved last week",
      cases: [
        { before: botLog(290), expected: "Hi, I moved last week" },
        { before: botLog(340), expected: "" },
      ],
    },
    3: {
      before: days([
        [7, 120],
        [30, 610],
        [14, 340],
      ]),
      solution:
        'best = options[0]\nfor option in options:\n    if option["times"] > best["times"]:\n        best = option\nnumber = best["days"]\nprint(f"You have {number} days")',
      expected: "You have 30 days",
      cases: [
        {
          before: days([
            [30, 200],
            [7, 90],
            [14, 450],
          ]),
          expected: "You have 14 days",
        },
        {
          before: days([
            [60, 80],
            [90, 20],
          ]),
          expected: "You have 60 days",
        },
      ],
    },
  },
}
