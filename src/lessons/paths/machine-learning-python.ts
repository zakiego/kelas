import type { PythonVersion } from "../types"
import {
  BIG,
  BY_SIZE,
  CHEAPER,
  HOUSES,
  SARI,
  shrunk,
  SOLD,
  TOWN,
  type Rows,
} from "./machine-learning-data"

// The Python of the machine learning steps, by lesson and step number. A text is the
// sample of a reading step. The words are in machine-learning.ts, where
// `{{len(train)|train.length}}` is what differs. Every number comes from running it.

// Two rows on a line, so a phone shows them without wrapping.
const list = (name: string, rows: Rows) => {
  const cells = rows.map((r) => `[${r.join(", ")}],`)
  const lines = cells.flatMap((c, i) =>
    i % 2 ? [] : [`    ${[c, cells.at(i + 1)].filter(Boolean).join(" ")}`]
  )
  return `${name} = [\n${lines.join("\n")}\n]`
}

// `sum` is Python's own, so the running total is called total.
const LOSS_TOP = `def loss(per_room):
    total = 0
    for house in houses:`
const LOSS_MIDDLE = `        miss = house[0] * per_room - house[1]
        total = total + miss * miss`
const LOSS_END = "    return total / len(houses)"
const LOSS_ONLY = [LOSS_TOP, LOSS_MIDDLE, LOSS_END].join("\n")
const LOSS = `${list("houses", HOUSES)}\n\n${LOSS_ONLY}`
const SLOPE = `def slope(per_room):
    above = loss(per_room + 1)
    below = loss(per_room - 1)
    return (above - below) / 2`
const SEEN = `${LOSS}\n\n${SLOPE}`
const SEEN_ONLY = `${LOSS_ONLY}\n\n${SLOPE}`

const LOSS_TWO = `def loss(start, per_size):
    total = 0
    for row in rows:
        guess = start + row[0] * per_size
        miss = guess - row[1]
        total = total + miss * miss
    return total / len(rows)`
const START_SLOPE = `def start_slope(start, per_size):
    above = loss(start + 1, per_size)
    below = loss(start - 1, per_size)
    return (above - below) / 2`
const SIZE_SLOPE = `def size_slope(start, per_size):
    above = loss(start, per_size + 1)
    below = loss(start, per_size - 1)
    return (above - below) / 2`
const seenTwo = (rows: Rows) => `${list("rows", rows)}

${LOSS_TWO}

${SIZE_SLOPE}`

const repeat = (times: number) => `for step in range(${times}):`
const SARI_ROWS = shrunk(SARI.slice(0, 6))
const learn = (rows: Rows) =>
  `${seenTwo(rows)}\n\nstart = 0\nper_size = 0\n\n${repeat(500)}\n    b = size_slope(start, per_size)`
const ROUND_TWO = "\nprint(round(start), round(per_size))"

const walk = (start: number, rate: number) => `${SEEN}

rate = ${rate}
per_room = ${start}
path = [per_room]

${repeat(10)}`

const shrink = (houses: Rows, biggest: number) => `${list("houses", houses)}
biggest = ${biggest}
rows = []
`
const LEARN_ONE = `
def loss(per_size):
    total = 0
    for row in rows:
        miss = row[0] * per_size - row[1]
        total = total + miss * miss
    return total / len(rows)

rate = 0.5
per_size = 0
${repeat(20)}
    above = loss(per_size + 1)
    below = loss(per_size - 1)
    slope = (above - below) / 2
    per_size = per_size - rate * slope

print(rows)
print(round(per_size))`

const one = (rows: Rows, start: number, perSize: number) =>
  `${list("rows", rows)}\n\n${LOSS_TWO}\n\nstart = ${start}\nper_size = ${perSize}\n`
const both = (rows: Rows, steps: number) => `${list("rows", rows)}

${LOSS_TWO}

${START_SLOPE}

${SIZE_SLOPE}

rate = 0.5
start = 0
per_size = 0

${repeat(steps)}
    a = start_slope(start, per_size)
    b = size_slope(start, per_size)`

const TRAIN = list("train", SOLD.slice(0, 6))
const split = (rows: Rows) => `${list("houses", rows)}\ntrain = []\ntest = []\n`

const score = (test: Rows, average: number) => `${list("test", test)}
average = ${average}

def guess(size):
    return 100 + (size / 200) * 800

model_sum = 0
lazy_sum = 0
for house in test:`

const verdict = (test: Rows) => `${list("test", test)}
start = 100
per_size = 800
average = 580

model_sum = 0
average_sum = 0
`

export const pythonSteps: Record<
  string,
  Partial<Record<number, PythonVersion | string>>
> = {
  "rules-or-examples": {
    2: {
      before: "def guess(rooms):",
      after: "\nprint(guess(5))",
      solution: "    return rooms * 150",
      expected: "750",
      cases: [
        { after: "\nprint(guess(7))", expected: "1050" },
        { after: "\nprint(guess(2))", expected: "300" },
      ],
    },
  },
  "features-and-labels": {
    1: "house = [3, 620]\nprint(house[0]) # 3 rooms\nprint(house[1]) # price 620\n\nhouses = [[1, 220], [2, 380]]\nprint(houses[1]) # [2, 380]",
    3: {
      before: "houses = [[2, 380], [4, 790]]\n",
      solution: "for house in houses:\n    print(house[1])",
      expected: "380\n790",
      cases: [
        {
          before: "houses = [[1, 220], [3, 620], [2, 410]]\n",
          expected: "220\n620\n410",
        },
      ],
    },
    4: {
      before: 'rooms = 3\ngarden = "yes"\nprice = 650\n',
      solution:
        'has_garden = 0\nif garden == "yes":\n    has_garden = 1\nprint([rooms, has_garden, price])',
      expected: "[3, 1, 650]",
      cases: [
        {
          before: 'rooms = 2\ngarden = "no"\nprice = 380\n',
          expected: "[2, 0, 380]",
        },
      ],
    },
  },
  "draw-a-line": {
    2: {
      before: "per_room = 150\n\ndef guess(rooms):",
      after: "\nprint(guess(3))",
      solution: "    return rooms * per_room",
      expected: "450",
      cases: [
        { before: "per_room = 200\n\ndef guess(rooms):", expected: "600" },
        { after: "\nprint(guess(5))", expected: "750" },
      ],
    },
    3: {
      before: `${list("houses", HOUSES)}\n`,
      solution: "per_room = 200",
      expected: "4 of 4 guesses are within 30",
      sim: 'close = 0\nfor house in houses:\n    miss = house[0] * per_room - house[1]\n    if -30 <= miss <= 30:\n        close = close + 1\nprint(f"{close} of 4 guesses are within 30")',
      plot: { line: "x * per_room" },
    },
  },
  "how-wrong": {
    2: {
      before: "house = [2, 380]\nper_room = 200\n",
      solution: "miss = house[0] * per_room - house[1]\nprint(miss * miss)",
      expected: "400",
      cases: [
        { before: "house = [3, 650]\nper_room = 200\n", expected: "2500" },
        { before: "house = [2, 400]\nper_room = 200\n", expected: "0" },
      ],
    },
    3: {
      before: `${list("houses", HOUSES)}\n\n${LOSS_TOP}`,
      after: `${LOSS_END}\n\nprint(loss(200))`,
      solution: LOSS_MIDDLE,
      expected: "325.0",
      cases: [
        { after: `${LOSS_END}\n\nprint(loss(190))`, expected: "1075.0" },
        { after: `${LOSS_END}\n\nprint(loss(0))`, expected: "300325.0" },
      ],
    },
    4: {
      fold: LOSS,
      before: `${LOSS}\n\nana = 180\nbudi = 215\n`,
      solution:
        "if loss(ana) < loss(budi):\n    print(ana)\nelse:\n    print(budi)",
      expected: "215",
      cases: [
        { before: `${LOSS}\n\nana = 190\nbudi = 230\n`, expected: "190" },
        { before: `${LOSS}\n\nana = 205\nbudi = 180\n`, expected: "205" },
      ],
    },
  },
  "which-way-is-down": {
    2: {
      fold: LOSS,
      before: `${LOSS}\n\nper_room = 150\n`,
      solution:
        'if loss(per_room + 1) < loss(per_room):\n    print("turn up")\nelse:\n    print("turn down")',
      expected: "turn up",
      cases: [
        { before: `${LOSS}\n\nper_room = 250\n`, expected: "turn down" },
        { before: `${LOSS}\n\nper_room = 199\n`, expected: "turn up" },
      ],
      plot: { line: "loss(x)", walk: "[[per_room, loss(per_room)]]" },
    },
    3: "print(loss(191)) # 932.5\nprint(loss(189)) # 1232.5\nprint((932.5 - 1232.5) / 2) # -150.0",
    4: {
      fold: LOSS,
      before: `${LOSS}\n\ndef slope(per_room):`,
      after: "\nprint(round(slope(190)))",
      solution:
        "    above = loss(per_room + 1)\n    below = loss(per_room - 1)\n    return (above - below) / 2",
      expected: "-150",
      cases: [
        { after: "\nprint(round(slope(220)))", expected: "300" },
        { after: "\nprint(round(slope(200)))", expected: "0" },
      ],
    },
    5: {
      fold: SEEN,
      before: `${SEEN}\n\nper_room = 100\n`,
      after: "\nprint(per_room)",
      solution: "per_room = per_room - slope(per_room) * 0.01",
      expected: "115.0",
      cases: [
        { before: `${SEEN}\n\nper_room = 300\n`, expected: "285.0" },
        { before: `${SEEN}\n\nper_room = 200\n`, expected: "200.0" },
      ],
      plot: {
        line: "loss(x)",
        walk: "[[100, loss(100)], [per_room, loss(per_room)]]",
      },
    },
  },
  "step-size": {
    2: {
      fold: SEEN,
      before: walk(100, 0.04),
      after: "    path.append(round(per_room))\n\nprint(path)",
      solution: "    per_room = per_room - rate * slope(per_room)",
      expected: "[100, 160, 184, 194, 197, 199, 200, 200, 200, 200, 200]",
      cases: [
        {
          before: walk(100, 0.02),
          expected: "[100, 130, 151, 166, 176, 183, 188, 192, 194, 196, 197]",
        },
        {
          before: walk(300, 0.04),
          expected: "[300, 240, 216, 206, 203, 201, 200, 200, 200, 200, 200]",
        },
      ],
      plot: { line: "loss(x)", walk: "[[k, loss(k)] for k in path]" },
    },
    3: {
      fold: SEEN_ONLY,
      before: `${SEEN_ONLY}\n\n${list("houses", BIG)}\n\nper_room = 100\npath = [per_room]\n`,
      after: `\n${repeat(10)}\n    per_room = per_room - rate * slope(per_room)\n    path.append(per_room)`,
      solution: "rate = 0.02",
      expected: "Within 1 of 200",
      sim: 'if -1 < per_room - 200 < 1:\n    print("Within 1 of 200")\nelse:\n    print(f"It ended at {per_room:.0f}")',
      plot: { line: "loss(x)", walk: "[[k, loss(k)] for k in path]" },
    },
  },
  "same-scale": {
    1: "# square meters, biggest is 200\nprint(50 / 200) # 0.25\nprint(200 / 200) # 1.0",
    2: {
      before: "sizes = [50, 200, 150, 100]\nbiggest = 0\n",
      after: "\nprint(biggest)",
      solution:
        "for size in sizes:\n    if size > biggest:\n        biggest = size",
      expected: "200",
      cases: [
        { before: "sizes = [90, 60]\nbiggest = 0\n", expected: "90" },
        { before: "sizes = [40, 70, 310]\nbiggest = 0\n", expected: "310" },
      ],
    },
    3: {
      before: shrink(BY_SIZE, 200),
      after: LEARN_ONE,
      solution:
        "for house in houses:\n    rows.append([house[0] / biggest, house[1]])",
      expected: "[[0.25, 220], [0.5, 380], [0.75, 620], [1.0, 790]]\n800",
      cases: [
        {
          before: shrink(
            [
              [50, 300],
              [100, 600],
            ],
            100
          ),
          expected: "[[0.5, 300], [1.0, 600]]\n600",
        },
      ],
      plot: { line: "(x / biggest) * per_size" },
    },
    4: {
      before: "biggest = 200\nper_size = 800\n\ndef guess(size):",
      after: "\nprint(guess(120))",
      solution: "    return (size / biggest) * per_size",
      expected: "480.0",
      cases: [
        { after: "\nprint(guess(50))", expected: "200.0" },
        {
          before: "biggest = 160\nper_size = 800\n\ndef guess(size):",
          expected: "600.0",
        },
      ],
    },
  },
  "two-knobs": {
    1: "start = 100\nper_size = 800\n\n# 100 square meters / 200 = 0.5\nprint(start + 0.5 * per_size) # 500.0",
    2: {
      before: "start = 100\nper_size = 800\n\ndef guess(size):",
      after: "\nprint(guess(150))",
      solution: "    return start + (size / 200) * per_size",
      expected: "700.0",
      cases: [
        { after: "\nprint(guess(0))", expected: "100.0" },
        {
          before: "start = 50\nper_size = 600\n\ndef guess(size):",
          expected: "500.0",
        },
      ],
    },
    3: {
      before: one(shrunk(TOWN), 0, 800),
      solution:
        "above = loss(start + 1, per_size)\nbelow = loss(start - 1, per_size)\nprint((above - below) / 2)",
      expected: "-200.0",
      cases: [
        { before: one(shrunk(TOWN), 150, 800), expected: "100.0" },
        { before: one(shrunk(TOWN), 100, 700), expected: "-125.0" },
      ],
    },
    4: {
      before: both(shrunk(TOWN), 200),
      after: ROUND_TWO,
      solution:
        "    start = start - rate * a\n    per_size = per_size - rate * b",
      expected: "100 800",
      cases: [
        { before: both(shrunk(TOWN), 1), expected: "600 438" },
        {
          before: both(
            [
              [0.5, 250],
              [1, 450],
            ],
            300
          ),
          expected: "50 400",
        },
      ],
      plot: { line: "start + x * per_size" },
    },
  },
  "keep-some-back": {
    2: {
      before: split(SOLD),
      after: "\nprint(len(train))\nprint(test)",
      solution:
        "for house in houses:\n    if len(train) < 6:\n        train.append(house)\n    else:\n        test.append(house)",
      expected: "6\n[[180, 790], [80, 430]]",
      cases: [
        { before: split(SOLD.slice(0, 7)), expected: "6\n[[180, 790]]" },
        {
          before: split([...SOLD, [60, 350]]),
          expected: "6\n[[180, 790], [80, 430], [60, 350]]",
        },
      ],
    },
    3: {
      before: "def average_of(rows):",
      after: `\n${TRAIN}\nprint(average_of(train))`,
      solution:
        "    total = 0\n    for row in rows:\n        total = total + row[1]\n    return total / len(rows)",
      expected: "600.0",
      cases: [
        {
          after: `\n${TRAIN}\nprint(average_of([[50, 300], [100, 500]]))`,
          expected: "400.0",
        },
        {
          after: `\n${TRAIN}\nprint(average_of([[90, 450]]))`,
          expected: "450.0",
        },
      ],
    },
    4: {
      before: score(SOLD.slice(6), 600),
      after: "\nprint(model_sum / len(test))\nprint(lazy_sum / len(test))",
      solution:
        "    miss = guess(house[0]) - house[1]\n    model_sum = model_sum + miss * miss\n    lazy_miss = average - house[1]\n    lazy_sum = lazy_sum + lazy_miss * lazy_miss",
      expected: "500.0\n32500.0",
      cases: [{ before: score([[100, 510]], 600), expected: "100.0\n8100.0" }],
    },
  },
  "checkpoint-basic": {
    2: {
      before: split(SARI),
      after: "\nprint(len(train), train[0])\nprint(test)",
      solution:
        "for house in houses:\n    if len(train) < 6:\n        train.append([house[0] / 200, house[1]])\n    else:\n        test.append(house)",
      expected: "6 [0.4, 390]\n[[140, 680], [90, 440]]",
      cases: [
        {
          before: split(SARI.slice(0, 7)),
          expected: "6 [0.4, 390]\n[[140, 680]]",
        },
      ],
    },
    3: {
      before: `${list("train", shrunk(SARI.slice(0, 6)))}\n\ndef loss(start, per_size):`,
      after: "\nprint(round(loss(100, 700)))\nprint(round(loss(600, 0)))",
      solution:
        "    total = 0\n    for row in train:\n        miss = start + row[0] * per_size - row[1]\n        total = total + miss * miss\n    return total / len(train)",
      expected: "4675\n39800",
      cases: [
        {
          before: "train = [[0.5, 510]]\n\ndef loss(start, per_size):",
          after: "\nprint(round(loss(100, 800)))",
          expected: "100",
        },
      ],
    },
    4: {
      fold: seenTwo(SARI_ROWS),
      before: learn(SARI_ROWS),
      after: ROUND_TWO,
      solution:
        "    above = loss(start + 1, per_size)\n    below = loss(start - 1, per_size)\n    a = (above - below) / 2\n    start = start - 0.5 * a\n    per_size = per_size - 0.5 * b",
      expected: "100 800",
      cases: [{ before: learn(CHEAPER), expected: "50 400" }],
      plot: { line: "start + x * per_size" },
    },
    5: {
      before: verdict(SARI.slice(6)),
      solution:
        'for row in test:\n    guess = start + (row[0] / 200) * per_size\n    miss = guess - row[1]\n    model_sum = model_sum + miss * miss\n    other = average - row[1]\n    average_sum = average_sum + other * other\nif model_sum < average_sum:\n    print("model")\nelse:\n    print("average")',
      expected: "model",
      cases: [
        {
          before: verdict([
            [100, 580],
            [50, 590],
          ]),
          expected: "average",
        },
        {
          before: verdict([
            [180, 420],
            [60, 340],
            [80, 420],
          ]),
          expected: "average",
        },
      ],
    },
  },
}
