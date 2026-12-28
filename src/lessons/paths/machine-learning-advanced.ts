import { defineLevel } from "../types"
import {
  BREAD,
  DIGIT_LINES,
  digitsFile,
  LOAVES,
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
const mushrooms = (rounds: number, rows = MUSHROOMS) => `${NP}
# cap width, stem height, and which of the three it is
table = np.array([
${rows
  .flatMap((_, i) =>
    i % 3
      ? []
      : [
          `    ${rows
            .slice(i, i + 3)
            .map((r) => `[${r.join(", ")}],`)
            .join(" ")}`,
        ]
  )
  .join("\n")}
])
X, kind = table[:, :2], table[:, 2].astype(int)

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
      summary: "Add up what counts, and bend the result",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A vote with weights",
          body: "Do you go swimming today? Sun speaks for it, and a cold speaks against it even harder. A neuron decides like that. Every input gets multiplied by its own weight, and it all gets added up, with a start on top. Then a bend, like the sigmoid. So the spam filter from Intermediate was a neuron. In NumPy, `@` multiplies and adds in one go.",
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
          title: "One whole neuron",
          prompt:
            "Write the inside of `neuron`, so it gives back the chance that you go: the inputs with their weights, the start, and then the sigmoid",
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
            "Three things happen, one after the other: a vote, a start, a bend",
            "The vote is one @ between the inputs and the weights. Add the start before the sigmoid, not after it",
            "Give back sigmoid(inputs @ weights + start)",
          ],
        },
        {
          kind: "quiz",
          title: "Like in your head",
          question:
            "It's named after the cells in a brain. What does it really have in common with one?",
          options: [
            "It works the same way, only smaller, so a big enough network is a brain",
            "Many signals go in, and together they decide what comes out",
            "It learns the way a brain does, by turning weights after every mistake",
          ],
          answer: 1,
          why: "That idea is from 1943, and that first drawn neuron only fired or didn't. Weights that learn came later. A real cell is alive, it works with chemistry and timing, and how brains learn isn't fully known. This one is a line of arithmetic",
        },
        {
          kind: "write",
          title: "Two keys for one safe",
          prompt:
            "A safe opens only when both keys are turned. Each of the four rows says which keys are, and `rows @ weights` gives a score for each row. Choose `weights` and `start`, so that the chance is over a half for the last row and for no other",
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
            "The chance is over a half when the score is over 0. So one key alone has to stay under 0",
            "Give both keys the same weight. Then the start has to be so low that one weight isn't enough, and two are",
            "With weights of 1 and 1, one key gives 1 and both give 2. So the start goes between -1 and -2",
          ],
        },
        {
          kind: "write",
          title: "The lamp on the stairs",
          prompt:
            "A lamp has a switch upstairs and one downstairs. It's on when exactly one of them is up. Each of the 2,000 rows in `tries` is a neuron with random knobs: two weights and a start. It says on when the score is over 0. Print how many of the four rows the best neuron gets right",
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
              when: "the lamp needs both switches up",
              before: tries([0, 0, 0, 1]),
              expected: "4",
            },
          ],
          hints: [
            "One neuron at a time: make its four guesses, count the right ones, and remember the highest count",
            "Unpack a row of tries into two weights and a start. The guesses are a check on rows @ weights plus start",
            "In the loop over a, b, start in tries: guess is rows @ np.array([a, b]) + start > 0. Keep the max of best and np.sum(guess == lamp)",
          ],
        },
        {
          kind: "quiz",
          title: "Never all four",
          question: "None of the 2,000 got all four right. What would help?",
          options: [
            "Trying a million of them, because one is bound to get it",
            "Bigger weights, so that it's surer of what it says",
            "Nothing, the border of one neuron is always one straight line",
          ],
          answer: 2,
          why: "The two rows where the lamp is on lie across from each other, and so do the other two. No straight line keeps those pairs apart. Bigger weights only make the change at the line sharper",
        },
        {
          kind: "quiz",
          title: "Too cold or too hot",
          question:
            "A greenhouse needs an alarm under 10 degrees and over 30. You train one neuron, and its only input is the temperature. What will you get?",
          options: [
            "An alarm that works, there's only one input to learn",
            "An alarm for one of the two, or for neither",
            "An alarm that works after enough rounds",
          ],
          answer: 1,
          why: "With one weight, warmer always pushes the chance up, or always down. It can't go down and up again. So it can catch the cold nights or the hot days. It's the lamp on the stairs, with one input",
        },
      ],
    },
    {
      slug: "layers",
      title: "Layers",
      summary: "Fold the problem first, then one cut is enough",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Fold it, then cut",
          body: "One straight cut can't split the four corners of the lamp. But fold the paper first, so that the two dark corners lie on each other, and one cut is enough. A layer does the folding. It's a few neurons next to each other that see the same inputs. Their answers go into the next neuron, and that one only has to cut.",
          figure: "fold",
        },
        {
          kind: "write",
          title: "Two neurons next to each other",
          prompt:
            "A very common bend is simpler than the sigmoid: what's under 0 becomes 0, and the rest stays. It's called ReLU, and `np.maximum(0, scores)` does it. `W` has a column of weights for each neuron, so `X @ W` gives a row for each row of `X` and a column for each neuron. Write the inside of `layer`: the scores, the starts, and then ReLU",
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
            "It's the neuron from the last lesson with another bend. The @ works for a whole table of weights too",
            "Work out all the scores first. The bend goes around everything, the starts included",
            "Give back np.maximum(0, X @ W + starts)",
          ],
        },
        {
          kind: "write",
          title: "The last cut",
          prompt:
            "This layer folds another way than the drawing: here the two lit rows land on the same spot, and the dark ones lie on both sides of it. Choose `weights` and `start` for the last neuron, so the score is over 0 only when the lamp is on. Then look at the border",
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
            "Three different spots are left: [0, 0], [1, 0] and [2, 1]. Only the middle one may get over 0",
            "The first weight lifts [1, 0] over 0. The second one has to push [2, 1] back down, and it has to win from twice the first",
            "Take 2 for the first weight and -1 for the start. Then [2, 1] is at 3 plus the second weight, so make that one -4",
          ],
        },
        {
          kind: "write",
          title: "Take out the bend",
          prompt:
            "These are two layers without a bend between them. Make one table `C`, so that `X @ C` gives the same as both layers together. Work it out from `A` and `B`",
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
            "First A and then B. Which sign puts two tables after each other?",
            "It doesn't matter if you start with X @ A or with the two tables of weights",
            "C is A @ B, and not B @ A",
          ],
        },
        {
          kind: "quiz",
          title: "Ten layers without a bend",
          question:
            "You stack ten layers and forget the bends. What's the most this network can do?",
          options: [
            "What one straight cut can do",
            "Ten straight cuts, so it can box something in",
            "Any shape, it only learns it slower",
          ],
          answer: 0,
          why: "Ten tables after each other are one table, like the C you made. So it's one layer that takes ten times the work. The bend is what makes the second layer worth having",
        },
        {
          kind: "quiz",
          title: "Which one ships",
          question:
            "Two networks for the same job. A has 1 hidden layer: 91% right on its training rows, 90% on new ones. B has 12: 100% and 88%, and each answer takes ten times as long. A colleague wants B, because deeper is smarter. What do you say?",
          options: [
            "Take B, the 100% shows it understood more",
            "Take A, it's better on new rows and costs less",
            "Take B and give it even more layers, 88% isn't the end",
          ],
          answer: 1,
          why: "B learned its rows by heart, and you'd pay for it with every answer. Depth pays off with a lot of data, and when things are made of parts, like a face in a photo. It's a choice you test on new rows, like the depth of a tree",
        },
      ],
    },
    {
      slug: "slopes-multiply",
      title: "Slopes multiply",
      summary: "How a small turn at the start moves the end",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "Three cogs in a row",
          body: "Turn the first cog once, and the second goes around 3 times. For every turn of the second, the third goes around 2 times. So one turn at the start gives 3 times 2, that's 6, at the end. Steps in code do the same with a small change: each one makes it bigger or smaller, and you multiply. That's called the chain rule.",
          figure: "cogs",
        },
        {
          kind: "write",
          title: "Turn it a little",
          prompt:
            "`f` does three steps in a row. In Basic you found a slope by turning a knob up and down. Do the same with a tiny turn `h`: take the difference between `f` a bit above `x` and a bit below it, and divide by how far apart those two are",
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
            "One run a bit to the right, one a bit to the left, and what's between them",
            "f(x + h) and f(x - h) lie two times h apart",
            "Give back (f(x + h) - f(x - h)) / (2 * h), with both pairs of parentheses",
          ],
        },
        {
          kind: "read",
          title: "Four slopes are enough",
          body: "At 1 the slope was 24 and at 2 it was 42. That's where cogs and code part ways: a cog always does the same, and the slope of a step can depend on where you are. A network is made of very few kinds of steps, and each has a slope you can look up. If you don't trust one, nudge it.",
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
          title: "Multiply the three",
          prompt:
            "The three steps of `f`: times 3, plus 1, squared. Give back the slope of all three together, for any `x`. The line under yours checks it with a nudge",
          lang: "py",
          fold: `${STEPS}\n\n${NUDGE}`,
          before: `${STEPS}\n\n${NUDGE}\n\ndef slope(x):\n    a = 3 * x\n    b = a + 1`,
          after:
            "\nprint(slope(1), round(nudge(f, 1), 2))\nprint(slope(2), round(nudge(f, 2), 2))",
          solution: "    return 3 * 1 * 2 * b",
          needs: {
            match: /^(?![\s\S]*nudge)/,
            say: "The nudge is only there to check. Multiply the slopes of the three steps",
          },
          expected: "24 24.0\n42 42.0",
          cases: [
            {
              when: "you start below zero",
              after: "\nprint(slope(-1), round(nudge(f, -1), 2))",
              expected: "-12 -12.0",
            },
          ],
          hints: [
            "Three steps, three slopes. Look each one up in the list",
            "Times 3 has slope 3, and plus 1 has slope 1. Squared has 2 times what went in, and what goes in there is b",
            "Give back 3 * 1 * 2 * b",
          ],
        },
        {
          kind: "quiz",
          title: "Asleep",
          question:
            "A neuron gets a score of -2, so ReLU makes it 0. You turn one of its weights a tiny bit. What happens to the loss at the end?",
          options: [
            "It goes up a bit, every turn has some effect",
            "It moves twice as fast, because the score was -2",
            "Nothing, its step has slope 0, and 0 times anything is 0",
          ],
          answer: 2,
          why: "The score goes to -1.99 and ReLU still says 0. On another row it can be awake, and then it learns there. A neuron that sleeps on every row never learns again, and people call it dead",
        },
        {
          kind: "quiz",
          title: "Ten sigmoids in a row",
          question:
            "The sigmoid is steepest in the middle, and there its slope is 0.25. A network has ten layers with sigmoids. The last layer learns fine and the first one hardly moves. What do you try?",
          options: [
            "Ten more layers, so the first one gets more help",
            "Another bend, one with a slope of 1 wherever it's awake",
            "A rate that's a million times higher, for all layers",
          ],
          answer: 1,
          why: "0.25 times itself ten times is about one in a million, so almost nothing arrives at the front. A huge rate would blow up the last layer, where the slopes are normal. This is a big reason why ReLU took over from the sigmoid inside networks",
        },
        {
          kind: "write",
          title: "Two roads to the end",
          prompt:
            "Here `x` goes in twice: `a = 2 * x`, `b = 3 * x + 1`, and then `a * b`. Turn `a`, and the end moves `b` times as much. Turn `b`, and it moves `a` times as much. Follow each road from `x` to the end, and add up what arrives",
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
            say: "The nudge is only there to check. Follow both roads yourself",
          },
          expected: "14 14.0\n26 26.0",
          cases: [
            {
              when: "you start at -1",
              after: "\nprint(slope(-1), round(nudge(g, -1), 2))",
              expected: "-10 -10.0",
            },
          ],
          hints: [
            "Along one road you multiply. Between roads you add",
            "The first road goes through a: times 2, and then times b. The second one goes through b",
            "Give back 2 * b + 3 * a",
          ],
        },
      ],
    },
    {
      slug: "whose-fault",
      title: "Whose fault",
      summary: "Walk back from the mistake to every knob",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Back along the line",
          body: "The guess is too low. Which knob has to turn, and how much? Start at the end, because there you know how wrong it is. Walk back, and multiply by the slope of every step you pass. What arrives at a knob is its own slope, its share of the fault. That's called backpropagation. One walk is enough for all the knobs.",
          figure: "blame",
        },
        {
          kind: "write",
          title: "Forward first",
          prompt:
            "The smallest network there is: `x` times `w1`, then ReLU, then times `w2`. Work out `hidden` and `guess`, and then `loss`, the miss times itself",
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
            "One line for each of the three names, and each one uses the one before",
            "ReLU on a single number is max(0, ...). It goes around x times w1",
            "hidden is max(0, w1 * x), guess is w2 * hidden, loss is (guess - real) ** 2",
          ],
        },
        {
          kind: "write",
          title: "The last knob",
          prompt:
            "Now walk back. `back` is the slope of the last step: how the loss moves when the guess moves. Work out `slope_w2`, how the loss moves when you turn `w2`. The next line compares it with a nudge",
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
            "There's one step between the knob and the guess: something times w2",
            "When you turn w2, the guess moves as much as the number it's multiplied with. Then comes back",
            "slope_w2 is back * hidden",
          ],
        },
        {
          kind: "write",
          title: "And on to the first",
          prompt:
            "`w1` lies further back. From `back` you pass three steps: times `w2`, the ReLU, and times `x`. Work out `slope_w1`. A check like `(hidden > 0)` counts as 1 or 0 when you multiply with it",
          lang: "py",
          fold: `${LINE(3, 0.5, 5)}\n${LOSS_AT}`,
          before: walked(3, 0.5, 5),
          after:
            "\nprint(slope_w1)\nprint(round((loss_at(w1 + 0.001, w2) - loss_at(w1 - 0.001, w2)) / 0.002, 2))",
          solution: "slope_w1 = back * w2 * (hidden > 0) * x",
          expected: "-4.0\n-4.0",
          cases: [
            {
              when: "the hidden neuron is asleep",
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
            "Three more slopes to multiply. You know all of them",
            "Times w2 has slope w2. ReLU has 1 when it's awake and 0 when it sleeps. And the knob itself is multiplied with x",
            "slope_w1 is back * w2 * (hidden > 0) * x",
          ],
        },
        {
          kind: "quiz",
          title: "What runs on the way back",
          question:
            "Someone says: to train a network you need a second one, that finds the mistakes of the first. What really happens on the way back?",
          options: [
            "The same weights get used once more, from the end to the start",
            "A second network looks at the mistake and says which knob was wrong",
            "Every knob gets a small random turn, and the turns that help are kept",
          ],
          answer: 0,
          why: "You multiplied with the w2 of the network itself. Nothing guesses and nothing is random. It's the chain rule, done in a handy order",
        },
        {
          kind: "quiz",
          title: "The price of a nudge",
          question:
            "In the checkpoint you'll train a network with 1,210 knobs. Nudging costs two runs of the network for each knob. What does one step downhill cost?",
          options: [
            "2,420 runs with nudging, and 1,210 with backpropagation",
            "The same both ways, backpropagation is only shorter to write",
            "2,420 runs with nudging, and a few with backpropagation",
          ],
          answer: 2,
          why: "One run forward and one walk back give all 1,210 slopes, and that stays true with a billion knobs. Nudging is still handy: try it on a few knobs, and you know if your walk back is right",
        },
      ],
    },
    {
      slug: "a-whole-layer",
      title: "A whole layer at once",
      summary: "The same walk back, with tables",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "Turn the table on its side",
          body: "A real layer has a table of weights and gets many rows at once. The walk back stays the same, only with `@` between tables. One rule: the two numbers in the middle must be the same. So (3, 2) @ (2, 1) works, and gives (3, 1). On the way back a table often has to turn first. `.T` does that: rows become columns.",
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
          title: "The last table",
          prompt:
            "With single numbers the slope was `back * hidden`. Now `hidden` has a row for each of 3 rows of data and a column for each of 2 neurons, and `back` has 1 column. Work out `slope_W2`. Each of its 2 numbers adds up `back * hidden` over all the rows, and the slopes of a table always have the shape of that table. `W2` is (2, 1) here",
          lang: "py",
          before: SMALL("[[1, 0], [2, 1], [0, 3]]", "[[2], [-1], [1]]"),
          after: "\nprint(slope_W2.shape)\nprint(slope_W2)",
          solution: "slope_W2 = hidden.T @ back",
          expected: "(2, 1)\n[[0]\n [2]]",
          cases: [
            {
              when: "the numbers are different",
              before: SMALL("[[1, 2], [3, 4], [5, 6]]", "[[1], [0], [-2]]"),
              expected: "(2, 1)\n[[ -9]\n [-10]]",
            },
          ],
          hints: [
            "Multiply in the same places and add up: that's what @ does. Now look at the shapes",
            "hidden is (3, 2) and back is (3, 1). The two numbers in the middle of an @ have to be the same, so one of the tables has to turn",
            "slope_W2 is hidden.T @ back",
          ],
        },
        {
          kind: "write",
          title: "One table further back",
          prompt:
            "First send the fault through `W2` to the hidden neurons, and only where they're awake: `back_hidden`. It has the same shape as `hidden`. `@` and `*` go from left to right, so put the check for awake last. Then work out `slope_W1` from it, the way you did the last table. The lines below nudge all 6 knobs and compare",
          lang: "py",
          before: `${TABLES(3)}${TABLES_FORWARD}`,
          after: COMPARE,
          solution:
            "back_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = X.T @ back_hidden",
          expected: "(2, 3)\nTrue",
          cases: [
            {
              when: "the rows and the weights are different",
              before: `${TABLES(8)}${TABLES_FORWARD}`,
              expected: "(2, 3)\nTrue",
            },
          ],
          hints: [
            "It's back * w2 * (hidden > 0) * x again. Let the shapes tell you what has to turn",
            "back is (5, 1) and W2 is (3, 1), and you want (5, 3). For the last part, X is what went into W1",
            "back_hidden is back @ W2.T * (hidden > 0), and slope_W1 is X.T @ back_hidden",
          ],
        },
        {
          kind: "write",
          title: "When does bread rise",
          prompt:
            "We made up 80 loaves. They rise when the dough isn't too warm, too cold, too wet or too dry, so one line can't do it. The walk back is there, and for a yes or no it starts with the chance minus the real answer, like with spam. Finish the round: move `W1`, `start1`, `W2` and `start2` against their slopes, times `rate`. The slope of a start is what arrives there, added up over the rows, like `back.sum(axis=0)`. At the end it prints which part it gets right, and the loss",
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
              when: "it only gets 20 rounds",
              before: BAKERY(1, 20),
              expected: "0.78 0.43",
            },
            {
              when: "it starts with other weights",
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
            "Four knobs, four slopes, and every knob goes against its own slope",
            "The slope of a table is what went into it, turned on its side, @ what comes back. For W2 that's hidden and back, for W1 it's X and back_hidden",
            "W2 loses rate * hidden.T @ back and start2 loses rate * back.sum(axis=0). Do the same for W1 and start1, with X and back_hidden",
          ],
        },
        {
          kind: "quiz",
          title: "How many neurons",
          question:
            "We trained the bakery with other sizes, 20 times each because the start is random, and took the middle result. Saying flat to every new loaf is right for 74%. With 4 neurons, about 1 in 8 runs got stuck near that. Which size do you take?",
          code: {
            lang: "text",
            src: "hidden neurons     1    4   16   64\ntraining loaves  78%  94%  96%  97%\nnew loaves       74%  88%  89%  89%",
          },
          options: [
            "64, because it's the best on the training loaves",
            "16, because more adds nothing on new ones, and 4 can get stuck",
            "1, because the simplest one is always the safest",
          ],
          answer: 1,
          why: "One neuron does no better than always saying flat. A few extra neurons make it less a matter of luck. But 64 only learns more of its own loaves by heart, and bigger costs time and memory with every answer",
        },
        {
          kind: "quiz",
          title: "Everyone the same",
          question:
            "Someone starts training with all weights at 0.5 instead of random ones. After 400 rounds the four columns of W1 are still exactly the same. Why?",
          options: [
            "0.5 is too big, with 0.1 they would have moved apart",
            "400 rounds are too few for four neurons",
            "They started the same, so they get the same slopes in every round",
          ],
          answer: 2,
          why: "Four copies do the work of one neuron, and nothing in the math ever tells them apart. If they all start at 0 it's worse: ReLU sleeps, and the tables never move at all. A random start makes them different, and that's why training twice gives two slightly different networks",
        },
        {
          kind: "quiz",
          title: "It learns, but the check fails",
          question:
            "Your loss goes down nicely. Then you nudge a few knobs of W1, and your slopes are off: 0.031 where the nudge says 0.017. What do you do?",
          options: [
            "Look for the mistake in the walk back",
            "Nothing, because a loss that goes down means the slopes have to be right",
            "Trust the formula, a nudge is only an estimate",
          ],
          answer: 0,
          why: "Slopes that are wrong can still point roughly downhill, so it learns, only worse, and no error tells you. A nudge isn't exact, but it's off by a hair and not by half",
        },
      ],
    },
    {
      slug: "many-choices",
      title: "Many choices",
      summary: "Turn three scores into three chances",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "Sharing out one cake",
          body: "Button, parasol or trumpet: which mushroom is this? Now the network ends with three neurons, so with three scores. Softmax makes chances of them. `np.exp` turns every score into something above 0, and then each one gets its share of the total, like slices of one cake. The highest score gets the biggest slice, and all slices together are always the whole cake.",
          figure: "cake",
          code: {
            lang: "python",
            src: `import numpy as np

parts = np.exp(np.array([2, 1, -1]))
print(parts.round(2)) # [7.39 2.72 0.37]
print(round(parts.sum(), 2)) # 10.48
print(round(7.39 / 10.48, 2)) # 0.71`,
          },
        },
        {
          kind: "write",
          title: "Cut the cake",
          prompt:
            "Write the inside of `softmax`, so it gives back a chance for each score",
          lang: "py",
          before: `${NP}\ndef softmax(scores):`,
          after:
            "\nprint(softmax(np.array([2, 1, -1])).round(2))\nprint(softmax(np.array([0, 0])).round(2))",
          solution:
            "    parts = np.exp(scores)\n    return parts / parts.sum()",
          expected: "[0.71 0.26 0.04]\n[0.5 0.5]",
          cases: [
            {
              when: "there are four scores, and all are below zero",
              after: "\nprint(softmax(np.array([-3, -1, -2, -1])).round(2))",
              expected: "[0.05 0.4  0.15 0.4 ]",
            },
          ],
          hints: [
            "Two moves: make everything positive, then share it out",
            "Keep np.exp of the scores in a variable, because you need it twice",
            "parts is np.exp(scores). Give back parts / parts.sum()",
          ],
        },
        {
          kind: "quiz",
          title: "Five more for everyone",
          question:
            "The scores were 2, 1 and -1. Now they're 7, 6 and 4. What happens to the chances?",
          options: [
            "Nothing at all, only the differences between them count",
            "All three go up, because all three scores went up",
            "The first one gets closer to 1, because 7 is a lot",
          ],
          answer: 0,
          why: "Adding 5 makes every part 148 times as big, and then the total is 148 times as big too. Each share stays the same. So inside a softmax, a score on its own means nothing",
        },
        {
          kind: "write",
          title: "The bill for three",
          prompt:
            "`kind` says which mushroom each row really is: 0, 1 or 2. Like with spam, the bill is minus the log of the chance that the real answer got. `chances[np.arange(3), kind]` takes from every row the column of its own kind. Print the mean of the bills, rounded to 2 decimals. This is called cross-entropy",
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
              when: "it's sure and wrong about the last one",
              before: `${NP}
chances = np.array([[0.8, 0.1, 0.1], [0.2, 0.2, 0.6], [0.01, 0.98, 0.01]])
kind = np.array([0, 2, 0])
`,
              expected: "1.78",
            },
          ],
          hints: [
            "Only one chance in every row matters: the one for what it really was",
            "Take those three chances out first. Then it's the bill from the spam filter",
            "Print round(np.mean(-np.log(chances[np.arange(3), kind])), 2)",
          ],
        },
        {
          kind: "write",
          title: "Learn three mushrooms",
          prompt:
            "The slopes at the scores are as short as for spam: the chance minus what it should be. `right` has a 1 in the column of the real kind and a 0 in the others. Work out `back`, divided by the number of rows, and move `W` and `starts` with a rate of 0.1",
          lang: "py",
          before: mushrooms(1000),
          after:
            "\nchances = softmax(X @ W + starts)\nprint(round(np.mean(chances.argmax(axis=1) == kind), 2))",
          solution:
            "    back = (chances - right) / len(X)\n    W = W - 0.1 * X.T @ back\n    starts = starts - 0.1 * back.sum(axis=0)",
          expected: "0.97",
          cases: [
            {
              when: "it only gets 10 rounds",
              before: mushrooms(10),
              expected: "0.67",
            },
            {
              when: "it only gets 100 rounds",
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
            "It's the walk back from the last lesson, and it's only one step long",
            "back is (chances - right) / len(X). What went into W is X, so its slopes are X.T @ back",
            "W loses 0.1 * X.T @ back, and starts loses 0.1 * back.sum(axis=0)",
          ],
        },
        {
          kind: "read",
          title: "The same in PyTorch",
          body: "Most people build networks with PyTorch. You write down the layers, and `backward` does the whole walk back for you, with the same chain rule. Mind one thing: its cross-entropy wants the scores, because it does the softmax itself. Do softmax twice, and you get no error, only a network that learns worse.",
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
          title: "It's a shoe",
          question:
            "A child puts a shoe under the camera, 28 wide and 10 high. The mushroom model you just trained says parasol, with a chance of 1.00. Why is it so sure?",
          options: [
            "It found real signs of a parasol, or it would have said 0.33 for each",
            "The softmax made a mistake, for a shoe it should give three zeros",
            "It has to share out the whole cake, and this far off one score is way ahead",
          ],
          answer: 2,
          why: "It can only say which of the three fits best, never that none does. The scores grow with the numbers that go in, and 28 is far outside everything it learned from, so one score runs away from the others. A high chance is not a promise, least of all for something new",
        },
      ],
    },
    {
      slug: "a-few-at-a-time",
      title: "A few at a time",
      summary: "Many rough steps beat a few perfect ones",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A spoon, not the whole pot",
          body: "To know if soup needs salt, you don't drink the pot. A spoon is enough. Training can do that too: work out the slopes from a few rows, take a step, and take the next few. Such a handful is a batch, and once through all the rows is an epoch. One spoon can be off. But many rough steps get you there sooner.",
        },
        {
          kind: "write",
          title: "Deal them out",
          prompt:
            "`order` has the numbers of 10 rows, shuffled. Print them in batches of `size`, one batch on each line, for an `order` of any length. The last batch may be smaller. `range(0, 10, 4)` counts 0, 4, 8",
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
            "You need the places where a batch starts, and from each place a piece",
            "range(0, len(order), size) gives the places. A piece that runs past the end just stops there",
            "for at in range(0, len(order), size), print order[at:at + size]",
          ],
        },
        {
          kind: "write",
          title: "A race over the same loaves",
          prompt:
            "This is the bakery again. `model.step(picked)` gets the numbers of some rows, like a piece of `order`, and takes one step with the slopes of only those. `model.loss()` gives the loss on all 80. Finish `train`: take a step with every batch, and at the end of each epoch add a pair to `curve`: the epoch and the loss. Both runs look at every loaf equally often",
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
            "One line belongs inside the inner loop, and one after it, but still in every epoch",
            "The batch is a piece of order, like in the last step. The spaces in front decide how often a line runs",
            "In the inner loop: model.step(order[at:at + size]). One level back: curve.append([epoch, model.loss()])",
          ],
        },
        {
          kind: "quiz",
          title: "Why is it ahead",
          question:
            "Both runs saw every loaf 12 times. Still, 8 at a time ends at 0.25 and all at once at 0.42. Why?",
          options: [
            "Its slopes are more exact, because 8 loaves are easier than 80",
            "It took 120 steps, and the other one only 12",
            "It learned the loaves by heart, one batch after the other",
          ],
          answer: 1,
          why: "Each of its steps is rougher, not better. But it gets ten of them out of the same work. The hill doesn't ask for a perfect direction, only for roughly down",
        },
        {
          kind: "quiz",
          title: "It goes up sometimes",
          question:
            "This is the loss of one batch after the other. Your colleague wants to stop, because it keeps going up. What do you see?",
          code: {
            lang: "text",
            src: "0.69  0.55  0.61  0.48  0.52  0.41  0.47  0.36  0.40  0.31",
          },
          options: [
            "A mistake in the slopes, a loss may never go up",
            "Overfitting, it already gets worse on new rows",
            "A normal curve, every batch is a bit different and it does come down",
          ],
          answer: 2,
          why: "One batch happens to be harder than the next. Look at the whole line, or take the mean of the last ten. And overfitting you can only see on rows it doesn't learn from",
        },
        {
          kind: "sort",
          title: "What does this curve need",
          question: "Someone shows you a curve. What do you tell them to do?",
          groups: ["Smaller steps", "Stop earlier", "Keep going"],
          items: [
            {
              text: "The loss jumps to 40, then to 9,000, and then Python prints nan",
              group: 0,
              why: "Every step jumps over the valley and lands higher on the other side, like the walk that blew up in Basic",
            },
            {
              text: "On new rows the loss was lowest at epoch 12, and now it's epoch 40",
              group: 1,
              why: "Since then it only got better on rows it knows. The best network was the one of 28 epochs ago",
            },
            {
              text: "It zigzags, but every epoch ends a bit lower, on new rows too",
              group: 2,
              why: "The zigzag comes from the batches. What counts is that new rows still get better",
            },
            {
              text: "For 30 epochs it bounces between 0.8 and 2.1, and never gets below that",
              group: 0,
              why: "Each step carries it past the bottom, or the batches keep pushing it around. Moving more carefully helps with both",
            },
            {
              text: "The training loss is almost 0, and on new rows it has been rising for a while",
              group: 1,
              why: "That gap is learning by heart. More epochs only make it wider",
            },
            {
              text: "After 3 epochs both curves still fall fast, and next to each other",
              group: 2,
              why: "Nothing flattens yet, and there's no gap between the rows it knows and the new ones",
            },
          ],
          hint: "Is it getting lower on new rows? If not, does it jump around, or did it get worse slowly after a good start?",
        },
        {
          kind: "quiz",
          title: "How many in a batch",
          question:
            "You want to try 20 ideas today, on one computer. You measured how long one training takes, and all three end equally good. Which size do you pick?",
          code: {
            lang: "text",
            src: "batch      1 row   64 rows   4,096 rows\none run   50 min     4 min       22 min",
          },
          options: [
            "64 rows, because then all 20 fit in an afternoon",
            "1 row, because it takes the most steps",
            "4,096 rows, because its slopes are the most exact",
          ],
          answer: 0,
          why: "One row at a time leaves most of the computer waiting. A huge batch gets little out of each look at the data. What's best depends on the machine and the data, so people measure it, like you did",
        },
      ],
    },
    {
      slug: "the-world-moves",
      title: "The world moves",
      summary: "Notice when a model gets old, and know when to act",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Nothing broke, and it's wrong",
          body: "The robot learned what an ice cream cart sells: the warmer it is, the more. It did well for months. Then a second cart came to the square, and now a warm day sells half. No code changed, and there's no error. The world moved, and the model stayed where it was. That's called drift. The numbers in this lesson are made up.",
          figure: "carts",
        },
        {
          kind: "write",
          title: "Month by month",
          prompt:
            "One number for the whole year hides when it started. For every month, print the month and which part of the guesses was right, rounded to 2 decimals. `np.unique(month)` gives each month once",
          lang: "py",
          before: SPRING,
          solution:
            "for m in np.unique(month):\n    here = month == m\n    print(m, round(np.mean(guess[here] == real[here]), 2))",
          expected: "3 0.8\n4 1.0\n5 0.4",
          cases: [
            {
              when: "it's two other months, and not in order",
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
            "It's accuracy, but each time for only a part of the rows",
            "A check like month == m keeps the rows of one month. Use it on the guesses and on the real answers",
            "In a loop over m in np.unique(month), print m and np.mean(guess[month == m] == real[month == m]), rounded",
          ],
        },
        {
          kind: "quiz",
          title: "The answer comes in a year",
          question:
            "A model guesses if a loan gets paid back, and you only know that after a year. What can you look at this week to see if something is moving?",
          options: [
            "Nothing, you have to wait for the real answers",
            "The accuracy on the old test set, once more",
            "What comes in and how often it says yes, next to a year ago",
          ],
          answer: 2,
          why: "The old test set never changes, so it says the same every week. If suddenly far more students apply, or twice as many people get a yes, something moved. It doesn't prove the model is wrong, but it tells you where to look",
        },
        {
          kind: "write",
          title: "How far did it move",
          prompt:
            "Is almost 7 degrees warmer a lot? That depends on how much it normally goes up and down. `np.std` gives that: about how far a value usually is from the mean. Write the inside of `moved`: how much higher the mean of `new` is than the mean of `old`, counted in stds of `old`",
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
              when: "it's about income, and it went down",
              after:
                "\nincome = np.array([3000, 5000, 4000, 6000])\nprint(round(moved(income, np.array([3000, 3500])), 2))",
              expected: "-1.12",
            },
          ],
          hints: [
            "First how far apart the two means are, and then in steps of what's normal",
            "The parentheses go around the difference. And the std comes from the old numbers, because those say what's normal",
            "Give back (np.mean(new) - np.mean(old)) / np.std(old)",
          ],
        },
        {
          kind: "sort",
          title: "What moved",
          question:
            "Sometimes other things come in. Sometimes the same things come in, and they mean something else now. Which one is it?",
          groups: ["Other inputs", "Another meaning"],
          items: [
            {
              text: "A mushroom app was trained in Java, and now people in Norway use it",
              group: 0,
              why: "A mushroom from Java is still what it was. The app just gets photos it has hardly ever seen",
            },
            {
              text: "Exactly the same warm days, but a second ice cream cart takes half the customers",
              group: 1,
              why: "The weather that goes into the model is the same as before. The answer that belongs to it is lower",
            },
            {
              text: "A clinic buys a new camera, and all its photos are a bit darker",
              group: 0,
              why: "Healthy skin is still healthy skin. But the numbers in every photo are lower than in training",
            },
            {
              text: 'A mail says "your invoice is attached". That was nearly always fine, and now thieves send the same line',
              group: 1,
              why: "Word for word the same mail, and now another kind of person is likely to have sent it",
            },
            {
              text: "Since the factory closed, people with the same job and income pay back their loans less often",
              group: 1,
              why: "The same person with the same details now has another outcome. The rule between them changed",
            },
          ],
          hint: "Take one thing from before and one from now that look the same to the model. Is the right answer still the same?",
        },
        {
          kind: "quiz",
          title: "One bad week",
          question:
            "Every week you check 60 guesses by hand. Normally 90% is right. This was the last month, and training again costs a week of work. What do you do?",
          code: {
            lang: "text",
            src: "week 1   92%\nweek 2   90%\nweek 3   85%\nweek 4   92%",
          },
          options: [
            "Train again now, 85% is clearly too low",
            "Nothing yet, with only 60 guesses a week like that is often luck",
            "Stop checking, it went back up on its own",
          ],
          answer: 1,
          why: "With 60 guesses, 5 points up or down can easily be luck, like the coins in Three piles. Agree on a line before you look, like two weeks in a row under 84%, or check more than 60. If the line is too strict, you work for nothing. If it's too loose, customers find out first",
        },
        {
          kind: "essay",
          title: "Two numbers for the bakery",
          question:
            "A bakery chain uses a model to guess every evening how many loaves each shop sells tomorrow. The owner says: \"It was right in the test, so we're done.\" Tell them why that isn't enough, which two numbers you'd put on a screen in the office, and when someone has to do something",
          points: [
            "The test only says how good it was on old days. The world changes (a new competitor, a holiday, other customers), and then it gets worse without any error",
            "One number compares the guesses with what was really sold, every day or week, and one says if what goes in or comes out looks different from the training time",
            "There's a line agreed on in advance, like a miss that's too high for some days in a row, so nobody acts on one bad day. Then someone looks for the cause first and trains again if needed",
          ],
          sample:
            "The test looked at days that are over. If another bakery opens next door, the same Tuesday sells less, and the model won't know and won't complain. So I'd show two things. First, how many loaves it's off per shop, because by the evening we know what was really sold. Second, how different this week's input is from the weeks it learned from, like the number of customers or the weather. One bad day means nothing. But if a shop is off by more than 15% for five days in a row, someone calls the shop to find out what changed, and then we train again with the newest weeks.",
        },
      ],
    },
    {
      slug: "who-it-fails",
      title: "Who it fails",
      summary: "Look at the mistakes for each group, and choose what's fair",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "A very good copy of the past",
          body: "For years a bank said no to almost everyone from the river side of town. Then a robot learned from its books. It learned who got a no, not who would have paid back. So it goes on saying no, only faster, and now it looks like math. Old data keeps old unfairness. This town and all its numbers are made up.",
          figure: "books",
        },
        {
          kind: "write",
          title: "Right as often, wrong in other ways",
          prompt:
            "In `town.py` everyone got a loan, so we know who paid back. A real bank never sees that for people it refuses. A model says yes from a chance of 0.6 up. For each side, print the accuracy, and which part of the people who paid back would have got a no. Round both to 2 decimals",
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
              when: "the bank says yes from 0.5 up",
              before: `${NP}from town import side, chance, paid

yes = chance >= 0.5
for s in [0, 1]:`,
              expected: "0.69 0.15\n0.68 0.33",
            },
          ],
          hints: [
            "Two questions about each side. The second one is only about people who paid back",
            "Keep side == s in a variable. For the second question you also need paid == 1, with & between the two checks",
            "The accuracy is np.mean(yes[here] == paid[here]). With good as here & (paid == 1), the second number is 1 - yes[good].mean()",
          ],
        },
        {
          kind: "write",
          title: "Take the column out",
          prompt:
            "The bank deletes the column with the side of town, and calls the model fair. The table still says which bus each person takes. Lines 1 to 4 stop on the hill side, and 5 to 8 on the river side. Guess the side from the `bus` alone, and print how often that's right, rounded to 2 decimals",
          lang: "py",
          files: [{ name: "town.py", src: TOWN_FILE, folded: true }],
          before: `${NP}from town import side, bus\n`,
          after: "\nprint(bus[:5])",
          solution: "guess = bus >= 5\nprint(round(np.mean(guess == side), 2))",
          expected: "0.91\n[3 4 1 2 2]",
          cases: [
            {
              when: "you only look at 300 people in the middle of the table",
              before: `${NP}from town import side, bus

side, bus = side[900:1200], bus[900:1200]
`,
              expected: "0.93\n[1 4 2 1 4]",
            },
          ],
          hints: [
            "The river side is a 1. For which buses would you guess that?",
            "A check on bus gives a True or False for each person, and those can be compared with side",
            "Print np.mean((bus >= 5) == side), rounded",
          ],
        },
        {
          kind: "quiz",
          title: "Is it fair now",
          question:
            "So the column is gone, and the bus line gives the side away 9 out of 10 times. What did deleting the column do?",
          options: [
            "It can still treat both sides differently, and that's harder to check now",
            "It made the model fair, because it can't know the side for sure anymore",
            "It made the model fair, but it pays for that with a lower accuracy",
          ],
          answer: 0,
          why: "Addresses, shops and names tell on people in the same way, and a model picks that up without being asked. To measure who it fails, you need to know who's who. So don't throw the column away: keep it apart, at least to check with",
        },
        {
          kind: "write",
          title: "Repair one, move another",
          prompt:
            "On the river side fewer people could pay back, because a flood took their work. Now give them a cut of their own: 0.6 for the hill side and 0.45 for the river side. That means the side counts in the decision, on purpose and in the open. For each side print three numbers, rounded to 2 decimals: which part gets a yes, which part of those pays back, and which part of the people who paid back gets a no",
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
              when: "both sides have the same cut of 0.6",
              before: `${NP}from town import side, chance, paid

for s, cut in [(0, 0.6), (1, 0.6)]:
    here = side == s
    yes, real = chance[here] >= cut, paid[here]`,
              expected: "0.62 0.77 0.28\n0.34 0.74 0.5",
            },
          ],
          hints: [
            "You know all three: a share, a precision, and what's missing from a recall",
            "yes.mean() is the share. Then real[yes] are the people who got a yes, and yes[real == 1] the answers for people who paid back",
            "Print yes.mean(), real[yes].mean() and 1 - yes[real == 1].mean(), each with round",
          ],
        },
        {
          kind: "quiz",
          title: "All three at once",
          question:
            "Fair could mean three things: as many people get a yes on both sides, a yes means as much on both sides, or good payers get a no equally often. One cut makes the second about equal. Two cuts bring the other two close, and break that one. The bank wants all three. What do you tell them?",
          code: {
            lang: "text",
            src: "             yes  pays back  good, got a no\none cut\n  hill side   62%     77%         28%\n  river side  34%     74%         50%\ntwo cuts\n  hill side   62%     77%         28%\n  river side  58%     65%         25%",
          },
          options: [
            "Train it longer, a good enough model gets there",
            "There's a cut that does it, you only have to search",
            "That can't be done here, so you have to choose what fair means",
          ],
          answer: 2,
          why: "The three hang together. When fewer people on one side pay back, at least one has to differ, whatever the model or the cut. In 2016 two groups of researchers proved nearly the same about both kinds of mistakes. So it's not a bug to fix. People have to choose, and defend it",
        },
        {
          kind: "essay",
          title: "Choose, and say who pays",
          question:
            "The bank asks you to decide: one cut of 0.6 for everyone, or 0.6 for the hill side and 0.45 for the river side. Use the numbers from the last steps. Say which one you'd pick, what it gets right, and who pays for it. There's no single right answer, but there are weak reasons",
          points: [
            "Picks one of the two and says what's equal or better with it, using the numbers (one cut: a yes means about the same on both sides, 0.77 and 0.74. Two cuts: good payers get a no about equally often, 0.28 and 0.25)",
            "Says honestly what gets worse with that choice and who carries it (one cut: half of the good payers from the river side get a no. Two cuts: more loans there aren't paid back, 0.65 against 0.77, or two people with the same chance get another answer, or a rule per group may not be allowed)",
          ],
          sample:
            "I'd take two cuts. With one cut, half of the people from the river side who would have paid back get a no, and on the hill side 28%. They pay for a flood, not for something they did. With 0.45 that's almost equal: 25% against 28%. It isn't free. Of the people from the river side who get a yes, 65% pay back instead of 74%, so the bank loses more loans, and some people end up with a debt they can't pay. Also, someone with a chance of 0.5 gets a yes on one side and a no on the other, and we have to be able to explain that. And in many places a different rule for each group isn't allowed, so a lawyer looks at it first. Then I'd tell people about the rule, set money aside for it, and look at these three numbers again every few months.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "Read a digit",
      summary: "Fix a small network that doesn't learn",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Rina's old library cards",
          body: "Rina has thousands of library cards with numbers written by hand, and she wants them in a computer. Each digit is scanned as 8 by 8 squares, and every square is a number: how much ink is in it. A friend built a network with 64 inputs, 16 hidden neurons and 10 outputs. It says the same digit for every picture. Make one that reads.",
        },
        {
          kind: "write",
          title: "64 numbers go in",
          prompt:
            "Every picture is 64 numbers from 0 to 16, like this one. They're divided by 16 already, and the last 200 are kept apart for the test. Write the inside of `network`: the hidden neurons with ReLU, and from those the chances of the ten digits with `softmax`. Give back both. The last line is the loss before any learning, and 2.3 is what plain guessing costs",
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
              when: "the weights are bigger, and the starts aren't 0",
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
            "Two layers after each other. The first one ends in a bend, and the second one in chances",
            "The scores of a layer are what goes in @ its table, plus its starts. np.maximum(0, ...) goes around the first scores, and softmax around the second",
            "hidden is np.maximum(0, X @ W1 + start1). Give back hidden, softmax(hidden @ W2 + start2)",
          ],
        },
        {
          kind: "write",
          title: "The walk back is wrong",
          prompt:
            "This is how the friend walks back, and nudging a few knobs shows that the slopes are off. Two things are missing. Write all four lines again, the way they should be: `back`, `back_hidden`, `slope_W1` and `slope_W2`. The loss is the mean over all the rows",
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
            "Go through the steps from the end to the start, and ask at each one what its slope is",
            "One step is the mean over 300 rows, and one is the ReLU. Neither shows up in the friend's lines",
            "back has to be divided by len(X_train), and back_hidden multiplied by (hidden > 0). The last two lines are fine",
          ],
        },
        {
          kind: "write",
          title: "It still says 8 to everything",
          prompt:
            "The slopes are right now, and they're in `step(picked)`. It gets the numbers of some rows, and takes one step with only those. But the friend starts with `np.zeros((64, 16))` and `np.zeros((16, 10))`, and nothing in there ever gets different. Make a better `W1` and `W2` with `rng.normal(0, 0.1, shape)`. Then train for 20 epochs, in batches of 20, in a new order every time",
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
            "Two things: a start where no two neurons are the same, and the loop with batches",
            "In every epoch, rng.permutation(300) gives a new order. Then go through it in pieces of 20, and give each piece to step",
            "After W1 and W2: for epoch in range(20), order = rng.permutation(300), and for at in range(0, 300, 20), step(order[at:at + 20])",
          ],
        },
        {
          kind: "write",
          title: "Which digit does it fail",
          prompt:
            "It reads 92% of the test cards. Rina wants to know which digit did worst here. For each digit from 0 to 9, work out which part of the cards with that digit it gets right. Print the digit with the lowest part, and that part rounded to 2 decimals",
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
              when: "it started with other weights",
              before: `${TRAINED(1)}
guess = network(X_test)[1].argmax(axis=1)
`,
              expected: "1 0.46",
            },
          ],
          hints: [
            "It's the mistakes for each group again, and now there are ten groups",
            "guess[y_test == d] are the answers for all the cards with a d. How often are they d?",
            "Make a list of np.mean(guess[y_test == d] == d) for d in range(10). np.argmin gives the digit",
          ],
        },
        {
          kind: "write",
          title: "Another scanner",
          prompt:
            "A second library sends its scans. Its machine puts every digit one square to the right, and that's `X_moved`. For `X_test` and then for `X_moved`, print two numbers rounded to 2 decimals: which part is right, and the mean of the highest chance in each row, so how sure it is",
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
              when: "the machine puts them one square to the left",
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
            "The same two questions about two tables",
            "network(rows)[1] has ten chances for each row. argmax says which digit wins, and max how high its chance is, both with axis=1",
            "In a loop over [X_test, X_moved], print np.mean(chances.argmax(axis=1) == y_test) and chances.max(axis=1).mean(), both rounded",
          ],
        },
        {
          kind: "essay",
          title: "Can it do all the cards",
          question:
            "Rina writes: \"92%! And for most cards it's over 90% sure. I'll let it read all the libraries tonight.\" Answer her with what you saw: 9 of only 13 eights were right, and 44% of the moved scans, while it was still 75% sure on average. Tell her when she can trust it, when she can't, and what to do with new cards",
          points: [
            "Being sure isn't being right: softmax always shares everything over ten digits, so on scans it never saw it can be sure and wrong (75% sure, 44% right)",
            "92% is only for cards like the ones it learned from. Another scanner changes what comes in, so first check some cards of every new library by hand, and keep checking",
            "92% is a mean over all digits and hides where it fails: only 9 of 13 eights were right. That's a sign and no proof, because 13 is few, so check more eights before deciding",
          ],
          sample:
            "Not tonight. The 92% is for cards from your own scanner. When every digit sat one square to the right, it got only 44%, and it was still 75% sure. It always divides 100% over the ten digits, also when a picture looks like nothing it knows, so one sure answer proves nothing. For every new library, read 200 cards yourself first and compare. If it's far below 92%, we train it again with cards from that scanner too. In your own library you can start, but keep an eye on the eights: only 9 of 13 were right. That's too few to be certain, so let's check 100 more of them. And let someone look at every card where it's unsure, plus a handful of the sure ones each week. If it gets less sure on average, something changed.",
        },
      ],
    },
  ],
})
