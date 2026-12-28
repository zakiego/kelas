import { defineLevel } from "../types"
import {
  BREAD,
  DIGIT_LINES,
  digitsFile,
  LOAVES,
  MUSHROOM_FILE,
  MUSHROOMS,
  NET,
  TOWN_FILE,
} from "./machine-learning-advanced-files"

// Every number in the text comes from running the code with NumPy 2.4, so run it again
// when you change one. The PyTorch sample was run with 2.10.

const NP = "import numpy as np\n"

const SIGMOID = `${NP}
def sigmoid(score):
    return 1 / (1 + np.exp(-score))`

const NEURON = (weights: number[], start: number) =>
  `${SIGMOID}

weights = np.array([${weights.join(", ")}])
start = ${start}

def neuron(inputs):`

// Two switches or two keys, and all four ways they can be.
const FOUR = `rows = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])`
const corners = (...on: number[]) =>
  [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ].map(([x, y], i) => [x, y, on.includes(i) ? 1 : 0] as const)
const CORNERS = {
  kind: "plot",
  x: [-0.5, 1.5],
  y: [-0.5, 1.5],
} as const

const tries = (lamp: number[]) => `${NP}
# both switches down, one up, the other up, both up
${FOUR}
lamp = np.array([${lamp.join(", ")}])

rng = np.random.default_rng(0)
tries = rng.normal(size=(2000, 3))
`

const LAYER = `${NP}
${FOUR}

def layer(X, W, starts):`

const STEPS = `def f(x):
    a = 3 * x
    b = a + 1
    return b ** 2`
const NUDGE = `def nudge(f, x):
    h = 0.001
    return (f(x + h) - f(x - h)) / (2 * h)`

const LINE = (w1: number, w2: number, real: number) =>
  `x = 2
real = ${real}
w1 = ${w1}
w2 = ${w2}
`
// The same small line of steps, to turn one of its knobs a bit.
const LOSS_AT = `def loss_at(w1, w2):
    guess = w2 * max(0, w1 * x)
    return (guess - real) ** 2`
const FORWARD = `
hidden = max(0, w1 * x)
guess = w2 * hidden
back = 2 * (guess - real)
`
const walked = (w1: number, w2: number, real: number) =>
  `${LINE(w1, w2, real)}
${LOSS_AT}
${FORWARD}`

const SMALL = (hidden: string, back: string) => `${NP}
# 3 rows and 2 hidden neurons, and 1 neuron after them
hidden = np.array(${hidden})
back = np.array(${back})
`
const TABLES = (seed: number) => `${NP}
rng = np.random.default_rng(${seed})
X = rng.normal(size=(5, 2)).round(1)
real = np.array([[1], [0], [1], [0], [1]])
W1 = rng.normal(size=(2, 3))
W2 = rng.normal(size=(3, 1))

def loss(W1, W2):
    guess = np.maximum(0, X @ W1) @ W2
    return np.sum((guess - real) ** 2)
`
const TABLES_FORWARD = `
hidden = np.maximum(0, X @ W1)
back = 2 * (hidden @ W2 - real)
`
// Turns every knob of W1 a bit, one by one.
const COMPARE = `
nudged = np.zeros((2, 3))
for i in range(2):
    for j in range(3):
        bit = np.zeros((2, 3))
        bit[i, j] = 0.001
        nudged[i, j] = (loss(W1 + bit, W2) - loss(W1 - bit, W2)) / 0.002
print(slope_W1.shape)
print(np.abs(slope_W1 - nudged).max() < 0.001)`

const BAKERY = (seed: number, rounds: number) => `${NP}from bread import X, rose

rng = np.random.default_rng(${seed})
W1 = rng.normal(size=(2, 8))
start1 = np.zeros(8)
W2 = rng.normal(size=(8, 1))
start2 = np.zeros(1)
real = rose.reshape(-1, 1)

def network(X):
    hidden = np.maximum(0, X @ W1 + start1)
    return hidden, 1 / (1 + np.exp(-(hidden @ W2 + start2)))

rate = 0.5
for _ in range(${rounds}):
    hidden, chances = network(X)
    back = (chances - real) / len(X)
    back_hidden = back @ W2.T * (hidden > 0)`

const SOFTMAX = `def softmax(scores):
    parts = np.exp(scores)
    return parts / parts.sum(axis=1, keepdims=True)`
const PICKED = {
  name: "mushrooms.py",
  src: MUSHROOM_FILE,
  folded: true as const,
}
const mushrooms = (rounds: number) => `${NP}from mushrooms import X, kind

${SOFTMAX}

W = np.zeros((2, 3))
starts = np.zeros(3)
right = np.eye(3)[kind]
for _ in range(${rounds}):
    chances = softmax(X @ W + starts)`

const RACE = `import numpy as np
from bread import X
from network import Network

def train(size):
    rng = np.random.default_rng(0)
    model = Network()
    curve = [[0, model.loss()]]
    for epoch in range(1, 13):
        order = rng.permutation(len(X))
        for at in range(0, len(X), size):`

const months = (rows: [month: number, guess: number, real: number][]) =>
  `${NP}
month = np.array([${rows.map((r) => r[0]).join(", ")}])
guess = np.array([${rows.map((r) => r[1]).join(", ")}])
real = np.array([${rows.map((r) => r[2]).join(", ")}])
`
const SPRING = months([
  [3, 1, 1],
  [3, 0, 0],
  [3, 1, 1],
  [3, 0, 0],
  [3, 1, 0],
  [4, 0, 0],
  [4, 1, 1],
  [4, 0, 0],
  [4, 1, 1],
  [5, 1, 0],
  [5, 0, 0],
  [5, 1, 1],
  [5, 1, 0],
  [5, 0, 1],
])

const DIGITS = {
  name: "digits.py",
  src: digitsFile(DIGIT_LINES),
  folded: true as const,
}
const TOOLS_ONLY = `${NP}from digits import X, y

X_train, X_test = X[:300] / 16, X[300:] / 16
y_train, y_test = y[:300], y[300:]
right = np.eye(10)[y_train]

def softmax(scores):
    # Taking off the highest first changes no chance, and keeps np.exp small
    parts = np.exp(scores - scores.max(axis=1, keepdims=True))
    return parts / parts.sum(axis=1, keepdims=True)`
const RANDOM_START = (seed: number, size: number) =>
  `rng = np.random.default_rng(${seed})
W1 = rng.normal(0, ${size}, (64, 16))
W2 = rng.normal(0, ${size}, (16, 10))
start1 = np.zeros(16)
start2 = np.zeros(10)`
const READER = `${TOOLS_ONLY}

def network(X):
    hidden = np.maximum(0, X @ W1 + start1)
    return hidden, softmax(hidden @ W2 + start2)`
const READER_STEP = `${READER}

def step(picked):
    global W1, W2, start1, start2
    hidden, chances = network(X_train[picked])
    back = (chances - right[picked]) / len(picked)
    back_hidden = back @ W2.T * (hidden > 0)
    W2 = W2 - 0.5 * hidden.T @ back
    start2 = start2 - 0.5 * back.sum(axis=0)
    W1 = W1 - 0.5 * X_train[picked].T @ back_hidden
    start1 = start1 - 0.5 * back_hidden.sum(axis=0)

start1 = np.zeros(16)
start2 = np.zeros(10)`
const TRAINED = (seed: number) => `${READER_STEP}
rng = np.random.default_rng(${seed})
W1 = rng.normal(0, 0.1, (64, 16))
W2 = rng.normal(0, 0.1, (16, 10))
for epoch in range(20):
    order = rng.permutation(300)
    for at in range(0, 300, 20):
        step(order[at:at + 20])
`
const picture = (line: string) => ({
  dots: line.slice(1),
  real: Number(line[0]),
})

export const advanced = defineLevel({
  id: "advanced",
  goal: "build a small neural network and say what each part does",
  needs: "Machine learning Intermediate",
  lessons: [
    {
      slug: "a-neuron",
      title: "A neuron",
      summary:
        "Multiply inputs by weights, add them up, and turn the sum into an answer",
      blocks: [
        {
          kind: "read",
          title: "A neuron adds up weighted inputs",
          body: "A neuron is a small calculation that makes one number out of a few. Say it gives the chance that you go swimming. There are two inputs, with 1 for yes and 0 for no: is it sunny, and do you have a cold?\n\nEach input is multiplied by its own weight. The sun has weight 4, so it raises the score. The cold has weight -6, so it lowers the score, and by more. Everything is added up, together with a bias, called `start` in this code.\n\nThen an activation function turns the score into the answer. Here that's the sigmoid, so the spam filter from Intermediate was one neuron. In NumPy, `@` does the multiplying and adding: 1 × 4 + 1 × -6 = -2.",
          code: {
            lang: "python",
            src: `import numpy as np

# sun, and a cold
today = np.array([1, 1])
weights = np.array([4, -6])

print(1 * 4 + 1 * -6) # -2
print(today @ weights) # -2`,
          },
        },
        {
          kind: "write",
          title: "Write a whole neuron",
          prompt:
            "Write the inside of `neuron`: it gets the inputs, and returns the chance that you go swimming. The score comes from the inputs, `weights` and `start`, and the sigmoid makes it a chance",
          lang: "py",
          fold: SIGMOID,
          before: NEURON([4, -6], -1),
          after:
            "\nprint(round(neuron(np.array([1, 0])), 2))\nprint(round(neuron(np.array([1, 1])), 2))\nprint(round(neuron(np.array([0, 0])), 2))",
          solution: "    return sigmoid(inputs @ weights + start)",
          expected: "0.95\n0.05\n0.27",
          cases: [
            {
              when: "there are three inputs",
              before: NEURON([2, 1, -3], 0.5),
              after:
                "\nprint(round(neuron(np.array([1, 1, 0])), 2))\nprint(round(neuron(np.array([0, 1, 1])), 2))",
              expected: "0.97\n0.18",
            },
          ],
          hints: [
            "There are three parts, one after the other: the weighted sum, the bias, and the sigmoid",
            "One @ between inputs and weights gives the weighted sum. Add start before the sigmoid and not after it",
            "The score is inputs @ weights + start. Give that to sigmoid and return the result",
          ],
        },
        {
          kind: "quiz",
          title: "What a neuron shares with a brain cell",
          question:
            "This calculation is named after the cells in a brain. What do the two really have in common?",
          options: [
            "They work the same way, so a network that's big enough is a brain",
            "Many signals come in, and together they decide what goes out",
            "They learn the same way, by changing weights after every mistake",
          ],
          answer: 1,
          why: "The idea is from 1943. The neuron that was drawn then could only give a yes or a no, and weights that learn came later. A brain cell is alive, it works with chemistry and timing, and how brains learn isn't fully known. The neuron in your code is one line of arithmetic",
        },
        {
          kind: "write",
          title: "A safe that needs two keys",
          prompt:
            "A safe opens only when both keys are turned. Each of the four rows in `rows` says which keys are turned, with a 1 for yes, and `rows @ weights` gives a score for each row. Choose `weights` and `start`, so that the chance is over a half for the last row and for no other row",
          lang: "py",
          fold: SIGMOID,
          before: `${SIGMOID}\n\n${FOUR}\n`,
          after: "\nprint(sigmoid(rows @ weights + start) > 0.5)",
          solution: "weights = np.array([1, 1])\nstart = -1.5",
          expected: "[False False False  True]",
          visual: {
            ...CORNERS,
            axes: ["first key", "second key"],
            points: corners(3),
            kinds: ["Stays shut", "Opens"],
            side: "sigmoid(np.array([x, y]) @ weights + start)",
          },
          hints: [
            "The chance is over a half when the score is over 0. So with only one key turned, the score has to stay under 0",
            "Give both keys the same weight. The start is below zero, so low that one weight can't get the score over 0, but two can",
            "With weights of 1 and 1, one key adds 1 and two keys add 2. What has to be subtracted, so that 1 isn't enough and 2 is?",
          ],
        },
        {
          kind: "write",
          title: "Try 2,000 neurons on a lamp with two switches",
          prompt:
            "A lamp on the stairs has a switch upstairs and one downstairs. It's on when exactly one of them is up. Each of the 2,000 rows in `tries` is a neuron with random values: two weights and a start. A neuron says that the lamp is on when its score is over 0. Print how many of the four rows in `rows` the best neuron gets right",
          lang: "py",
          before: tries([0, 1, 1, 0]),
          solution: `best = 0
for a, b, start in tries:
    guess = rows @ np.array([a, b]) + start > 0
    best = max(best, np.sum(guess == lamp))
print(best)`,
          expected: "3",
          cases: [
            {
              when: "the lamp is only on when both switches are up",
              before: tries([0, 0, 0, 1]),
              expected: "4",
            },
          ],
          hints: [
            "Take one neuron at a time. Make its four guesses, count the right ones, and remember the highest count so far",
            "Every row of tries has three values: two weights and a start. The guesses are a check: is the score of the row over 0?",
            "With for a, b, start in tries, the guesses are rows @ np.array([a, b]) + start > 0. np.sum(guess == lamp) counts the right ones, and max keeps the higher of two counts",
          ],
        },
        {
          kind: "quiz",
          title: "Why no neuron gets all four rows right",
          question:
            "None of the 2,000 neurons got all four rows of the lamp right. What would help?",
          options: [
            "Trying a million neurons, because one of them has to get it right",
            "Bigger weights, so that the neuron is surer of its answer",
            "Nothing, because the border of one neuron is always one straight line",
          ],
          answer: 2,
          why: "Put the four rows on a chart, with one switch on each axis. They're the corners of a square. The two rows where the lamp is on lie in opposite corners, and so do the two where it's off. No straight line has one pair on one side and the other pair on the other side. Bigger weights only make the chance change faster near the line",
        },
        {
          kind: "quiz",
          title: "One neuron as an alarm for too cold and too hot",
          question:
            "A greenhouse needs an alarm when it's under 10 degrees, and also when it's over 30. You train one neuron, with the temperature as its only input. What do you get?",
          options: [
            "An alarm that works, because there's only one input to learn",
            "An alarm for one of the two, or for neither",
            "An alarm that works, as long as you train enough rounds",
          ],
          answer: 1,
          why: "There's one input, so there's one weight. If the weight is above 0, a higher temperature always gives a higher chance. If it's below 0, a higher temperature always gives a lower one. The alarm needs a high chance at both ends and a low one in the middle, and one neuron can't do that. It's the same problem as with the lamp",
        },
      ],
    },
    {
      slug: "layers",
      title: "Hidden layers",
      summary:
        "Connect neurons, so that together they can do more than one straight line",
      blocks: [
        {
          kind: "read",
          title: "A hidden layer gives the next neuron new inputs",
          body: "One neuron can only draw one straight border, and for the lamp with two switches that isn't enough. A hidden layer solves this. It's a few neurons next to each other that all get the same inputs. What comes out of them goes into the next neuron.\n\nSo the last neuron doesn't see the switches themselves. It sees the numbers that the hidden layer made of them. In those numbers, the four rows can lie in other places, and there one straight border can be enough.\n\nIn the drawing, the corners of the cloth are the four rows, and the rope is the border of the last neuron. Folding the cloth is the work of the hidden layer: it brings the two dark lamps together.",
          figure: "fold",
        },
        {
          kind: "write",
          title: "Write a layer of neurons",
          prompt:
            "The most common activation function in hidden layers is simpler than the sigmoid. It's called ReLU: a number under 0 becomes 0, and any other number stays the same. `np.maximum(0, scores)` does that. `W` has one column of weights for each neuron, so `X @ W` gives a row for each row of `X`, and a column for each neuron. Write the inside of `layer`: it returns the scores with `starts` added, after ReLU",
          lang: "py",
          before: LAYER,
          after: `
W = np.array([[1, 1], [1, 1]])
print(layer(rows, W, np.array([0, -1])))`,
          solution: "    return np.maximum(0, X @ W + starts)",
          expected: "[[0 0]\n [1 0]\n [1 0]\n [2 1]]",
          cases: [
            {
              when: "there are three neurons, with other weights",
              after: `
W = np.array([[2, -1, 0], [1, 3, -4]])
print(layer(rows, W, np.array([0, 1, 2])))`,
              expected: "[[0 1 2]\n [1 4 0]\n [2 0 2]\n [3 3 0]]",
            },
          ],
          hints: [
            "It's the neuron from the last lesson, with ReLU in the place of the sigmoid. @ also works with a whole table of weights",
            "Work out all the scores first, with starts added. ReLU comes last, so it goes around everything",
            "The scores are X @ W + starts. Return np.maximum with 0 and those scores",
          ],
        },
        {
          kind: "write",
          title: "Choose the weights of the last neuron",
          prompt:
            "`hidden` has what comes out of a hidden layer for the four rows of the lamp. This layer moves the rows in another way than the drawing: the two rows where the lamp is on end up in the same place, and the two where it's off lie on both sides of it.\n\nChoose `weights` and `start` for the last neuron, so that its score is over 0 only when the lamp is on. Then look at the border in the chart",
          lang: "py",
          fold: `${NP}\n${FOUR}`,
          before: `${NP}\n${FOUR}

def fold(X):
    W = np.array([[1, 1], [1, 1]])
    return np.maximum(0, X @ W + np.array([0, -1]))

hidden = fold(rows)
print(hidden)
`,
          after: "\nprint(hidden @ weights + start > 0)",
          solution: "weights = np.array([2, -4])\nstart = -1",
          expected:
            "[[0 0]\n [1 0]\n [1 0]\n [2 1]]\n[False  True  True False]",
          visual: {
            ...CORNERS,
            axes: ["switch upstairs", "switch downstairs"],
            points: corners(1, 2),
            kinds: ["Off", "On"],
            side: "0.5 + fold(np.array([x, y])) @ weights + start",
          },
          hints: [
            "The four rows are now in only three places: [0, 0], [1, 0] and [2, 1]. Only [1, 0] may get a score over 0",
            "The first weight has to bring [1, 0] over 0. For [2, 1] that weight counts twice, so the second weight has to be far enough below 0 to bring it back down",
            "Take 2 for the first weight and -1 for the start. Then the score of [2, 1] is 3 plus the second weight, and that has to end below 0",
          ],
        },
        {
          kind: "write",
          title: "Turn two layers without ReLU into one",
          prompt:
            "Here `X` goes through two layers, first with the weights in `A` and then with those in `B`. There's no activation function between them. Make one table `C` from `A` and `B`, so that `X @ C` gives the same result as the two layers together",
          lang: "py",
          before: `${NP}
X = np.array([[1, 0], [0, 1], [2, 3]])
A = np.array([[1, 2], [0, 1]])
B = np.array([[2, -1], [1, 3]])

print(X @ A @ B)
`,
          after: "\nprint(X @ C)",
          solution: "C = A @ B",
          expected:
            "[[ 4  5]\n [ 1  3]\n [11 19]]\n[[ 4  5]\n [ 1  3]\n [11 19]]",
          cases: [
            {
              when: "the tables have other sizes",
              before: `${NP}
X = np.array([[1, 2]])
A = np.array([[1, 0, 2], [3, 1, 0]])
B = np.array([[1], [2], [-1]])

print(X @ A @ B)
`,
              expected: "[[9]]\n[[9]]",
            },
          ],
          hints: [
            "The two layers are X @ A, and then the result @ B. How can you put A and B together first?",
            "With @ it doesn't matter which pair you do first, as long as the order stays the same: (X @ A) @ B is X @ (A @ B)",
            "C is what you get from A and B with one @. A has to come first, because X goes through A first",
          ],
        },
        {
          kind: "quiz",
          title: "Ten layers without an activation function",
          question:
            "You put ten layers in a row and forget the activation functions between them. What's the most this network can do?",
          options: [
            "The same as one layer, so one straight border",
            "Ten straight borders, so it can close off an area",
            "Any shape, but it learns more slowly",
          ],
          answer: 0,
          why: "Two tables in a row are the same as one table, like the `C` you made. In the same way, ten tables are the same as one. So this network takes ten times the work, and it can't do more than a single layer. It's the activation function between two layers that makes the second one useful",
        },
        {
          kind: "quiz",
          title: "A small network or a deep one",
          table: {
            caption: "The two networks compared",
            head: ["What was measured", "Network A", "Network B"],
            rows: [
              ["Number of hidden layers", "1", "12"],
              ["Right on the training set", "91%", "100%"],
              ["Right on new rows", "90%", "88%"],
              ["Time for one answer", "1 ms", "10 ms"],
            ],
          },
          question:
            "Two networks were trained for the same job. A colleague wants to use B, because a deeper network is smarter. What do you say?",
          options: [
            "Use B, because 100% shows that it understood more",
            "Use A, because it's better on new rows and faster",
            "Use B with even more layers, because 88% can still go up",
          ],
          answer: 1,
          why: "B gets every training row right but does worse on new rows, so it's overfitting. It also needs ten times as long for each answer. More layers help when there's a lot of data, and when things are made of parts, like a face in a photo. How many you need is a choice you test on new rows, like the depth of a tree",
        },
      ],
    },
    {
      slug: "slopes-multiply",
      title: "The chain rule",
      summary: "Work out how a small change at the start changes the end",
      blocks: [
        {
          kind: "read",
          title: "For steps in a row, you multiply the slopes",
          body: "A network does many steps in a row. To train it, you need to know how much the end changes when something at the start changes a little.\n\nThe cogs in the drawing show how that works. When the big cog turns once, the middle one turns 3 times. For each turn of the middle one, the small one turns 2 times. So one turn of the big cog gives 3 × 2 = 6 turns of the small one.\n\nSteps in code work the same way. The slope of a step says how many times as big a small change gets in that step. For the slope of all the steps together, you multiply the slopes of the steps. This is called the chain rule.",
          figure: "cogs",
        },
        {
          kind: "write",
          title: "Measure a slope with a tiny change",
          prompt:
            "`f` does three steps in a row. `nudge` returns the slope of a function at `x`, measured like in Basic, but with a tiny change `h` in the place of 1. Write the rest: take the difference between `f` a bit above `x` and `f` a bit below it, and divide by how far apart those two places are",
          lang: "py",
          before: `${STEPS}\n\ndef nudge(f, x):\n    h = 0.001`,
          after: "\nprint(round(nudge(f, 1), 2))\nprint(round(nudge(f, 2), 2))",
          solution: "    return (f(x + h) - f(x - h)) / (2 * h)",
          expected: "24.0\n42.0",
          cases: [
            {
              when: "it's another function",
              after:
                "\ndef g(x):\n    return 5 * x - 2\n\nprint(round(nudge(g, 1), 2))\nprint(round(nudge(g, -3), 2))",
              expected: "5.0\n5.0",
            },
          ],
          hints: [
            "You call f twice: once a bit above x, and once a bit below it",
            "The two places are x + h and x - h. How far is it from the one to the other?",
            "Subtract f(x - h) from f(x + h), and divide that by 2 * h. Both the difference and 2 * h need parentheses",
          ],
        },
        {
          kind: "read",
          title: "The slopes of the steps in a network",
          body: "You measured a slope of 24 at 1, and of 42 at 2. So the slope can depend on the number that goes in. With cogs that's different, because they always have the same factor.\n\nA network is built from only a few kinds of steps, and each kind has a rule for the slope. The code below lists four. Adding 5 has slope 1, because a change goes through as it is. Times 3 has slope 3. Squaring has slope 2 times what goes in. `max(0, x)`, so ReLU, has slope 1 above 0 and slope 0 below it.\n\nThe last line measures the slope of squaring at 4. The rule says 2 × 4 = 8, and that's what comes out.",
          code: {
            lang: "python",
            src: `# add 5            1, a change goes through as it is
# times 3          3
# squared          2 times what went in
# max(0, x)        1 above 0, and 0 below it

# squared, at 4: that should be 8
print(round((4.001 ** 2 - 3.999 ** 2) / 0.002, 2)) # 8.0`,
          },
        },
        {
          kind: "write",
          title: "Multiply the slopes of three steps",
          prompt:
            "`f` does these three steps: times 3, plus 1, squared. Write the rest of `slope`: return the slope of the three steps together, for any `x`. Use the chain rule, and don't measure it. The code below yours prints your slope next to a measured one",
          lang: "py",
          fold: `${STEPS}\n\n${NUDGE}`,
          before: `${STEPS}\n\n${NUDGE}\n\ndef slope(x):\n    a = 3 * x\n    b = a + 1`,
          after:
            "\nprint(slope(1), round(nudge(f, 1), 2))\nprint(slope(2), round(nudge(f, 2), 2))",
          solution: "    return 3 * 1 * 2 * b",
          needs: {
            match: /^(?![\s\S]*nudge)/,
            say: "nudge is only there to check your answer. Multiply the slopes of the three steps yourself",
          },
          expected: "24 24.0\n42 42.0",
          cases: [
            {
              when: "x is below zero",
              after: "\nprint(slope(-1), round(nudge(f, -1), 2))",
              expected: "-12 -12.0",
            },
          ],
          hints: [
            "There are three steps, so there are three slopes to multiply. The rule for each kind of step is in the text before this",
            "Times 3 has slope 3, and plus 1 has slope 1. For squaring you need the number that goes into that step. Which variable is that?",
            "What goes into the squaring is b, so its slope is 2 * b. Multiply that by the other two slopes",
          ],
        },
        {
          kind: "quiz",
          title: "A neuron with a score below 0",
          question:
            "A neuron gets a score of -2, so ReLU makes it 0. Now one of its weights changes a tiny bit. What happens to the loss at the end of the network?",
          options: [
            "It goes up a bit, because every change has some effect",
            "It changes twice as fast, because the score was -2",
            "Nothing, because the slope of ReLU is 0 there",
          ],
          answer: 2,
          why: "The score becomes something like -1.99, and ReLU still makes it 0. With the chain rule, one slope of 0 makes the whole product 0. So on this row, the weight doesn't learn. On another row the score can be above 0, and there it does. A neuron with a score below 0 on every row stops learning, and that's called a dead neuron",
        },
        {
          kind: "quiz",
          title: "Ten sigmoids in a row",
          question:
            "The slope of the sigmoid is 0.25 at most, in the middle of the curve. A network has ten layers, and each one ends with a sigmoid. The last layer learns well, but the first one hardly changes. What do you try?",
          options: [
            "Ten more layers, to help the first one",
            "An activation function with a slope of 1 for every score above 0",
            "A learning rate that's a million times as big, for all layers",
          ],
          answer: 1,
          why: "On the way back to the first layer, you multiply by 0.25 or less for each of the ten sigmoids. That's about one in a million, so almost nothing is left. A learning rate that's a million times as big would be far too big for the last layer, where the slopes are normal. This is called the vanishing gradient problem, and it's a big reason why ReLU replaced the sigmoid inside networks",
        },
        {
          kind: "write",
          title: "Add up the slopes when x is used twice",
          prompt:
            "In `g`, `x` is used twice: in `a = 2 * x` and in `b = 3 * x + 1`. The result is `a * b`. When `a` changes a little, the result changes `b` times as much. When `b` changes a little, it changes `a` times as much. So a change of `x` gets to the result in two ways.\n\nWrite the rest of `slope`: work out the slope along each way, and return the sum of the two",
          lang: "py",
          fold: NUDGE,
          before: `${NUDGE}

def g(x):
    a = 2 * x
    b = 3 * x + 1
    return a * b

def slope(x):
    a = 2 * x
    b = 3 * x + 1`,
          after:
            "\nprint(slope(1), round(nudge(g, 1), 2))\nprint(slope(2), round(nudge(g, 2), 2))",
          solution: "    return 2 * b + 3 * a",
          needs: {
            match: /^(?![\s\S]*nudge)/,
            say: "nudge is only there to check your answer. Work out both ways yourself",
          },
          expected: "14 14.0\n26 26.0",
          cases: [
            {
              when: "x is -1",
              after: "\nprint(slope(-1), round(nudge(g, -1), 2))",
              expected: "-10 -10.0",
            },
          ],
          hints: [
            "Along one way you multiply the slopes. Then you add up what the two ways give",
            "The way through a has two slopes: from x to a it's 2, and from a to the result it's b. Do the same for the way through b",
            "The way through a gives 2 * b. In b, x is multiplied by 3, and from b to the result the slope is a",
          ],
        },
      ],
    },
    {
      slug: "whose-fault",
      title: "Backpropagation",
      summary: "Go back through a network to find the slope of every weight",
      blocks: [
        {
          kind: "read",
          title: "Backpropagation finds the slope of every weight",
          body: "To train a network, you need the slope of the loss for each weight. Backpropagation finds them all, with the chain rule.\n\nFirst the network makes a guess, from start to end. That's the forward pass. Then you go back from the end, in the backward pass. You start with the slope of the loss, and at each step you multiply by the slope of that step. When you get to a weight, you have its slope, and you go on to the weights before it.\n\nIn the drawing, each robot multiplies by its knob, so by a weight. The guess is 3 and it should be 5, so the note starts at 2 × -2 = -4. A weight's slope is the note times what went into that robot.",
          figure: "blame",
        },
        {
          kind: "write",
          title: "Work out the forward pass",
          prompt:
            "This is the smallest network with a hidden neuron. `x` is multiplied by `w1` and goes through ReLU: that's `hidden`. Then `hidden` is multiplied by `w2`: that's `guess`. Work out both, and also `loss`, the squared miss",
          lang: "py",
          before: LINE(3, 0.5, 5),
          after: "\nprint(hidden, guess, loss)",
          solution:
            "hidden = max(0, w1 * x)\nguess = w2 * hidden\nloss = (guess - real) ** 2",
          expected: "6 3.0 4.0",
          cases: [
            {
              when: "the first weight is below zero",
              before: LINE(-1, 0.5, 5),
              expected: "0 0.0 25.0",
            },
          ],
          hints: [
            "You write one line for each of the three names, and each line uses the one before it",
            "For a single number, ReLU is max(0, ...). Between those parentheses comes x times w1",
            "hidden is max(0, w1 * x) and guess is w2 * hidden. The miss is guess - real, and ** 2 squares it",
          ],
        },
        {
          kind: "write",
          title: "Find the slope for the last weight",
          prompt:
            "Now go back from the end. `back` is there already: it says how much the loss changes when the guess changes. Work out `slope_w2`: how much the loss changes when `w2` changes. The code below yours prints a measured slope too, so you can compare",
          lang: "py",
          fold: `${LINE(3, 0.5, 5)}\n${LOSS_AT}`,
          before: walked(3, 0.5, 5),
          after:
            "\nprint(back, slope_w2)\nprint(round((loss_at(w1, w2 + 0.001) - loss_at(w1, w2 - 0.001)) / 0.002, 2))",
          solution: "slope_w2 = back * hidden",
          expected: "-4.0 -24.0\n-24.0",
          cases: [
            {
              when: "the guess is too high",
              before: walked(2, 3, 5),
              expected: "14 56\n56.0",
            },
          ],
          hints: [
            "Between w2 and the guess there's only one step: guess is w2 times hidden",
            "Times 3 has slope 3. So when something is multiplied by hidden, what's the slope of that step?",
            "Multiply the slope of that step, hidden, by the slope that comes from the end",
          ],
        },
        {
          kind: "write",
          title: "Find the slope for the first weight",
          prompt:
            "`w1` is further from the end. On the way back from the guess you pass three more steps: times `w2`, the ReLU, and times `x`. Work out `slope_w1`, starting with `back`. In a multiplication, a check like `(hidden > 0)` counts as 1 when it's true, and as 0 when it isn't",
          lang: "py",
          fold: `${LINE(3, 0.5, 5)}\n${LOSS_AT}`,
          before: walked(3, 0.5, 5),
          after:
            "\nprint(slope_w1)\nprint(round((loss_at(w1 + 0.001, w2) - loss_at(w1 - 0.001, w2)) / 0.002, 2))",
          solution: "slope_w1 = back * w2 * (hidden > 0) * x",
          expected: "-4.0\n-4.0",
          cases: [
            {
              when: "the score of the hidden neuron is below 0",
              before: walked(-1, 0.5, -5),
              expected: "0.0\n0.0",
            },
            {
              when: "the guess is too high",
              before: walked(2, 3, 5),
              expected: "84\n84.0",
            },
          ],
          hints: [
            "Three more slopes have to be multiplied, and you know the rule for each of them",
            "The slope of times w2 is w2. The slope of ReLU is 1 when hidden is above 0, and 0 when it isn't. The last step multiplies w1 by x",
            "Start with back * w2 * (hidden > 0). Only the slope of the last step is missing",
          ],
        },
        {
          kind: "quiz",
          title: "What happens in the backward pass",
          question:
            'Someone says: "To train a network, you need a second network that finds the mistakes of the first one." What really happens in the backward pass?',
          options: [
            "The weights of the network itself are used again, from the end to the start",
            "A second network looks at the mistake and says which weight was wrong",
            "Every weight gets a small random change, and the changes that help are kept",
          ],
          answer: 0,
          why: "For the slope of `w1`, you multiplied by `w2`, and that's a weight of the same network. There's no second network, and nothing is random. It's the chain rule, worked out from the end to the start, so that every slope can use the ones you already have",
        },
        {
          kind: "quiz",
          title: "How much work one training step takes",
          question:
            "In the checkpoint you'll train a network with 1,210 weights and biases. To measure one slope with a tiny change, you run the network twice. How much work are all the slopes for one training step?",
          options: [
            "2,420 runs when you measure, and 1,210 with backpropagation",
            "The same in both ways, because backpropagation is only shorter to write",
            "2,420 runs when you measure, and only a few with backpropagation",
          ],
          answer: 2,
          why: "Measuring takes 2 × 1,210 = 2,420 runs. Backpropagation gets all the slopes from one forward pass and one backward pass, and that's also true for a network with a billion weights. Measuring is still useful as a check: try it on a few weights, and compare the result with your backward pass",
        },
      ],
    },
    {
      slug: "a-whole-layer",
      title: "Backpropagation with tables",
      summary: "Do the backward pass for a whole layer and many rows at once",
      blocks: [
        {
          kind: "read",
          title: "Two tables have to fit before you multiply them",
          body: "A real layer has a table of weights, and it gets many rows at once. The backward pass stays the same, but now `@` multiplies whole tables.\n\nFor `@`, the shapes have to fit. The shape (3, 2) means 3 rows and 2 columns. You can multiply (3, 2) @ (2, 1), because the two numbers in the middle are the same. The result gets the two numbers on the outside, so it's (3, 1).\n\nIn the backward pass, a table often has its rows and columns the wrong way around. `.T` turns the table on its side: every row becomes a column. In the code below, `W` is (2, 3) and `W.T` is (3, 2). The first row of `W`, 1 2 3, is now the first column.",
          code: {
            lang: "python",
            src: `import numpy as np

W = np.array([[1, 2, 3], [4, 5, 6]])
print(W.shape, W.T.shape) # (2, 3) (3, 2)
print(W.T)
# [[1 4]
#  [2 5]
#  [3 6]]`,
          },
        },
        {
          kind: "write",
          title: "Find the slopes for the last table",
          prompt:
            "With single numbers, the slope was `back * hidden`. Now there are 3 rows of data and 2 hidden neurons, so `hidden` is (3, 2) and `back` is (3, 1). Work out `slope_W2`, with one number for each weight in `W2`. That number is `back * hidden` for its neuron, added up over the 3 rows. The slopes of a table always have the same shape as the table, and `W2` is (2, 1)",
          lang: "py",
          before: SMALL("[[1, 0], [2, 1], [0, 3]]", "[[2], [-1], [1]]"),
          after: "\nprint(slope_W2.shape)\nprint(slope_W2)",
          solution: "slope_W2 = hidden.T @ back",
          expected: "(2, 1)\n[[0]\n [2]]",
          cases: [
            {
              when: "there are other numbers",
              before: SMALL("[[1, 2], [3, 4], [5, 6]]", "[[1], [0], [-2]]"),
              expected: "(2, 1)\n[[ -9]\n [-10]]",
            },
          ],
          hints: [
            "Multiplying numbers and adding up the results is what @ does. Look at the shapes to find out how to use it here",
            "hidden is (3, 2) and back is (3, 1). The two numbers in the middle have to be the same, so one table has to be turned on its side",
            "hidden.T is (2, 3). Now it fits in front of back, and the result is (2, 1)",
          ],
        },
        {
          kind: "write",
          title: "Find the slopes for the first table",
          prompt:
            "First make `back_hidden`: the slope that gets back to each hidden neuron, for each row. For that, go back through `W2`, and then multiply by the slope of ReLU. It has the same shape as `hidden`. Python works out `@` and `*` from left to right, so write the check for ReLU last. Then make `slope_W1` from `back_hidden`, the way you made the slopes for the last table. The code below yours measures all 6 slopes and compares",
          lang: "py",
          before: `${TABLES(3)}${TABLES_FORWARD}`,
          after: COMPARE,
          solution:
            "back_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = X.T @ back_hidden",
          expected: "(2, 3)\nTrue",
          cases: [
            {
              when: "there are other rows and weights",
              before: `${TABLES(8)}${TABLES_FORWARD}`,
              expected: "(2, 3)\nTrue",
            },
          ],
          hints: [
            "With single numbers it was back * w2 * (hidden > 0) * x. The steps are the same here, and the shapes tell you which table to turn",
            "back is (5, 1) and W2 is (3, 1), and back_hidden has to be (5, 3). For slope_W1, the numbers that went into W1 are X",
            "back_hidden is back @ W2.T * (hidden > 0). For slope_W1, turn X on its side and multiply it by back_hidden",
          ],
        },
        {
          kind: "write",
          title: "Train a network on 80 loaves of bread",
          prompt:
            "We made up 80 loaves of bread. A loaf rises when the dough isn't too warm, too cold, too wet or too dry, so one straight border isn't enough. The backward pass is there already: `back` starts with the chance minus the real answer, like with spam, and `back_hidden` is there too.\n\nWrite the rest of the round: move `W1`, `start1`, `W2` and `start2` one step to a lower loss, with `rate`. The slope for a bias is what gets back to it, added up over all the rows, like `back.sum(axis=0)`. At the end, the code prints which part of the loaves is right, and the loss",
          lang: "py",
          files: [{ name: "bread.py", src: BREAD, folded: true }],
          before: BAKERY(1, 400),
          after: `
chances = network(X)[1]
given = np.where(real == 1, chances, 1 - chances)
print(round(np.mean((chances > 0.5) == real), 2), round(np.mean(-np.log(given)), 2))`,
          solution: `    W2 = W2 - rate * hidden.T @ back
    start2 = start2 - rate * back.sum(axis=0)
    W1 = W1 - rate * X.T @ back_hidden
    start1 = start1 - rate * back_hidden.sum(axis=0)`,
          expected: "0.94 0.15",
          cases: [
            {
              when: "the loop runs only 20 rounds",
              before: BAKERY(1, 20),
              expected: "0.78 0.43",
            },
            {
              when: "the random weights at the start are different",
              before: BAKERY(2, 400),
              expected: "0.98 0.14",
            },
          ],
          visual: {
            kind: "plot",
            axes: ["how warm", "how wet"],
            x: [-3, 3],
            y: [-3, 3],
            points: LOAVES,
            kinds: ["Stayed flat", "Rose"],
            side: "network(np.array([[x, y]]))[1][0, 0]",
          },
          hints: [
            "You write four lines. In each one, a table or a bias moves against its own slope",
            "The slopes for a table are what went into it, turned on its side, @ what comes back. For W2 those are hidden and back, and for W1 they're X and back_hidden",
            "From W2 you subtract rate * hidden.T @ back, and from start2 you subtract rate * back.sum(axis=0). For W1 and start1 you do the same with X and back_hidden",
          ],
        },
        {
          kind: "quiz",
          title: "Choose the number of hidden neurons",
          question:
            'We trained the network for the bread with four sizes. The weights start at random, so we trained each size 20 times and took the middle result. We trained the one with 4 neurons 400 times more, and about 1 in 10 of those ended close to 74%. That\'s what you get when you say "stays flat" to every new loaf. Which size do you choose?',
          table: {
            caption: "Part of the loaves that the network gets right",
            head: ["Hidden neurons", "Training set", "New loaves"],
            rows: [
              ["1", "78%", "74%"],
              ["4", "94%", "88%"],
              ["16", "96%", "89%"],
              ["64", "98%", "89%"],
            ],
          },
          options: [
            "64, because it has the best result on the training set",
            "16, because more doesn't help with new loaves, and 4 sometimes fails",
            "1, because the simplest network is always the safest",
          ],
          answer: 1,
          why: 'With 1 neuron, the network is no better on new loaves than always saying "stays flat". 4 neurons do almost as well as 16, but with 16 the result depends less on a lucky start. 64 neurons are only better on the training set, not on new loaves, and a bigger network needs more time and memory for every answer',
        },
        {
          kind: "quiz",
          title: "All weights start at the same value",
          question:
            "Someone starts the training with all weights at 0.5 and not at random. The network has four hidden neurons. After 400 rounds, the four columns of `W1` are still exactly the same. Why?",
          options: [
            "0.5 is too big. With 0.1 the columns would have become different",
            "400 rounds are too few for four neurons",
            "They started the same, so they got the same slopes in every round",
          ],
          answer: 2,
          why: "The four neurons get the same inputs, have the same weights and get the same slopes. So they change in the same way in every round, and together they do the work of one neuron. If all weights start at 0, it's even worse: `hidden` is 0 everywhere, and the tables never change at all. That's why weights start at random. It's also why training twice gives two slightly different networks",
        },
        {
          kind: "quiz",
          title: "The loss goes down, but the slopes don't match",
          question:
            "Your network trains, and the loss goes down nicely. To check your backward pass, you measure the slopes of a few weights in `W1` with a tiny change. For one of them your backward pass says 0.031, and measuring says 0.017. What do you do?",
          options: [
            "Look for the mistake in the backward pass",
            "Nothing, because the loss goes down, so the slopes have to be right",
            "Trust the backward pass, because measuring is only an estimate",
          ],
          answer: 0,
          why: "Wrong slopes can still point more or less in the right direction. Then the network learns, only worse than it could, and you get no error. Measuring isn't exact, but with a tiny change it's only off by a very small amount. A difference between 0.031 and 0.017 is far too big for that",
        },
      ],
    },
    {
      slug: "many-choices",
      title: "Choose between more than two answers",
      summary: "Turn a score for each answer into chances with softmax",
      blocks: [
        {
          kind: "read",
          title: "Softmax turns scores into chances",
          body: "Is this mushroom a button, a parasol or a trumpet? With three possible answers, the network ends with three neurons, so you get three scores. Softmax turns them into three chances that add up to 1.\n\nIt does that in two steps. First, `np.exp` makes a number above 0 out of every score, and a higher score gives a much bigger number. Then every number is divided by the total. In the code below, the scores 2, 1 and 0 become 7.39, 2.72 and 1. The total is 11.11, so the first chance is 7.39 / 11.11 = 0.67.\n\nIn the drawing, the cake is the total. Each slice is the chance of one kind of mushroom.",
          figure: "cake",
          code: {
            lang: "python",
            src: `import numpy as np

parts = np.exp(np.array([2, 1, 0]))
print(parts.round(2)) # [7.39 2.72 1.  ]
print(round(parts.sum(), 2)) # 11.11
print(round(7.39 / 11.11, 2)) # 0.67`,
          },
        },
        {
          kind: "write",
          title: "Write the softmax function",
          prompt:
            "Write the inside of `softmax`: it gets an array with one score for each answer, and returns an array with one chance for each answer, in the same order",
          lang: "py",
          before: `${NP}\ndef softmax(scores):`,
          after:
            "\nprint(softmax(np.array([2, 1, 0])).round(2))\nprint(softmax(np.array([0, 0])).round(2))",
          solution:
            "    parts = np.exp(scores)\n    return parts / parts.sum()",
          expected: "[0.67 0.24 0.09]\n[0.5 0.5]",
          cases: [
            {
              when: "there are four scores, and all are below zero",
              after: "\nprint(softmax(np.array([-3, -1, -2, -1])).round(2))",
              expected: "[0.05 0.4  0.15 0.4 ]",
            },
          ],
          hints: [
            "There are two steps: make every score a number above 0, and then divide by the total",
            "Keep np.exp of the scores in a variable. You need it twice: for the numbers themselves, and for their total",
            "Put np.exp(scores) in parts. The total is parts.sum(), and you can divide the whole array by it at once",
          ],
        },
        {
          kind: "quiz",
          title: "Add 5 to every score",
          question:
            "The three scores were 2, 1 and 0. Now they're 7, 6 and 5. What happens to the chances that softmax gives?",
          options: [
            "Nothing, because only the differences between the scores count",
            "All three go up, because all three scores went up",
            "The first one gets closer to 1, because 7 is a high score",
          ],
          answer: 0,
          why: "When a score goes up by 5, `np.exp` of it gets about 148 times as big. That happens to all three numbers, so their total gets 148 times as big too. Each number divided by the total stays the same: the chances are still 0.67, 0.24 and 0.09. So one score on its own says nothing, you always have to compare it with the others",
        },
        {
          kind: "write",
          title: "Work out the loss with three answers",
          prompt:
            "Each row of `chances` is one mushroom, with a chance for each of the three kinds. `kind` says which kind it really is: 0, 1 or 2. Like with spam, the loss of a row is minus the log of the chance that the real answer got. `chances[np.arange(3), kind]` takes that chance out of each of the three rows. Print the mean of the losses, rounded to 2 decimals. This loss is called cross-entropy",
          lang: "py",
          before: `${NP}
chances = np.array([[0.7, 0.2, 0.1], [0.1, 0.3, 0.6], [0.05, 0.9, 0.05]])
kind = np.array([0, 1, 1])
`,
          solution:
            "given = chances[np.arange(3), kind]\nprint(round(np.mean(-np.log(given)), 2))",
          expected: "0.56",
          cases: [
            {
              when: "the model is sure and wrong about the last one",
              before: `${NP}
chances = np.array([[0.8, 0.1, 0.1], [0.2, 0.2, 0.6], [0.01, 0.98, 0.01]])
kind = np.array([0, 2, 0])
`,
              expected: "1.78",
            },
          ],
          hints: [
            "In each row, only one of the three chances matters: the one for what the mushroom really is",
            "First take those three chances out. The rest is the log loss from the spam filter",
            "Keep chances[np.arange(3), kind] in a variable. Then take -np.log of it, and print the mean, rounded",
          ],
        },
        {
          kind: "write",
          title: "Train a model to recognize three mushrooms",
          prompt:
            "`X` has the size of the cap and the stem of 36 mushrooms, in centimeters. `kind` says which of the three kinds each one is. The slopes at the scores are as short as for spam: the chance minus what it should be. `right` has what it should be, with a 1 in the column of the real kind and a 0 in the others.\n\nWork out `back` from that, divided by the number of rows. Then move `W` and `starts` one step, with a learning rate of 0.1",
          lang: "py",
          files: [PICKED],
          before: mushrooms(1000),
          after:
            "\nchances = softmax(X @ W + starts)\nprint(round(np.mean(chances.argmax(axis=1) == kind), 2))",
          solution:
            "    back = (chances - right) / len(X)\n    W = W - 0.1 * X.T @ back\n    starts = starts - 0.1 * back.sum(axis=0)",
          expected: "0.97",
          cases: [
            {
              when: "the loop runs only 10 rounds",
              before: mushrooms(10),
              expected: "0.67",
            },
            {
              when: "the loop runs only 100 rounds",
              before: mushrooms(100),
              expected: "0.89",
            },
          ],
          visual: {
            kind: "plot",
            axes: ["cap in cm", "stem in cm"],
            x: [0, 7],
            y: [0, 7],
            points: MUSHROOMS,
            kinds: ["Button", "Parasol", "Trumpet"],
            sides: "softmax(np.array([[x, y]]) @ W + starts)[0]",
          },
          hints: [
            "It's the backward pass from the last lesson, but there's only one table of weights to go back to",
            "back is (chances - right) / len(X). What went into W is X, so how do you get slopes with the shape of W?",
            "The slopes for W are X.T @ back, and for starts they're back.sum(axis=0). Subtract 0.1 times those",
          ],
        },
        {
          kind: "read",
          title: "Build a network with PyTorch",
          body: "Most people build networks with a library, like PyTorch. You write down the layers, and `loss.backward()` does the whole backward pass, with the same chain rule.\n\nIn the code below, `nn.Linear(2, 8)` is a layer with 2 inputs and 8 neurons. After it come ReLU and a layer with 3 scores. The 36 mushrooms give a table of scores with shape (36, 3). The slopes are in `grad`, and PyTorch keeps a row for each neuron, so that's (8, 2).\n\nWatch out for one thing. `nn.CrossEntropyLoss` wants the scores, because it does the softmax itself. If you do softmax before it, it happens twice. You get no error, only a network that learns worse.",
          code: {
            lang: "python",
            src: `import torch
from torch import nn

model = nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 3))
scores = model(torch.tensor(X, dtype=torch.float32))
loss = nn.CrossEntropyLoss()(scores, torch.tensor(kind))
loss.backward()

print(scores.shape) # torch.Size([36, 3])
# PyTorch keeps this table on its side: a row for each neuron
print(model[0].weight.grad.shape) # torch.Size([8, 2])`,
          },
        },
        {
          kind: "quiz",
          title: "A shoe under the mushroom camera",
          question:
            "A child puts a shoe under the camera. It's 28 wide and 10 high. The mushroom model you just trained says it's a parasol, with a chance of 1.00. Why is it so sure?",
          options: [
            "It found real signs of a parasol, because otherwise it would say 0.33 three times",
            "Softmax made a mistake, because for a shoe it should give 0 three times",
            "It can only choose one of the three, and here one score is far above the others",
          ],
          answer: 2,
          why: "The three chances always add up to 1, so the model can't say that none of the three fits. The scores also grow with the numbers that go in. 28 is far bigger than anything it learned from, so the distance between the scores gets huge, and one chance ends at almost 1. So a high chance doesn't mean the answer is right, least of all for something the model has never seen",
        },
      ],
    },
    {
      slug: "a-few-at-a-time",
      title: "Train in batches",
      summary: "See why many rough steps can get further than a few exact ones",
      blocks: [
        {
          kind: "read",
          title: "A batch is a small part of the training set",
          body: "Until now, you used all the rows to work out the slopes for one step. With a million rows, that's a lot of work for one step. But a small part of the rows often gives almost the same direction. It's like tasting soup: one spoon tells you if it needs salt, as long as you stirred it first.\n\nSo you take a few rows, work out the slopes from those, and take a step. Then you do the same with the next few. Such a group is a batch. When every row has been used once, that's one epoch. With 1,000 rows and batches of 50, one epoch is 20 steps.\n\nThe rows are shuffled first, because that's how you stir data. One batch is still a bit off.",
        },
        {
          kind: "write",
          title: "Split the rows into batches",
          prompt:
            "`order` has the numbers of 10 rows, shuffled. Print them in batches of `size` rows, each batch on its own line. It has to work for an `order` of any length, and the last batch may be smaller. `range(0, 10, 4)` goes from 0 in steps of 4 and stops before 10, so it gives 0, 4 and 8",
          lang: "py",
          before: `${NP}\nrng = np.random.default_rng(0)\norder = rng.permutation(10)\nsize = 4\n`,
          solution:
            "for at in range(0, len(order), size):\n    print(order[at:at + size])",
          expected: "[4 6 2 7]\n[3 5 9 0]\n[8 1]",
          cases: [
            {
              when: "there are 12 rows, in batches of 5",
              before: `${NP}\nrng = np.random.default_rng(1)\norder = rng.permutation(12)\nsize = 5\n`,
              expected: "[ 8 11  4  7  5]\n[ 0  1  9  2 10]\n[6 3]",
            },
          ],
          hints: [
            "You need the places in order where a batch starts. From each of those places, you take a piece",
            "range(0, len(order), size) gives those places. A piece that would go past the end just stops at the end",
            "If a batch starts at at, the piece goes from at to at + size",
          ],
        },
        {
          kind: "write",
          title: "Compare batches of 80 and of 8",
          prompt:
            "These are the 80 loaves of bread again. `model.step(picked)` gets some row numbers, like a piece of `order`, and takes one step with the slopes of only those rows. `model.loss()` gives the loss over all 80.\n\nFinish `train`: take a step with every batch, and at the end of each epoch add a pair to `curve`, the epoch and the loss. The code then trains once with all 80 at a time, and once with 8 at a time, both for 12 epochs",
          lang: "py",
          files: [
            { name: "bread.py", src: BREAD, folded: true },
            { name: "network.py", src: NET, folded: true },
          ],
          before: RACE,
          after: `    return curve

all_at_once = train(80)
eight = train(8)
print(len(eight), eight[-1][0])
print(round(all_at_once[-1][1], 2), round(eight[-1][1], 2))`,
          solution:
            "            model.step(order[at:at + size])\n        curve.append([epoch, model.loss()])",
          expected: "13 12\n0.42 0.25",
          visual: {
            kind: "plot",
            axes: ["epochs", "loss"],
            x: [0, 12],
            y: [0, 1.8],
            kinds: ["All 80 at once", "8 at a time"],
            curves: "[all_at_once, eight]",
          },
          hints: [
            "One line runs for every batch, so it goes in the inner loop. The other one runs once per epoch, so it comes after the inner loop",
            "A batch is a piece of order, like in the last exercise. How far a line is indented decides which loop it belongs to",
            "In the inner loop, give order[at:at + size] to model.step. One level back, append [epoch, model.loss()] to curve",
          ],
        },
        {
          kind: "quiz",
          title: "Why batches of 8 got a lower loss",
          question:
            "Both trainings used each of the 80 loaves 12 times. With 8 at a time the loss ends at 0.25, and with all 80 at once at 0.42. Why?",
          options: [
            "Its slopes were more exact, because 8 loaves are easier than 80",
            "It took 120 steps, and the other training only 12",
            "It learned the loaves by heart, one batch after the other",
          ],
          answer: 1,
          why: "With 80 loaves and batches of 8, one epoch has 80 / 8 = 10 steps, so 12 epochs are 120 steps. With all 80 at once, one epoch is only 1 step. The slopes from 8 loaves are rougher, and not more exact. But a step only has to go more or less in the right direction, and ten of those get further than one exact step",
        },
        {
          kind: "quiz",
          title: "The loss goes up now and then",
          question:
            "These are the losses of ten batches, one after the other. A colleague wants to stop the training, because the loss goes up again and again. What do you think is going on?",
          code: {
            lang: "text",
            src: "0.69  0.55  0.61  0.48  0.52  0.41  0.47  0.36  0.40  0.31",
          },
          options: [
            "There's a mistake in the slopes, because a loss should never go up",
            "It's overfitting, so the network is getting worse on new rows",
            "It's normal, because every batch is different and the loss does go down overall",
          ],
          answer: 2,
          why: "Each number is the loss of another batch, and some batches happen to be harder. So look at the whole row of numbers, or at the mean of the last few. Here it goes from 0.69 to 0.31. You also can't see overfitting in these numbers, because for that you need the loss on rows that the network doesn't learn from",
        },
        {
          kind: "sort",
          title: "What to do about each training",
          question:
            "Each card says how the loss of a training goes. What would you do?",
          groups: ["Smaller steps", "Stop earlier", "Keep going"],
          items: [
            {
              text: "The loss jumps to 40, then to 9,000, and then Python prints nan",
              group: 0,
              why: "Every step goes past the lowest point and ends higher on the other side, like in Basic when the learning rate was too big",
            },
            {
              text: "On new rows the loss was lowest at epoch 12, and now it's epoch 40",
              group: 1,
              why: "Since epoch 12 the network only gets better on rows it knows. The version from epoch 12 was the best one",
            },
            {
              text: "The loss goes up and down, but every epoch ends a bit lower, on new rows too",
              group: 2,
              why: "It goes up and down because the batches are different. What counts is that the result on new rows still gets better",
            },
            {
              text: "For 30 epochs the loss jumps between 0.8 and 2.1, and never gets below that",
              group: 0,
              why: "The network keeps going past the lowest point, or the batches push it around. A lower learning rate helps with both",
            },
            {
              text: "The training loss is almost 0, and the loss on new rows has been rising for a while",
              group: 1,
              why: "The network is overfitting, because it's great on the training set and worse on new rows. With more epochs, the gap gets bigger",
            },
            {
              text: "After 3 epochs, the loss still goes down fast, on the training set and on new rows",
              group: 2,
              why: "The network is still learning, and there's no gap yet between the training set and new rows",
            },
          ],
          hint: "Does the loss on new rows still go down? If it doesn't, is it jumping around, or did it slowly get worse after a good start?",
        },
        {
          kind: "quiz",
          title: "Choose a batch size",
          question:
            "Today you want to train the same network 20 times, each time with another idea, on one computer. You measured three batch sizes, and all three ended with equally good results. Which one do you choose?",
          table: {
            caption: "How long one training takes",
            head: ["Batch size", "Time"],
            rows: [
              ["1 row", "50 minutes"],
              ["64 rows", "4 minutes"],
              ["4,096 rows", "22 minutes"],
            ],
          },
          options: [
            "64 rows, because then all 20 trainings fit in an afternoon",
            "1 row, because it takes the most steps",
            "4,096 rows, because its slopes are the most exact",
          ],
          answer: 0,
          why: "20 trainings of 4 minutes take 80 minutes. With 1 row at a time, it would be 20 × 50 = 1,000 minutes, because a computer that can work on many rows at once is mostly waiting. With 4,096 rows, every step takes a lot of work, so there are few steps for the same time. The best size depends on the computer and the data, so people measure it",
        },
      ],
    },
    {
      slug: "the-world-moves",
      title: "Drift",
      summary:
        "Notice when a model gets worse, and decide when to do something",
      blocks: [
        {
          kind: "read",
          title: "Drift: the world changes and the model doesn't",
          body: "A model learns from data of the past. When the world changes after that, the model goes on as before, and its guesses get worse. That's called drift. There's no error, because the code still does what it always did.\n\nIn the drawing, a robot guesses how many ice creams a cart sells. It learned that a hot day means 8, and for months that was right. Then a second cart comes and takes half of the customers. A hot day now means 4, but the robot still says 8.\n\nSo you keep checking the guesses, also when a model has been in use for a long time. Training it again on new data helps, until the next change. The numbers in this lesson are made up.",
          figure: "carts",
        },
        {
          kind: "write",
          title: "Work out the accuracy for every month",
          prompt:
            "One accuracy for all the months together doesn't show when a model got worse. `month`, `guess` and `real` have one value for each guess that was made. For every month, print the month and which part of its guesses was right, rounded to 2 decimals. `np.unique(month)` gives each month once, from low to high",
          lang: "py",
          before: SPRING,
          solution:
            "for m in np.unique(month):\n    here = month == m\n    print(m, round(np.mean(guess[here] == real[here]), 2))",
          expected: "3 0.8\n4 1.0\n5 0.4",
          cases: [
            {
              when: "there are two other months, and they're not in order",
              before: months([
                [9, 1, 1],
                [8, 0, 0],
                [9, 0, 1],
                [8, 1, 1],
                [8, 1, 0],
                [9, 1, 1],
              ]),
              expected: "8 0.67\n9 0.67",
            },
          ],
          hints: [
            "It's accuracy again, but each time for only the rows of one month",
            "A check like month == m keeps the rows of one month. You need it for the guesses and for the real answers",
            "Loop over np.unique(month). In each round, compare guess[month == m] with real[month == m], and take the mean of that check",
          ],
        },
        {
          kind: "quiz",
          title: "When you only know the answer after a year",
          question:
            "A model guesses if a loan will be paid back, and you only find out after a year. What can you look at this week to notice drift?",
          options: [
            "Nothing, because you have to wait for the real answers",
            "The accuracy on the old test set, which you work out again",
            "What goes into the model and how often it says yes, compared with a year ago",
          ],
          answer: 2,
          why: "Say far more students ask for a loan than a year ago, or twice as many people get a yes. Then something changed. That doesn't prove the model is wrong, but you know where to look, and you don't have to wait a year for it. The old test set and the model are both still the same, so that accuracy is the same every week",
        },
        {
          kind: "write",
          title: "Measure how far the inputs moved",
          prompt:
            "The new temperatures are almost 7 degrees higher on average than the old ones. If that's a lot depends on how much the old ones went up and down. `np.std` measures that: it's about how far a value usually is from the mean, called the standard deviation. Write the inside of `moved`: it returns how much higher the mean of `new` is than the mean of `old`, counted in standard deviations of `old`",
          lang: "py",
          before: `${NP}
old = np.array([24, 27, 22, 30, 26, 25, 29, 21, 28, 28])

def moved(old, new):`,
          after:
            "\nprint(round(moved(old, np.array([33, 31, 35, 32])), 2))\nprint(round(moved(old, np.array([25, 27, 26, 28])), 2))",
          solution: "    return (np.mean(new) - np.mean(old)) / np.std(old)",
          expected: "2.39\n0.18",
          cases: [
            {
              when: "the numbers are incomes, and the new ones are lower",
              after:
                "\nincome = np.array([3000, 5000, 4000, 6000])\nprint(round(moved(income, np.array([3000, 3500])), 2))",
              expected: "-1.12",
            },
          ],
          hints: [
            "First find out how far apart the two means are. Then find out how many standard deviations fit in that",
            "The standard deviation comes from old, because the old numbers say what's normal. The difference between the means needs parentheses",
            "The difference is np.mean(new) - np.mean(old). Divide that by np.std of old",
          ],
        },
        {
          kind: "sort",
          title: "What has changed for the model",
          question:
            "There are two kinds of drift. The model gets inputs that look different from before, or the same input now has a different right answer. Which kind is each of these?",
          groups: ["Other inputs", "Other answers"],
          items: [
            {
              text: "A mushroom app was trained in Java, and now people in Norway use it",
              group: 0,
              why: "A mushroom from Java still has the same name. But now the app gets photos of mushrooms it has hardly ever seen",
            },
            {
              text: "Exactly the same warm days, but a second ice cream cart takes half the customers",
              group: 1,
              why: "The temperature that goes in is the same as before. The number of ice creams that belongs to it is lower now",
            },
            {
              text: "A clinic buys a new camera, and all its photos are a bit darker",
              group: 0,
              why: "Healthy skin is still healthy skin. But the numbers in every photo are lower than in the training set",
            },
            {
              text: 'A mail says "your invoice is attached". That was nearly always fine. Now thieves send it too',
              group: 1,
              why: "The words in the mail are exactly the same, but now it's much more likely that a thief sent it",
            },
            {
              text: "Since the factory closed, people with the same job and income pay back their loans less often",
              group: 1,
              why: "The model sees the same job and the same income as before, but now the loan is paid back less often",
            },
          ],
          hint: "Take something from before and something from now that look the same to the model. Should it still say the same about both?",
        },
        {
          kind: "quiz",
          title: "One week with a lower score",
          question:
            "Every week you check 60 guesses of a model by hand. Normally about 90% are right. The table shows the last four weeks. Training the model again takes a week of work. What do you do?",
          table: {
            caption: "Part of the 60 guesses that was right",
            head: ["Week", "Right"],
            rows: [
              ["Week 1", "92%"],
              ["Week 2", "90%"],
              ["Week 3", "85%"],
              ["Week 4", "92%"],
            ],
          },
          options: [
            "Train it again now, because 85% is clearly too low",
            "Nothing yet, because with 60 guesses, one lower week is often bad luck",
            "Stop checking, because the score went up again by itself",
          ],
          answer: 1,
          why: "5% of 60 guesses is only 3 guesses. A difference that small can easily be luck, like with the 50 coin flippers in Intermediate. So agree beforehand when you'll do something, for example after two weeks in a row under 84%, or check more than 60 guesses. If you react too soon, you work for nothing. If you wait too long, your customers notice it first",
        },
        {
          kind: "essay",
          title: "Watch the model of a bakery chain",
          question:
            "A chain of bakeries uses a model that guesses every evening how many loaves each shop will sell the next day. The owner says: \"It was right in the test, so we're done.\" Explain why that isn't enough, which two numbers you'd show on a screen in the office, and when someone has to do something.",
          points: [
            "The test only says how good it was on old days. The world changes (a new competitor, a holiday, other customers), and then it gets worse without any error",
            "One number compares the guesses with what was really sold, every day or week, and one says if what goes in or comes out looks different from the data it was trained on",
            "It's agreed on in advance when someone acts, like a miss that's too high for some days in a row, so nobody acts on one bad day. Then someone looks for the cause first and trains again if needed",
          ],
          sample:
            "The test used days that are over. If another bakery opens next door, the same Tuesday sells less, and the model doesn't know that and gives no error. So I'd show two numbers. The first is how many loaves the guess is off for each shop, because by the evening we know what was really sold. The second is how different this week's inputs are from the weeks it was trained on, like the number of customers or the weather. One bad day doesn't mean much. But if a shop is off by more than 15% for five days in a row, someone calls the shop to find out what changed. Then we train the model again with the newest weeks.",
        },
      ],
    },
    {
      slug: "who-it-fails",
      title: "Compare the mistakes for each group",
      summary:
        "Find out who a model is wrong about, and choose what fair means",
      blocks: [
        {
          kind: "read",
          title: "A model copies the unfairness in its data",
          body: "For years, a bank said no to almost everyone from the river side of town. Then it trained a model on those old decisions. The model learned who got a no, and not who would have paid back. So it goes on saying no to the river side, only faster.\n\nNobody has to write an unfair rule for that. A model looks for patterns in its examples. If the old decisions were unfair, that's one of the patterns. And because a computer gives the answer, it looks neutral.\n\nIn the drawing, two people have the same amount of money, but live on different sides of the river. The book has the old decisions. This town and all its numbers are made up.",
          figure: "books",
        },
        {
          kind: "write",
          title: "Compare the mistakes on both sides of town",
          prompt:
            "In `town.py` everyone got a loan, so we know who paid back. A real bank never finds that out about people it refuses. `side` is 0 for the hill side and 1 for the river side, and `paid` is 1 for people who paid back. The model says yes when `chance` is 0.6 or higher.\n\nFor each side, print two numbers, rounded to 2 decimals: the accuracy, and which part of the people who paid back gets a no from the model",
          lang: "py",
          files: [{ name: "town.py", src: TOWN_FILE, folded: true }],
          before: `${NP}from town import side, chance, paid

yes = chance >= 0.6
for s in [0, 1]:`,
          solution: `    here = side == s
    good = here & (paid == 1)
    print(round(np.mean(yes[here] == paid[here]), 2), round(1 - yes[good].mean(), 2))`,
          expected: "0.67 0.28\n0.66 0.5",
          cases: [
            {
              when: "the model says yes from a chance of 0.5",
              before: `${NP}from town import side, chance, paid

yes = chance >= 0.5
for s in [0, 1]:`,
              expected: "0.69 0.15\n0.68 0.33",
            },
          ],
          hints: [
            "The first number is about everyone on one side. The second is only about the people on that side who paid back",
            "Keep the check side == s in a variable. For the second number you also need paid == 1, with & between the two checks",
            "The accuracy is np.mean(yes[here] == paid[here]), with here as the check for the side. The mean of yes for the good payers is the part that gets a yes, and the rest gets a no",
          ],
        },
        {
          kind: "write",
          title: "Guess the side of town from the bus line",
          prompt:
            "The bank deletes the column with the side of town, and says that the model is fair now. But the table still has the bus line that each person takes. Lines 1 to 4 stop on the hill side, and 5 to 8 on the river side. Guess the side of each person from `bus` alone, and print how often that's right, rounded to 2 decimals. In `side`, a 1 is the river side",
          lang: "py",
          files: [{ name: "town.py", src: TOWN_FILE, folded: true }],
          before: `${NP}from town import side, bus\n`,
          after: "\nprint(bus[:5])",
          solution: "guess = bus >= 5\nprint(round(np.mean(guess == side), 2))",
          expected: "0.91\n[3 4 1 2 2]",
          cases: [
            {
              when: "there are only 300 people, from the middle of the table",
              before: `${NP}from town import side, bus

side, bus = side[900:1200], bus[900:1200]
`,
              expected: "0.93\n[1 4 2 1 4]",
            },
          ],
          hints: [
            "For which bus lines do you guess the river side?",
            "A check on bus gives True or False for each person. You can compare that with side, because True counts as 1",
            "The guess is bus >= 5. The mean of guess == side says how often it's right",
          ],
        },
        {
          kind: "quiz",
          title: "What it did to delete the column",
          question:
            "The column with the side is gone, but the bus line still gives the right side 9 out of 10 times. What did it do to delete the column?",
          options: [
            "The model can still treat the sides differently, and now that's harder to check",
            "The model is fair now, because it can't know the side for sure anymore",
            "The model is fair now, but its accuracy is lower",
          ],
          answer: 0,
          why: "A model can use the bus line in the place of the side, and nobody has to tell it to. Addresses, shops and names can give away a group in the same way. To measure how often the model is wrong about each side, you have to know who lives where. So keep the column apart, at least to check the model with",
        },
        {
          kind: "write",
          title: "Give each side its own threshold",
          prompt:
            "On the river side, fewer people were able to pay back, because a flood took their work. Now each side gets its own threshold: 0.6 for the hill side and 0.45 for the river side. So the side counts in the decision, on purpose and for everyone to see.\n\nFor each side, print three numbers, rounded to 2 decimals: which part of the people gets a yes, which part of those paid back, and which part of the people who paid back gets a no",
          lang: "py",
          files: [{ name: "town.py", src: TOWN_FILE, folded: true }],
          before: `${NP}from town import side, chance, paid

for s, cut in [(0, 0.6), (1, 0.45)]:
    here = side == s
    yes, real = chance[here] >= cut, paid[here]`,
          solution:
            "    print(round(yes.mean(), 2), round(real[yes].mean(), 2), round(1 - yes[real == 1].mean(), 2))",
          expected: "0.62 0.77 0.28\n0.58 0.65 0.25",
          cases: [
            {
              when: "both sides have the same threshold, 0.6",
              before: `${NP}from town import side, chance, paid

for s, cut in [(0, 0.6), (1, 0.6)]:
    here = side == s
    yes, real = chance[here] >= cut, paid[here]`,
              expected: "0.62 0.77 0.28\n0.34 0.74 0.5",
            },
          ],
          hints: [
            "The second number is a precision. The third is what's left when you subtract the recall from 1",
            "yes.mean() is the first number. real[yes] keeps the people who got a yes, and yes[real == 1] keeps the answers for the people who paid back",
            "Print yes.mean(), real[yes].mean() and 1 minus the mean of yes[real == 1], and round each of them",
          ],
        },
        {
          kind: "quiz",
          title: "Three meanings of fair",
          question:
            '"Fair" can mean that one of these three columns is the same for both sides. With one threshold, the second column is almost equal. With two thresholds the first and the third get closer, but the second doesn\'t stay equal. The bank wants all three to be equal. What do you tell them?',
          table: {
            caption: "Results for both sides of town",
            head: [
              "Threshold and side",
              "People who get a yes",
              "Of those, who paid back",
              "Good payers who get a no",
            ],
            rows: [
              ["One threshold, hill", "62%", "77%", "28%"],
              ["One threshold, river", "34%", "74%", "50%"],
              ["Two thresholds, hill", "62%", "77%", "28%"],
              ["Two thresholds, river", "58%", "65%", "25%"],
            ],
          },
          options: [
            "Train the model longer, because a model that's good enough can do it",
            "Try more thresholds, because there has to be a pair that does it",
            "It can't be done here, so they have to choose what fair means",
          ],
          answer: 2,
          why: "The three numbers depend on each other. When fewer people on one side pay back, at least one of the three has to be different, whatever the model or the threshold. In 2016, two papers proved almost the same thing about the two kinds of mistakes. So this isn't a bug that you can fix. People have to choose which of the three matters most, and explain why",
        },
        {
          kind: "essay",
          title: "Choose a rule for the bank",
          question:
            "The bank asks you to choose: one threshold of 0.6 for everyone, or 0.6 for the hill side and 0.45 for the river side. Use the numbers from the last exercises. Say which one you choose, what's good about it, and who it's worse for. There's no single right answer, but your reasons have to be good.",
          points: [
            "Picks one of the two and says what's equal or better with it, using the numbers (one threshold: a yes means about the same on both sides, 0.77 and 0.74. Two thresholds: good payers get a no about equally often, 0.28 and 0.25)",
            "Says honestly what gets worse with that choice and who carries it (one threshold: half of the good payers from the river side get a no. Two thresholds: more loans there aren't paid back, 0.65 against 0.77, or two people with the same chance get another answer, or a rule per group may not be allowed)",
          ],
          sample:
            "I'd use two thresholds. With one threshold, half of the people from the river side who would have paid back get a no, and on the hill side it's 28%. They get that no because of a flood, and not because of something they did. With 0.45 for the river side, it's almost equal: 25% against 28%. It does cost something. Of the people from the river side who get a yes, 65% pay back and not 74%. So the bank loses more loans, and some people end up with a debt they can't pay. Also, someone with a chance of 0.5 gets a yes on one side and a no on the other, and we have to be able to explain that. In many places a different rule for each group isn't allowed, so a lawyer has to look at it first. After that I'd tell people about the rule, set money aside for it, and look at these three numbers again every few months.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "A digit reader",
      summary: "Fix a network that gives the same answer for every picture",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Rina wants a computer to read her library cards",
          body: "Rina has thousands of library cards with numbers written by hand. She wants them in a computer, and typing them over would take months. So she scanned the cards. Each digit is a picture of 8 by 8 squares, and for each square there's a number that says how much ink is in it.\n\nA friend built a network for her, with 64 inputs, 16 hidden neurons and 10 outputs, one for each digit. But it gives the same digit for every picture.\n\nYou'll make a network that does read them. You write the forward pass, fix the friend's backward pass, and train the network. Then you find out where it goes wrong, and tell Rina which cards she can use it for.",
        },
        {
          kind: "write",
          title: "Write the forward pass",
          prompt:
            "Every picture is 64 numbers from 0 to 16, like this one. In the code they're already divided by 16, and the last 200 pictures are kept apart as the test set.\n\nWrite the inside of `network`: it gets a table with one picture per row, and returns two tables. First what comes out of the hidden neurons, with ReLU, and then the chances of the ten digits, with `softmax`. The last line prints the loss before any training. With ten equal chances it would be 2.3",
          lang: "py",
          files: [DIGITS],
          before: `${TOOLS_ONLY}

${RANDOM_START(1, 0.1)}

def network(X):`,
          after: `
hidden, chances = network(X_train)
print(hidden.shape, chances.shape)
print(round(np.mean(-np.log(chances[np.arange(300), y_train])), 2))`,
          solution:
            "    hidden = np.maximum(0, X @ W1 + start1)\n    return hidden, softmax(hidden @ W2 + start2)",
          expected: "(300, 16) (300, 10)\n2.31",
          cases: [
            {
              when: "the weights are bigger, and the biases aren't 0",
              before: `${TOOLS_ONLY}

${RANDOM_START(2, 0.5)}
start1 = rng.normal(size=16)
start2 = rng.normal(size=10)

def network(X):`,
              expected: "(300, 16) (300, 10)\n4.18",
            },
          ],
          visual: {
            kind: "pictures",
            numbers: true,
            pictures: [picture(DIGIT_LINES[12])],
          },
          hints: [
            "There are two layers, one after the other. The first one ends with ReLU, and the second one with softmax",
            "The scores of a layer are its inputs @ its weights, plus its biases. The inputs of the second layer are what comes out of the first",
            "hidden is np.maximum(0, X @ W1 + start1). Work out the second scores from hidden, W2 and start2, and return hidden together with their softmax",
          ],
        },
        {
          kind: "write",
          title: "Fix the friend's backward pass",
          prompt:
            "The comments in the code show the friend's backward pass. When you measure a few slopes with a tiny change, they don't match. Two things are missing. Write all four lines again, the way they should be: `back`, `back_hidden`, `slope_W1` and `slope_W2`. The loss is the mean over all the rows",
          lang: "py",
          files: [DIGITS],
          fold: TOOLS_ONLY,
          before: `${READER}

${RANDOM_START(1, 0.1)}
hidden, chances = network(X_train)

# The friend's walk back:
# back = chances - right
# back_hidden = back @ W2.T
# slope_W1 = X_train.T @ back_hidden
# slope_W2 = hidden.T @ back
`,
          after: `
def loss():
    return np.mean(-np.log(network(X_train)[1][np.arange(300), y_train]))

def same(table, slopes):
    for i, j in [(2, 3), (12, 7), (10, 0)]:
        table[i, j] += 0.001
        up = loss()
        table[i, j] -= 0.002
        down = loss()
        table[i, j] += 0.001
        if abs((up - down) / 0.002 - slopes[i, j]) > 0.00001:
            return False
    return True

print(slope_W1.shape, slope_W2.shape)
print(same(W1, slope_W1), same(W2, slope_W2))`,
          solution:
            "back = (chances - right) / len(X_train)\nback_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = X_train.T @ back_hidden\nslope_W2 = hidden.T @ back",
          expected: "(64, 16) (16, 10)\nTrue True",
          hints: [
            "Go through the forward pass from the end to the start. For each step, check if its slope is in the friend's lines",
            "One of the steps takes the mean over 300 rows, and another one is ReLU. Neither of them is in the friend's lines",
            "Divide back by the number of rows, and multiply back_hidden by the slope of ReLU. The other two lines are already right",
          ],
        },
        {
          kind: "write",
          title: "Train the network from a better start",
          prompt:
            "The slopes are right now, and they're used in `step(picked)`. It gets the numbers of some rows, and takes one step with only those. But the network still says 8 for every picture. The friend starts with `np.zeros((64, 16))` and `np.zeros((16, 10))`, and with only zeros the weights never change.\n\nMake a better `W1` and `W2` with `rng.normal(0, 0.1, shape)`. Then train for 20 epochs with batches of 20, and shuffle the 300 rows again in every epoch. After that, the network has to read more than 80% of the test set",
          lang: "py",
          files: [DIGITS],
          fold: READER,
          before: `${READER_STEP}
rng = np.random.default_rng(0)
`,
          after: `
guess = network(X_test)[1].argmax(axis=1)
print(np.mean(guess == y_test) > 0.8)`,
          solution: `W1 = rng.normal(0, 0.1, (64, 16))
W2 = rng.normal(0, 0.1, (16, 10))
for epoch in range(20):
    order = rng.permutation(300)
    for at in range(0, 300, 20):
        step(order[at:at + 20])`,
          expected: "True",
          visual: {
            kind: "pictures",
            pictures: DIGIT_LINES.slice(300, 312).map(picture),
            says: "[[int(c.argmax()), float(c.max())] for c in network(X_test[:12])[1]]",
          },
          hints: [
            "You need two things: weights that are different for every neuron, and a loop over epochs with a loop over batches inside it",
            "In every epoch, rng.permutation(300) gives a new order. Go through that order in pieces of 20, and give each piece to step",
            "The shapes stay (64, 16) and (16, 10). The inner loop is for at in range(0, 300, 20), and a batch is order[at:at + 20]",
          ],
        },
        {
          kind: "write",
          title: "Find the digit it reads worst",
          prompt:
            "The network reads 92% of the test set right. Rina wants to know which digit goes wrong the most. For each digit from 0 to 9, work out which part of the pictures of that digit is read right. Print the digit with the lowest part, and then that part, rounded to 2 decimals",
          lang: "py",
          files: [DIGITS],
          fold: READER,
          before: `${TRAINED(0)}
guess = network(X_test)[1].argmax(axis=1)
`,
          solution:
            "parts = [np.mean(guess[y_test == d] == d) for d in range(10)]\nworst = np.argmin(parts)\nprint(worst, round(parts[worst], 2))",
          expected: "8 0.69",
          cases: [
            {
              when: "the training started with other random weights",
              before: `${TRAINED(1)}
guess = network(X_test)[1].argmax(axis=1)
`,
              expected: "1 0.46",
            },
          ],
          hints: [
            "You compare the mistakes for each group again. This time there are ten groups, one for each digit",
            "guess[y_test == d] has the answers for all pictures of the digit d. Which part of those answers is d?",
            "Make a list of np.mean(guess[y_test == d] == d) for all ten digits. The slot that np.argmin gives is also the digit",
          ],
        },
        {
          kind: "write",
          title: "Try scans from another library",
          prompt:
            "A second library sends its scans. Their scanner puts every digit one square further to the right, and those pictures are in `X_moved`. First for `X_test` and then for `X_moved`, print two numbers, rounded to 2 decimals: which part of the pictures is read right, and how sure the network is. For that, take the highest chance in each row, and then the mean of those",
          lang: "py",
          files: [DIGITS],
          fold: READER,
          before: `${TRAINED(0)}
X_moved = np.roll(X_test.reshape(-1, 8, 8), 1, axis=2).reshape(-1, 64)
`,
          solution: `for rows in [X_test, X_moved]:
    chances = network(rows)[1]
    print(round(np.mean(chances.argmax(axis=1) == y_test), 2), round(chances.max(axis=1).mean(), 2))`,
          expected: "0.92 0.92\n0.44 0.75",
          cases: [
            {
              when: "the scanner puts every digit one square to the left",
              before: `${TRAINED(0)}
X_moved = np.roll(X_test.reshape(-1, 8, 8), -1, axis=2).reshape(-1, 64)
`,
              expected: "0.92 0.92\n0.32 0.77",
            },
          ],
          visual: {
            kind: "pictures",
            pictures: DIGIT_LINES.slice(300, 312).map((line) => ({
              dots: Array.from(
                { length: 8 },
                (_, r) => line[8 + r * 8] + line.slice(1 + r * 8, 8 + r * 8)
              ).join(""),
              real: Number(line[0]),
            })),
            says: "[[int(c.argmax()), float(c.max())] for c in network(X_moved[:12])[1]]",
          },
          hints: [
            "You ask the same two questions about two tables, so a loop saves you from writing it twice",
            "network(rows)[1] has ten chances for each row. With axis=1, argmax gives the digit with the highest chance in each row, and max gives that chance itself",
            "Loop over [X_test, X_moved]. The first number is the mean of chances.argmax(axis=1) == y_test, and the second is the mean of chances.max(axis=1)",
          ],
        },
        {
          kind: "essay",
          title: "Tell Rina which cards it can read",
          question:
            "Rina writes: \"92%! And for most cards it's over 90% sure. I'll let it read all the libraries tonight.\" Answer her with what you saw. It read only 9 of the 13 eights right. Of the moved scans it read 44% right, and there it was still 75% sure on average. Tell her when she can trust it, when she can't, and what to do with new cards.",
          points: [
            "Being sure isn't being right: softmax always shares everything over ten digits, so on scans the network never saw it can be sure and wrong (75% sure, 44% right)",
            "92% is only for cards like the ones it was trained on. Another scanner changes what goes in, so first check some cards of every new library by hand, and keep checking",
            "92% is a mean over all digits and hides where it fails: only 9 of 13 eights were right. That's a sign and no proof, because 13 is few, so check more eights before deciding",
          ],
          sample:
            "Not tonight. The 92% is only for cards from your own scanner. When every digit was one square further to the right, the network read only 44% right, and it was still 75% sure. The chances for the ten digits always add up to 100%, also when a picture looks like nothing it was trained on. So one sure answer doesn't prove anything. For every new library, read 200 cards yourself first, and compare. If the result is far below 92%, we train the network again with cards from that scanner too. In your own library you can start, but keep an eye on the eights: only 9 of 13 were right. That's too few to be certain, so let's check 100 more of them. Let someone look at every card where the network isn't sure, and also at some of the sure ones each week. If it gets less sure on average, something has changed.",
        },
      ],
    },
  ],
})
