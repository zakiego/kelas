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
  summary: "Build a model that learns house prices from examples",
  levels: [
    {
      id: "basic",
      goal: "train a small model and say how wrong it is",
      needs: "Python Basic or JavaScript Basic",
      lessons: [
        {
          slug: "rules-or-examples",
          title: "Rules or examples",
          summary: "When to write the rule, and when to let it be found",
          minutes: 3,
          blocks: [
            {
              kind: "read",
              title: "Nobody writes this rule",
              body: "Some jobs have a rule you can write down, like a discount above 50. Others don't. Ask an agent why a house costs $620,000 and they'll say they've seen a lot of houses. The machine learning you'll build works like that: give it examples with the answers, and it looks for the rule by itself. What it ends up with is called a model.",
              figure: "examples",
            },
            {
              kind: "write",
              title: "You be the machine",
              prompt:
                "A house with 1 room sold for 150 thousand dollars, one with 2 rooms for 300 and one with 3 rooms for 450. Find the rule yourself this time, and write the inside of `guess` so it works for any number of rooms",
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
                  when: "it's one of the houses you saw",
                  after: "}\n\nconsole.log(guess(2))",
                  expected: "300",
                },
              ],
              hints: [
                "Look at how the price changes when there's one more room",
                "Every room adds the same amount. You can get from 1, 2 and 3 to the prices with one calculation",
                "Give back rooms times what one room is worth",
              ],
            },
            {
              kind: "sort",
              title: "Which one needs examples",
              question: "How would you get a computer to do each of these?",
              groups: ["Write the rule", "Show examples"],
              items: [
                {
                  text: "A till adds 11% tax to everything except rice and vegetables",
                  group: 0,
                  why: "The exceptions make it longer, but every step is written down and always gives the same price",
                },
                {
                  text: "The post office reads house numbers that people wrote on envelopes by hand",
                  group: 1,
                  why: "You read a 7 without thinking, but nobody can list every way people write one",
                },
                {
                  text: "A mail app spots messages that try to trick people",
                  group: 1,
                  why: "Tricks keep changing, so a list of bad words is always behind. Messages people marked before show what tricks look like",
                },
                {
                  text: "A calendar has to know if February 2100 gets 29 days",
                  group: 0,
                  why: "It sounds like a guess about the future, but the same few steps work for any year",
                },
                {
                  text: "A shop works out how many umbrellas it will sell next week",
                  group: 1,
                  why: "It ends in one number, like the tax, but nobody knows the exact steps. Past weeks and what they sold show the way",
                },
              ],
              hint: "Ask this about each one: could you write down every step, so a stranger gets it right each time?",
            },
            {
              kind: "quiz",
              title: "Fake reviews",
              question:
                "A shop wants a computer to learn which reviews are fake. It has 5,000 reviews, and nobody ever checked which ones were fake. What does it need first?",
              options: [
                "Someone who marks which ones are fake",
                "A faster computer",
                "A lot more reviews like these",
              ],
              answer: 0,
              why: "Without the answers they're not examples yet. More reviews without answers have the same problem",
            },
          ],
        },
        {
          slug: "features-and-labels",
          title: "Features and labels",
          summary: "Turn a house into numbers",
          minutes: 4,
          blocks: [
            {
              kind: "read",
              title: "A house as a row",
              body: "A model can't look at a house. It only gets numbers. What you know about it, like the rooms, is a feature. What you want to find out, the price, is the label. One house is one row: a small {{list|array}} with the features first and the label last. Prices here are in thousands of dollars, so 620 is $620,000.",
              code: {
                lang: "js",
                src: "const house = [3, 620]\nconsole.log(house[0]) // 3 rooms\nconsole.log(house[1]) // price 620\n\nconst houses = [[1, 220], [2, 380]]\nconsole.log(houses[1]) // [2,380]",
              },
            },
            {
              kind: "sort",
              title: "Same number, another job",
              question:
                "Every app here has to guess something. What is each of these to its app?",
              groups: ["Feature", "Label"],
              items: [
                {
                  text: "The price of a house, for a site that suggests a price to sellers",
                  group: 1,
                  why: "The site doesn't know the price yet. Finding it is the whole job",
                },
                {
                  text: "The price of a house, for a bank that guesses if you'll pay back the loan",
                  group: 0,
                  why: "The bank already knows the price. It wants to find out if the money comes back",
                },
                {
                  text: "How warm it is today, for a shop that guesses tomorrow's ice cream sales",
                  group: 0,
                  why: "The shop can read it off a thermometer before it guesses. The sales are what's missing",
                },
                {
                  text: "How warm it gets tomorrow, for a weather app",
                  group: 1,
                  why: "Nobody can measure tomorrow yet, so that's what the app has to find",
                },
                {
                  text: "How many rooms a house has, for an app that works it out from the size",
                  group: 1,
                  why: "You often know the rooms, but this app only gets the size. The rooms are what it has to find",
                },
                {
                  text: "How many words an essay has, for an app that grades essays",
                  group: 0,
                  why: "The app can count them as soon as an essay comes in",
                },
              ],
              hint: "Ask this about each one: does the app already know it when it has to guess?",
            },
            {
              kind: "write",
              title: "Only the labels",
              prompt:
                "Print the label of every house, each on its own line, however many houses there are",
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
                "Which of the two numbers is what you want to find out?",
                "Go over the houses with a loop. The one you're holding is a small {{list|array}} of its own",
                "Inside the loop, print slot 1 of the house",
              ],
            },
            {
              kind: "write",
              title: "A word isn't a number",
              prompt:
                "The agent writes yes or no for a garden, but a model needs numbers. Print the row for this house: the rooms, then 1 with a garden or 0 without, then the price",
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
                "The number in the middle depends on the word, so something has to decide",
                "Start with 0, and change it to 1 only when the word is yes. A house without a garden keeps the 0",
                '{{Start a variable at 0, and use an if with garden == "yes"|Use let for the number and an if with garden === "yes"}}. Then print {{a list|an array}} with the three values',
              ],
            },
            {
              kind: "quiz",
              title: "Late food",
              question:
                "A food app wants to tell people how many minutes their order will take. It learns from old orders. Which of these is the label?",
              options: [
                "How far away the kitchen is",
                "How many orders came in before it",
                "How many minutes each old order took",
              ],
              answer: 2,
              why: "The label is what you want to find out. The other two you already know when the order comes in, so they're features",
            },
          ],
        },
        {
          slug: "draw-a-line",
          title: "Draw a line",
          summary: "A model is a guess with a knob",
          minutes: 4,
          blocks: [
            {
              kind: "read",
              title: "One knob",
              body: "The simplest model has one knob: what a room is worth. To guess a price, it multiplies the rooms by the knob. Put all its guesses on a chart and they make a straight line, and turning the knob tilts that line. Learning is finding the place where the line fits the houses best.",
              figure: "one-knob",
            },
            {
              kind: "write",
              title: "Make a guess",
              prompt:
                "The knob is `perRoom`. Write the inside of `guess`, so it gives back the price for a number of rooms. The chart shows the houses, and your line once you press Run",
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
                "The guess depends on two things: the rooms, and where the knob is",
                "Use the name of the knob, not the number in it, so the guess changes when someone turns it",
                "Give back rooms times perRoom",
              ],
            },
            {
              kind: "write",
              title: "Turn the knob",
              prompt:
                "Your line was too low. Make `perRoom` yourself, with {{|const and }}a value that puts all four guesses within 30 of the real price. Try a few and watch the line",
              lang: "js",
              before: list("houses", HOUSES),
              solution: "const perRoom = 200",
              expected: "4 of 4 guesses are within 30",
              sim: 'let close = 0\nfor (const house of houses) {\n  const miss = house[0] * perRoom - house[1]\n  if (miss <= 30 && miss >= -30) close++\n}\nconsole.log(close + " of 4 guesses are within 30")',
              visual: { ...ROOMS_CHART, line: "x * perRoom", score: "off" },
              hints: [
                "150 was too low. Try something higher and see if the dotted lines get shorter",
                "Divide a price by its rooms to see what a room is worth in that house. The four houses don't agree, so look for something in the middle",
                "It's between 197 and 205",
              ],
            },
            {
              kind: "quiz",
              title: "Twice as much",
              question:
                "You turn this knob from 150 to 300. What happens to the line?",
              options: [
                "The whole line moves up by 150",
                "Only the guess for 1 room changes",
                "It gets twice as steep, and still starts at 0",
              ],
              answer: 2,
              why: "Every guess doubles, and twice 0 is still 0. This model can only tilt its line, not lift it",
            },
          ],
        },
        {
          slug: "how-wrong",
          title: "How wrong",
          summary: "One number for all the mistakes",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "A square for every miss",
              body: "To find the best knob, a computer needs one number for how wrong a line is. Take every miss, the guess minus the real price, and multiply it by itself. Minus times minus is plus, so too low counts like too high, and one miss of 40 counts more than four of 10. The average of them all is our loss. Lower is better.",
              figure: "squares",
            },
            {
              kind: "write",
              title: "One miss",
              prompt:
                "Work out the miss for this house, guess minus real price, and print it multiplied by itself",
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
                "You need the guess first. How does the model make one?",
                "The guess is the rooms times the knob, and the rooms are in slot 0. Take slot 1 away from it",
                "Keep the miss in a {{variable|const}}, then print miss times miss",
              ],
            },
            {
              kind: "write",
              title: "All of them",
              prompt:
                "This loss is called mean squared error. Write the inside of the loop, so `{{total|sum}}` grows by each house's miss times itself. The chart then draws your function for every knob from 100 to 300",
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
                "It's the step you just did, once per house, and added up instead of printed",
                "Make the miss for the house you're holding, then put {{total|sum}} plus something back into {{total|sum}}",
                "First a {{variable|const}} miss with house[0], perRoom and house[1]. Then {{total becomes total|sum becomes sum}} plus miss times miss",
              ],
            },
            {
              kind: "write",
              title: "Pick the better knob",
              prompt:
                "Two people each have a favorite knob. Print the one with the lower loss",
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
                "You already have a function that says how wrong a knob is",
                "Call loss for both and compare what comes back. Print the knob, not the loss",
                "An if that checks loss(ana) < loss(budi) prints ana, and else prints budi",
              ],
            },
            {
              kind: "quiz",
              title: "The same total",
              question:
                "Model A misses four houses by 10 each. Model B gets three exactly right and misses one by 40. Which one has the lower loss?",
              options: [
                "A, because one big miss costs more",
                "B, because three are perfect",
                "Neither, both are off by 40 in total",
              ],
              answer: 0,
              why: "A has 100 four times, so 100 on average. B has one 1,600 and three zeros, so 400 on average",
            },
          ],
        },
        {
          slug: "which-way-is-down",
          title: "Which way is down",
          summary: "Find a better knob without seeing the best one",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "A hill in the fog",
              body: "One knob you could just try everywhere. With thousands of knobs, you can't. So think of the loss as a hill in thick fog. Where you stand is the knob, how high you are is the loss, and you want the valley. You can't see it, but your feet feel which way goes down. Step that way, and feel again.",
              figure: "fog",
            },
            {
              kind: "write",
              title: "Feel the ground",
              prompt:
                "You stand at `perRoom`. Print `turn up` if the loss is lower 1 turn up from there. If not, print `turn down`",
              lang: "js",
              fold: LOSS,
              before: `${LOSS}\n\nconst perRoom = 150`,
              solution:
                'if (loss(perRoom + 1) < loss(perRoom)) {\n  console.log("turn up")\n} else {\n  console.log("turn down")\n}',
              expected: "turn up",
              cases: [
                {
                  when: "you stand at 250",
                  before: `${LOSS}\n\nconst perRoom = 250`,
                  expected: "turn down",
                },
                {
                  when: "you stand at 199",
                  before: `${LOSS}\n\nconst perRoom = 199`,
                  expected: "turn up",
                },
              ],
              visual: { ...HILL, walk: "[[perRoom, loss(perRoom)]]" },
              hints: [
                "Feel means: work out the loss in two places and compare",
                "One place is where you stand, the other is a knob 1 higher. You don't need to know where the valley is",
                "Compare loss(perRoom + 1) with loss(perRoom) in an if, and print a word in each half",
              ],
            },
            {
              kind: "read",
              title: "How steep is it",
              body: "Now measure it. Stand at 190 and look at the loss 1 higher and 1 lower. Those spots are 2 apart, so half the difference between the two losses is the slope: how steep the hill is right where you stand. Below zero, the loss falls when you turn the knob up. Above zero, it rises. Near the valley it gets close to 0.",
              code: {
                lang: "js",
                src: "console.log(loss(191)) // 932.5\nconsole.log(loss(189)) // 1232.5\nconsole.log((932.5 - 1232.5) / 2) // -150",
              },
            },
            {
              kind: "write",
              title: "The slope anywhere",
              prompt:
                "Write the inside of `slope`, so it gives back the slope at any knob",
              lang: "js",
              fold: LOSS,
              before: `${LOSS}\n\nfunction slope(perRoom) {`,
              after: "}\n\nconsole.log(Math.round(slope(190)))",
              solution:
                "  const above = loss(perRoom + 1)\n  const below = loss(perRoom - 1)\n  return (above - below) / 2",
              expected: "-150",
              cases: [
                {
                  when: "you stand at 220",
                  after: "}\n\nconsole.log(Math.round(slope(220)))",
                  expected: "300",
                },
                {
                  when: "you stand at 200",
                  after: "}\n\nconsole.log(Math.round(slope(200)))",
                  expected: "0",
                },
              ],
              hints: [
                "It's the calculation from the reading step, but for whatever knob comes in",
                "191 was the knob plus 1, and 189 was the knob minus 1",
                "Take the loss at perRoom - 1 away from the loss at perRoom + 1, halve it, and return it. The parentheses matter",
              ],
            },
            {
              kind: "write",
              title: "Take a step",
              prompt:
                "Move `perRoom` downhill, by a hundredth of the slope. At 100 the slope is -1500, and the knob should go up by 15. At 300 it's 1500, and the knob should go down by 15",
              lang: "js",
              fold: SEEN,
              before: `${SEEN}\n\nlet perRoom = 100`,
              after: "\nconsole.log(perRoom)",
              solution: "perRoom = perRoom - slope(perRoom) * 0.01",
              expected: "115",
              cases: [
                {
                  when: "you start at 300",
                  before: `${SEEN}\n\nlet perRoom = 300`,
                  expected: "285",
                },
                {
                  when: "you're in the valley already, at 200",
                  before: `${SEEN}\n\nlet perRoom = 200`,
                  expected: "200",
                },
              ],
              visual: {
                ...HILL,
                walk: "[[100, loss(100)], [perRoom, loss(perRoom)]]",
              },
              hints: [
                "At 100 the slope is -1500, and the valley is at a higher number. So the sign of the slope and the way you go are opposites",
                "Going against the slope means taking it away. Take away only a hundredth of it",
                "Put perRoom minus slope(perRoom) times 0.01 back into perRoom",
              ],
            },
            {
              kind: "quiz",
              title: "Flat ground",
              question:
                "You're walking down this hill. Now the slope is 0 and the loss is 325. What does that tell you?",
              options: [
                "Something broke, the loss should be 0 too",
                "This is the best this model can do",
                "The next step will be a big one",
              ],
              answer: 1,
              why: "This hill has only one valley, so flat means you're at the bottom. The houses aren't on one straight line, so the best line still misses each by 10 or 20, and squares make that look big",
            },
          ],
        },
        {
          slug: "step-size",
          title: "The step size",
          summary: "Too big jumps over, too small never arrives",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "How far to jump",
              body: "The slope says which way. You pick how much of it to use: multiply it by a small number, the learning rate. A hundredth was one choice. Too small, and you shuffle along and barely get anywhere. Too big, and every jump over the valley lands higher than the last. This walk is called gradient descent. The gradient is every knob's slope together.",
              figure: "strides",
            },
            {
              kind: "write",
              title: "Keep walking",
              prompt:
                "The loop counts `step` from 0 to 9, so it runs 10 times. Write what happens each time: `perRoom` takes one step downhill, as big as `rate` says. `{{round|Math.round}}` makes a whole number for printing",
              lang: "js",
              fold: SEEN,
              before: walk(100, 0.04),
              after: "  path.push(Math.round(perRoom))\n}\n\nconsole.log(path)",
              solution: "  perRoom = perRoom - rate * slope(perRoom)",
              expected: "[100,160,184,194,197,199,200,200,200,200,200]",
              cases: [
                {
                  when: "the rate is 0.02",
                  before: walk(100, 0.02),
                  expected: "[100,130,151,166,176,183,188,192,194,196,197]",
                },
                {
                  when: "you start at 300",
                  before: walk(300, 0.04),
                  expected: "[300,240,216,206,203,201,200,200,200,200,200]",
                },
              ],
              visual: { ...HILL, walk: "path.map((k) => [k, loss(k)])" },
              hints: [
                "It's the step you took before, with another number in the place of the hundredth",
                "Each time around, the slope has to be measured again, because you're standing somewhere else",
                "Put perRoom minus rate times slope(perRoom) back into perRoom",
              ],
            },
            {
              kind: "write",
              title: "Pick the rate",
              prompt:
                "These houses are bigger, so the hill is steeper. The 0.04 from before flies off here, and 0.001 is still far away after 10 steps. Make `rate` yourself, so it ends within 1 of the valley at 200",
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
                "Try something between the two and look at the dots. Are they creeping, or jumping from side to side?",
                "Creeping means the rate can be bigger, jumping further away means smaller. Try 0.005, then a few times that",
                "Anything from 0.01 to 0.025 gets there",
              ],
            },
            {
              kind: "quiz",
              title: "Strange numbers",
              question:
                "A teammate prints the knob after every step: 100, 400, -200, 1000. What should they change?",
              options: [
                "Nothing, it needs more steps",
                "Make the learning rate smaller",
                "Make the learning rate bigger",
              ],
              answer: 1,
              why: "Every jump lands on the other side of the valley, and further away than before. More steps only make it worse",
            },
          ],
        },
        {
          slug: "same-scale",
          title: "Same scale",
          summary: "Why big numbers throw the walk off",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "A touchy tap",
              body: "Swap rooms for square meters, and a walk that worked blows up. One turn of the knob now moves a guess by up to 200, not 4, like a shower tap that jumps from ice to boiling. A tiny rate would help here, but not with two knobs on different scales. A simple fix is scaling: divide every size by the biggest one.",
              code: {
                lang: "js",
                src: "// square meters, biggest is 200\nconsole.log(50 / 200) // 0.25\nconsole.log(200 / 200) // 1",
              },
            },
            {
              kind: "write",
              title: "Find the biggest",
              prompt:
                "Go over the sizes, so `biggest` holds the biggest one when it prints",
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
                "Go past the houses one by one and remember the biggest you've seen so far",
                "Only change biggest when the size you're holding beats it",
                "A loop over sizes, with an if inside: when size > biggest, put size into biggest",
              ],
            },
            {
              kind: "write",
              title: "Shrink it and walk",
              prompt:
                "Fill `rows` with every house, its size divided by `biggest` and its price as it was. The rest of the code then takes 20 steps. With numbers this small it can use a much bigger rate, 0.5",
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
                "Every house becomes a new row with the same shape: a size and a price",
                "Loop over houses and {{append one small list|push one small array}} each time. Only its first number changes",
                "Inside the loop, {{append a list|push an array}} with house[0] / biggest and house[1]",
              ],
            },
            {
              kind: "write",
              title: "A new house",
              prompt:
                "The knob ended at 800: what it guesses for a house of the biggest size. It learned from sizes divided by 200. Write the inside of `guess`, so it works for a size in square meters",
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
                "120 times 800 is 96,000. That's a lot for a house, so something is missing",
                "The knob was learned on sizes divided by 200. A new house needs the same change",
                "Divide size by biggest first, then multiply by perSize",
              ],
            },
            {
              kind: "quiz",
              title: "Bigger than all of them",
              question:
                "The model learned with sizes divided by 200. Now someone asks about 250 square meters. What do you put in?",
              options: [
                "1, so divide by 250 this time",
                "1.25, still divided by 200",
                "1, because that's the highest it knows",
              ],
              answer: 1,
              why: "The knob belongs to sizes divided by 200, so that never changes. But no house in the data was this big, so trust the guess less",
            },
          ],
        },
        {
          slug: "two-knobs",
          title: "Two knobs",
          summary: "Lift the line, tilt it, and let it find both",
          minutes: 7,
          blocks: [
            {
              kind: "read",
              title: "Land isn't free",
              body: "One knob can only tilt a line that starts at 0. Across town the land alone costs money, so the line has to start higher. That takes a second knob: `start` lifts the whole line, and `perSize` tilts it. Both take their steps with one learning rate, so their slopes can't differ too much. That's why the sizes had to shrink.",
              code: {
                lang: "js",
                src: "const start = 100\nconst perSize = 800\n\n// a size of 0.5, already shrunk\nconsole.log(start + 0.5 * perSize) // 500",
              },
            },
            {
              kind: "write",
              title: "A guess with two knobs",
              prompt:
                "Write the inside of `guess` for a size in square meters. The knobs were learned with sizes divided by 200",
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
                "The land costs the same for every house. Only the rest depends on the size",
                "Shrink the size like in the lesson before, multiply it by one knob, and add the other",
                "Give back start plus size / 200 times perSize",
              ],
            },
            {
              kind: "write",
              title: "One knob at a time",
              prompt:
                "Print the slope for `start`: how the loss changes when only `start` moves and `perSize` stays where it is",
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
                  when: "start is right and perSize is at 700",
                  before: `${list("rows", shrunk(TOWN))}\n\n${LOSS_TWO}\n\nconst start = 100\nconst perSize = 700`,
                  expected: "-125",
                },
              ],
              hints: [
                "It's the same slope as before. Look at the loss 1 higher and 1 lower, but for which of the two knobs?",
                "loss takes both knobs now. Change the first one and pass the second one along as it is",
                "Half of loss(start + 1, perSize) minus loss(start - 1, perSize). The parentheses matter",
              ],
            },
            {
              kind: "write",
              title: "Both at once",
              prompt:
                "Each round, `a` is the slope for `start` and `b` is the slope for `perSize`. Both were measured before anything moves. Now move both knobs one step downhill, with the same `rate`",
              lang: "js",
              before: `${list("rows", shrunk(TOWN))}\n\n${LOSS_TWO}\n\n${START_SLOPE}\n\n${SIZE_SLOPE}\n\nconst rate = 0.5\nlet start = 0\nlet perSize = 0\n\n${WALK_TWO(200)}`,
              after: ROUND_TWO,
              solution:
                "  start = start - rate * a\n  perSize = perSize - rate * b",
              expected: "100 800",
              cases: [
                {
                  when: "it only takes 1 step",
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
                "Two knobs, so two lines, and each looks like the step you already know",
                "Every knob goes against its own slope. The slopes are worked out already, so use a and b",
                "start becomes start minus rate times a. Do the same for perSize with b",
              ],
            },
            {
              kind: "read",
              title: "{{The same with a library|The same in Python}}",
              body: "{{You'd rarely write this loop yourself at work. With scikit-learn,|Most people do this in Python.}} `fit` finds both knobs: `intercept_` is start, and `coef_` holds perSize. It doesn't walk, because for a straight line the best knobs can be calculated directly. Bigger models, like the ones behind chatbots, can't do that. They walk downhill too, with far more knobs, called weights, and a faster way to get the slopes.",
              code: {
                lang: "python",
                src: "from sklearn.linear_model import LinearRegression\n\n# one small list of features per house\nsizes = [[0.25], [0.5], [0.75], [1]]\nprices = [310, 490, 690, 910]\n\nmodel = LinearRegression()\nmodel.fit(sizes, prices)\n\nprint(round(model.intercept_)) # 100\nprint(round(model.coef_[0])) # 800",
              },
            },
            {
              kind: "quiz",
              title: "A bigger house",
              question:
                "This model has start 100 and perSize 800, with sizes divided by 200. How much does it add to the price for 50 extra square meters?",
              options: ["200", "300", "800"],
              answer: 0,
              why: "50 divided by 200 is 0.25, and 0.25 times 800 is 200. The start is already in the price, so it isn't added again",
            },
          ],
        },
        {
          slug: "keep-some-back",
          title: "Keep some back",
          summary: "Test on houses it never saw",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Hide a few houses",
              body: "A student who learned the practice answers by heart gets them all right, and then fails the exam. A model can do that too. So hide a few houses before it learns. The ones it learns from are the training set, the hidden ones are the test set. Shuffle first, or the hidden ones could all be big. Here, that's done.",
              figure: "covers",
            },
            {
              kind: "write",
              title: "Split them",
              prompt:
                "Put the first 6 houses in `train` and all the others in `test`. While you go, `{{len(train)|train.length}}` tells you how full it is",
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
                "Go over the houses once. For each one, decide where it goes",
                "How many are in train already? That number tells you if there's still room",
                "In the loop: if {{len(train)|train.length}} is under 6, {{append|push}} the house to train, else {{append|push}} it to test",
              ],
            },
            {
              kind: "write",
              title: "The lazy guess",
              prompt:
                "A model should at least beat a baseline: someone who says the same price for every house, the average. Write the inside of `averageOf`, so it gives back the average price of any set of houses",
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
                "An average is the total divided by how many there are",
                "Add up the prices with a loop, like the {{daily steps you added up in Python|cart in JavaScript}} Basic. The price is in slot 1 of each row",
                "Start {{a total|a sum}} at 0, add row[1] in the loop, and after it return {{total / len(rows)|sum / rows.length}}",
              ],
            },
            {
              kind: "write",
              title: "The real test",
              prompt:
                "Now compare both on the test houses. For each one, add the miss of `guess` times itself to `modelSum`, and the miss of `average` times itself to `lazySum`. Two houses is very few, a real test has more",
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
                "It's the loss again, twice. The only difference is where the guess comes from",
                "The model's guess is guess(house[0]). The lazy guess is always average. The real price is house[1]",
                "Make one miss for each, multiply it by itself, and add it to modelSum or to lazySum",
              ],
            },
            {
              kind: "quiz",
              title: "Too good to be true",
              question:
                "Another model has a loss of 12 on its training houses and 40,000 on the test houses. The lazy guess gets 32,500 on the test. What happened?",
              options: [
                "It's a good model, 12 is almost perfect",
                "The test houses are strange, so pick other ones",
                "It only got good at the houses it had seen",
              ],
              answer: 2,
              why: "On houses it never saw, it does worse than always saying the average. Picking an easier test only hides that",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "What's this house worth",
          summary: "Train a model for a house agent and test it",
          minutes: 12,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Sari sells houses",
              body: "Sari gets the same question all day: what's my house worth? She sold eight houses this year and wrote down the size and the price of each. She wants a small tool on her website that guesses a price from a size. You'll get the houses ready, train a model on six of them, and find out if it's any good.",
            },
            {
              kind: "write",
              title: "Get the houses ready",
              prompt:
                "Each house is a size and a price, in no special order. Put the first 6 in `train`, with the size divided by 200, the biggest of those six. Put the rest in `test` just as Sari wrote them",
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
                "Each house goes into one of two lists, and only in one of them its size gets smaller",
                "Look at how full train is to know where a house goes. Only the ones for train need a new row",
                "In a loop, while {{len(train)|train.length}} is under 6, {{append a list|push an array}} with house[0] / 200 and house[1] to train. Else {{append|push}} the house to test",
              ],
            },
            {
              kind: "write",
              title: "Score a line",
              prompt:
                "Write the inside of `loss`, so it gives back how wrong a line is on the training houses: the average of every miss times itself",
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
                "For one house: what does the line guess, and how far is that from the real price?",
                "The guess is start plus the size times perSize. Add up every miss times itself, then divide by how many there are",
                "Start {{a total|a sum}} at 0, loop over train, add miss times miss, and return {{total / len(train)|sum / train.length}} after the loop",
              ],
            },
            {
              kind: "write",
              title: "Let it learn",
              prompt:
                "Each round, `b` is the slope for `perSize`. Work out the one for `start` yourself, then move both knobs. You also pick the learning rate. It has 500 rounds to get there",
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
                "The slope for start is half the difference between two losses: start 1 higher and start 1 lower, with perSize as it is. Then each knob goes against its own slope",
                "Huge numbers{{, or an error about them,| or NaN}} mean your rate is too big. A line that's still off after 500 rounds means it's too small",
                "Put (loss(start + 1, perSize) - loss(start - 1, perSize)) / 2 in a {{variable|const}}. Then start and perSize each lose a rate between 0.2 and 0.6 times their slope",
              ],
            },
            {
              kind: "write",
              title: "Is it any good",
              prompt:
                "Sari could also say 580 for every house, the average of the six it learned from. The test sizes are in square meters. Compare both on them, and print `model` or `average`, whichever has the lower loss",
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
                "Both make a guess for each test house. Whose misses are worse?",
                "Loop over test. Add each miss times itself to the sum it belongs to. The model learned from sizes divided by 200, so what does it need first?",
                "The model's guess is start + (row[0] / 200) * perSize, the other one is average. Take row[1] away from each. After the loop, an if compares the two sums",
              ],
            },
            {
              kind: "essay",
              title: "Explain it to Sari",
              question:
                'Sari writes: "It\'s almost exactly right on the six houses you trained it on. Put it on my website!" Tell her why those six say too little, what you look at instead, and how you know that number is good enough to bother with a model',
              points: [
                "Doing well on the houses it learned from doesn't show how it does on new ones, because its knobs were picked to fit exactly those",
                "Look at how wrong it is on houses that were kept apart and that it never learned from (the test houses)",
                "Compare that with a simple guess, like always saying the average price. The model has to be less wrong than that",
              ],
              sample:
                "The model has already seen the prices of those six, so being right about them is like passing a test with the answers in front of you. I kept two houses apart that it never learned from, and I look at how far off it is on those. Then I compare that with saying the average price for every house. If the model isn't clearly less wrong than that, you don't need it. Two houses is still few, so I'd like to test it on more before it goes live.",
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
