import { defineLevel } from "../types"
import {
  APP,
  CROWD,
  CUSTOMERS,
  LISTENERS,
  MAILS,
  MEMBERS,
  TREE,
} from "./machine-learning-files"

// Every number in the text comes from running the code with NumPy 2.4, so run it again
// when you change one. The scikit-learn samples were run with 1.10.

const [HEAD, ...ROWS] = MEMBERS.trim().split("\n")
const members = (rows: string[], folded = true) => ({
  name: "members.csv",
  src: `${[HEAD, ...rows].join("\n")}\n`,
  ...(folded && { folded: true as const }),
})

const NP = "import numpy as np\n"

const SIGMOID = `${NP}
def sigmoid(score):
    return 1 / (1 + np.exp(-score))`

const mails = (links: number[], spam: number[]) =>
  `links = np.array([${links.join(", ")}])\nspam = np.array([${spam.join(", ")}])`
const WALK = (rows: string, rounds = 2000) =>
  `${SIGMOID}

${rows}

rate = 0.3
start = 0.0
per_link = 0.0
for _ in range(${rounds}):
    chances = sigmoid(start + per_link * links)`
const MAIL_CHART = {
  kind: "plot",
  axes: ["links in the mail", "chance of spam"],
  x: [0, 9],
  y: [0, 1],
  points: MAILS.links.map((x, i) => [x, MAILS.spam[i], MAILS.spam[i]] as const),
  kinds: ["Fine", "Spam"],
} as const

const SCORES = `def scores(guess, real):
    precision = real[guess == 1].mean()
    recall = guess[real == 1].mean()
    return precision, recall`

const CHECKUP = `${NP}
chances = np.array([
    0.03, 0.08, 0.12, 0.18, 0.22, 0.27, 0.35,
    0.41, 0.46, 0.55, 0.63, 0.72, 0.81, 0.94,
])
sick = np.array([0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1])`

const bill = (missed: number, alarm: number) => `${CHECKUP}

MISSED = ${missed}
ALARM = ${alarm}

def cost(cut):
    missed = np.sum((chances < cut) & (sick == 1))
    alarms = np.sum((chances >= cut) & (sick == 0))
    return missed * MISSED + alarms * ALARM`

const coins = (seed: number) => `${NP}
rng = np.random.default_rng(${seed})

# 50 models, and each one flips a coin for every person
def fifty(people):
    real = rng.integers(0, 2, people)
    guesses = rng.integers(0, 2, (50, people))
    return np.mean(guesses == real, axis=1)

on_validation = fifty(20)
on_test = fifty(200)
`

const table = (name: string, rows: readonly (readonly number[])[]) =>
  `${name} = np.array([\n${rows
    .flatMap((_, i) =>
      i % 2
        ? []
        : [
            `    ${rows
              .slice(i, i + 2)
              .map((r) => `[${r.join(", ")}],`)
              .join(" ")}`,
          ]
    )
    .join("\n")}\n])`

const FAR = `def far(table, new):
    return np.sqrt(np.sum((table - new) ** 2, axis=1))`
const SHOP = `${NP}
# age, income
${table(
  "people",
  CUSTOMERS.map(([age, income]) => [age, income])
)}
bought = np.array([
    ${CUSTOMERS.slice(0, 7)
      .map((c) => c[2])
      .join(", ")},
    ${CUSTOMERS.slice(7)
      .map((c) => c[2])
      .join(", ")},
])

${FAR}`
const SHOP_CHART = {
  kind: "plot",
  axes: ["age", "income"],
  x: [18, 62],
  y: [2000, 6400],
  points: CUSTOMERS,
  kinds: ["Didn't buy", "Bought it"],
  side: "chance(np.array([x, y]))",
} as const

const MISTAKES = `def mistakes(group):
    ones = group.sum()
    return min(ones, len(group) - ones)`
const listeners = (rows: readonly (readonly number[])[]) =>
  `hours = np.array([${rows.map((r) => r[0]).join(", ")}])\nstopped = np.array([${rows.map((r) => r[2]).join(", ")}])`

const CLINIC = (rows: number[][]) => `${NP}
names = ["fever", "cough", "antibiotics"]
rows = np.array([
${rows
  .flatMap((_, i) =>
    i % 3
      ? []
      : [
          `    ${rows
            .slice(i, i + 3)
            .map((r) => `[${r.slice(0, 3).join(", ")}],`)
            .join(" ")}`,
        ]
  )
  .join("\n")}
])
sick = np.array([${rows.map((r) => r[3]).join(", ")}])
`
const PATIENTS = [
  [1, 1, 1, 1],
  [0, 0, 0, 0],
  [1, 0, 1, 1],
  [0, 1, 0, 0],
  [0, 1, 1, 1],
  [1, 0, 0, 0],
  [1, 1, 1, 1],
  [0, 0, 0, 0],
  [1, 1, 0, 1],
  [0, 1, 0, 0],
  [0, 1, 1, 1],
  [0, 0, 0, 0],
  [1, 1, 1, 1],
  [1, 1, 0, 0],
  [1, 0, 1, 1],
  [0, 0, 0, 0],
]

const OPEN = `${NP}
members = np.loadtxt("members.csv", delimiter=",", skiprows=1)
left = members[:, 3]
`
const PILES = `${NP}
members = np.loadtxt("members.csv", delimiter=",", skiprows=1)
X = members[:, :2]
left = members[:, 3]
X_train, X_check, X_test = X[:120], X[120:180], X[180:]
y_train, y_check, y_test = left[:120], left[120:180], left[180:]`
const TOOLS = `${PILES}

def chances(rows, k):
    biggest = X_train.max(axis=0)
    out = []
    for new in rows:
        steps = (X_train - new) / biggest
        far = np.sum(steps ** 2, axis=1)
        nearest = np.argsort(far, stable=True)[:k]
        out.append(y_train[nearest].mean())
    return np.array(out)

def cost(guess, real):
    missed = np.sum((guess == 0) & (real == 1))
    calls = np.sum((guess == 1) & (real == 0))
    return int(missed * 60 + calls * 5)`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "tell a good model from one that only looks good",
  needs: "Machine learning Basic, Python Intermediate",
  lessons: [
    {
      slug: "yes-or-no",
      title: "Yes or no",
      summary: "Turn a score into a chance, and pay for being sure and wrong",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A line goes too far",
          body: "Will this mail be spam? That's yes or no, so 1 or 0. A straight line doesn't stop at 1: with enough links it says 1.4, and nobody knows what that means. So the score goes through the sigmoid, a curve that squeezes any number into a chance between 0 and 1. A score of 0 becomes a half. This is called logistic regression.",
          code: {
            lang: "python",
            src: `${SIGMOID}

# np.exp(x) is 2.718 to the power of x
print(sigmoid(0)) # 0.5
print(round(sigmoid(3), 2)) # 0.95
print(round(sigmoid(-3), 2)) # 0.05`,
          },
        },
        {
          kind: "write",
          title: "From links to a chance",
          prompt:
            "The score works like the price of a house: it starts at `start` and goes up by `per_link` for every link. Write the inside of `chance`, so it gives back the chance that a mail with this many links is spam",
          lang: "py",
          fold: SIGMOID,
          before: `${SIGMOID}\n\nstart = -3\nper_link = 1\n\ndef chance(links):`,
          after:
            "\nprint(round(chance(3), 2))\nprint(round(chance(6), 2))\nprint(round(chance(0), 2))",
          solution: "    return sigmoid(start + per_link * links)",
          expected: "0.5\n0.95\n0.05",
          cases: [
            {
              when: "the knobs are at -1 and 0.5",
              before: `${SIGMOID}\n\nstart = -1\nper_link = 0.5\n\ndef chance(links):`,
              expected: "0.62\n0.88\n0.27",
            },
          ],
          visual: { ...MAIL_CHART, line: "chance(x)" },
          hints: [
            "It's two steps: a line gives a score, and the curve makes a chance of it",
            "The score is a start plus something times the links. Then sigmoid is ready to use",
            "Give back sigmoid of start + per_link * links",
          ],
        },
        {
          kind: "quiz",
          title: "What 70 percent means",
          question:
            "Ten different mails each get a chance of 0.7. The model is honest about its chances. How many of the ten are spam?",
          options: [
            "All ten, because 0.7 is more than a half",
            "About seven",
            "You can't say, each of them is 70% spam",
          ],
          answer: 1,
          why: "A chance says how often something happens when you see many cases like it. So about three of these ten are fine, and that's not a mistake of the model",
        },
        {
          kind: "read",
          title: "Sure and wrong",
          body: "For prices the loss was the miss times itself. That isn't the only one. Here a miss is never more than 1, so being completely sure and wrong would hardly count. Log loss looks at the chance you gave to what really happened. Close to 1 costs almost nothing. The closer to 0, the higher the bill, without an end.",
          code: {
            lang: "python",
            src: "import numpy as np\n\n# np.log undoes np.exp, and below 1 it goes under 0\n# the chance given to what really happened\nprint(round(-np.log(0.9), 2)) # 0.11\nprint(round(-np.log(0.5), 2)) # 0.69\nprint(round(-np.log(0.01), 2)) # 4.61",
          },
        },
        {
          kind: "write",
          title: "A bill for four mails",
          prompt:
            "Print the log loss, rounded to 2 decimals: the mean of the bills. `chances` are for spam, so for a mail that's fine, use 1 minus the chance. `np.where(check, a, b)` takes `a` where the check is true and `b` everywhere else",
          lang: "py",
          before: `${NP}\nchances = np.array([0.9, 0.2, 0.6, 0.05])\nspam = np.array([1, 0, 0, 1])\n`,
          solution:
            "given = np.where(spam == 1, chances, 1 - chances)\nprint(round(np.mean(-np.log(given)), 2))",
          expected: "1.06",
          cases: [
            {
              when: "the model is unsure about everything",
              before: `${NP}\nchances = np.array([0.5, 0.5])\nspam = np.array([1, 0])\n`,
              expected: "0.69",
            },
            {
              when: "it's nearly sure and right every time",
              before: `${NP}\nchances = np.array([0.99, 0.02, 0.97])\nspam = np.array([1, 0, 1])\n`,
              expected: "0.02",
            },
          ],
          hints: [
            "First find out which chance each mail's real answer got. The bill comes after that",
            "For spam that's the chance itself, and for a fine mail 1 minus it. That's what np.where is for",
            "Keep np.where(spam == 1, chances, 1 - chances) in a variable, and print the mean of -np.log of it, rounded",
          ],
        },
        {
          kind: "write",
          title: "Let it learn",
          prompt:
            "For log loss, the formulas for the two slopes are short. For `start` it's the mean of all misses, chance minus real. For `per_link` it's the mean of the misses times the links. Finish the round: work out both slopes first, then move both knobs downhill with the same `rate`",
          lang: "py",
          fold: SIGMOID,
          before: WALK(mails(MAILS.links, MAILS.spam)),
          after: "\nprint(round(start, 1), round(per_link, 1))",
          solution:
            "    misses = chances - spam\n    a = np.mean(misses)\n    b = np.mean(misses * links)\n    start = start - rate * a\n    per_link = per_link - rate * b",
          expected: "-2.7 0.8",
          cases: [
            {
              when: "the mails are different",
              before: WALK(mails([1, 2, 3, 4, 6, 8], [0, 1, 0, 0, 1, 1])),
              expected: "-2.4 0.6",
            },
            {
              when: "it only gets 5 rounds",
              before: WALK(mails(MAILS.links, MAILS.spam), 5),
              expected: "-0.2 0.2",
            },
          ],
          visual: { ...MAIL_CHART, line: "sigmoid(start + per_link * x)" },
          hints: [
            "It's the same walk as with two knobs in Basic. Only the way to get the slopes is new",
            "Keep chances - spam in a variable. You need its mean, and the mean of it times links. Then each knob goes against its own slope",
            "misses = chances - spam. Then start loses rate times np.mean(misses), and per_link loses rate times np.mean(misses * links)",
          ],
        },
      ],
    },
    {
      slug: "when-99-is-bad",
      title: "When 99% is bad",
      summary: "See why being right most of the time can be worth nothing",
      minutes: 6,
      blocks: [
        {
          kind: "read",
          title: "The model that never tries",
          body: "Of 1,000 people, 10 have a rare illness. Here's a model that says healthy to everyone. It's right 990 times, so 99% of the time, and it finds nobody. The part that's right is called accuracy. When one answer is rare, always giving the other one scores high. So that lazy model is your baseline, like the average price was in Basic.",
          figure: "windows",
        },
        {
          kind: "write",
          title: "Score the lazy one",
          prompt:
            "In `sick`, a 1 is someone who's ill. Print the accuracy of a model that says 0 to everyone",
          lang: "py",
          before: `${NP}\nsick = np.zeros(1000)\nsick[:10] = 1\n`,
          solution:
            "guesses = np.zeros(len(sick))\nprint(np.mean(guesses == sick))",
          expected: "0.99",
          cases: [
            {
              when: "30 of 100 people are ill",
              before: `${NP}\nsick = np.zeros(100)\nsick[:30] = 1\n`,
              expected: "0.7",
            },
          ],
          hints: [
            "Accuracy is how often the guess is the same as the real answer",
            "The guess is always 0. A check compares it with everyone at once, and you know what the mean of a check tells",
            "Print np.mean(sick == 0)",
          ],
        },
        {
          kind: "quiz",
          title: "Which one would you use",
          question:
            "Another model has an accuracy of 97%. It finds 8 of the 10 sick people, and calls 28 healthy ones in for nothing. The lazy one has 99%. Which one do you want in a hospital?",
          options: [
            "The lazy one, because it's wrong less often",
            "The other one, because it finds sick people",
            "Neither, a model under 99% isn't good enough",
          ],
          answer: 1,
          why: "Its 30 mistakes are 28 people with a needless visit and 2 who are missed. The lazy one makes only 10 mistakes, and every one of them is a sick person sent home",
        },
        {
          kind: "write",
          title: "Look at the sick ones only",
          prompt:
            "Print two things, both rounded to 2 decimals: the accuracy, and which part of the people who are really sick got a 1 from the model",
          lang: "py",
          before: `${NP}\nsick = np.array([0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1])\nguess = np.array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0])\n`,
          solution:
            "print(round(np.mean(guess == sick), 2))\nprint(round(guess[sick == 1].mean(), 2))",
          expected: "0.75\n0.33",
          cases: [
            {
              when: "it finds everyone but calls too many",
              before: `${NP}\nsick = np.array([1, 0, 0, 0, 1])\nguess = np.array([1, 1, 1, 0, 1])\n`,
              expected: "0.6\n1.0",
            },
          ],
          hints: [
            "The second number is about fewer people than the first one",
            "A check between square brackets keeps only some. Keep the guesses of the people who are sick",
            "The second line prints the mean of guess[sick == 1], rounded",
          ],
        },
        {
          kind: "sort",
          title: "Is accuracy enough",
          question:
            "You only get to see the accuracy. For which of these does that tell you enough?",
          groups: ["Tells enough", "Hides too much"],
          items: [
            {
              text: "Cats or dogs in photos, half of each, and it doesn't matter which one it mixes up",
              group: 0,
              why: "Always saying cat gets only half right, and both mistakes are equally bad. So a high number has to be earned",
            },
            {
              text: "Payments with a stolen card, about 3 in every 1,000",
              group: 1,
              why: "Saying fine to every payment is right 99.7% of the time, and it never stops a thief",
            },
            {
              text: "Half the mails are spam, but losing a job offer is far worse than reading one spam mail",
              group: 1,
              why: "Nothing is rare here. But one mistake costs much more than the other, and you can't see which one it makes",
            },
            {
              text: "Which of two equally strong teams wins, for a game among friends",
              group: 0,
              why: "Neither answer is rare, and a wrong guess costs the same either way",
            },
            {
              text: "Screws from a machine that breaks 1 in 500",
              group: 1,
              why: "Passing every screw looks almost perfect, and all the broken ones get shipped",
            },
          ],
          hint: "Could a model that always says the same thing score high? And do both mistakes cost the same?",
        },
      ],
    },
    {
      slug: "precision-and-recall",
      title: "Precision and recall",
      summary: "Two ways to be wrong, and who pays for each",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "The basket and the forest",
          body: "Send the robot out for mushrooms you can eat. It can bring home a bad one, and it can walk past a good one. Precision looks in the basket: which part of it is good? Recall looks at the whole forest: which part of the good ones came home? One of the two can be perfect while the other is terrible, so you need both.",
          figure: "mushrooms",
        },
        {
          kind: "write",
          title: "Look in the basket",
          prompt:
            "`picked` says what the robot took, and `good` which ones you can eat. Print the precision",
          lang: "py",
          before: `${NP}\npicked = np.array([1, 0, 1, 1, 0, 0, 1, 0, 0, 0])\ngood = np.array([1, 1, 1, 0, 0, 1, 1, 0, 0, 1])\n`,
          solution: "print(good[picked == 1].mean())",
          expected: "0.75",
          cases: [
            {
              when: "it took everything",
              before: `${NP}\npicked = np.array([1, 1, 1, 1, 1])\ngood = np.array([1, 0, 0, 0, 1])\n`,
              expected: "0.4",
            },
            {
              when: "it took only one, and that one is good",
              before: `${NP}\npicked = np.array([0, 0, 1, 0])\ngood = np.array([1, 1, 1, 1])\n`,
              expected: "1.0",
            },
          ],
          hints: [
            "Only what's in the basket counts here. What stayed in the forest doesn't",
            "Last lesson you kept the guesses of the sick people. Now it's the other way around: which ones do you keep, and what do you ask about them?",
            "Print the mean of good[picked == 1]. The == 1 makes it a check, because plain 0s and 1s would be slots",
          ],
        },
        {
          kind: "write",
          title: "Both at once",
          prompt:
            "Write the inside of `scores`, so it gives back the precision and then the recall of any set of guesses",
          lang: "py",
          before: `${NP}\ndef scores(guess, real):`,
          after:
            "\nguess = np.array([1, 0, 1, 1, 0, 0, 1, 0, 0, 0])\nreal = np.array([1, 1, 1, 0, 0, 1, 1, 0, 0, 1])\nprecision, recall = scores(guess, real)\nprint(precision, recall)",
          solution:
            "    precision = real[guess == 1].mean()\n    recall = guess[real == 1].mean()\n    return precision, recall",
          expected: "0.75 0.5",
          cases: [
            {
              when: "it says yes to everyone",
              after:
                "\nguess = np.array([1, 1, 1, 1])\nreal = np.array([1, 0, 0, 0])\nprecision, recall = scores(guess, real)\nprint(precision, recall)",
              expected: "0.25 1.0",
            },
            {
              when: "it's careful and misses most",
              after:
                "\nguess = np.array([1, 0, 0, 0, 0])\nreal = np.array([1, 1, 1, 1, 0])\nprecision, recall = scores(guess, real)\nprint(precision, recall)",
              expected: "1.0 0.25",
            },
          ],
          hints: [
            "You've written both already. One in the step before, one in the lesson before",
            "Precision keeps what the model said yes to, and asks if it's real. Recall keeps what's real, and asks if the model said yes",
            "They're real[guess == 1].mean() and guess[real == 1].mean(). Give back both in one return",
          ],
        },
        {
          kind: "quiz",
          title: "Call everyone in",
          question:
            "A model says sick to all 1,000 people, and 10 of them really are. What are its precision and its recall?",
          options: [
            "Precision 0.01, recall 1.0",
            "Precision 1.0, recall 0.01",
            "Precision 0.99, recall 0",
          ],
          answer: 0,
          why: "It finds every sick person, so nobody is missed. But of the people it calls in, only 10 in 1,000 are sick. A perfect recall alone is easy to get",
        },
        {
          kind: "sort",
          title: "Which mistake hurts more",
          question: "In each of these, which mistake is the worst one to make?",
          groups: ["False alarm", "Missed one"],
          items: [
            {
              text: "A filter moves mails to a spam folder that nobody ever opens",
              group: 0,
              why: "A job offer in there is gone for good. One spam mail that gets through takes a second to delete",
            },
            {
              text: "A first blood check, and everyone who's positive gets a second, better one",
              group: 1,
              why: "The second check sorts out the healthy people. A sick person who's sent home never gets it",
            },
            {
              text: "The smoke detector on the ceiling of a hotel room",
              group: 1,
              why: "Standing outside in your pajamas for nothing is annoying. Sleeping through a fire is far worse",
            },
            {
              text: "A shop closes an account forever, without a warning, when it looks like fraud",
              group: 0,
              why: "An honest customer loses everything and can't get it back. A thief costs the shop one order",
            },
            {
              text: "An app tells you if the mushroom in your photo is poisonous",
              group: 1,
              why: "Throwing away a fine mushroom costs you a snack. Eating the other kind can cost your life",
            },
          ],
          hint: "Say out loud who pays when the model says yes and it's wrong, and who pays when it says nothing and it's wrong",
        },
        {
          kind: "essay",
          title: "Excellent on paper",
          question:
            "Your boss writes: \"Our heart check has a precision of 0.98! That's excellent, we launch on Monday.\" You looked it up: of the 200 people with a heart problem, it found 48. Explain what the 0.98 does and doesn't say, and what you'd do before Monday",
          points: [
            "A precision of 0.98 only says that the people it calls sick almost always are. It says nothing about the people it didn't call",
            "It misses 152 of the 200 sick people, so its recall is only 0.24, and those people are sent home thinking they're fine",
            "For a heart check a missed person is worse than a needless second look, so recall has to go up before launch, even if precision drops",
          ],
          sample:
            "The 0.98 means that when it says you have a problem, that's almost always true. It doesn't say how many people it misses. We know that: it found 48 of 200, so 152 people with a heart problem would go home and feel safe. That's a recall of 0.24. A healthy person who gets a second look loses an afternoon, but a sick one we miss can die. So I'd make it warn much sooner, accept more false alarms, and look at both numbers again before we launch.",
        },
      ],
    },
    {
      slug: "where-to-cut",
      title: "Where to cut",
      summary: "Choose from which chance on you act, and send the bill",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "The model doesn't decide",
          body: "A model gives chances. Someone has to say from which chance on you act, and that's the threshold. Many tools use 0.5 when you ask them for yes or no, but that's only the middle. Lower it, and you find more sick people and scare more healthy ones. Raise it, and it's the other way around. You choose it, because you know who pays.",
        },
        {
          kind: "write",
          title: "Three different cuts",
          prompt:
            "Act when the chance is `cut` or higher. In every round, print the cut and its precision and recall, both rounded to 2 decimals",
          lang: "py",
          fold: `${CHECKUP}\n\n${SCORES}`,
          before: `${CHECKUP}\n\n${SCORES}\n\nfor cut in [0.2, 0.5, 0.7]:`,
          solution:
            "    precision, recall = scores(chances >= cut, sick)\n    print(cut, round(precision, 2), round(recall, 2))",
          expected: "0.2 0.6 1.0\n0.5 0.8 0.67\n0.7 1.0 0.5",
          cases: [
            {
              when: "a chance is exactly at the cut",
              before: `${CHECKUP}\n\n${SCORES}\n\nfor cut in [0.41, 0.81]:`,
              expected: "0.41 0.71 0.83\n0.81 1.0 0.33",
            },
          ],
          hints: [
            "The same chances give other guesses for every cut. So make the guesses inside the loop",
            "A check on the whole array gives a yes or no per person, and scores takes that as its first value",
            "Unpack scores(chances >= cut, sick) into two names, and print cut and both of them with round",
          ],
        },
        {
          kind: "quiz",
          title: "Lower the cut",
          question:
            "You move the cut from 0.5 down to 0.2. Which of these can't happen?",
          options: [
            "More healthy people get called in",
            "Precision drops",
            "Recall drops",
          ],
          answer: 2,
          why: "Everyone who was above 0.5 is still above 0.2, so nobody who was found gets lost. The people who come on top can be sick or healthy, so precision can go either way. In the last step it rose with every cut, but from 0.5 to 0.6 it would have dropped to 0.75",
        },
        {
          kind: "write",
          title: "Send the bill",
          prompt:
            "A sick person you miss costs 50. A healthy person you call in costs 5. Someone is called in at the cut or above it. Write the inside of `cost`, so it gives back the whole bill for a cut. Between two checks on arrays, `&` means and, and each check needs its own parentheses, like `(a > 1) & (b == 0)`",
          lang: "py",
          fold: CHECKUP,
          before: `${CHECKUP}\n\ndef cost(cut):`,
          after: "\nprint(cost(0.5))\nprint(cost(0.2))",
          solution:
            "    missed = np.sum((chances < cut) & (sick == 1))\n    alarms = np.sum((chances >= cut) & (sick == 0))\n    return missed * 50 + alarms * 5",
          expected: "105\n20",
          cases: [
            {
              when: "the cut is so high that nobody is called in",
              after: "\nprint(cost(1))",
              expected: "300",
            },
            {
              when: "everybody is called in",
              after: "\nprint(cost(0))",
              expected: "40",
            },
            {
              when: "somebody's chance is exactly at the cut",
              after: "\nprint(cost(0.41))\nprint(cost(0.46))",
              expected: "60\n110",
            },
          ],
          visual: {
            kind: "plot",
            axes: ["cut", "cost"],
            x: [0, 1],
            y: [0, 320],
            line: "cost(x)",
          },
          hints: [
            "Two groups of people cost money. Count each of them, then it's a sum",
            "Missed means below the cut and sick. A false alarm is at the cut or above it, and healthy. np.sum of a check counts",
            "missed is np.sum((chances < cut) & (sick == 1)), alarms is np.sum((chances >= cut) & (sick == 0)). Give back missed * 50 + alarms * 5",
          ],
        },
        {
          kind: "write",
          title: "The cheapest cut",
          prompt:
            "`cost` is ready to use. Try every cut in `cuts` and print the one with the lowest bill. `np.argmin` says in which slot the lowest number is",
          lang: "py",
          fold: CHECKUP,
          before: `${bill(50, 5)}\n\ncuts = np.array([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9])\n`,
          solution:
            "costs = [cost(cut) for cut in cuts]\nprint(cuts[np.argmin(costs)])",
          expected: "0.2",
          cases: [
            {
              when: "a miss costs 5 and a false alarm costs 50",
              before: `${bill(5, 50)}\n\ncuts = np.array([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9])\n`,
              expected: "0.7",
            },
          ],
          hints: [
            "First you need a bill for every cut. Then find the lowest one, and which cut it belongs to",
            "A list in one line gives you all the bills. np.argmin gives a slot, and that slot fits cuts too",
            "costs is [cost(cut) for cut in cuts]. Then print cuts[np.argmin(costs)]",
          ],
        },
        {
          kind: "quiz",
          title: "Who picks it",
          question:
            "The last step ran the same model with other prices, and the best cut went from 0.2 to 0.7. A bank has a model that gives the chance a loan isn't paid back. Who should say from which chance on it refuses?",
          options: [
            "People who know what a lost loan and a refused customer cost",
            "The model, because it has seen the most loans",
            "Nobody, 0.5 is fair to both sides",
          ],
          answer: 0,
          why: "The model never sees the prices of the two mistakes, so it can't know. And 0.5 is a choice too: it says that both mistakes cost the same",
        },
      ],
    },
    {
      slug: "three-piles",
      title: "Three piles",
      summary: "Choose with one pile and judge with another",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "The luckiest one wins",
          body: "You tried nine cuts and kept the best. Don't show that bill to anyone yet: the winner was also the luckiest on exactly these people. So make three piles. Learn from the training set. Choose with the validation set. The test set stays in its envelope, and you open it once, when there's nothing left to choose.",
          figure: "envelope",
        },
        {
          kind: "write",
          title: "Deal the rows",
          prompt:
            "`order` has the row numbers of 10 people, already shuffled. The first 6 go in `train`, the next 2 in `validation`, and whatever is left in `test`",
          lang: "py",
          before: `${NP}\nrng = np.random.default_rng(0)\norder = rng.permutation(10)\n`,
          after: "\nprint(train)\nprint(validation)\nprint(test)",
          solution:
            "train = order[:6]\nvalidation = order[6:8]\ntest = order[8:]",
          expected: "[4 6 2 7 3 5]\n[9 0]\n[8 1]",
          cases: [
            {
              when: "there are 13 people, in another order",
              before: `${NP}\nrng = np.random.default_rng(5)\norder = rng.permutation(13)\n`,
              expected: "[ 9  1  3 12  7  2]\n[10  4]\n[ 6  0 11  5  8]",
            },
          ],
          hints: [
            "Three cuts out of one row of numbers, right after each other",
            "A : takes a piece. It stops right before the second number, so the next piece starts at that same number",
            "They're order[:6], order[6:8] and order[8:]",
          ],
        },
        {
          kind: "write",
          title: "Fifty coin flips",
          prompt:
            "These 50 models know nothing, they flip coins. `on_validation` has the accuracy of each on 20 people, and `on_test` that of the same 50 on 200 other people. Pick the model that did best on the validation set. Print its accuracy there, and then its accuracy on the test set. `np.argmax` gives the slot of the highest number",
          lang: "py",
          before: coins(58),
          solution:
            "best = np.argmax(on_validation)\nprint(on_validation[best])\nprint(on_test[best])",
          expected: "0.85\n0.465",
          cases: [
            {
              when: "the coins fall another way",
              before: coins(0),
              expected: "0.8\n0.5",
            },
          ],
          hints: [
            "Choose with one list, and judge the same model with the other one",
            "np.argmax gives a slot, not a score. That slot is the same model in both arrays",
            "Keep np.argmax(on_validation) in best. Then print on_validation[best] and on_test[best]",
          ],
        },
        {
          kind: "quiz",
          title: "One more look",
          question:
            "On the test set your model scores 0.71. You change something, test again, and get 0.74. So you change something else, and now it says 0.77. What's that 0.77 worth?",
          options: [
            "It's honest, because the model never learned from those rows",
            "Less than it says, because the test set helped you choose",
            "Nothing changed, a pile doesn't wear out",
          ],
          answer: 1,
          why: "You kept the changes that happened to work on these rows, like picking the luckiest coin. It's a second validation set now. For an honest number you need rows nobody has looked at",
        },
        {
          kind: "sort",
          title: "Which pile is it for",
          question: "Which pile do you use for each of these?",
          groups: ["Training", "Validation", "Test"],
          items: [
            {
              text: "Finding the two knobs of the line",
              group: 0,
              why: "The knobs are turned until they fit these rows",
            },
            {
              text: "Deciding if you cut at 0.2 or at 0.4",
              group: 1,
              why: "It's a choice you make yourself, after the knobs are found. So it needs rows that didn't help find them",
            },
            {
              text: "Telling the hospital how many sick people it will miss",
              group: 2,
              why: "This is a promise about people nobody has seen yet. So no choice may have been made with these rows",
            },
            {
              text: "Working out the biggest value of each column, to scale with",
              group: 0,
              why: "The model uses that number too, so it's part of what it learned",
            },
            {
              text: "Picking the better one of two finished models",
              group: 1,
              why: "Choosing is luck for a small part, so these rows can't be the ones you report on",
            },
          ],
          hint: "Does the model learn something here, do you choose something, or do you only want to know how good it is?",
        },
      ],
    },
    {
      slug: "closest-neighbors",
      title: "Closest neighbors",
      summary: "Guess from the people who are most alike",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Ask who lives nearby",
          body: "Who's going to buy an electric bike? Look up the few customers most like this one, and see what they did. That's the whole model: k nearest neighbors. It has no knobs. Near works like a ruler: take how far off each column is, times itself, add them up, and take the square root. How many neighbors you ask is `k`, your choice.",
          figure: "neighbors",
        },
        {
          kind: "write",
          title: "How far is everyone",
          prompt:
            "Write the inside of `far`, so it gives back how far every row of `table` is from `new`. `np.sqrt` takes the square root of a whole array",
          lang: "py",
          before: `${NP}\ndef far(table, new):`,
          after:
            "\ntable = np.array([[1, 1], [4, 5], [1, 3]])\nprint(far(table, np.array([1, 1])))",
          solution: "    return np.sqrt(np.sum((table - new) ** 2, axis=1))",
          expected: "[0. 5. 2.]",
          cases: [
            {
              when: "there are three columns",
              after:
                "\ntable = np.array([[0, 0, 0], [2, 3, 6]])\nprint(far(table, np.array([0, 0, 0])))",
              expected: "[0. 7.]",
            },
          ],
          hints: [
            "You need one number per row, so the columns get squeezed together",
            "table - new works for every row at once. Multiply each by itself, add them up per row, and take the square root at the end",
            "Give back np.sqrt(np.sum((table - new) ** 2, axis=1))",
          ],
        },
        {
          kind: "write",
          title: "Ask the nearest three",
          prompt:
            "Write the inside of `chance`, so it gives back which part of the 3 nearest people bought the bike. `np.argsort(a)` gives the slots of an array from the lowest value to the highest",
          lang: "py",
          fold: SHOP,
          before: `${SHOP}\n\ndef chance(new):`,
          after: "\nprint(round(chance(np.array([50, 4600])), 2))",
          solution:
            "    nearest = np.argsort(far(people, new))[:3]\n    return bought[nearest].mean()",
          expected: "0.67",
          cases: [
            {
              when: "it's someone of 24 who earns 2900",
              after: "\nprint(round(chance(np.array([24, 2900])), 2))",
              expected: "0.0",
            },
            {
              when: "it's someone of 33 who earns 5500",
              after: "\nprint(round(chance(np.array([33, 5500])), 2))",
              expected: "1.0",
            },
          ],
          visual: SHOP_CHART,
          hints: [
            "First who's nearest, then what they did",
            "np.argsort on the distances puts the nearest person's slot first. Take three of those, and use them as slots in bought",
            "nearest is np.argsort(far(people, new))[:3]. Give back bought[nearest].mean()",
          ],
        },
        {
          kind: "quiz",
          title: "A border that lies flat",
          question:
            "In the drawing of the last step, the border runs almost straight across. For this model it hardly matters if someone is 25 or 55. Why?",
          options: [
            "Age has nothing to do with buying a bike",
            "Three neighbors are too few to see it",
            "Incomes are in the thousands, so they decide who's near",
          ],
          answer: 2,
          why: "Thirty years apart is 30. Earning 500 more is 500. So the ruler sees almost only income, like the square meters and the rooms in Basic. The fix is the same",
        },
        {
          kind: "write",
          title: "The same ruler for both",
          prompt:
            "For someone of 50, the last step asked people of 31, 39 and 52. Do it again, but divide every column by its biggest value before you measure, for `people` and for `new`. Then look at the border",
          lang: "py",
          fold: SHOP,
          before: `${SHOP}\n\nbiggest = people.max(axis=0)\n\ndef chance(new):`,
          after: "\nprint(round(chance(np.array([50, 4600])), 2))",
          solution:
            "    nearest = np.argsort(far(people / biggest, new / biggest))[:3]\n    return bought[nearest].mean()",
          expected: "0.0",
          cases: [
            {
              when: "it's someone of 28 who earns 4000",
              after: "\nprint(round(chance(np.array([28, 4000])), 2))",
              expected: "0.33",
            },
            {
              when: "it's someone of 33 who earns 5500",
              after: "\nprint(round(chance(np.array([33, 5500])), 2))",
              expected: "1.0",
            },
          ],
          visual: SHOP_CHART,
          hints: [
            "Only the distance changes. The rest is the step before",
            "biggest has one number per column, so dividing by it works for the table and for one person",
            "Use far(people / biggest, new / biggest) in place of far(people, new)",
          ],
        },
        {
          kind: "read",
          title: "The same with a library",
          body: "Scaled, the person of 50 is compared with people of 46, 48 and 52. In scikit-learn every model has `fit` and `predict`. For neighbors, `fit` only keeps the table. `predict_proba` gives a chance for each kind, first for 0 and then for 1. It doesn't scale for you, so if you forget it, you get the flat border and no error.",
          code: {
            lang: "python",
            src: "from sklearn.neighbors import KNeighborsClassifier\n\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(people / biggest, bought)\n\nnew = np.array([[50, 4600], [28, 4000]])\nprint(model.predict_proba(new / biggest))\n# [[1.         0.        ]\n#  [0.66666667 0.33333333]]",
          },
        },
        {
          kind: "quiz",
          title: "Forty more columns",
          question:
            "We gave a neighbor model 40 extra columns of random numbers. On people it hadn't seen, its accuracy went from 88% to 74%. Why didn't it just ignore them?",
          options: [
            "Every column counts in the distance, so near doesn't mean alike anymore",
            "It asked only 5 neighbors, and with 42 columns it needs at least 42",
            "It did ignore them, new people are always harder",
          ],
          answer: 0,
          why: "Two people who are alike in what matters are now far apart in 40 things that don't. More columns is only better when they say something about the answer",
        },
      ],
    },
    {
      slug: "twenty-questions",
      title: "Twenty questions",
      summary: "Let a tree find the question that splits best",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "One good question at a time",
          body: "A music app wants to know who's about to cancel. A decision tree plays twenty questions: did you listen less than 7 hours? Have you been with us for over a year? Every question splits people in two groups. A good one leaves groups where almost everybody did the same. The tree tries every question, keeps the best, and does that again inside each group.",
        },
        {
          kind: "write",
          title: "How mixed is a group",
          prompt:
            "In a group, a 1 is someone who stopped. The tree guesses what most people in it did. Write the inside of `mistakes`, so it gives back how many people it's wrong about then",
          lang: "py",
          before: "import numpy as np\n\ndef mistakes(group):",
          after:
            "\nprint(mistakes(np.array([1, 1, 0, 1, 1])))\nprint(mistakes(np.array([0, 0, 0, 1, 1])))",
          solution:
            "    ones = group.sum()\n    return min(ones, len(group) - ones)",
          expected: "1\n2",
          cases: [
            {
              when: "everybody did the same",
              after:
                "\nprint(mistakes(np.array([0, 0, 0])))\nprint(mistakes(np.array([1, 1])))",
              expected: "0\n0",
            },
            {
              when: "only the first one stopped",
              after: "\nprint(mistakes(np.array([1, 0, 0, 0, 0])))",
              expected: "1",
            },
            {
              when: "it's exactly half and half",
              after: "\nprint(mistakes(np.array([1, 0, 1, 0])))",
              expected: "2",
            },
          ],
          hints: [
            "If most of them stopped, it's wrong about the ones who stayed. And the other way around",
            "Count the ones and the zeros. The smaller of the two is what it gets wrong",
            "ones is group.sum(), and the zeros are len(group) - ones. Give back the min of both",
          ],
        },
        {
          kind: "write",
          title: "The first question",
          prompt:
            "The question is always: less than `cut` hours? Work out for every cut how many mistakes both groups make together. Print the best cut and its number of mistakes",
          lang: "py",
          fold: `${NP}\n${MISTAKES}`,
          before: `${NP}\n${MISTAKES}\n\n${listeners(LISTENERS)}\ncuts = np.arange(1, 13)\n`,
          solution:
            "totals = [\n    mistakes(stopped[hours < cut]) + mistakes(stopped[hours >= cut])\n    for cut in cuts\n]\nbest = np.argmin(totals)\nprint(cuts[best], totals[best])",
          expected: "7 2",
          cases: [
            {
              when: "it's the people with many hours who stopped",
              before: `${NP}\n${MISTAKES}\n\nhours = np.array([1, 2, 3, 4, 9, 12])\nstopped = np.array([0, 0, 0, 1, 1, 1])\ncuts = np.arange(1, 13)\n`,
              expected: "4 0",
            },
          ],
          hints: [
            "One cut makes two groups. Its score is the mistakes of the one plus those of the other",
            "stopped[hours < cut] is the first group. Do that for every cut, like with the bills, and look for the lowest",
            "Make a list of mistakes(stopped[hours < cut]) + mistakes(stopped[hours >= cut]) for cut in cuts. np.argmin gives the slot for cuts and for that list",
          ],
        },
        {
          kind: "quiz",
          title: "Which question first",
          question:
            "20 people, and 10 of them stopped. Which question should the tree ask first?",
          code: {
            lang: "text",
            src: "A  yes: 5 stopped, 5 stayed\n   no:  5 stopped, 5 stayed\n\nB  yes: 6 stopped, 0 stayed\n   no:  4 stopped, 10 stayed\n\nC  yes: 9 stopped, 1 stayed\n   no:  1 stopped, 9 stayed",
          },
          options: [
            "A, because it makes two equal groups",
            "B, because one of its groups is completely pure",
            "C, because it makes the fewest mistakes in total",
          ],
          answer: 2,
          why: "C is wrong about 2 people, B about 4 and A about 10. One pure group looks good, but both groups count",
        },
        {
          kind: "write",
          title: "Write the tree down",
          prompt:
            "This is what the tree found. Under 7 hours, it also asks about the months: 12 or less, and it says 1, else 0. From 7 hours up it always says 0. Write the inside of `stops`, so it gives back that 1 or 0",
          lang: "py",
          before: "def stops(hours, months):",
          after:
            "\nprint(stops(3, 2))\nprint(stops(3, 20))\nprint(stops(10, 2))",
          solution:
            "    if hours < 7 and months <= 12:\n        return 1\n    return 0",
          expected: "1\n0\n0",
          cases: [
            {
              when: "it's exactly 12 months, or exactly 7 hours",
              after: "\nprint(stops(6, 12))\nprint(stops(7, 5))",
              expected: "1\n0",
            },
          ],
          visual: {
            kind: "plot",
            axes: ["hours last week", "months with the app"],
            x: [0, 14],
            y: [0, 20],
            points: LISTENERS,
            kinds: ["Stayed", "Stopped"],
            side: "stops(x, y)",
          },
          hints: [
            "Only one road through the tree ends in a 1",
            "Two things have to be true for a 1. Everything else is a 0",
            "If hours < 7 and months <= 12, return 1. Below that, in line with the if, return 0",
          ],
        },
        {
          kind: "read",
          title: "What a library finds",
          body: "scikit-learn finds the same questions, and it can print them. It doesn't count mistakes, it measures how mixed a group is with a number called Gini. It asks for 7 hours or less, so only at exactly 7 it goes the other way than yours. Look at `max_depth`: that's how many questions in a row it may ask, and it's yours to choose.",
          code: {
            lang: "python",
            src: 'from sklearn.tree import DecisionTreeClassifier, export_text\n\nmodel = DecisionTreeClassifier(max_depth=2, random_state=0)\nmodel.fit(X, stopped)\nprint(export_text(model, feature_names=["hours", "months"]))\n# |--- hours <= 7.00\n# |   |--- months <= 12.00\n# |   |   |--- class: 1\n# |   |--- months >  12.00\n# |   |   |--- class: 0\n# |--- hours >  7.00\n# |   |--- class: 0',
          },
        },
      ],
    },
    {
      slug: "learned-by-heart",
      title: "Learned by heart",
      summary: "Catch a model that's only good at what it has seen",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Right about everyone it knows",
          body: "A tree can keep asking until everybody has a group of their own. Then it makes no mistakes on the training set, because it learned everyone by heart, also the odd ones. That's called overfitting. New people have other oddities, so there it does worse than a simple tree. The training set can't show you that. The validation set can.",
          figure: "by-heart",
        },
        {
          kind: "write",
          title: "Ten questions deep",
          prompt:
            "`grow` builds a tree and `predict` gives its guesses for a table, and you don't have to read how. Grow one on the training set that may ask 10 questions in a row. Print which part of the training set it gets wrong, and then which part of the validation set, both rounded to 2 decimals",
          lang: "py",
          files: [
            { name: "tree.py", src: TREE, folded: true },
            { name: "app.py", src: APP, folded: true },
          ],
          before: `${NP}from app import X_train, y_train, X_check, y_check\nfrom tree import grow, predict\n`,
          solution:
            "tree = grow(X_train, y_train, 10)\nprint(round(np.mean(predict(tree, X_train) != y_train), 2))\nprint(round(np.mean(predict(tree, X_check) != y_check), 2))",
          expected: "0.0\n0.35",
          visual: {
            kind: "plot",
            axes: ["hours last week", "months with the app"],
            x: [0, 8.6],
            y: [0, 21.5],
            points: CROWD,
            kinds: ["Stayed", "Stopped"],
            side: "predict(tree, np.array([[x, y]]))[0]",
          },
          hints: [
            "One tree, two piles to look at",
            "Wrong is where the guess isn't the real answer. The mean of that check is the part that's wrong",
            "tree is grow(X_train, y_train, 10). Print np.mean(predict(tree, X_train) != y_train), rounded, and the same for the validation set",
          ],
        },
        {
          kind: "write",
          title: "Two curves",
          prompt:
            "Grow a tree for every depth from 1 to 10. Add a pair to `seen` with the depth and the part of the training set it gets wrong, and one to `fresh` with the depth and the part of the validation set",
          lang: "py",
          files: [
            { name: "tree.py", src: TREE, folded: true },
            { name: "app.py", src: APP, folded: true },
          ],
          before: `${NP}from app import X_train, y_train, X_check, y_check\nfrom tree import grow, predict\n\nseen = []\nfresh = []\n`,
          after:
            "\nprint(seen[0][0], fresh[-1][0])\nprint([round(float(wrong), 2) for depth, wrong in seen])\nprint([round(float(wrong), 2) for depth, wrong in fresh])",
          solution:
            "for depth in range(1, 11):\n    tree = grow(X_train, y_train, depth)\n    seen.append([depth, np.mean(predict(tree, X_train) != y_train)])\n    fresh.append([depth, np.mean(predict(tree, X_check) != y_check)])",
          expected:
            "1 10\n[0.19, 0.19, 0.14, 0.11, 0.06, 0.03, 0.01, 0.0, 0.0, 0.0]\n[0.3, 0.3, 0.26, 0.29, 0.35, 0.32, 0.36, 0.35, 0.35, 0.35]",
          visual: {
            kind: "plot",
            axes: ["questions in a row", "part that's wrong"],
            x: [0, 11],
            y: [0, 0.4],
            kinds: ["Training set", "Validation set"],
            curves: "[seen, fresh]",
          },
          hints: [
            "It's the step before, ten times, and you keep the numbers instead of printing them",
            "range(1, 11) gives the depths. In every round, grow one tree and append one pair to each list",
            "In the loop: tree = grow(X_train, y_train, depth). Then append [depth, np.mean(predict(tree, X_train) != y_train)] to seen, and the same with the validation set to fresh",
          ],
        },
        {
          kind: "quiz",
          title: "Read the two curves",
          question:
            "These are the two curves you just drew, as numbers. How deep do you make the tree?",
          code: {
            lang: "text",
            src: "questions    1    2    3    4    5   10\ntraining   .19  .19  .14  .11  .06    0\nvalidation .30  .30  .26  .29  .35  .35",
          },
          options: [
            "10 deep, because then it makes no mistakes on the training set",
            "3 deep, because it does best on people it hasn't seen",
            "1 deep, because the simplest tree is always the safest",
          ],
          answer: 1,
          why: "Past 3 the training set still gets better and new people get worse. So from there on it only learns these 100 people by heart. One question is too simple: it's worse on both than three",
        },
        {
          kind: "sort",
          title: "Too much or too little",
          question: "What's going on with each of these models?",
          groups: ["By heart", "Too simple"],
          items: [
            {
              text: "0% wrong on the training set and 35% on new people",
              group: 0,
              why: "That gap is the sign. What it knows only goes for the people it has seen",
            },
            {
              text: "31% wrong on both sets, and other models get 15%",
              group: 1,
              why: "It's bad at people it has seen too. So it can't even describe what's in front of it",
            },
            {
              text: "It asks one neighbor, and the two kinds are mixed up in the data",
              group: 0,
              why: "In the training set everyone's nearest neighbor is themselves, so it's always right there. One odd person also decides for everybody around them",
            },
            {
              text: "A straight line for prices that go up, and then down again",
              group: 1,
              why: "However you turn its knobs, a straight line can't bend. More training doesn't change that",
            },
            {
              text: "A tree where most groups at the end hold one person",
              group: 0,
              why: "A rule for one person isn't a rule. It has written down names, in a roundabout way",
            },
          ],
          hint: "Compare the training set with new people. Is there a big gap, or is it bad at both?",
        },
        {
          kind: "quiz",
          title: "A hundred percent",
          question:
            "A colleague's model is right about all 5,000 rows it was trained on. They're proud. What do you ask first?",
          options: [
            "If it can go deeper, so it gets even smarter",
            "How it does on rows it has never seen",
            "If 5,000 rows are enough for a model",
          ],
          answer: 1,
          why: "Being right about everyone it learned from says nothing yet, a list with 5,000 answers can do that too. A deep tree isn't a smart tree",
        },
      ],
    },
    {
      slug: "the-answer-leaked-in",
      title: "The answer leaked in",
      summary: "Find the column that knows too much",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "A letter from tomorrow",
          body: "A model spots pneumonia almost perfectly. It found one very good column: who gets antibiotics. But a doctor only writes that down after finding the pneumonia. That's a leak: a column that was filled in when the answer was known already. There's no error and no warning, only a score that's too good. When a new patient walks in, that column is still empty.",
          figure: "tomorrow",
        },
        {
          kind: "write",
          title: "Ask every column",
          prompt:
            "A leak often gives itself away when you look at one column at a time. For each column, print its name and in which part of the rows it's the same as `sick`, rounded to 2 decimals",
          lang: "py",
          before: CLINIC(PATIENTS),
          solution:
            "for i in range(len(names)):\n    print(names[i], round(np.mean(rows[:, i] == sick), 2))",
          expected: "fever 0.75\ncough 0.69\nantibiotics 0.94",
          cases: [
            {
              when: "there are only 6 patients",
              before: CLINIC([
                [1, 0, 1, 1],
                [0, 0, 1, 1],
                [1, 1, 1, 1],
                [0, 1, 0, 0],
                [1, 0, 0, 0],
                [0, 0, 0, 0],
              ]),
              expected: "fever 0.67\ncough 0.5\nantibiotics 1.0",
            },
          ],
          hints: [
            "It's one small question, asked three times. You need the number of the column and its name",
            "range(len(names)) gives the numbers. rows[:, i] is a whole column, and you know how to compare it with sick",
            "In the loop, print names[i] and np.mean(rows[:, i] == sick), rounded",
          ],
        },
        {
          kind: "write",
          title: "The first real patient",
          prompt:
            "This model simply trusts the antibiotics. Make `live`, a table like `rows` but with a 0 in column 2 for everyone, because at the front door nobody has pills yet. Then print the recall on `rows`, and the recall on `live`. Leave `rows` as it is",
          lang: "py",
          before: `${CLINIC(PATIENTS)}
def model(table):
    return table[:, 2]
`,
          after: "\nprint(rows[0], live.sum(axis=0))",
          solution:
            "live = rows.copy()\nlive[:, 2] = 0\nprint(model(rows)[sick == 1].mean())\nprint(model(live)[sick == 1].mean())",
          expected: "0.875\n0.0\n[1 1 1] [8 9 0]",
          cases: [
            {
              when: "there are only 4 patients",
              before: `${CLINIC([
                [1, 0, 1, 1],
                [0, 1, 0, 1],
                [1, 1, 0, 0],
                [0, 0, 0, 0],
              ])}
def model(table):
    return table[:, 2]
`,
              expected: "0.5\n0.0\n[1 0 1] [2 2 0]",
            },
          ],
          hints: [
            "Two tables, one model. And remember what happens with two tags on one table",
            "Copy it first, then give a whole column of the copy one value. Recall is the mean of the guesses of the people who are sick",
            "live = rows.copy(), then live[:, 2] = 0. Print model(rows)[sick == 1].mean(), and the same with live",
          ],
        },
        {
          kind: "sort",
          title: "Known in time",
          question:
            "Every Monday, an app guesses who will cancel that week. It learned from a table of last year. Which columns can it use?",
          groups: ["Known on Monday", "Comes too late"],
          items: [
            {
              text: "How many songs they played in the week before",
              group: 0,
              why: "That week is over when the guess is made",
            },
            {
              text: 'What they answered to "why are you leaving?"',
              group: 1,
              why: "Only people who already left get that question. So any answer in it gives them away",
            },
            {
              text: "Calls to the help desk, counted over the whole year",
              group: 1,
              why: "The count goes on after the guess, and people who cancel call about it. Stop counting at that Monday, and it's fine",
            },
            {
              text: "The month they signed up",
              group: 0,
              why: "It's old news and it never changes",
            },
            {
              text: "Whether the account is closed, from the customer table as it is now",
              group: 1,
              why: "That's the answer itself, under another name. The table shows today and not how it was back then",
            },
          ],
          hint: "Stand at the moment of the guess. Is this number already there, and would it be the same number?",
        },
        {
          kind: "quiz",
          title: "Five photos of each patient",
          question:
            "There are 5,000 skin photos of 1,000 patients, five of each. Someone shuffles the photos and keeps 1,000 back for the test. The score is great. In another hospital it's much worse. What's the likeliest leak?",
          options: [
            "The test set was too small to say anything",
            "Shuffling destroyed the order of the photos",
            "The same patients are in both piles, so it can recognize them",
          ],
          answer: 2,
          why: "Nearly every patient in the test also has photos in the training set. So it can learn whose skin it is instead of what's wrong with it. Split by patient, not by photo",
        },
        {
          kind: "quiz",
          title: "How you notice",
          question:
            "What does a leak usually look like when you run your code?",
          options: [
            "A score that's much better than you'd expect",
            "An error about a column that doesn't fit",
            "A loss that goes up instead of down",
          ],
          answer: 0,
          why: "Nothing breaks, and everybody is happy. So when a number is suddenly great, don't celebrate yet. Ask which column did it, and when it gets filled in. A column can be honestly good too, so the timing decides and not the score",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Who will leave",
      summary: "Fix a model that's too good to be true",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Bima's gym",
          body: "Every month some members quit Bima's gym. A phone call in time keeps them, but who to call? A call to someone who'd stay anyway costs 5, and a member he loses costs 60. His nephew made a model that's right about 99% of the time. It ran for a month and never warned him about anybody. Find out why, and make one that works.",
        },
        {
          kind: "write",
          title: "What did it look at",
          prompt:
            "`members.csv` has a row per member. Their visits and their months as a member were written down on the first of the month. The money paid back and if they left were added at the end. `np.loadtxt` makes a table of it. `alone` tells how often you'd be right with the best single question about one column. For each column but the last, print its name and what `alone` gives for it, rounded to 2 decimals",
          lang: "py",
          files: [{ name: "members.csv", src: MEMBERS, folded: true }],
          before: `${OPEN}
def alone(column):
    parts = []
    for cut in np.unique(column):
        part = np.mean((column >= cut) == left)
        parts.append(max(part, 1 - part))
    return max(parts)

names = ["visits", "months", "refund"]
`,
          solution:
            "for i in range(len(names)):\n    print(names[i], round(alone(members[:, i]), 2))",
          expected: "visits 0.85\nmonths 0.81\nrefund 0.99",
          cases: [
            {
              when: "the file only has the first 40 members",
              files: [members(ROWS.slice(0, 40))],
              expected: "visits 0.9\nmonths 0.8\nrefund 1.0",
            },
          ],
          hints: [
            "It's the same question for three columns",
            "Loop over the numbers of the columns. Each number gives you a name and a column of members",
            "For i in range(len(names)), print names[i] and alone(members[:, i]), rounded",
          ],
        },
        {
          kind: "write",
          title: "Start over with three piles",
          prompt:
            "Money only gets paid back after someone has left. So take `X` with the first two columns only. The rows are shuffled already. The first 120 are for training, the next 60 to choose with, and the rest is for the test. Make `X_train`, `X_check` and `X_test`, and cut `left` into `y_train`, `y_check` and `y_test` the same way",
          lang: "py",
          files: [{ name: "members.csv", src: MEMBERS, folded: true }],
          before: OPEN,
          after:
            "\nprint(X_train.shape, X_check.shape, X_test.shape)\nprint(y_train.sum(), y_check.sum(), y_test.sum())\nprint(X_check[0], X_test[0])",
          solution:
            "X = members[:, :2]\nX_train, X_check, X_test = X[:120], X[120:180], X[180:]\ny_train, y_check, y_test = left[:120], left[120:180], left[180:]",
          expected:
            "(120, 2) (60, 2) (60, 2)\n29.0 22.0 19.0\n[10. 20.] [10. 10.]",
          cases: [
            {
              when: "the members are in another order",
              files: [members(ROWS.toReversed())],
              expected:
                "(120, 2) (60, 2) (60, 2)\n41.0 12.0 17.0\n[ 2. 27.] [ 4. 22.]",
            },
          ],
          hints: [
            "First the columns, then the rows. And both tables get cut at the same places",
            "members[:, :2] has the two columns that are known in time. A piece of rows is X[from:to]",
            "The pieces are [:120], [120:180] and [180:], once for X and once for left",
          ],
        },
        {
          kind: "write",
          title: "Choose with the second pile",
          prompt:
            "`chances(rows, k)` asks the `k` nearest members of the training set, and it scales for you. `cost(guess, real)` gives Bima's bill. Try every `k` in 1, 5 and 15 with every cut in 0.1, 0.3, 0.5 and 0.7, where a member gets a call at the cut or above it. Print the lowest bill on the pile you choose with, and then the `k` and the cut that gave it",
          lang: "py",
          files: [{ name: "members.csv", src: MEMBERS, folded: true }],
          fold: PILES,
          before: `${TOOLS}\n`,
          solution:
            "best = None\nfor k in [1, 5, 15]:\n    for cut in [0.1, 0.3, 0.5, 0.7]:\n        bill = cost(chances(X_check, k) >= cut, y_check)\n        if best is None or bill < best[0]:\n            best = [bill, k, cut]\nprint(best[0], best[1], best[2])",
          expected: "40 5 0.1",
          cases: [
            {
              when: "the members are in another order",
              files: [members(ROWS.toReversed())],
              expected: "30 5 0.3",
            },
            {
              when: "the last 100 members come first",
              files: [members([...ROWS.slice(140), ...ROWS.slice(0, 140)])],
              expected: "35 15 0.3",
            },
          ],
          hints: [
            "Two choices at once, so it's a loop inside a loop. Keep the best one you've seen so far",
            "For one pair, the guesses are chances(X_check, k) >= cut, and cost compares them with y_check. When the bill is lower than the lowest so far, remember all three",
            "Start best at None. In both loops, work out the bill. If best is None or the bill is under best[0], best becomes [bill, k, cut]. Print its three parts after the loops",
          ],
        },
        {
          kind: "write",
          title: "Open the envelope",
          prompt:
            "You chose `k` and `cut`, so now you may open the last pile, once. Expect a higher bill than the 40 you chose with, because that one was partly luck. Print four things on lines of their own: the precision and the recall, both rounded to 2 decimals, the bill, and what the bill would be if Bima just called everybody, so a guess of all ones, `np.ones(60)`",
          lang: "py",
          files: [{ name: "members.csv", src: MEMBERS, folded: true }],
          fold: PILES,
          before: `${TOOLS}\n\nk = 5\ncut = 0.1\n`,
          solution:
            "guess = chances(X_test, k) >= cut\nprint(round(y_test[guess].mean(), 2))\nprint(round(guess[y_test == 1].mean(), 2))\nprint(cost(guess, y_test))\nprint(cost(np.ones(60), y_test))",
          expected: "0.82\n0.95\n80\n205",
          cases: [
            {
              when: "you had chosen 15 neighbors and a cut at 0.3",
              before: `${TOOLS}\n\nk = 15\ncut = 0.3\n`,
              expected: "0.89\n0.84\n190\n205",
            },
          ],
          hints: [
            "Make the guesses for the test set first. Everything else is a question about them",
            "Precision looks at who gets a call, recall at who really left. Calling everybody is one more guess for the same 60 people, and cost takes that too",
            "guess is chances(X_test, k) >= cut. Precision is y_test[guess].mean(), recall is guess[y_test == 1].mean(). The last line is cost(np.ones(60), y_test)",
          ],
        },
        {
          kind: "essay",
          title: "Mine was 99% right",
          question:
            'Bima\'s nephew writes: "Mine was right 99% of the time, and yours is wrong about 5 of the 60 people. Why would my uncle use yours?" Explain to him why his score fell apart in real life, and why your model is the better one for Bima, with the numbers of the last step',
          points: [
            "His model used the money that was paid back, and that's only known after someone has left. For members who are still there it's always empty, so it can't warn about anybody",
            "The new numbers come from members it never saw and that didn't help to choose anything, so they're a fair estimate for real life (recall 0.95, precision 0.82). That 60 people is few and the numbers can move is a bonus, not needed",
            "What counts is the bill: a lost member costs 60 and a needless call 5. This model costs 80, and calling everybody costs 205, so a few needless calls are worth it",
          ],
          sample:
            "Your model looked at the refunds. Those are only paid after someone has quit, so in the old table they gave the answer away. For members who are still here that column is always 0, so your model says everybody stays. I left it out and tested on 60 members that I hadn't used for anything else. Of the people who left, it finds 95%, and 82% of the calls go to someone who really was about to leave. It does make a few needless calls, but those cost 5 each and a lost member costs 60. All in all the bill is 80, against 205 if your uncle calls everybody. It's only 60 people, so next month the numbers will be a bit different, but not by that much.",
        },
      ],
    },
  ],
})
