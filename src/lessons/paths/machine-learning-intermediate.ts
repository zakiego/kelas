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
      title: "Guess yes or no",
      summary:
        "Turn a score into a chance, and train the model with another loss",
      blocks: [
        {
          kind: "read",
          title: "The sigmoid turns a score into a chance",
          body: "Is this mail spam? The label is 1 for spam and 0 for a normal mail. When you guess that with a straight line, the guess can go above 1. For a mail with 10 links it could say 1.4, and as a chance that means nothing.\n\nLogistic regression solves this in two steps. First a line gives a score, like in Basic. Then the sigmoid turns the score into a chance between 0 and 1. A score of 0 becomes 0.5. A high score gets close to 1, and a low one close to 0.\n\nIn the code below, `np.exp(-score)` is about 2.718 to the power of minus the score. A score of 3 becomes 0.95, and a score of -3 becomes 0.05.",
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
          title: "Work out the chance of spam from the links",
          prompt:
            "The model has two knobs. The score starts at `start`, and goes up by `per_link` for every link in the mail. Write the inside of `chance`: it gets the number of links and returns the chance that the mail is spam",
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
            "There are two steps: a line gives a score, and the sigmoid turns it into a chance",
            "The score is worked out like the price of a house: one knob is added, and the other is multiplied by the number of links",
            "Work out start + per_link * links, give that to sigmoid, and return the result",
          ],
        },
        {
          kind: "quiz",
          title: "What a chance of 0.7 means",
          question:
            "Ten different mails each get a chance of 0.7 of being spam. Over many mails, the chances of this model turn out to be right. How many of the ten do you expect to be spam?",
          options: [
            "All ten, because 0.7 is more than a half",
            "About seven",
            "You can't say, because each of them is 70% spam",
          ],
          answer: 1,
          why: "A chance of 0.7 means that about 70 out of 100 mails like this are spam. For ten mails, that's 10 × 0.7 = 7. The other three or so are normal mails, and that doesn't make the model wrong. A single mail is never 70% spam: it is spam, or it isn't, and the model can't tell for sure",
        },
        {
          kind: "read",
          title: "Log loss counts a sure mistake heavily",
          body: "In Basic the loss was the squared miss. Here a miss is never more than 1, so a model that's completely sure and wrong would get a loss of at most 1. That's low for such a bad mistake.\n\nLog loss looks at the chance the model gave to what really happened. Say it gives a mail a chance of 0.9 of being spam. If it's spam, that number is 0.9. If it isn't, it's only 0.1.\n\nThe loss is minus the logarithm of that number. In the code below, 0.9 gives a loss of 0.11, and 0.01 gives 4.61. The closer the number is to 0, the higher the loss, and it has no maximum.",
          code: {
            lang: "python",
            src: "import numpy as np\n\n# np.log undoes np.exp, and below 1 it goes under 0\n# the chance given to what really happened\nprint(round(-np.log(0.9), 2)) # 0.11\nprint(round(-np.log(0.5), 2)) # 0.69\nprint(round(-np.log(0.01), 2)) # 4.61",
          },
        },
        {
          kind: "write",
          title: "Work out the log loss of four mails",
          prompt:
            "`chances` has the chance of spam for each mail, and `spam` has a 1 for the mails that really are spam. Print the log loss, rounded to 2 decimals. That's the mean of the losses of all the mails. If a mail isn't spam, the chance of what really happened is 1 minus its number in `chances`. `np.where(check, a, b)` takes `a` where the check is true and `b` everywhere else",
          lang: "py",
          before: `${NP}\nchances = np.array([0.9, 0.2, 0.6, 0.05])\nspam = np.array([1, 0, 0, 1])\n`,
          solution:
            "given = np.where(spam == 1, chances, 1 - chances)\nprint(round(np.mean(-np.log(given)), 2))",
          expected: "1.06",
          cases: [
            {
              when: "the model gives every mail a chance of 0.5",
              before: `${NP}\nchances = np.array([0.5, 0.5])\nspam = np.array([1, 0])\n`,
              expected: "0.69",
            },
            {
              when: "the model is almost sure and right every time",
              before: `${NP}\nchances = np.array([0.99, 0.02, 0.97])\nspam = np.array([1, 0, 1])\n`,
              expected: "0.02",
            },
          ],
          hints: [
            "First find out, for each mail, which chance the model gave to what really happened. The loss comes after that",
            "For a spam mail that's the chance itself. For a normal mail it's 1 minus the chance. np.where can choose between the two",
            "Keep np.where(spam == 1, chances, 1 - chances) in a variable. Then take -np.log of it, and print the mean, rounded",
          ],
        },
        {
          kind: "write",
          title: "Train the spam model",
          prompt:
            "With log loss, there's a short formula for each slope. A miss is the chance minus the real label. The slope for `start` is the mean of all the misses, and the slope for `per_link` is the mean of the misses times `links`. Write the rest of the round: work out both slopes first, then move both knobs one step to a lower loss, with `rate` as the learning rate",
          lang: "py",
          fold: SIGMOID,
          before: WALK(mails(MAILS.links, MAILS.spam)),
          after: "\nprint(round(start, 1), round(per_link, 1))",
          solution:
            "    misses = chances - spam\n    a = np.mean(misses)\n    b = np.mean(misses * links)\n    start = start - rate * a\n    per_link = per_link - rate * b",
          expected: "-2.7 0.8",
          cases: [
            {
              when: "there are other mails",
              before: WALK(mails([1, 2, 3, 4, 6, 8], [0, 1, 0, 0, 1, 1])),
              expected: "-2.4 0.6",
            },
            {
              when: "the loop runs only 5 rounds",
              before: WALK(mails(MAILS.links, MAILS.spam), 5),
              expected: "-0.2 0.2",
            },
          ],
          visual: { ...MAIL_CHART, line: "sigmoid(start + per_link * x)" },
          hints: [
            "It's gradient descent with two knobs, like in Basic. Only the way to work out the slopes is new",
            "Keep chances - spam in a variable, because you need it for both slopes. Each knob then moves against its own slope",
            "With the misses in misses, the slopes are np.mean(misses) and np.mean(misses * links). Subtract from each knob rate times its slope",
          ],
        },
      ],
    },
    {
      slug: "when-99-is-bad",
      title: "When an accuracy of 99% is bad",
      summary: "See why a model that's almost always right can be useless",
      blocks: [
        {
          kind: "read",
          title: "Accuracy hides mistakes about rare cases",
          body: "Accuracy is the part of the guesses that's right. It sounds like a fair score, but it can fool you when one of the two answers is rare.\n\nSay 10 of 1,000 people have an illness. A model that says \"healthy\" to everyone is right about the 990 others, so its accuracy is 990 / 1,000 = 99%. But it doesn't find any of the 10 sick people.\n\nSo compare an accuracy with a baseline first, like the average price in Basic. Here the baseline is to always give the most common answer. In the drawing there are 100 people, one in each window, and the red window is the one who's ill.",
          figure: "windows",
        },
        {
          kind: "write",
          title: "The accuracy of always saying healthy",
          prompt:
            "In `sick`, a 1 is a person who's ill and a 0 is a healthy one. Print the accuracy of a model that says 0 to everyone",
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
            "Accuracy is the part of the guesses that are the same as the real answer",
            "The guess is always 0, so the model is right about everyone who has a 0 in sick. One check can compare the whole array",
            "The mean of a check is the part that's true. So take the mean of sick == 0",
          ],
        },
        {
          kind: "quiz",
          title: "Choose a model for a hospital",
          question:
            "Another model has an accuracy of 97%. It finds 8 of the 10 sick people, and it also calls in 28 healthy people. The model that always says healthy has 99%. Which one would you use in a hospital?",
          options: [
            "The one with 99%, because it's wrong less often",
            "The one with 97%, because it finds sick people",
            "Neither, because a model under 99% isn't good enough",
          ],
          answer: 1,
          why: "The model with 97% makes 30 mistakes: 28 healthy people get a visit they didn't need, and 2 sick people are missed. The one with 99% makes only 10 mistakes, but every one of them is a sick person who's sent home. Accuracy counts all mistakes the same, and in a hospital they aren't the same",
        },
        {
          kind: "write",
          title: "Check how many sick people are found",
          prompt:
            "`guess` has the answers of the model, and `sick` has what's really true. Print two numbers, both rounded to 2 decimals. First the accuracy. Then look at only the people who are really sick, and print which part of them got a 1 from the model",
          lang: "py",
          before: `${NP}\nsick = np.array([0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1])\nguess = np.array([0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0])\n`,
          solution:
            "print(round(np.mean(guess == sick), 2))\nprint(round(guess[sick == 1].mean(), 2))",
          expected: "0.75\n0.33",
          cases: [
            {
              when: "it finds every sick person but also calls in healthy ones",
              before: `${NP}\nsick = np.array([1, 0, 0, 0, 1])\nguess = np.array([1, 1, 1, 0, 1])\n`,
              expected: "0.6\n1.0",
            },
          ],
          hints: [
            "The first number is about everyone. The second is only about the people who are sick",
            "A check between square brackets keeps only a part of an array. Use that to keep the guesses for the people who are sick",
            "guess[sick == 1] has only the guesses for the sick people. Its mean is the part that got a 1",
          ],
        },
        {
          kind: "sort",
          title: "When accuracy says enough about a model",
          question:
            "You only get to see the accuracy of a model. In which of these cases does that tell you if the model is good?",
          groups: ["Accuracy is enough", "You need more"],
          items: [
            {
              text: "Cats or dogs in photos, half of each, and it doesn't matter which one it mixes up",
              group: 0,
              why: "Always saying cat is right only half the time, and both mistakes are equally bad. So a high number means it really knows the difference",
            },
            {
              text: "Payments with a stolen card, about 3 in every 1,000",
              group: 1,
              why: "A model that says fine to every payment is right 99.7% of the time, and it never finds a stolen card",
            },
            {
              text: "Half the mails are spam, but losing a job offer is far worse than reading one spam mail",
              group: 1,
              why: "Neither answer is rare here. But one mistake is far worse than the other, and you can't see which one the model makes",
            },
            {
              text: "Which of two equally strong teams wins, for a game among friends",
              group: 0,
              why: "Neither answer is rare, and both wrong guesses are equally bad",
            },
            {
              text: "Screws from a machine, where 1 in 500 is broken",
              group: 1,
              why: "A model that says every screw is fine is right 99.8% of the time, and all the broken ones go to customers",
            },
          ],
          hint: "Ask two questions. Could a model that always says the same thing score high? And are both mistakes equally bad?",
        },
      ],
    },
    {
      slug: "precision-and-recall",
      title: "Precision and recall",
      summary:
        "Measure false alarms and missed cases, each with its own number",
      blocks: [
        {
          kind: "read",
          title: "Two numbers for two kinds of mistakes",
          body: "A model that answers yes or no can be wrong in two ways. It says yes and it isn't true: a false alarm. Or it says no and it is true: a missed case. So you need two numbers.\n\nPrecision asks: of everything that got a yes, which part is right? Recall asks: of everything that should get a yes, which part did?\n\nIn the drawing, picking a mushroom is a yes. The robot picks 4 mushrooms and 3 of them are good, so its precision is 3 / 4. There were 6 good ones in the forest, so its recall is 3 / 6. When it picks everything, its recall is perfect, but its precision drops to 6 / 10.",
          figure: "mushrooms",
        },
        {
          kind: "write",
          title: "Work out the precision",
          prompt:
            "`picked` has a 1 for every mushroom that the robot took, and `good` has a 1 for every mushroom you can eat. Print the precision",
          lang: "py",
          before: `${NP}\npicked = np.array([1, 0, 1, 1, 0, 0, 1, 0, 0, 0])\ngood = np.array([1, 1, 1, 0, 0, 1, 1, 0, 0, 1])\n`,
          solution: "print(good[picked == 1].mean())",
          expected: "0.75",
          cases: [
            {
              when: "the robot took everything",
              before: `${NP}\npicked = np.array([1, 1, 1, 1, 1])\ngood = np.array([1, 0, 0, 0, 1])\n`,
              expected: "0.4",
            },
            {
              when: "the robot took only one, and it's a good one",
              before: `${NP}\npicked = np.array([0, 0, 1, 0])\ngood = np.array([1, 1, 1, 1])\n`,
              expected: "1.0",
            },
          ],
          hints: [
            "Precision is only about the mushrooms that were picked. The ones that are still in the forest don't count",
            "In the last lesson you kept the guesses for the people who were sick. Here you keep the mushrooms that were picked. What do you want to know about those?",
            "Take a part of good with the check picked == 1, and then its mean. Without == 1, the 0s and 1s would be used as slot numbers",
          ],
        },
        {
          kind: "write",
          title: "Write a function for both numbers",
          prompt:
            "Write the inside of `scores`: it gets the guesses and the real answers, both with a 1 for yes, and returns two values. First the precision, then the recall",
          lang: "py",
          before: `${NP}\ndef scores(guess, real):`,
          after:
            "\nguess = np.array([1, 0, 1, 1, 0, 0, 1, 0, 0, 0])\nreal = np.array([1, 1, 1, 0, 0, 1, 1, 0, 0, 1])\nprecision, recall = scores(guess, real)\nprint(precision, recall)",
          solution:
            "    precision = real[guess == 1].mean()\n    recall = guess[real == 1].mean()\n    return precision, recall",
          expected: "0.75 0.5",
          cases: [
            {
              when: "the model says yes to everything",
              after:
                "\nguess = np.array([1, 1, 1, 1])\nreal = np.array([1, 0, 0, 0])\nprecision, recall = scores(guess, real)\nprint(precision, recall)",
              expected: "0.25 1.0",
            },
            {
              when: "the model says yes only once and misses most of them",
              after:
                "\nguess = np.array([1, 0, 0, 0, 0])\nreal = np.array([1, 1, 1, 1, 0])\nprecision, recall = scores(guess, real)\nprint(precision, recall)",
              expected: "1.0 0.25",
            },
          ],
          hints: [
            "You've worked out both numbers before: precision in the last exercise, and recall for the sick people in the last lesson",
            "For precision, keep what got a yes and look if it's really true. For recall, keep what's really true and look if it got a yes",
            "Precision is real[guess == 1].mean(). For recall, real and guess change places. Return both, with a comma between them",
          ],
        },
        {
          kind: "quiz",
          title: "Precision and recall of a model that always says sick",
          question:
            "A model says sick to all 1,000 people, and 10 of them really are. What are its precision and its recall?",
          options: [
            "Precision 0.01, recall 1.0",
            "Precision 1.0, recall 0.01",
            "Precision 0.99, recall 0",
          ],
          answer: 0,
          why: "The model calls 1,000 people sick, and 10 of them are, so the precision is 10 / 1,000 = 0.01. All 10 sick people got a yes, so the recall is 10 / 10 = 1.0. That's why a perfect recall says nothing on its own: you get it by always saying yes",
        },
        {
          kind: "sort",
          title: "Which mistake is worse",
          question:
            "Each of these can go wrong in two ways. Which mistake is worse here?",
          groups: ["False alarm", "Missed case"],
          items: [
            {
              text: "A filter moves mails to a spam folder that nobody ever opens",
              group: 0,
              why: "A job offer in that folder is lost, because nobody looks there. A spam mail in the inbox only takes a second to delete",
            },
            {
              text: "A first blood check, and everyone who's positive gets a second, better one",
              group: 1,
              why: "The second check sorts out the healthy people. A sick person who's sent home never gets that second check",
            },
            {
              text: "The smoke detector on the ceiling of a hotel room",
              group: 1,
              why: "If it goes off for nothing, people stand outside for a while. If it stays silent during a fire, they can die",
            },
            {
              text: "A shop closes an account forever, without a warning, when it looks like fraud",
              group: 0,
              why: "An honest customer loses the account and can't get it back. A fraud that isn't noticed costs the shop one order",
            },
            {
              text: "An app tells you if the mushroom in your photo is poisonous",
              group: 1,
              why: "If it calls a good mushroom poisonous, you throw away a snack. If it doesn't warn you about a poisonous one, you can die",
            },
          ],
          hint: "Who's hurt when the model says yes and it's wrong? And who's hurt when it says no and it's wrong?",
        },
        {
          kind: "essay",
          title: "A heart check with a precision of 0.98",
          question:
            "Your boss writes: \"Our heart check has a precision of 0.98! That's excellent, we launch on Monday.\" You looked it up: of the 200 people with a heart problem, it found 48. Explain what the 0.98 says and what it doesn't say, and what you'd do before Monday.",
          points: [
            "A precision of 0.98 only says that the people it calls sick almost always are. It says nothing about the people it didn't call",
            "It misses 152 of the 200 sick people, so its recall is only 0.24, and those people are sent home thinking they're fine",
            "For a heart check a missed person is worse than a needless second look, so recall has to go up before launch, even if precision drops",
          ],
          sample:
            "The 0.98 means that when the check says you have a heart problem, that's almost always true. It doesn't say how many people it misses. We know that number: it found 48 of 200, so 152 people with a heart problem would go home and think they're fine. That's a recall of 0.24. A healthy person who gets checked again loses an afternoon, but a sick person we miss can die. So before we launch I'd let it warn at a much lower chance, accept more false alarms, and look at both numbers again.",
        },
      ],
    },
    {
      slug: "where-to-cut",
      title: "Choose the threshold",
      summary:
        "Decide from which chance on you act, by working out what the mistakes cost",
      blocks: [
        {
          kind: "read",
          title: "The threshold turns a chance into a decision",
          body: "A model gives a chance, for example 0.3 that someone is ill. Whether you call this person in is a separate decision. The chance from which on you say yes is called the threshold. In the code of this lesson it's `cut`.\n\nMany tools use 0.5 when you ask them for yes or no. That's only the middle, and it isn't always a good choice. With a lower threshold, like 0.2, more people get a yes. You miss fewer sick people, but you also call in more healthy ones. With a higher threshold it's the other way around.\n\nSo the best threshold depends on how bad each of the two mistakes is.",
        },
        {
          kind: "write",
          title: "Compare three thresholds",
          prompt:
            "The loop tries three thresholds. A person gets a yes when their chance is `cut` or higher. In every round, print the threshold, the precision and the recall, the last two rounded to 2 decimals. `scores` from the last lesson is ready to use",
          lang: "py",
          fold: `${CHECKUP}\n\n${SCORES}`,
          before: `${CHECKUP}\n\n${SCORES}\n\nfor cut in [0.2, 0.5, 0.7]:`,
          solution:
            "    precision, recall = scores(chances >= cut, sick)\n    print(cut, round(precision, 2), round(recall, 2))",
          expected: "0.2 0.6 1.0\n0.5 0.8 0.67\n0.7 1.0 0.5",
          cases: [
            {
              when: "someone's chance is exactly the threshold",
              before: `${CHECKUP}\n\n${SCORES}\n\nfor cut in [0.41, 0.81]:`,
              expected: "0.41 0.71 0.83\n0.81 1.0 0.33",
            },
          ],
          hints: [
            "The chances stay the same, but every threshold gives other guesses. So you make the guesses inside the loop",
            "A check on the whole array gives a yes or no for each person. That's the first value that scores needs",
            "Put the result of scores(chances >= cut, sick) in two variables. Then print cut and those two, with round",
          ],
        },
        {
          kind: "quiz",
          title: "Lower the threshold from 0.5 to 0.2",
          question:
            "You lower the threshold from 0.5 to 0.2. Which of these can't happen?",
          options: [
            "More healthy people get a yes",
            "Precision goes down",
            "Recall goes down",
          ],
          answer: 2,
          why: "Everyone with a chance of 0.5 or higher is also above 0.2. So every sick person who was found is still found, and recall can only stay the same or go up. The new people can be sick or healthy, so precision can go both ways. With your three thresholds it was higher each time the threshold was. But with 0.6 it would be 0.75, and that's lower than the 0.8 of 0.5",
        },
        {
          kind: "write",
          title: "Work out what a threshold costs",
          prompt:
            "A sick person who's missed costs 50, and a healthy person who's called in costs 5. People are called in when their chance is `cut` or higher. Write the inside of `cost`: it gets a threshold and returns the total cost. Between two checks on arrays, `&` means and. Each check needs its own parentheses, like `(a > 1) & (b == 0)`",
          lang: "py",
          fold: CHECKUP,
          before: `${CHECKUP}\n\ndef cost(cut):`,
          after: "\nprint(cost(0.5))\nprint(cost(0.2))",
          solution:
            "    missed = np.sum((chances < cut) & (sick == 1))\n    alarms = np.sum((chances >= cut) & (sick == 0))\n    return missed * 50 + alarms * 5",
          expected: "105\n20",
          cases: [
            {
              when: "the threshold is so high that nobody is called in",
              after: "\nprint(cost(1))",
              expected: "300",
            },
            {
              when: "everyone is called in",
              after: "\nprint(cost(0))",
              expected: "40",
            },
            {
              when: "someone's chance is exactly the threshold",
              after: "\nprint(cost(0.41))\nprint(cost(0.46))",
              expected: "60\n110",
            },
          ],
          visual: {
            kind: "plot",
            axes: ["threshold", "cost"],
            x: [0, 1],
            y: [0, 320],
            line: "cost(x)",
          },
          hints: [
            "Two groups of people cost something. Count each group, multiply by its cost, and add the two up",
            "Someone is missed when the chance is below the threshold and they're sick. For a false alarm, both of those are the other way around. np.sum of a check counts how often it's true",
            "The number of missed people is np.sum((chances < cut) & (sick == 1)). Count the false alarms in the same way, with >= and 0",
          ],
        },
        {
          kind: "write",
          title: "Find the cheapest threshold",
          prompt:
            "`cost` from the last exercise is ready to use. Work out the cost of every threshold in `cuts`, and print the threshold with the lowest cost. `np.argmin` gives the slot of the lowest number",
          lang: "py",
          fold: CHECKUP,
          before: `${bill(50, 5)}\n\ncuts = np.array([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9])\n`,
          solution:
            "costs = [cost(cut) for cut in cuts]\nprint(cuts[np.argmin(costs)])",
          expected: "0.2",
          cases: [
            {
              when: "a missed person costs 5 and a false alarm costs 50",
              before: `${bill(5, 50)}\n\ncuts = np.array([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9])\n`,
              expected: "0.7",
            },
          ],
          hints: [
            "First work out the cost of every threshold. Then find the lowest one, and look up which threshold it belongs to",
            "You can make the list of costs in one line, with a for inside square brackets. np.argmin gives a slot in that list, and the same slot in cuts has the threshold",
            "Keep [cost(cut) for cut in cuts] in costs. Then use np.argmin(costs) as a slot number in cuts",
          ],
        },
        {
          kind: "quiz",
          title: "Who should choose the threshold",
          question:
            "In the last exercise the best threshold was 0.2. With a cost of 5 for a missed person and 50 for a false alarm, the same model gets 0.7. A bank has a model that gives the chance that a loan isn't paid back. Who should decide from which chance on the bank refuses a loan?",
          options: [
            "People who know what a lost loan and a refused customer cost the bank",
            "The model, because it has seen the most loans",
            "Nobody, because 0.5 is fair to both sides",
          ],
          answer: 0,
          why: "The model learned from loans that were paid back or not. It never saw what a lost loan or a refused customer costs, so it can't weigh the two. And 0.5 isn't neutral: when you use it, you treat both mistakes as if they cost the same",
        },
      ],
    },
    {
      slug: "three-piles",
      title: "Three sets of data",
      summary:
        "Choose with the validation set, and keep the test set for the end",
      blocks: [
        {
          kind: "read",
          title: "The winner of many tries looks better than it is",
          body: "In the last lesson you tried nine thresholds and kept the cheapest one. Its cost looks better than it will be for new people. With many tries, the winner is often good, but it was also a bit lucky with exactly these people.\n\nSo split the data into three sets. The model learns its knobs from the training set. With the validation set, you choose between thresholds or models. The test set stays apart until there's nothing left to choose. You use it once, and then the result is a fair estimate for new people.\n\nIn the drawing, ten people are split into these three sets. The test set is in the sealed envelope.",
          figure: "envelope",
        },
        {
          kind: "write",
          title: "Split the data into three sets",
          prompt:
            "`order` has the row numbers of 10 people, already shuffled. Put the first 6 in `train`, the next 2 in `validation`, and all the others in `test`",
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
            "You take three pieces out of order, and each one starts where the one before it ends",
            "With a : between square brackets you take a piece. It stops right before the second number, so the next piece starts at that same number",
            "The first piece is order[:6]. The second one goes from 6 to 8, and the third has no number after the :",
          ],
        },
        {
          kind: "write",
          title: "Choose the best of 50 coin flippers",
          prompt:
            "These 50 models know nothing: each one flips a coin for every person. `on_validation` has the accuracy of each model on 20 people, and `on_test` has the accuracy of the same 50 models on 200 other people. Choose the model with the highest accuracy on the validation set. Print its accuracy there, and then its accuracy on the test set. `np.argmax` gives the slot of the highest number",
          lang: "py",
          before: coins(58),
          solution:
            "best = np.argmax(on_validation)\nprint(on_validation[best])\nprint(on_test[best])",
          expected: "0.85\n0.465",
          cases: [
            {
              when: "the coins fall in another way",
              before: coins(0),
              expected: "0.8\n0.5",
            },
          ],
          hints: [
            "You choose a model with one array, and look up the same model in the other one",
            "np.argmax gives a slot number and not an accuracy. In both arrays, that slot is the same model",
            "Keep np.argmax(on_validation) in a variable, and use it as the slot number in both arrays",
          ],
        },
        {
          kind: "quiz",
          title: "Three tries on the test set",
          question:
            "On the test set, your model has an accuracy of 0.71. You change something, test again, and get 0.74. You change something else, and now it's 0.77. Can you tell your boss that the model is right 77% of the time?",
          options: [
            "Yes, because the model never learned from those rows",
            "No, because you used the test set to choose, so it's probably lower",
            "Yes, because testing again doesn't change the data",
          ],
          answer: 1,
          why: "You kept each change because it did better on exactly these rows. A part of that is luck, like with the best of the 50 coin flippers. So your test set has become a second validation set. For a fair number, you need rows that you haven't used yet for learning or for choosing",
        },
        {
          kind: "sort",
          title: "Which of the three sets do you use",
          question: "Which set do you use for each of these jobs?",
          groups: ["Training", "Validation", "Test"],
          items: [
            {
              text: "Finding the two knobs of the line",
              group: 0,
              why: "The knobs are turned until the line fits these rows. That's how the model learns",
            },
            {
              text: "Deciding between a threshold of 0.2 and one of 0.4",
              group: 1,
              why: "You make this choice after the knobs are found. So it needs rows that the model didn't learn from",
            },
            {
              text: "Telling the hospital how many sick people it will miss",
              group: 2,
              why: "This is a promise about new people. It's only fair with rows that nobody used yet for learning or choosing",
            },
            {
              text: "Finding the biggest value of each column, to scale with",
              group: 0,
              why: "The model needs this number for every guess, so it's part of what it learns",
            },
            {
              text: "Choosing the better one of two finished models",
              group: 1,
              why: "The winner may have been a bit lucky with these rows. So you report its result on other rows",
            },
          ],
          hint: "Does the model learn something here, do you choose something, or do you only want to know how good the result is?",
        },
      ],
    },
    {
      slug: "closest-neighbors",
      title: "Nearest neighbors",
      summary: "Guess from the people who are most similar",
      blocks: [
        {
          kind: "read",
          title: "Nearest neighbors guesses from similar examples",
          body: "Will this customer buy an electric bike? You can look up a few customers who are most similar, and see what they did. This model is called k nearest neighbors. `k` is how many of them you ask, and you choose it yourself. If 2 of the 3 nearest bought one, the chance is 2 / 3.\n\nThere are no knobs to train. The model keeps all the examples, and for every guess it measures how far away each of them is. That distance works like a ruler: take the difference in each column, square it, add up the squares, and take the square root.\n\nIn the drawing, two people who stand close together are similar. The ring grows until three people are in it.",
          figure: "neighbors",
        },
        {
          kind: "write",
          title: "Work out the distance to every row",
          prompt:
            "Write the inside of `far`: it gets a table and one new row, and returns the distance from `new` to every row of `table`, so one number per row. `np.sqrt` takes the square root of every number in an array",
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
            "You need one number for each row. So the squares of all the columns in a row have to be added up",
            "table - new subtracts the new row from every row at once. Square that, add up the squares per row, and take the square root at the end",
            "np.sum((table - new) ** 2, axis=1) gives the sum for each row. Only the square root is missing",
          ],
        },
        {
          kind: "write",
          title: "Ask the three nearest people",
          prompt:
            "Write the inside of `chance`: it gets the age and the income of a new person, and returns which part of the 3 nearest people bought the bike. `people` has an age and an income in each row, and `bought` has a 1 for everyone who bought it. `far` from the last exercise is ready to use. `np.argsort(a)` gives the slot numbers of an array, from its lowest value to its highest",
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
            "First find out who the three nearest people are. Then look up what they did",
            "np.argsort of the distances has the slot of the nearest person first. The first three are also the slots you need in bought",
            "Keep np.argsort(far(people, new))[:3] in nearest. Then return the mean of bought for those slots",
          ],
        },
        {
          kind: "quiz",
          title: "Why the border between the colors is almost flat",
          question:
            "In the chart of the last exercise, the border between the two colors is almost flat. So for this model it hardly matters if someone is 25 or 55. Why?",
          options: [
            "Age has nothing to do with buying a bike",
            "Three neighbors are too few to see a difference in age",
            "Incomes are in the thousands, so they almost decide alone who's near",
          ],
          answer: 2,
          why: "Say someone is 30 years older and earns 500 more. Under the square root, the age adds 30 × 30 = 900, and the income adds 500 × 500 = 250,000. So the age almost disappears in the distance. It's the same problem as with rooms and square meters in Basic, and scaling solves it here too",
        },
        {
          kind: "write",
          title: "Scale both columns before you measure",
          prompt:
            "For the person of 50, the last exercise asked people of 31, 39 and 52. Write `chance` again, but divide every column by its biggest value before you measure, in `people` and in `new`. When you press Run, look at the border in the chart again",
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
            "Only the distance changes. The rest is the same as in the last exercise",
            "biggest has one number for each column. You can divide the whole table by it, and also the row of one person",
            "Give far the values people / biggest and new / biggest, and leave the rest as it was",
          ],
        },
        {
          kind: "read",
          title: "Nearest neighbors with scikit-learn",
          body: "With scaling, the person of 50 is compared with people of 46, 48 and 52. So now their age counts too.\n\nIn scikit-learn, models like this one have `fit` for training and `predict` for guessing. For nearest neighbors, `fit` mostly stores the examples. `predict_proba` gives two chances for each new person: first for 0, not buying, and then for 1, buying. The code below asks about two people, so you get two rows. For the second one, the chance of buying is 0.33.\n\nThis model doesn't scale the columns for you, so the code divides by `biggest` itself. If you forget that, there's no error, and you get the almost flat border again.",
          code: {
            lang: "python",
            src: "from sklearn.neighbors import KNeighborsClassifier\n\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(people / biggest, bought)\n\nnew = np.array([[50, 4600], [28, 4000]])\nprint(model.predict_proba(new / biggest))\n# [[1.         0.        ]\n#  [0.66666667 0.33333333]]",
          },
        },
        {
          kind: "quiz",
          title: "Add 40 columns of random numbers",
          question:
            "We made up people with 2 columns that say something about the answer. A nearest neighbors model learned from 200 of them, and got 87% right on new people. Then we added 40 columns of random numbers, and it got only 67% right. Why did it get worse?",
          options: [
            "Every column counts in the distance, so the nearest people aren't really similar anymore",
            "It asks only 5 neighbors, and with 42 columns it needs at least 42",
            "The columns don't matter, but new people are always harder to guess",
          ],
          answer: 0,
          why: "The distance adds up the differences of all 42 columns, and 40 of them say nothing about the answer. Two people who are alike in the 2 useful columns can now be far apart. This model has no knobs, so it can't learn to ignore a column. More columns only help when they say something about the answer",
        },
      ],
    },
    {
      slug: "twenty-questions",
      title: "Decision trees",
      summary: "Find the question that splits people best",
      blocks: [
        {
          kind: "read",
          title: "A decision tree guesses by asking questions",
          body: "A music app wants to know who's about to cancel. A decision tree guesses that with questions, like: did this person listen less than 7 hours last week? Each question splits the people into two groups. Then every group can get its own next question. When the questions are done, the tree guesses for everyone in a group what most of them did.\n\nA question is good when almost everyone in a group did the same. If 9 people in a group canceled and 1 stayed, the tree guesses \"canceled\" for all ten, and it's wrong about only one.\n\nTo build a tree, the computer tries every possible question and keeps the one with the best groups. Then it does the same again inside each group.",
        },
        {
          kind: "write",
          title: "Count the wrong guesses in a group",
          prompt:
            "`group` has a 1 for everyone who stopped, and a 0 for everyone who stayed. The tree gives the whole group one guess: what most of them did. Write the inside of `mistakes`: it returns how many people in the group that guess is wrong about",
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
              when: "half of them stopped and half stayed",
              after: "\nprint(mistakes(np.array([1, 0, 1, 0])))",
              expected: "2",
            },
          ],
          hints: [
            "If most of them stopped, the guess is wrong about the ones who stayed. If most of them stayed, it's wrong about the ones who stopped",
            "Count the 1s and count the 0s. The number of mistakes is the smaller of the two",
            "The sum of group is the number of 1s, and the rest of len(group) are 0s. min gives the smaller of two numbers",
          ],
        },
        {
          kind: "write",
          title: "Find the best first question",
          prompt:
            "The question is always: did this person listen less than `cut` hours? That makes two groups. Work out for every number in `cuts` how many mistakes the two groups have together. Print the number with the fewest mistakes, and how many there are. If two are equally good, take the lower one",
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
            "For one number in cuts, there are two groups. Add up the mistakes of the first and the mistakes of the second",
            "stopped[hours < cut] is the first group. Make a list with the total for every cut, like you did with the costs, and find the lowest",
            "One total is mistakes(stopped[hours < cut]) + mistakes(stopped[hours >= cut]). np.argmin gives a slot for that list, and the same slot in cuts",
          ],
        },
        {
          kind: "quiz",
          title: "Choose the first question of a tree",
          question:
            "There are 20 people, and 10 of them stopped. The table shows the two groups you get with each of three questions. Which one should the tree ask first?",
          table: {
            caption: "Number of people in each group",
            head: ["Group", "Stopped", "Stayed"],
            rows: [
              ["Question A, answer yes", "5", "5"],
              ["Question A, answer no", "5", "5"],
              ["Question B, answer yes", "6", "0"],
              ["Question B, answer no", "4", "10"],
              ["Question C, answer yes", "9", "1"],
              ["Question C, answer no", "1", "9"],
            ],
          },
          options: [
            "A, because its two groups are equally big",
            "B, because everyone in one of its groups did the same",
            "C, because it makes the fewest mistakes in both groups together",
          ],
          answer: 2,
          why: "In each group, the smaller number is the number of mistakes. A has 5 + 5 = 10 mistakes, B has 0 + 4 = 4, and C has 1 + 1 = 2. B has one group without any mistakes, and that looks good. But you add up both groups, and the other one has 4",
        },
        {
          kind: "write",
          title: "Write the tree as code",
          prompt:
            "This tree asks two questions. For someone with 7 hours or more, it says 0. For someone with less than 7 hours, it also looks at the months: with 12 or less it says 1, and with more it says 0. Write the inside of `stops`: it gets the hours and the months, and returns that 1 or 0",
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
            "There's only one way to get a 1. In all other cases, the answer is 0",
            "For a 1, two things have to be true together, so you can put both in one if",
            "Return 1 when hours < 7 and months <= 12. After the if, return 0",
          ],
        },
        {
          kind: "read",
          title: "Train a decision tree with scikit-learn",
          body: "scikit-learn finds the same questions, and `export_text` prints them. A line further to the right is a later question. `class: 1` means that the tree guesses this person stops.\n\nThere are two differences. The library doesn't count mistakes. It uses a number called Gini, which says how mixed a group is, and it's 0 when everyone did the same. It also asks for 7 hours or less, and your question was less than 7. So only for exactly 7 hours the answer can be different.\n\nYou choose `max_depth` yourself. It's how many questions in a row the tree may ask, and here that's 2. In the next lesson you find out what happens when it's too high.",
          code: {
            lang: "python",
            src: 'from sklearn.tree import DecisionTreeClassifier, export_text\n\nmodel = DecisionTreeClassifier(max_depth=2, random_state=0)\nmodel.fit(X, stopped)\nprint(export_text(model, feature_names=["hours", "months"]))\n# |--- hours <= 7.00\n# |   |--- months <= 12.00\n# |   |   |--- class: 1\n# |   |--- months >  12.00\n# |   |   |--- class: 0\n# |--- hours >  7.00\n# |   |--- class: 0',
          },
        },
      ],
    },
    {
      slug: "learned-by-heart",
      title: "Overfitting",
      summary: "Recognize a model that's only good at the examples it has seen",
      blocks: [
        {
          kind: "read",
          title: "A tree that's too deep learns every example by heart",
          body: "A tree can go on asking until everyone has a group of their own. Then it makes no mistakes on the training set. But it learned every person by heart, also the ones who did something unusual. That's overfitting. New people are unusual in other ways, so with them it makes more mistakes than a simpler tree.\n\nThe training set can't show you this, because there a deeper tree looks better and better. You see it on the validation set.\n\nIn the drawing, the fence is the model. White sheep belong on the left and dark ones on the right, but two stand on the wrong side. The first fence makes a loop around each of those two, and the second fence is simple.",
          figure: "by-heart",
        },
        {
          kind: "write",
          title: "Build a tree that asks 10 questions in a row",
          prompt:
            "`grow` builds a tree from a table, its labels and the number of questions it may ask in a row. `predict` gets a tree and a table, and returns the guesses. You don't have to read how they work. Build a tree from the training set with 10 questions in a row. Print which part of the training set it gets wrong, and then which part of the validation set, `X_check`, both rounded to 2 decimals",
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
            "You build one tree, and use it on two tables",
            "A guess is wrong when it isn't the same as the label. The mean of that check is the part that's wrong",
            "The tree is grow(X_train, y_train, 10). For the training set, take the mean of predict(tree, X_train) != y_train. The validation set works the same way",
          ],
        },
        {
          kind: "write",
          title: "Compare trees with 1 to 10 questions",
          prompt:
            "The depth of a tree is how many questions in a row it may ask. Build a tree from the training set for every depth from 1 to 10. For each one, add a pair to `seen`: the depth, and the part of the training set it gets wrong. Add a pair to `fresh` too: the depth, and the part of the validation set it gets wrong. The chart shows both as a line",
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
            "It's the last exercise, ten times. This time you keep the numbers in the two lists, without rounding",
            "range(1, 11) gives the depths from 1 to 10. In every round, build one tree and append one pair to each list",
            "In the loop, tree is grow(X_train, y_train, depth). The pair for seen is [depth, np.mean(predict(tree, X_train) != y_train)], and the pair for fresh does the same with the validation set",
          ],
        },
        {
          kind: "quiz",
          title: "Choose the depth of the tree",
          question:
            "These are numbers from the two lines you just made. How many questions in a row should the tree ask?",
          table: {
            caption: "Part of the people that the tree gets wrong",
            head: ["Questions in a row", "Training set", "Validation set"],
            rows: [
              ["1", "0.19", "0.30"],
              ["2", "0.19", "0.30"],
              ["3", "0.14", "0.26"],
              ["4", "0.11", "0.29"],
              ["5", "0.06", "0.35"],
              ["10", "0.00", "0.35"],
            ],
          },
          options: [
            "10, because then it makes no mistakes on the training set",
            "3, because it makes the fewest mistakes on people it hasn't seen",
            "1, because the simplest tree is always the safest",
          ],
          answer: 1,
          why: "The validation set shows how the tree does with people it hasn't seen, and there 3 questions has the lowest number, 0.26. With more questions the training set still gets better, but the validation set gets worse. From there on, the tree is overfitting. With 1 question it's too simple, because it's worse than 3 on both sets",
        },
        {
          kind: "sort",
          title: "Overfitting or too simple",
          question: "What's the problem with each of these models?",
          groups: ["Overfitting", "Too simple"],
          items: [
            {
              text: "0% wrong on the training set and 35% on new people",
              group: 0,
              why: "The big gap is the sign. What this model learned only works for the people it has seen",
            },
            {
              text: "31% wrong on both sets, and other models get 15%",
              group: 1,
              why: "It's just as bad with the people it learned from. So it hasn't even found what those examples have in common",
            },
            {
              text: "A nearest neighbors model with k = 1, and the two kinds are mixed up in the data",
              group: 0,
              why: "In the training set, everyone's nearest neighbor is themselves, so it's always right there. And one unusual person decides for all people nearby",
            },
            {
              text: "A straight line for prices that go up, and then down again",
              group: 1,
              why: "A straight line can't bend, whatever its knobs are. More training doesn't change that",
            },
            {
              text: "A tree where most of the last groups have only one person",
              group: 0,
              why: "A group with one person says little about other people. This tree has mostly stored them one by one",
            },
          ],
          hint: "Does the model do well on the people it learned from? And does it do about as well on new people?",
        },
        {
          kind: "quiz",
          title: "A model that's right 100% of the time",
          question:
            "A colleague trained a model on 5,000 rows, and it's right about all 5,000. They're proud of it. What do you ask first?",
          options: [
            "If the model can be made bigger, so that it gets even better",
            "How it does on rows it has never seen",
            "If 5,000 rows are enough for a model",
          ],
          answer: 1,
          why: "A list with the 5,000 answers would also get all of them right, and it couldn't say anything about a new row. So 100% on the rows it learned from doesn't show if the model is good. You only see that on rows it hasn't seen. A bigger model could overfit even more",
        },
      ],
    },
    {
      slug: "the-answer-leaked-in",
      title: "Data that gives the answer away",
      summary: "Find a column that already knows the answer",
      blocks: [
        {
          kind: "read",
          title: "A leak is something you only know after the answer",
          body: "A model has to say if a patient has pneumonia, and on old data it's almost always right. It mostly looks at one column: if the patient got antibiotics. But a doctor only fills that in after finding the pneumonia. When a new patient comes in, it's still empty.\n\nThis is called a leak. The data has a column that was filled in when the answer was already known. You get no error and no warning. A test set doesn't help either, because it comes from the same old data and has the same column. The model only fails when people start to use it.\n\nIn the drawing, the tick next to the pill is from the next day, but the robot learns from it.",
          figure: "tomorrow",
        },
        {
          kind: "write",
          title: "Compare every column with the answer",
          prompt:
            "You often find a leak when you look at the columns one by one. `rows` has a column for each name in `names`, in the same order. For each column, print its name, and in which part of the rows it has the same value as `sick`, rounded to 2 decimals",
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
            "You do the same thing for each of the three columns. For that you need the number of the column, and its name",
            "range(len(names)) gives the numbers. rows[:, i] is the whole column with number i, and you can compare it with sick in one check",
            "Inside the loop, print names[i] and the mean of rows[:, i] == sick, rounded",
          ],
        },
        {
          kind: "write",
          title: "Use the model on new patients",
          prompt:
            "This model says sick when a patient got antibiotics, which is column 2. Make `live`: a table like `rows`, but with a 0 in column 2 for everyone, because a patient who just came in hasn't got any yet. Print the recall on `rows`, and then the recall on `live`. `rows` itself has to stay as it is",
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
            "You need a second table that you can change. What happens to rows if both names belong to the same table?",
            "Copy the table first, and then give one whole column of the copy the value 0. Recall is the mean of the guesses for the people who are sick",
            "rows.copy() makes the copy, and live[:, 2] is its last column. The first recall is model(rows)[sick == 1].mean()",
          ],
        },
        {
          kind: "sort",
          title: "Which columns the app can use on Monday",
          question:
            "Every Monday, an app guesses who will cancel in that week. Its model learns from a table of last year. Which columns are known at the moment of the guess?",
          groups: ["Known on Monday", "Comes too late"],
          items: [
            {
              text: "How many songs they played in the week before",
              group: 0,
              why: "That week is already over when the app makes its guess",
            },
            {
              text: 'What they answered to "why are you leaving?"',
              group: 1,
              why: "Only people who are leaving get this question. So if there's an answer at all, you know that they cancel",
            },
            {
              text: "Calls to the help desk, counted over the whole year",
              group: 1,
              why: "The count goes on after the guess, and people who cancel often call about it. Counted only up to that day, it would be fine",
            },
            {
              text: "The month they signed up",
              group: 0,
              why: "This was written down long before the guess, and it never changes",
            },
            {
              text: "Whether the account is closed, from the customer table as it is now",
              group: 1,
              why: "A closed account means they canceled, so this is the answer itself. The table shows today, and not the moment of the guess",
            },
          ],
          hint: "Imagine you're making the guess. Is this number there already, and is it the same number as in the table of last year?",
        },
        {
          kind: "quiz",
          title: "A great score that doesn't hold in another hospital",
          question:
            "There are 5,000 photos of the skin of 1,000 patients, five of each patient. Someone shuffles all the photos and keeps 1,000 of them apart as the test set. The model gets a great score on that test set. In another hospital it does much worse. What's the most likely leak?",
          options: [
            "The test set is too small to say anything",
            "Shuffling destroyed the order of the photos",
            "Photos of the same patient are in both sets, so the model can recognize them",
          ],
          answer: 2,
          why: "Because the photos were shuffled one by one, nearly every patient in the test set also has photos in the training set. So the model can recognize whose skin it is, without learning what the illness looks like. In another hospital it knows nobody. To avoid that, all five photos of a patient go in the same set",
        },
        {
          kind: "quiz",
          title: "How you notice that there's a leak",
          question:
            "You run your code, and there's a leak in the data. What do you usually see?",
          options: [
            "A score that's much better than you expected",
            "An error about a column that doesn't fit",
            "A loss that goes up during training",
          ],
          answer: 0,
          why: "The code runs fine, so there's no error, and the loss goes down like it should. The only sign is that the score is surprisingly good. When that happens, find out which column makes it so good, and when that column gets filled in. It can also be a really useful column. So look at when it's known, because the score alone can't tell you",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Find the members who will leave a gym",
      summary: "Replace a model that only looks good with one that works",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Bima wants to call members before they leave",
          body: "Every month, some members leave Bima's gym. When he calls someone in time, they stay. A call to a member who wasn't going to leave costs him 5, and a member he loses costs 60. So he wants to know who to call.\n\nHis nephew made a model for that. On the old data it was right about 99% of the time. Bima has used it for a month now, and it hasn't warned him about anyone.\n\nYou'll find out what's wrong with that model, and make a new one. You split the members into three sets, choose the settings that cost the least, and test the result once. At the end you explain it to the nephew.",
        },
        {
          kind: "write",
          title: "Check what each column knows",
          prompt:
            "`members.csv` has one row for each member. The visits and the months as a member were written down on the first day of the month. The refund (money paid back) and if the member left were added at the end of the month. `np.loadtxt` reads the file as a table. `alone` gets one column, and says how often you'd be right with the best single question about it.\n\nFor each column except the last, print its name and what `alone` gives for it, rounded to 2 decimals",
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
            "You do the same for each of the three columns",
            "Loop over the numbers of the columns. With a number you can get the name from names, and the column from members",
            "For i in range(len(names)), print names[i] and alone(members[:, i]), rounded",
          ],
        },
        {
          kind: "write",
          title: "Split the members into three sets",
          prompt:
            "A refund is only paid after someone has left, so a model can't use that column. Make `X` with only the first two columns. The rows are shuffled already: the first 120 are for training, the next 60 for validation, and the others for the test. Make `X_train`, `X_check` and `X_test`, and split `left` in the same way into `y_train`, `y_check` and `y_test`",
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
            "First take the columns, and then split the rows. X and left are split at the same places, so that every member keeps the right label",
            "members[:, :2] has the first two columns of every row. A piece of the rows is X[from:to], and to itself isn't in it",
            "The training set is [:120], and the validation set ends at 180. Use the same three pieces for X and for left",
          ],
        },
        {
          kind: "write",
          title: "Choose k and the threshold",
          prompt:
            "`chances(rows, k)` gives the chance of leaving for every row, from the `k` nearest members in the training set. It scales the columns for you. `cost(guess, real)` gives the total cost for Bima.\n\nTry every `k` of 1, 5 and 15 with every threshold of 0.1, 0.3, 0.5 and 0.7. A member gets a call when the chance is the threshold or higher. Print the lowest cost on the validation set, and then the `k` and the threshold that gave it",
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
            "You try every k with every threshold, so that's a loop inside a loop. Keep the best result you've seen so far",
            "For one pair, the guesses are chances(X_check, k) >= cut, and cost compares them with y_check. When the cost is lower than the lowest so far, remember the cost, the k and the threshold",
            "Start with None in best. When best is still None, or the new cost is under best[0], put the cost, k and cut in best as a list. After the loops, print its three values",
          ],
        },
        {
          kind: "write",
          title: "Use the test set once",
          prompt:
            "You've chosen `k` and `cut`, so now you may use the test set, once. The cost will be higher than the 40 from before, because that was the best of twelve tries and partly luck. Print four lines: the precision and the recall, both rounded to 2 decimals, then the cost, and then the cost if Bima calls everyone. For that last one, the guess is a 1 for each of the 60 members, `np.ones(60)`",
          lang: "py",
          files: [{ name: "members.csv", src: MEMBERS, folded: true }],
          fold: PILES,
          before: `${TOOLS}\n\nk = 5\ncut = 0.1\n`,
          solution:
            "guess = chances(X_test, k) >= cut\nprint(round(y_test[guess].mean(), 2))\nprint(round(guess[y_test == 1].mean(), 2))\nprint(cost(guess, y_test))\nprint(cost(np.ones(60), y_test))",
          expected: "0.82\n0.95\n80\n205",
          cases: [
            {
              when: "you had chosen 15 neighbors and a threshold of 0.3",
              before: `${TOOLS}\n\nk = 15\ncut = 0.3\n`,
              expected: "0.89\n0.84\n190\n205",
            },
          ],
          hints: [
            "Make the guesses for the test set first. All four lines use the labels of the test set too",
            "Precision looks at the members who get a call, and recall at the members who really left. For the last line, give cost another guess for the same 60 members",
            "guess is chances(X_test, k) >= cut, and it can be used as a check right away. Precision is y_test[guess].mean(). For recall, keep the guesses where y_test is 1",
          ],
        },
        {
          kind: "essay",
          title: "Explain your model to the nephew",
          question:
            "Bima's nephew writes: \"Mine was right 99% of the time, and yours is wrong about 5 of the 60 people. Why would my uncle use yours?\" Explain why his model doesn't work in real life, and why yours is better for Bima, with the numbers from the last exercise.",
          points: [
            "His model used the refund, and that's only known after someone has left. For members who are still there it's always 0, so the model can't warn about anyone",
            "The new numbers come from members that weren't used for training or for choosing, so they're a fair estimate for real life (recall 0.95, precision 0.82). That 60 people is few and the numbers can move is a bonus, not needed",
            "What counts is the total cost: a lost member costs 60 and a needless call 5. This model costs 80, and calling everyone costs 205, so a few needless calls are worth it",
          ],
          sample:
            "Your model looked at the refund. That's only paid after someone has left, so in the old data it gave the answer away. For members who are still here, that column is always 0, so your model says that everyone stays. I left it out, and tested my model on 60 members I hadn't used for anything else. It finds 95% of the people who left, and 82% of the calls go to someone who was really going to leave. A few calls aren't needed, but those cost 5 each, and a lost member costs 60. The total is 80, and it would be 205 if your uncle called everyone. It's only 60 people, so next month the numbers will be a bit different.",
        },
      ],
    },
  ],
})
