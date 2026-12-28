import { withPython } from "../in-code"
import { definePath } from "../types"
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
import { advanced } from "./machine-learning-advanced"
import { intermediate } from "./machine-learning-intermediate"
import { pythonSteps } from "./machine-learning-python"

// Two rows on a line, so a phone shows them without wrapping.
const list = (name: string, rows: Rows) => {
  const cells = rows.map((r) => `[${r.join(", ")}],`)
  const lines = cells.flatMap((c, i) =>
    i % 2 ? [] : [`  ${[c, cells.at(i + 1)].filter(Boolean).join(" ")}`]
  )
  return `const ${name} = [\n${lines.join("\n")}\n]`
}

const LOSS_TOP = `function loss(perRoom) {
  let sum = 0
  for (const house of houses) {`
const LOSS_MIDDLE = `    const miss = house[0] * perRoom - house[1]
    sum = sum + miss * miss`
const LOSS_END = `  }
  return sum / houses.length
}`
const LOSS_ONLY = [LOSS_TOP, LOSS_MIDDLE, LOSS_END].join("\n")
const LOSS = `${list("houses", HOUSES)}\n\n${LOSS_ONLY}`
const SLOPE = `function slope(perRoom) {
  const above = loss(perRoom + 1)
  const below = loss(perRoom - 1)
  return (above - below) / 2
}`

const SEEN = `${LOSS}

${SLOPE}`

const SEEN_ONLY = `${LOSS_ONLY}\n\n${SLOPE}`

const LOSS_TWO = `function loss(start, perSize) {
  let sum = 0
  for (const row of rows) {
    const guess = start + row[0] * perSize
    const miss = guess - row[1]
    sum = sum + miss * miss
  }
  return sum / rows.length
}`
const START_SLOPE = `function startSlope(start, perSize) {
  const above = loss(start + 1, perSize)
  const below = loss(start - 1, perSize)
  return (above - below) / 2
}`
const SIZE_SLOPE = `function sizeSlope(start, perSize) {
  const above = loss(start, perSize + 1)
  const below = loss(start, perSize - 1)
  return (above - below) / 2
}`
const seenTwo = (rows: Rows) => `${list("rows", rows)}

${LOSS_TWO}

${SIZE_SLOPE}`
const repeat = (times: number) =>
  `for (let step = 0; step < ${times}; step = step + 1) {`
const TRAIN = list("train", SOLD.slice(0, 6))
const SARI_ROWS = shrunk(SARI.slice(0, 6))
const learn = (rows: Rows) =>
  `${seenTwo(rows)}\n\nlet start = 0\nlet perSize = 0\n\n${repeat(500)}\n  const b = sizeSlope(start, perSize)`
const WALK_TWO = (steps: number) => `${repeat(steps)}
  const a = startSlope(start, perSize)
  const b = sizeSlope(start, perSize)`
const ROUND_TWO = "}\n\nconsole.log(Math.round(start), Math.round(perSize))"

const walk = (start: number, rate: number) => `${SEEN}

const rate = ${rate}
let perRoom = ${start}
const path = [perRoom]

${repeat(10)}`

const shrink = (houses: Rows, biggest: number) => `${list("houses", houses)}
const biggest = ${biggest}
const rows = []
`
const LEARN_ONE = `
function loss(perSize) {
  let sum = 0
  for (const row of rows) {
    const miss = row[0] * perSize - row[1]
    sum = sum + miss * miss
  }
  return sum / rows.length
}

const rate = 0.5
let perSize = 0
${repeat(20)}
  const above = loss(perSize + 1)
  const below = loss(perSize - 1)
  const slope = (above - below) / 2
  perSize = perSize - rate * slope
}

console.log(rows)
console.log(Math.round(perSize))`

const score = (test: Rows, average: number) => `${list("test", test)}
const average = ${average}

function guess(size) {
  return 100 + (size / 200) * 800
}

let modelSum = 0
let lazySum = 0
for (const house of test) {`

const verdict = (test: Rows) => `${list("test", test)}
const start = 100
const perSize = 800
const average = 580

let modelSum = 0
let averageSum = 0`

const ROOMS_CHART = {
  kind: "plot",
  axes: ["rooms", "price"],
  x: [0, 5],
  y: [0, 1000],
  points: HOUSES,
} as const
const SIZE_CHART = {
  kind: "plot",
  axes: ["square meters", "price"],
  x: [0, 250],
  y: [0, 1000],
} as const
// The loss for every place the knob can be.
const HILL = {
  kind: "plot",
  axes: ["price per room", "loss"],
  x: [0, 400],
  y: [0, 300_000],
  line: "loss(x)",
} as const

const path = definePath({
  slug: "machine-learning",
  title: "Machine learning",
  summary:
    "Train a model that learns house prices from examples, and find out how good it is",
  levels: [
    {
      id: "basic",
      goal: "train a small model and measure how wrong it is on new examples",
      needs: "Python Basic or JavaScript Basic",
      lessons: [
        {
          slug: "rules-or-examples",
          title: "Rules or examples",
          summary:
            "When you write the rule yourself, and when a computer learns it from examples",
          blocks: [
            {
              kind: "read",
              title: "Machine learning finds a rule from examples",
              body: "For some jobs you can write down the rule. A discount on every order above 50 is one `if`. The price of a house is harder. An agent guesses it from all the houses they've seen, and can't give you the exact steps.\n\nMachine learning is for jobs like that. In the most common kind, supervised learning, you give the computer examples with the right answers, and it looks for a rule that fits them. That's called training, and the result is a model. A model can also guess the price of a house that wasn't in the examples.\n\nIn the drawing, the robot is the computer and the three houses are the examples. A lit window is a room, and the price tag is the answer.",
              figure: "examples",
            },
            {
              kind: "write",
              title: "Find the rule in three examples",
              prompt:
                "Three houses were sold: one with 1 room for 150 thousand dollars, one with 2 rooms for 300 thousand and one with 3 rooms for 450 thousand. This time you find the rule yourself. Write the inside of `guess`: it gets a number of rooms and returns the price in thousands, for any number of rooms",
              lang: "js",
              before: "function guess(rooms) {",
              after: "}\n\nconsole.log(guess(5))",
              solution: "  return rooms * 150",
              expected: "750",
              cases: [
                {
                  when: "the house has 7 rooms",
                  after: "}\n\nconsole.log(guess(7))",
                  expected: "1050",
                },
                {
                  when: "it's one of the three houses you know",
                  after: "}\n\nconsole.log(guess(2))",
                  expected: "300",
                },
              ],
              hints: [
                "Look at how much the price changes when a house has one more room",
                "Every extra room adds the same amount. One calculation takes you from 1, 2 and 3 to the three prices",
                "Return rooms times the price of one room",
              ],
            },
            {
              kind: "sort",
              title: "Which jobs need examples",
              question:
                "How would you get a computer to do each of these jobs?",
              groups: ["Write the rule", "Show examples"],
              items: [
                {
                  text: "A till adds 11% tax to everything except rice and vegetables",
                  group: 0,
                  why: "The exceptions make it longer, but you can write down every step, and the same order always gives the same tax",
                },
                {
                  text: "The post office reads house numbers that people wrote on envelopes by hand",
                  group: 1,
                  why: "You read a 7 without thinking, but nobody can list every way people write one",
                },
                {
                  text: "A mail app spots messages that try to trick people",
                  group: 1,
                  why: "Tricks keep changing, so a fixed list of bad words is soon out of date. Messages people marked before show what tricks look like",
                },
                {
                  text: "A calendar has to know if February 2100 gets 29 days",
                  group: 0,
                  why: "It sounds like a prediction, but there are a few fixed steps that give the right answer for any year",
                },
                {
                  text: "A shop works out how many umbrellas it will sell next week",
                  group: 1,
                  why: "The result is one number, like the tax, but nobody knows the exact steps. The sales of past weeks are what you can learn from",
                },
              ],
              hint: "Ask this about each job: could you write down every step, so that someone who's never done it gets it right every time?",
            },
            {
              kind: "quiz",
              title: "What a shop needs to spot fake reviews",
              question:
                "A shop wants to train a model that recognizes fake reviews. It has 5,000 reviews, but nobody ever checked which ones are fake. What does it need first?",
              options: [
                "Someone who marks which reviews are fake",
                "A faster computer",
                "A lot more reviews like these",
              ],
              answer: 0,
              why: "Every example needs the right answer with it, and here that's fake or real. Without those answers, the computer can't find out what the fake ones have in common. More reviews without answers have the same problem, and a faster computer doesn't add any answers either",
            },
          ],
        },
        {
          slug: "features-and-labels",
          title: "Features and labels",
          summary: "Turn a house into numbers that a model can learn from",
          blocks: [
            {
              kind: "read",
              title: "Write a house as features and a label",
              body: "A model only works with numbers, so a house first has to become a row of numbers. What you already know about the house is called a feature. Here that's the number of rooms. What the model has to guess is called the label, and here that's the price.\n\nEach house is a small {{list|array}}, with the features first and the label last. Prices in this path are in thousands of dollars, so 620 means $620,000.\n\nIn the code below, `house[0]` is the feature, 3 rooms, and `house[1]` is the label, a price of 620. `houses` has a row for each of two houses, and `houses[1]` is the second one, because counting starts at 0.",
              code: {
                lang: "js",
                src: "const house = [3, 620]\nconsole.log(house[0]) // 3 rooms\nconsole.log(house[1]) // price 620\n\nconst houses = [[1, 220], [2, 380]]\nconsole.log(houses[1]) // [2,380]",
              },
            },
            {
              kind: "sort",
              title: "The same number can be a feature or a label",
              question:
                "Every app here has to guess something. Which role does this number have for the app?",
              groups: ["Feature", "Label"],
              items: [
                {
                  text: "The price of a house, for a site that suggests a price to sellers",
                  group: 1,
                  why: "The site doesn't know the price yet. That's exactly the number it has to guess",
                },
                {
                  text: "The price of a house, for a bank that guesses if you'll pay back the loan",
                  group: 0,
                  why: "The bank already knows the price. What it has to guess is if the loan gets paid back",
                },
                {
                  text: "How warm it is today, for a shop that guesses tomorrow's ice cream sales",
                  group: 0,
                  why: "The shop can read this from a thermometer before it guesses. It doesn't know tomorrow's sales yet",
                },
                {
                  text: "How warm it gets tomorrow, for a weather app",
                  group: 1,
                  why: "Nobody can measure tomorrow's temperature today, so that's what the app has to guess",
                },
                {
                  text: "How many rooms a house has, for an app that works it out from the size",
                  group: 1,
                  why: "Often you know the rooms, but this app only gets the size. It has to guess the rooms from that",
                },
                {
                  text: "How many words an essay has, for an app that grades essays",
                  group: 0,
                  why: "The app can count the words as soon as the essay comes in. It doesn't know the grade yet",
                },
              ],
              hint: "Ask this about each number: does the app already know it at the moment it has to guess?",
            },
            {
              kind: "write",
              title: "Print only the labels",
              prompt:
                "Each row in `houses` has the rooms first and the price last. Print the label of every house, each on its own line. It has to work for any number of houses",
              lang: "js",
              before: "const houses = [[2, 380], [4, 790]]",
              solution:
                "for (const house of houses) {\n  console.log(house[1])\n}",
              expected: "380\n790",
              cases: [
                {
                  when: "there are 3 houses",
                  before: "const houses = [[1, 220], [3, 620], [2, 410]]",
                  expected: "220\n620\n410",
                },
              ],
              hints: [
                "Which of the two numbers does a model have to guess?",
                "Go over the houses with a loop. In each round, you have one house, and that's a small {{list|array}} of its own",
                "Inside the loop, print slot 1 of the house",
              ],
            },
            {
              kind: "write",
              title: "Turn a word into a number",
              prompt:
                "The agent wrote yes or no for whether a house has a garden, but a model needs numbers. Print the row for this house, with three values: the number of rooms, then 1 if there's a garden or 0 if there isn't, then the price",
              lang: "js",
              before:
                'const rooms = 3\nconst garden = "yes"\nconst price = 650',
              solution:
                'let hasGarden = 0\nif (garden === "yes") {\n  hasGarden = 1\n}\nconsole.log([rooms, hasGarden, price])',
              expected: "[3,1,650]",
              cases: [
                {
                  when: "there's no garden",
                  before:
                    'const rooms = 2\nconst garden = "no"\nconst price = 380',
                  expected: "[2,0,380]",
                },
              ],
              hints: [
                "The number in the middle depends on the word in garden, so your code has to check that word",
                "Start with 0, and change it to 1 only when the word is yes. For a house without a garden it then stays 0",
                '{{Start a variable at 0, and use an if with garden == "yes"|Use let for the number and an if with garden === "yes"}}. Then print {{a list|an array}} with the three values',
              ],
            },
            {
              kind: "quiz",
              title: "What a delivery app has to guess",
              question:
                "A food app wants to tell people how many minutes their order will take. Its model learns from old orders. Which of these is the label?",
              options: [
                "How far away the kitchen is",
                "How many orders came in just before",
                "How many minutes each old order took",
              ],
              answer: 2,
              why: "The app has to guess the minutes, so that's the label. For old orders the minutes are known, and that's why they can be examples. The distance and the number of orders before it are known as soon as a new order comes in, so those two are features",
            },
          ],
        },
        {
          slug: "draw-a-line",
          title: "A straight line as a model",
          summary: "Build a model with one number that can change",
          blocks: [
            {
              kind: "read",
              title: "The simplest model multiplies by one number",
              body: "A simple model for house prices has one number that can change: the price of one room, `perRoom`. To guess a price, it multiplies the rooms by that number. With `perRoom` at 200, a house with 3 rooms gets 3 × 200 = 600.\n\nOn a chart of rooms and prices, all these guesses lie on one straight line. A higher `perRoom` makes the line steeper. Training looks for the value where the line comes closest to the real prices.\n\nA number that training can change is called a parameter. In this path it's also called a knob, because you can turn it up and down. In the drawing, a roof is as high as the price, and the rope is the line.",
              figure: "one-knob",
            },
            {
              kind: "write",
              title: "Write the model as a function",
              prompt:
                "The knob `perRoom` is the price of one room. Write the inside of `guess`: it gets a number of rooms and returns the price that the model guesses. The chart shows four houses that were sold, and your line appears after you press Run",
              lang: "js",
              before: "let perRoom = 150\n\nfunction guess(rooms) {",
              after: "}\n\nconsole.log(guess(3))",
              solution: "  return rooms * perRoom",
              expected: "450",
              cases: [
                {
                  when: "the knob is at 200",
                  before: "let perRoom = 200\n\nfunction guess(rooms) {",
                  expected: "600",
                },
                {
                  when: "the house has 5 rooms",
                  after: "}\n\nconsole.log(guess(5))",
                  expected: "750",
                },
              ],
              visual: { ...ROOMS_CHART, line: "guess(x)", score: "off" },
              hints: [
                "The guess depends on two things: the number of rooms, and the value of the knob",
                "Use the name of the knob and not the number in it, so that the guess changes when the knob does",
                "Return rooms times perRoom",
              ],
            },
            {
              kind: "write",
              title: "Find a good value for the knob",
              prompt:
                "With 150, the line was too low. Make `perRoom` yourself, with {{|const and }}a value that puts all four guesses at most 30 away from the real price. Try a few values, and look at the line each time",
              lang: "js",
              before: list("houses", HOUSES),
              solution: "const perRoom = 200",
              expected: "4 of 4 guesses are within 30",
              sim: 'let close = 0\nfor (const house of houses) {\n  const miss = house[0] * perRoom - house[1]\n  if (miss <= 30 && miss >= -30) close++\n}\nconsole.log(close + " of 4 guesses are within 30")',
              visual: { ...ROOMS_CHART, line: "x * perRoom", score: "off" },
              hints: [
                "150 was too low, so try something higher. The dotted lines show how far off each guess is, so they should get shorter",
                "Divide the price of a house by its rooms to get the price of one room there. The four houses give different answers, so look for a value in between",
                "The four houses cost 220, 190, about 207 and about 198 per room. Try a value in the middle of those",
              ],
            },
            {
              kind: "quiz",
              title: "Turn the knob from 150 to 300",
              question:
                "You turn the knob of this model from 150 to 300. What happens to the line?",
              options: [
                "The whole line moves up by 150",
                "Only the guess for 1 room changes",
                "It gets twice as steep, and still starts at 0",
              ],
              answer: 2,
              why: "A guess is the rooms times the knob, so every guess doubles. For 2 rooms it goes from 300 to 600, and for 4 rooms from 600 to 1,200. For 0 rooms it stays 0, because 0 × 300 is 0 too. So this knob can only tilt the line, and it can't move the whole line up",
            },
          ],
        },
        {
          slug: "how-wrong",
          title: "Measure how wrong a model is",
          summary: "Turn all the misses into one number, the loss",
          blocks: [
            {
              kind: "read",
              title: "The loss is one number for all the misses",
              body: "To find out which value of the knob is better, a computer needs one number that says how wrong the model is. That number is the loss. Lower is better.\n\nFirst take the miss of each house: the guess minus the real price. Then square it, so multiply it by itself. A guess of 400 for a house of 380 misses by 20, and 20 × 20 = 400. The average of all the squares is the loss. This kind is called mean squared error.\n\nA miss of -20 also gives 400, so too low counts the same as too high. And big misses count extra: one miss of 30 gives 900, but three misses of 10 only 300. In the drawing, each miss becomes a square of tiles.",
              figure: "squares",
            },
            {
              kind: "write",
              title: "Square the miss of one house",
              prompt:
                "`house` has the rooms and the real price, and `perRoom` is the knob. Work out the miss of this house, the guess minus the real price, and print the miss multiplied by itself",
              lang: "js",
              before: "const house = [2, 380]\nconst perRoom = 200",
              solution:
                "const miss = house[0] * perRoom - house[1]\nconsole.log(miss * miss)",
              expected: "400",
              cases: [
                {
                  when: "the guess is 50 too low",
                  before: "const house = [3, 650]\nconst perRoom = 200",
                  expected: "2500",
                },
                {
                  when: "the guess is exactly right",
                  before: "const house = [2, 400]\nconst perRoom = 200",
                  expected: "0",
                },
              ],
              hints: [
                "You need the guess first. How does the model get from the rooms to a price?",
                "The guess is the rooms, in slot 0, times the knob. Then subtract the real price, which is in slot 1",
                "Keep the miss in a {{variable|const}}, then print miss times miss",
              ],
            },
            {
              kind: "write",
              title: "Work out the loss of all the houses",
              prompt:
                "`loss` gets a value for the knob and returns the loss over all the houses. The loop goes over the houses, and the line after it takes the average. Write the inside of the loop: add the squared miss of this house to `{{total|sum}}`. After you press Run, the chart shows your loss for every value of the knob from 100 to 300",
              lang: "js",
              before: `${list("houses", HOUSES)}\n\n${LOSS_TOP}`,
              after: `${LOSS_END}\n\nconsole.log(loss(200))`,
              solution: LOSS_MIDDLE,
              expected: "325",
              cases: [
                {
                  when: "the knob is at 190",
                  after: `${LOSS_END}\n\nconsole.log(loss(190))`,
                  expected: "1075",
                },
                {
                  when: "the knob is at 0",
                  after: `${LOSS_END}\n\nconsole.log(loss(0))`,
                  expected: "300325",
                },
              ],
              visual: {
                ...HILL,
                x: [100, 300],
                y: [0, 80_000],
              },
              hints: [
                "It's the calculation from the last exercise, once for every house. This time you add the result to a total and don't print it",
                "Work out the miss of the house in this round. Then {{total|sum}} becomes its old value plus the squared miss",
                "First a {{variable|const}} miss with house[0], perRoom and house[1]. Then {{total becomes total|sum becomes sum}} plus miss times miss",
              ],
            },
            {
              kind: "write",
              title: "Choose the knob with the lower loss",
              prompt:
                "Ana and Budi each have their own value for the knob, `ana` and `budi`. Print the value that has the lower loss",
              lang: "js",
              fold: LOSS,
              before: `${LOSS}\n\nconst ana = 180\nconst budi = 215`,
              solution:
                "if (loss(ana) < loss(budi)) {\n  console.log(ana)\n} else {\n  console.log(budi)\n}",
              expected: "215",
              cases: [
                {
                  when: "ana has 190 and budi has 230",
                  before: `${LOSS}\n\nconst ana = 190\nconst budi = 230`,
                  expected: "190",
                },
                {
                  when: "ana has 205 and budi has 180",
                  before: `${LOSS}\n\nconst ana = 205\nconst budi = 180`,
                  expected: "205",
                },
              ],
              hints: [
                "You already have a function that says how wrong the model is with a value of the knob",
                "Call loss once for each of the two values and compare the results. What you print is the value of the knob, not its loss",
                "An if that checks loss(ana) < loss(budi) prints ana, and else prints budi",
              ],
            },
            {
              kind: "quiz",
              title: "Four small misses or one big one",
              question:
                "Model A misses four houses by 10 each. Model B guesses three houses exactly right and misses the fourth by 40. Which model has the lower loss?",
              options: [
                "A, because one big miss counts more",
                "B, because three guesses are exactly right",
                "Neither, because both miss by 40 in total",
              ],
              answer: 0,
              why: "For A, each house gives 10 × 10 = 100, so the average is 100. For B, one house gives 40 × 40 = 1,600 and the other three give 0, so the average is 1,600 / 4 = 400. The misses add up to 40 for both, but the loss squares each miss first, and that makes the one big miss count much more",
            },
          ],
        },
        {
          slug: "which-way-is-down",
          title: "The slope of the loss",
          summary: "Find out which way to turn the knob for a lower loss",
          blocks: [
            {
              kind: "read",
              title: "Move toward a lower loss in small steps",
              body: "With one knob you could try every value and keep the best. Real models have thousands of knobs or more, so there are too many combinations to try.\n\nSo training starts at some value and checks what happens to the loss when the knob turns a little. If the loss goes down, it moves the knob that way, and checks again. It stops when the loss goes up on both sides.\n\nIn the drawing, the place of the robot is the value of the knob, and the height of the ground is the loss. The valley is the lowest loss. The fog is there because you don't know a loss before you work it out. So the robot checks the ground next to it, and steps to the lower side.",
              figure: "fog",
            },
            {
              kind: "write",
              title: "Decide which way to turn the knob",
              prompt:
                "The knob is at `perRoom` now. Print `turn up` if the loss is lower when the knob is 1 higher. If it isn't lower there, print `turn down`",
              lang: "js",
              fold: LOSS,
              before: `${LOSS}\n\nconst perRoom = 150`,
              solution:
                'if (loss(perRoom + 1) < loss(perRoom)) {\n  console.log("turn up")\n} else {\n  console.log("turn down")\n}',
              expected: "turn up",
              cases: [
                {
                  when: "the knob is at 250",
                  before: `${LOSS}\n\nconst perRoom = 250`,
                  expected: "turn down",
                },
                {
                  when: "the knob is at 199",
                  before: `${LOSS}\n\nconst perRoom = 199`,
                  expected: "turn up",
                },
              ],
              visual: { ...HILL, walk: "[[perRoom, loss(perRoom)]]" },
              hints: [
                "Work out the loss for two values of the knob, and compare them",
                "One is the value the knob has now, the other is 1 higher. You don't need to know which value is the best",
                "Compare loss(perRoom + 1) with loss(perRoom) in an if. Print one of the two texts there, and the other in the else",
              ],
            },
            {
              kind: "read",
              title: "The slope says how fast the loss changes",
              body: "The slope is one number that says which way the loss goes, and how fast. You measure it right around the value the knob has now.\n\nSay the knob is at 190. At 191 the loss is 932.5, and at 189 it's 1,232.5. That's a difference of 932.5 - 1,232.5 = -300. The two values are 2 apart, so the loss changes by -300 / 2 = -150 for each 1 that the knob goes up. That's the slope at 190, and the code below works it out.\n\nBelow zero, the loss goes down when you turn the knob up. Above zero, it goes up. The closer you get to the best value, the closer the slope gets to 0.",
              code: {
                lang: "js",
                src: "console.log(loss(191)) // 932.5\nconsole.log(loss(189)) // 1232.5\nconsole.log((932.5 - 1232.5) / 2) // -150",
              },
            },
            {
              kind: "write",
              title: "Write a function for the slope",
              prompt:
                "Write the inside of `slope`: it gets a value for the knob and returns the slope of the loss at that value. Measure it like in the text, from the loss 1 higher and the loss 1 lower. In the last line, `{{round|Math.round}}` rounds your result to a whole number before it's printed",
              lang: "js",
              fold: LOSS,
              before: `${LOSS}\n\nfunction slope(perRoom) {`,
              after: "}\n\nconsole.log(Math.round(slope(190)))",
              solution:
                "  const above = loss(perRoom + 1)\n  const below = loss(perRoom - 1)\n  return (above - below) / 2",
              expected: "-150",
              cases: [
                {
                  when: "the knob is at 220",
                  after: "}\n\nconsole.log(Math.round(slope(220)))",
                  expected: "300",
                },
                {
                  when: "the knob is at 200",
                  after: "}\n\nconsole.log(Math.round(slope(200)))",
                  expected: "0",
                },
              ],
              hints: [
                "It's the calculation from the text, but for any value of the knob and not only for 190",
                "In the text, 191 was the knob plus 1, and 189 was the knob minus 1",
                "Subtract the loss at perRoom - 1 from the loss at perRoom + 1, divide that by 2, and return it. Put the subtraction in parentheses, because dividing goes first otherwise",
              ],
            },
            {
              kind: "write",
              title: "Move the knob one step",
              prompt:
                "Move `perRoom` one step, in the direction where the loss goes down. Make the step a hundredth (0.01) of the slope. At 100 the slope is -1500, so the knob has to go up by 15. At 300 the slope is 1500, so it has to go down by 15",
              lang: "js",
              fold: SEEN,
              before: `${SEEN}\n\nlet perRoom = 100`,
              after: "\nconsole.log(perRoom)",
              solution: "perRoom = perRoom - slope(perRoom) * 0.01",
              expected: "115",
              cases: [
                {
                  when: "the knob starts at 300",
                  before: `${SEEN}\n\nlet perRoom = 300`,
                  expected: "285",
                },
                {
                  when: "the knob is already at the best value, 200",
                  before: `${SEEN}\n\nlet perRoom = 200`,
                  expected: "200",
                },
              ],
              visual: {
                ...HILL,
                walk: "[[100, loss(100)], [perRoom, loss(perRoom)]]",
              },
              hints: [
                "At 100 the slope is below zero, and the knob has to go up. At 300 the slope is above zero, and the knob has to go down. What does that say about the direction of the step?",
                "The knob always goes against the slope, so you subtract. What you subtract is only a hundredth of the slope",
                "perRoom gets its old value minus slope(perRoom) times 0.01",
              ],
            },
            {
              kind: "quiz",
              title: "The slope is 0, but the loss isn't",
              question:
                "You keep moving the knob to a lower loss. Now the slope is 0 and the loss is 325. What does that tell you?",
              options: [
                "Something went wrong, because the loss should be 0 too",
                "This is the lowest loss that this model can get",
                "The next step will be a big one",
              ],
              answer: 1,
              why: "The loss of this model has only one lowest point, so when the slope is 0, you're there. The loss isn't 0, because the four houses don't lie on one straight line. Even the best line misses three of them by 20 and one by 10, and the average of those squares is 325. The next step is the slope times a number, so the knob doesn't move anymore",
            },
          ],
        },
        {
          slug: "step-size",
          title: "The learning rate",
          summary: "See what happens when the steps are too big or too small",
          blocks: [
            {
              kind: "read",
              title: "The learning rate sets how far each step goes",
              body: "The slope says which way to turn the knob. How far is up to you: you multiply the slope by a small number, the learning rate. In the last lesson it was 0.01, so a slope of -1500 moved the knob by 15.\n\nWith a learning rate that's too small, you need a lot of steps. When it's too big, a step goes past the best value and ends further away on the other side, and the next one goes even further. When it fits, the steps get shorter by themselves, because the slope gets smaller near the best value.\n\nGoing to a lower loss like this is called gradient descent. The gradient is the slopes of all the knobs together. In the drawing, each walk has another learning rate.",
              figure: "strides",
            },
            {
              kind: "write",
              title: "Repeat the step 10 times",
              prompt:
                "Write the first line inside the loop: in every round, `perRoom` moves one step to a lower loss, with `rate` as the learning rate.\n\n{{`range(10)` makes the loop run 10 times.|The `for` line is a counting loop, which you may know from JavaScript Basic. It has three parts. The start, `let step = 0`, runs once. The condition, `step < 10`, is checked before every round, and the loop stops when it's false. The last part, `step = step + 1`, runs after every round. So `step` goes from 0 to 9, and the loop runs 10 times.}} The line after yours adds the new value to `path`, rounded to a whole number with `{{round|Math.round}}`",
              lang: "js",
              fold: SEEN,
              before: walk(100, 0.04),
              after: "  path.push(Math.round(perRoom))\n}\n\nconsole.log(path)",
              solution: "  perRoom = perRoom - rate * slope(perRoom)",
              expected: "[100,160,184,194,197,199,200,200,200,200,200]",
              cases: [
                {
                  when: "the learning rate is 0.02",
                  before: walk(100, 0.02),
                  expected: "[100,130,151,166,176,183,188,192,194,196,197]",
                },
                {
                  when: "the knob starts at 300",
                  before: walk(300, 0.04),
                  expected: "[300,240,216,206,203,201,200,200,200,200,200]",
                },
              ],
              visual: { ...HILL, walk: "path.map((k) => [k, loss(k)])" },
              hints: [
                "It's the step you took in the last lesson, with rate in the place of 0.01",
                "The knob has another value in every round, so the slope has to be worked out again in every round",
                "perRoom gets its old value minus rate times slope(perRoom)",
              ],
            },
            {
              kind: "write",
              title: "Choose a learning rate that works",
              prompt:
                "These houses have more rooms, so the slope of the loss is steeper. With 0.04, like before, every step ends further away. With 0.001, the knob is still far away after 10 steps. Make `rate` yourself, so that after 10 steps the knob is less than 1 away from the best value, 200",
              lang: "js",
              fold: SEEN_ONLY,
              before: `${SEEN_ONLY}\n\n${list("houses", BIG)}\n\nlet perRoom = 100\nconst path = [perRoom]\n`,
              after: `\n${repeat(10)}\n  perRoom = perRoom - rate * slope(perRoom)\n  path.push(perRoom)\n}`,
              solution: "const rate = 0.02",
              expected: "Within 1 of 200",
              sim: 'const off = perRoom - 200\nconsole.log(off < 1 && off > -1 ? "Within 1 of 200" : `It ended at ${Math.round(perRoom)}`)',
              visual: {
                ...HILL,
                y: [0, 1_200_000],
                walk: "path.map((k) => [k, loss(k)])",
              },
              hints: [
                "Try a value between the two and look at the dots. Do they come closer very slowly, or do they jump from one side to the other?",
                "If the dots come closer slowly, make the rate bigger. If they jump further and further away, make it smaller. Try 0.005 first",
                "With 0.005 the knob ends about 3 away from 200, so that's almost enough. Try two or three times as much",
              ],
            },
            {
              kind: "quiz",
              title: "Fix the training of a teammate",
              question:
                "A teammate trains a model and prints the knob after every step: 100, 400, -200, 1000. What should they change?",
              options: [
                "Nothing, it only needs more steps",
                "Make the learning rate smaller",
                "Make the learning rate bigger",
              ],
              answer: 1,
              why: "The knob goes up, then down, then up again, so every step goes past the best value. The steps also get longer: first 300, then 600, then 1,200. A smaller learning rate makes them shorter. With more steps, the knob would only get further away",
            },
          ],
        },
        {
          slug: "same-scale",
          title: "Scale the features",
          summary:
            "Make big numbers smaller, so that one learning rate works for all of them",
          blocks: [
            {
              kind: "read",
              title: "Big numbers in a feature make the loss too steep",
              body: "Until now the feature was the number of rooms, a small number like 4. Now take the size in square meters, like 200. When the knob goes up by 1, the guess for that house changes by 200 and not by 4. So the slope of the loss gets much bigger, and a learning rate that worked for rooms is far too big.\n\nWith one knob, a much smaller learning rate would help. But a model with more features has one learning rate for all of them, and what fits the rooms doesn't fit the size.\n\nScaling solves that: you bring all features to about the same size. A simple way is to divide by the biggest value. In the code, 50 square meters becomes 0.25, and 200 becomes 1.",
              code: {
                lang: "js",
                src: "// square meters, biggest is 200\nconsole.log(50 / 200) // 0.25\nconsole.log(200 / 200) // 1",
              },
            },
            {
              kind: "write",
              title: "Find the biggest size",
              prompt:
                "Go over the sizes with a loop, so that `biggest` holds the biggest one at the end. The line after your code prints it",
              lang: "js",
              before: "const sizes = [50, 200, 150, 100]\nlet biggest = 0",
              after: "\nconsole.log(biggest)",
              solution:
                "for (const size of sizes) {\n  if (size > biggest) {\n    biggest = size\n  }\n}",
              expected: "200",
              cases: [
                {
                  when: "the sizes are 90 and 60",
                  before: "const sizes = [90, 60]\nlet biggest = 0",
                  expected: "90",
                },
                {
                  when: "the biggest comes last",
                  before: "const sizes = [40, 70, 310]\nlet biggest = 0",
                  expected: "310",
                },
              ],
              hints: [
                "Look at the sizes one by one, and remember the biggest you've seen so far",
                "Change biggest only when the size in this round is bigger",
                "Make a loop over sizes with an if inside it: when size > biggest, put size in biggest",
              ],
            },
            {
              kind: "write",
              title: "Scale the houses before training",
              prompt:
                "Fill `rows` with one row for each house: its size divided by `biggest`, and its price unchanged. The code after yours trains the model in 20 steps. The numbers are small now, so the learning rate can be 0.5, much bigger than before",
              lang: "js",
              before: shrink(BY_SIZE, 200),
              after: LEARN_ONE,
              solution:
                "for (const house of houses) {\n  rows.push([house[0] / biggest, house[1]])\n}",
              expected: "[[0.25,220],[0.5,380],[0.75,620],[1,790]]\n800",
              cases: [
                {
                  when: "there are two houses, and the biggest is 100",
                  before: shrink(
                    [
                      [50, 300],
                      [100, 600],
                    ],
                    100
                  ),
                  expected: "[[0.5,300],[1,600]]\n600",
                },
              ],
              visual: {
                ...SIZE_CHART,
                points: BY_SIZE,
                line: "(x / biggest) * perSize",
                score: "off",
              },
              hints: [
                "Every house becomes a new row of the same shape: a size, and then a price",
                "Loop over houses and {{append one small list|push one small array}} each time. Only its first number changes",
                "Inside the loop, {{append a list|push an array}} with house[0] / biggest and house[1]",
              ],
            },
            {
              kind: "write",
              title: "Guess the price of a new house",
              prompt:
                "The knob `perSize` ended at 800. It was trained with sizes divided by `biggest`, so 800 is the guess for a house of the biggest size. Write the inside of `guess`: it gets a size in square meters and returns the price",
              lang: "js",
              before:
                "const biggest = 200\nconst perSize = 800\n\nfunction guess(size) {",
              after: "}\n\nconsole.log(guess(120))",
              solution: "  return (size / biggest) * perSize",
              expected: "480",
              cases: [
                {
                  when: "the house has 50 square meters",
                  after: "}\n\nconsole.log(guess(50))",
                  expected: "200",
                },
                {
                  when: "the biggest house had 160 square meters",
                  before:
                    "const biggest = 160\nconst perSize = 800\n\nfunction guess(size) {",
                  expected: "600",
                },
              ],
              visual: {
                ...SIZE_CHART,
                points: BY_SIZE,
                line: "guess(x)",
                score: "off",
              },
              hints: [
                "120 × 800 is 96,000, and that's far too much for this house. So something has to happen to the size first",
                "The knob was trained with sizes divided by the biggest one. The size of a new house needs the same change",
                "Divide size by biggest first, then multiply the result by perSize",
              ],
            },
            {
              kind: "quiz",
              title: "A house bigger than all the examples",
              question:
                "The model was trained with sizes divided by 200, the biggest one. Now someone asks about a house of 250 square meters. Which number does the model get?",
              options: [
                "1, because now you divide by 250",
                "1.25, because you still divide by 200",
                "1, because that's the highest number it learned from",
              ],
              answer: 1,
              why: "The value of the knob only fits sizes divided by 200, so every new size is divided by 200 too: 250 / 200 = 1.25. If you divided by 250, this house would get the same guess as a house of 200 square meters. None of the examples was this big, though, so trust this guess less than the others",
            },
          ],
        },
        {
          slug: "two-knobs",
          title: "A model with two knobs",
          summary: "Let the line start above 0, and train both knobs",
          blocks: [
            {
              kind: "read",
              title: "A second knob moves the whole line up",
              body: "A model with one knob always guesses 0 for a size of 0. In another part of town that's wrong, because there the land alone costs 100. So this model needs two knobs.\n\n`start` is added to every guess, so it moves the whole line up or down. A knob like that is called the bias, or the intercept. `perSize` is multiplied by the size, so it decides how steep the line is. A knob like that is called a weight.\n\nThe code below guesses the price for a size of 0.5, which is 100 square meters divided by 200: 100 + 0.5 × 800 = 500. Both knobs are trained with the same learning rate, so the size has to be scaled here.",
              code: {
                lang: "js",
                src: "const start = 100\nconst perSize = 800\n\n// 100 square meters / 200 = 0.5\nconsole.log(start + 0.5 * perSize) // 500",
              },
            },
            {
              kind: "write",
              title: "Write the model with two knobs",
              prompt:
                "Write the inside of `guess`: it gets a size in square meters and returns the price that the model guesses. Both knobs were trained with sizes divided by 200",
              lang: "js",
              before:
                "const start = 100\nconst perSize = 800\n\nfunction guess(size) {",
              after: "}\n\nconsole.log(guess(150))",
              solution: "  return start + (size / 200) * perSize",
              expected: "700",
              cases: [
                {
                  when: "there's only land, so the size is 0",
                  after: "}\n\nconsole.log(guess(0))",
                  expected: "100",
                },
                {
                  when: "the knobs are at 50 and 600",
                  before:
                    "const start = 50\nconst perSize = 600\n\nfunction guess(size) {",
                  expected: "500",
                },
              ],
              visual: {
                ...SIZE_CHART,
                points: TOWN,
                line: "guess(x)",
                score: "loss",
              },
              hints: [
                "The land costs the same for every house. Only the other part of the price depends on the size",
                "Divide the size by 200 like in the last lesson. One knob is multiplied by the result, and the other one is added",
                "Return start plus size / 200 times perSize",
              ],
            },
            {
              kind: "write",
              title: "Work out the slope of one knob",
              prompt:
                "With two knobs, each knob has its own slope. `loss` now gets both of them, `start` first. Print the slope for `start`: how much the loss changes for each 1 that `start` goes up, while `perSize` stays the same",
              lang: "js",
              before: `${list("rows", shrunk(TOWN))}\n\n${LOSS_TWO}\n\nconst start = 0\nconst perSize = 800`,
              solution:
                "const above = loss(start + 1, perSize)\nconst below = loss(start - 1, perSize)\nconsole.log((above - below) / 2)",
              expected: "-200",
              cases: [
                {
                  when: "start is at 150",
                  before: `${list("rows", shrunk(TOWN))}\n\n${LOSS_TWO}\n\nconst start = 150\nconst perSize = 800`,
                  expected: "100",
                },
                {
                  when: "start is at its best value and perSize is at 700",
                  before: `${list("rows", shrunk(TOWN))}\n\n${LOSS_TWO}\n\nconst start = 100\nconst perSize = 700`,
                  expected: "-125",
                },
              ],
              hints: [
                "You measure it like before, with the loss 1 higher and the loss 1 lower. Which of the two knobs goes up and down?",
                "Give loss a changed start and the same perSize, once for 1 higher and once for 1 lower",
                "Subtract loss(start - 1, perSize) from loss(start + 1, perSize), and divide the result by 2. The subtraction needs parentheses",
              ],
            },
            {
              kind: "write",
              title: "Move both knobs in every round",
              prompt:
                "In every round, `a` is the slope for `start` and `b` is the slope for `perSize`. Both are worked out before a knob moves. Write the rest of the round: move both knobs one step to a lower loss, with `rate` as the learning rate",
              lang: "js",
              before: `${list("rows", shrunk(TOWN))}\n\n${LOSS_TWO}\n\n${START_SLOPE}\n\n${SIZE_SLOPE}\n\nconst rate = 0.5\nlet start = 0\nlet perSize = 0\n\n${WALK_TWO(200)}`,
              after: ROUND_TWO,
              solution:
                "  start = start - rate * a\n  perSize = perSize - rate * b",
              expected: "100 800",
              cases: [
                {
                  when: "the loop runs only once",
                  before: `${list("rows", shrunk(TOWN))}\n\n${LOSS_TWO}\n\n${START_SLOPE}\n\n${SIZE_SLOPE}\n\nconst rate = 0.5\nlet start = 0\nlet perSize = 0\n\n${WALK_TWO(1)}`,
                  expected: "600 438",
                },
                {
                  when: "the houses cost less",
                  before: `${list("rows", [
                    [0.5, 250],
                    [1, 450],
                  ])}\n\n${LOSS_TWO}\n\n${START_SLOPE}\n\n${SIZE_SLOPE}\n\nconst rate = 0.5\nlet start = 0\nlet perSize = 0\n\n${WALK_TWO(300)}`,
                  expected: "50 400",
                },
              ],
              visual: {
                kind: "plot",
                axes: ["size, from 0 to 1", "price"],
                x: [0, 1.25],
                y: [0, 1000],
                points: shrunk(TOWN),
                line: "start + x * perSize",
                score: "loss",
              },
              hints: [
                "There are two knobs, so you write two lines. Each one looks like the step you already know",
                "Each knob moves against its own slope. Those slopes are already there, as a and b",
                "start gets its old value minus rate times a. For perSize it's the same with b",
              ],
            },
            {
              kind: "read",
              title:
                "{{Train the same model with a library|Train the same model in Python}}",
              body: "{{At work you rarely write this loop yourself. You use a library, like scikit-learn.|At work, most people do this in Python with a library, like scikit-learn.}} The code below trains the same model on the same four houses.\n\n`sizes` has a small list of features for each house, and `prices` has the labels. `model.fit` trains the model. After that, `intercept_` is `start`, and `coef_` has a weight for each feature, so here only `perSize`.\n\n`fit` doesn't use gradient descent here, because for a straight line the best knobs can be calculated directly. For bigger models, like the ones behind chatbots, that's not possible. They are trained with gradient descent, with far more knobs and a faster way to get the slopes.",
              code: {
                lang: "python",
                src: "from sklearn.linear_model import LinearRegression\n\n# one small list of features per house\nsizes = [[0.25], [0.5], [0.75], [1]]\nprices = [310, 490, 690, 910]\n\nmodel = LinearRegression()\nmodel.fit(sizes, prices)\n\nprint(round(model.intercept_)) # 100\nprint(round(model.coef_[0])) # 800",
              },
            },
            {
              kind: "quiz",
              title: "The price of 50 extra square meters",
              question:
                "In this model `start` is 100 and `perSize` is 800, and it was trained with sizes divided by 200. How much higher is the guess for a house that's 50 square meters bigger?",
              options: ["200", "300", "800"],
              answer: 0,
              why: "The extra size is divided by 200 too: 50 / 200 = 0.25. Then it's multiplied by `perSize`, and 0.25 × 800 = 200. `start` is already in the price of the smaller house, so it's not added again. That's the mistake behind 300",
            },
          ],
        },
        {
          slug: "keep-some-back",
          title: "Test a model on new houses",
          summary: "Split the examples, so that some are only used for testing",
          blocks: [
            {
              kind: "read",
              title: "Keep some examples apart as a test set",
              body: "A model can be very good on the examples it learned from, and bad on new ones. That's called overfitting. It's like a student who learns the answers to the practice questions by heart, and then fails an exam with other questions.\n\nTo notice that, you split the examples before training. The model learns from one part, the training set. The other part, the test set, you only use afterwards, to measure how wrong the model is on houses it never saw.\n\nShuffle the houses before you split them. If they're sorted by size, the test set could have only big ones. In this lesson they're shuffled already. In the drawing, the houses under a sheet are the test set.",
              figure: "covers",
            },
            {
              kind: "write",
              title: "Split the houses into two sets",
              prompt:
                "Put the first 6 houses in `train` and all the others in `test`. `{{len(train)|train.length}}` tells you how many houses are in `train` so far",
              lang: "js",
              before: `${list("houses", SOLD)}\nconst train = []\nconst test = []\n`,
              after: "\nconsole.log(train.length)\nconsole.log(test)",
              solution:
                "for (const house of houses) {\n  if (train.length < 6) {\n    train.push(house)\n  } else {\n    test.push(house)\n  }\n}",
              expected: "6\n[[180,790],[80,430]]",
              cases: [
                {
                  when: "there are 7 houses",
                  before: `${list("houses", SOLD.slice(0, 7))}\nconst train = []\nconst test = []\n`,
                  expected: "6\n[[180,790]]",
                },
                {
                  when: "there are 9 houses",
                  before: `${list("houses", [...SOLD, [60, 350]])}\nconst train = []\nconst test = []\n`,
                  expected: "6\n[[180,790],[80,430],[60,350]]",
                },
              ],
              hints: [
                "Go over the houses once with a loop. For each house, decide which of the two it goes into",
                "How many houses are in train already? From that number you know if this house still belongs there",
                "In the loop: if {{len(train)|train.length}} is under 6, {{append|push}} the house to train, else {{append|push}} it to test",
              ],
            },
            {
              kind: "write",
              title: "Work out the average price as a baseline",
              prompt:
                "A loss only means something when you have another one to compare it with. That's why you use a baseline: a simple guess that needs no training. Here it's the average price, for every house. Write the inside of `averageOf`: it gets one or more houses, each with a size and a price, and returns the average price",
              lang: "js",
              before: "function averageOf(rows) {",
              after: `}\n\n${TRAIN}\nconsole.log(averageOf(train))`,
              solution:
                "  let sum = 0\n  for (const row of rows) {\n    sum = sum + row[1]\n  }\n  return sum / rows.length",
              expected: "600",
              cases: [
                {
                  when: "there are two houses, for 300 and 500",
                  after: `}\n\n${TRAIN}\nconsole.log(averageOf([[50, 300], [100, 500]]))`,
                  expected: "400",
                },
                {
                  when: "there's one house, for 450",
                  after: `}\n\n${TRAIN}\nconsole.log(averageOf([[90, 450]]))`,
                  expected: "450",
                },
              ],
              hints: [
                "The average is the total of the prices, divided by the number of houses",
                "Add up the prices with a loop, like the {{daily steps you added up in Python|cart in JavaScript}} Basic. The price is in slot 1 of each row",
                "Start {{a total|a sum}} at 0, add row[1] in the loop, and after it return {{total / len(rows)|sum / rows.length}}",
              ],
            },
            {
              kind: "write",
              title: "Compare the model with the baseline",
              prompt:
                "Compare the model with the baseline on the test set. For each house, add the squared miss of `guess` to `modelSum`, and the squared miss of `average` to `lazySum`. The code after the loop works out both averages. There are only two houses here, to keep it short. A real test set has many more",
              lang: "js",
              before: score(SOLD.slice(6), 600),
              after:
                "}\n\nconsole.log(modelSum / test.length)\nconsole.log(lazySum / test.length)",
              solution:
                "  const miss = guess(house[0]) - house[1]\n  modelSum = modelSum + miss * miss\n  const lazyMiss = average - house[1]\n  lazySum = lazySum + lazyMiss * lazyMiss",
              expected: "500\n32500",
              cases: [
                {
                  when: "there's one test house, 100 square meters for 510",
                  before: score([[100, 510]], 600),
                  expected: "100\n8100",
                },
              ],
              hints: [
                "It's the calculation of the loss, two times. The only difference is where the guess comes from",
                "The model guesses guess(house[0]). The baseline guesses average for every house. The real price is house[1]",
                "Work out one miss for the model and one for the baseline. Square each of them, and add it to modelSum or to lazySum",
              ],
            },
            {
              kind: "quiz",
              title: "A loss of 12 in training and 40,000 in the test",
              question:
                "Another model has a loss of 12 on the training set and 40,000 on the test set. Always saying the average price gives 32,500 on that test set. What happened?",
              options: [
                "It's a good model, because 12 is almost perfect",
                "The test set has strange houses, so you should choose other ones",
                "It's only good at the houses it learned from",
              ],
              answer: 2,
              why: "A loss of 12 only says that it fits the houses it learned from. On new houses it does worse than always saying the average, 40,000 against 32,500. That's overfitting. If you choose other test houses until the number looks good, the model is still bad for new houses, but you don't see it anymore",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "A price tool for Sari",
          summary:
            "Train a model for a house agent, and find out if it's good enough to use",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Sari wants to guess prices on her website",
              body: "Sari sells houses. All day, people ask her what their house is worth, and she answers every one of them herself. She'd like a small tool on her website: you fill in the size, and it guesses the price.\n\nThis year she sold eight houses, and she wrote down the size and the price of each. You'll use them to train a model.\n\nFirst you prepare the houses, six for training and two for testing. Then you write the loss and train the model. After that you check if the model is better than simply saying the average price, and you explain the result to Sari.",
            },
            {
              kind: "write",
              title: "Prepare the houses for training",
              prompt:
                "Each row in `houses` is a size in square meters and a price, in no special order. Put the first 6 in `train`, with the size divided by 200, the biggest size of those six. Put the others in `test`, exactly as Sari wrote them",
              lang: "js",
              before: `${list("houses", SARI)}\nconst train = []\nconst test = []\n`,
              after: "\nconsole.log(train.length, train[0])\nconsole.log(test)",
              solution:
                "for (const house of houses) {\n  if (train.length < 6) {\n    train.push([house[0] / 200, house[1]])\n  } else {\n    test.push(house)\n  }\n}",
              expected: "6 [0.4,390]\n[[140,680],[90,440]]",
              cases: [
                {
                  when: "there are 7 houses",
                  before: `${list("houses", SARI.slice(0, 7))}\nconst train = []\nconst test = []\n`,
                  expected: "6 [0.4,390]\n[[140,680]]",
                },
              ],
              hints: [
                "Each house goes into one of the two. Only the houses for train get a smaller size",
                "The number of houses in train tells you where the next one goes. A house for train needs a new row, and a house for test can stay as it is",
                "In a loop, while {{len(train)|train.length}} is under 6, {{append a list|push an array}} with house[0] / 200 and house[1] to train. Else {{append|push}} the house to test",
              ],
            },
            {
              kind: "write",
              title: "Write the loss of a line",
              prompt:
                "Write the inside of `loss`: it gets the two knobs of a line, and returns how wrong that line is for the houses in `train`. That's the average of all the squared misses",
              lang: "js",
              before: `${list("train", shrunk(SARI.slice(0, 6)))}\n\nfunction loss(start, perSize) {`,
              after:
                "}\n\nconsole.log(Math.round(loss(100, 700)))\nconsole.log(Math.round(loss(600, 0)))",
              solution:
                "  let sum = 0\n  for (const row of train) {\n    const miss = start + row[0] * perSize - row[1]\n    sum = sum + miss * miss\n  }\n  return sum / train.length",
              expected: "4675\n39800",
              cases: [
                {
                  when: "there's one house, and the line is 10 too low",
                  before:
                    "const train = [[0.5, 510]]\n\nfunction loss(start, perSize) {",
                  after: "}\n\nconsole.log(Math.round(loss(100, 800)))",
                  expected: "100",
                },
              ],
              hints: [
                "Start with one house: which price does the line guess, and how far is that from the real price?",
                "The guess is start plus the size times perSize. Add up all the squared misses, then divide by the number of houses",
                "Start {{a total|a sum}} at 0, loop over train, add miss times miss, and return {{total / len(train)|sum / train.length}} after the loop",
              ],
            },
            {
              kind: "write",
              title: "Train both knobs",
              prompt:
                "The loop runs 500 rounds, and in each round `b` is already the slope for `perSize`. Write the rest of the round: work out the slope for `start`, and move both knobs one step to a lower loss. You choose the learning rate too, and after 500 rounds the line has to fit the houses as well as it can",
              lang: "js",
              fold: seenTwo(SARI_ROWS),
              before: learn(SARI_ROWS),
              after: ROUND_TWO,
              solution:
                "  const above = loss(start + 1, perSize)\n  const below = loss(start - 1, perSize)\n  const a = (above - below) / 2\n  start = start - 0.5 * a\n  perSize = perSize - 0.5 * b",
              expected: "100 800",
              cases: [
                {
                  when: "the houses cost less",
                  before: learn(CHEAPER),
                  expected: "50 400",
                },
              ],
              visual: {
                kind: "plot",
                axes: ["size, from 0 to 1", "price"],
                x: [0, 1.25],
                y: [0, 1000],
                points: SARI_ROWS,
                line: "start + x * perSize",
                score: "loss",
              },
              hints: [
                "The slope for start is half the difference between two losses: with start 1 higher and with start 1 lower, and the same perSize. After that, each knob moves against its own slope",
                "If you see huge numbers{{, or an error about them,| or NaN}}, your learning rate is too big. If the line is still off after 500 rounds, it's too small",
                "Put (loss(start + 1, perSize) - loss(start - 1, perSize)) / 2 in a {{variable|const}}. Then subtract from each knob its own slope times the learning rate. A rate between 0.2 and 0.6 works",
              ],
            },
            {
              kind: "write",
              title: "Compare the model with the average price",
              prompt:
                "Sari could also say 580 for every house, the average price of the six houses for training. Compare that with the model on the houses in `test`, where the sizes are still in square meters. Print `model` or `average`, whichever has the lower loss",
              lang: "js",
              before: verdict(SARI.slice(6)),
              solution:
                'for (const row of test) {\n  const guess = start + (row[0] / 200) * perSize\n  const miss = guess - row[1]\n  modelSum = modelSum + miss * miss\n  const other = average - row[1]\n  averageSum = averageSum + other * other\n}\nif (modelSum < averageSum) {\n  console.log("model")\n} else {\n  console.log("average")\n}',
              expected: "model",
              cases: [
                {
                  when: "the test houses all cost about the same",
                  before: verdict([
                    [100, 580],
                    [50, 590],
                  ]),
                  expected: "average",
                },
                {
                  when: "one miss is much bigger than the others",
                  before: verdict([
                    [180, 420],
                    [60, 340],
                    [80, 420],
                  ]),
                  expected: "average",
                },
              ],
              hints: [
                "Both make a guess for every house in test. Which of the two misses by more, when you square the misses?",
                "Loop over test, and add each squared miss to the sum it belongs to. The model was trained with sizes divided by 200, so what does a size need first?",
                "The model guesses start + (row[0] / 200) * perSize, and the other guess is average. Subtract row[1] from each. After the loop, an if compares the two sums",
              ],
            },
            {
              kind: "essay",
              title: "Explain to Sari if the model is good enough",
              question:
                "Sari writes: \"It's almost exactly right on the six houses you trained it on. Put it on my website!\" Explain why those six houses don't prove much, what you look at instead, and how you know if that result is good enough to use the model.",
              points: [
                "Doing well on the houses it learned from doesn't show how it does on new ones, because the knobs were chosen to fit exactly those houses",
                "Look at how wrong it is on houses that were kept apart and that it never learned from (the test houses)",
                "Compare that with a simple guess, like always saying the average price. The model has to be less wrong than that guess",
              ],
              sample:
                "The model learned from the prices of those six houses, so it's no surprise that it's right about them. It's like passing an exam when you already had the answers. I kept two houses apart that it never learned from, and I look at how far off it is on those. Then I compare that with saying the average price for every house. If the model isn't clearly less wrong than the average, you don't need it. Two houses is still very few, so I'd like to test it on more before it goes on your website.",
            },
          ],
        },
      ],
    },
    intermediate,
    advanced,
  ],
})

export const machineLearning = withPython(path, pythonSteps)
