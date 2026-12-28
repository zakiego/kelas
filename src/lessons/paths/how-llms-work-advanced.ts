import { defineLevel } from "../types"
import { TINY, WEIGHTS } from "./how-llms-work-advanced-files"

// Every number in the text comes from running the code with NumPy 2.4, or from training
// the tiny transformer with a part left out. Run it again when you change one.

const NP = "import numpy as np\n"

const SOFTMAX = `${NP}
def softmax(scores):
    parts = np.exp(scores - scores.max(axis=-1, keepdims=True))
    return parts / parts.sum(axis=-1, keepdims=True)`

const table = (name: string, rows: number[][]) =>
  `${name} = np.array([${rows.map((r) => `[${r.join(", ")}]`).join(", ")}])`

const FILES = [
  { name: "weights.py", src: WEIGHTS, folded: true as const },
  { name: "tiny.py", src: TINY, folded: true as const },
]

// "the red hat" by hand: is it a color, is it a thing, how red, how blue.
const HAND = (rows: number[][]) => `${SOFTMAX}

# is it a color, is it a thing, how red, how blue
${table("X", rows)}

WQ = np.array([[0, 0], [3, 0], [0, 0], [0, 0]])
WK = np.array([[2, 0], [0, 1], [0, 0], [0, 0]])
WV = np.array([[0, 0], [0, 0], [1, 0], [0, 1]])
`
const RED_HAT = [
  [0, 0, 0, 0],
  [1, 0, 5, 0],
  [0, 1, 0, 0],
]
const BLUE_CUP = [
  [0, 1, 0, 0],
  [0, 0, 0, 0],
  [1, 0, 0, 4],
]

const LONG = (seed: number, size: number) => `${SOFTMAX}

rng = np.random.default_rng(${seed})
Q = rng.normal(size=(6, ${size}))
K = rng.normal(size=(6, ${size}))
print(softmax(Q @ K.T).max(axis=1).mean().round(2))
`

const CASTING = (seed: number, words: number) => `${SOFTMAX}

rng = np.random.default_rng(${seed})
scores = rng.normal(size=(${words}, ${words})).round(1)
later = np.triu(np.ones((${words}, ${words})), 1)
print(later)
`

const HEADS = (seed: number) => `${SOFTMAX}

def look(X, WQ, WK, WV):
    Q, K, V = X @ WQ, X @ WK, X @ WV
    return softmax(Q @ K.T / np.sqrt(K.shape[1])) @ V

rng = np.random.default_rng(${seed})
X = rng.normal(size=(5, 16))
one = [rng.normal(size=(16, 8)) for _ in range(3)]
two = [rng.normal(size=(16, 8)) for _ in range(3)]
WO = rng.normal(size=(16, 16))
`

const LIST = "hat red . cup blue . kite green . cup"
const LOOKS = (text: string, at: string) => `${NP}from tiny import looks

text = "${text}"
words = text.split()
seen = looks(text)
print(len(seen), len(seen[0]), seen[0][0].shape)

for at in ${at}:
    print(words[at])`

const ORDER = (words: string, other: string) => `${SOFTMAX}

rng = np.random.default_rng(0)
words = "dog bites man the".split()
table = dict(zip(words, rng.normal(size=(4, 6))))
WQ, WK, WV = rng.normal(size=(3, 6, 6))

def attention(X):
    scores = (X @ WQ) @ (X @ WK).T / np.sqrt(6)
    return softmax(scores) @ (X @ WV)

one = "${words}"
two = "${other}"
`

const PLACES = `${NP}from weights import WORDS, WORD, PLACE

def start(text):
    ids = np.array([WORDS.index(word) for word in text.split()])`

const NORM = `def norm(x):
    return x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True))`

const RUN = (
  text: string
) => `${NP}from weights import WORDS, WORD, PLACE, BLOCKS, OUT
from tiny import attention, network, norm, numbers, softmax

def block(x, tables):
    x = x + attention(norm(x), tables)
    return x + network(norm(x), tables)

ids = numbers("${text}")
x = WORD[ids] + PLACE[:len(ids)]
`

const KEEP_START = (seed: number) => `rng = np.random.default_rng(${seed})
WQ, WK, WV = rng.normal(size=(3, 8, 4))
old = rng.normal(size=(6, 8))
x = rng.normal(size=8)`
const KEEP = (seed: number) => `${SOFTMAX}

${KEEP_START(seed)}

# Worked out already, while reading the first 6 words
K, V = old @ WK, old @ WV
# The old words themselves are gone
del old
`
const KEEP_CHECK = (seed: number) => `
kept = mix
${KEEP_START(seed)}
X = np.concatenate([old, [x]])
later = np.triu(np.ones((7, 7)), 1)
scores = np.where(later == 1, -np.inf, X @ WQ @ (X @ WK).T / np.sqrt(4))
print(K.shape, V.shape, np.allclose(K[-1], x @ WK))
print(np.allclose(kept, (softmax(scores) @ (X @ WV))[-1]))`

// The checkpoint's own files: the numbers, and the parts that didn't get lost.
const PARTS = `import numpy as np

# The parts that didn't get lost.
def softmax(scores):
    parts = np.exp(scores - scores.max(axis=-1, keepdims=True))
    return parts / parts.sum(axis=-1, keepdims=True)

def norm(x):
    return x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True))

def network(x, block):
    hidden = np.maximum(0, x @ block["W1"] + block["start1"])
    return hidden @ block["W2"] + block["start2"]
`
const HEAD = `def head(Q, K, V):
    later = np.triu(np.ones((len(Q), len(Q))), 1)
    scores = np.where(later == 1, -np.inf, Q @ K.T / np.sqrt(K.shape[1]))
    return softmax(scores) @ V`
const ATTENTION = `def attention(x, block):
    Q, K, V = x @ block["Q"], x @ block["K"], x @ block["V"]
    first = head(Q[:, :8], K[:, :8], V[:, :8])
    second = head(Q[:, 8:], K[:, 8:], V[:, 8:])
    return np.concatenate([first, second], axis=1) @ block["O"]`
const TOP = `${NP}from weights import WORDS, WORD, PLACE, BLOCKS, OUT
from parts import softmax, norm, network
`
const CHANCES = `def chances(text):
    ids = [WORDS.index(word) for word in text.split()]
    x = WORD[ids] + PLACE[:len(ids)]
    for block in BLOCKS:
        x = x + attention(norm(x), block)
        x = x + network(norm(x), block)
    return softmax(x[-1] @ OUT)`
const MODEL = [TOP, HEAD, "", ATTENTION].join("\n")
const WHOLE = [MODEL, "", CHANCES].join("\n")
const BROKEN = [
  { name: "weights.py", src: WEIGHTS, folded: true as const },
  { name: "parts.py", src: PARTS, folded: true as const },
]

export const advanced = defineLevel({
  id: "advanced",
  goal: "explain what the parts of a transformer do, and write the parts that are missing",
  needs: "How LLMs work Basic, Machine learning Advanced",
  lessons: [
    {
      slug: "who-to-look-at",
      title: "Attention",
      summary: "See how a word takes over numbers from other words",
      blocks: [
        {
          kind: "read",
          title: "Attention mixes the numbers of other words",
          body: "A list says: hat red, cup blue, kite green, cup. Which color comes next? The small model from Basic only looked at the last word, so it can't know. It has to use “blue”, a few words back. Attention makes that possible.\n\nIn a model, every word is a row of numbers. With attention, a word gives each word in the text a share, and all its shares together are 1. Then it makes a mix: each row times its share, added up.\n\nThe code below has two words, with the shares 0.75 and 0.25. The first number of the mix is 0.75 × 4 + 0.25 × 0 = 3. `shares @ words` works out all three numbers at once. In this level, every token is a whole word.",
          code: {
            lang: "python",
            src: `import numpy as np

# two words, three numbers each
words = np.array([[4, 0, 2], [0, 8, 2]])
shares = np.array([0.75, 0.25])

print(0.75 * words[0] + 0.25 * words[1]) # [3. 2. 2.]
print(shares @ words) # [3. 2. 2.]`,
          },
        },
        {
          kind: "write",
          title: "Turn match scores into shares and a mix",
          prompt:
            "The shares come from scores. `looker` has the numbers of the word that looks around, and `words` has a row for each word it looks at. The score of a word is a dot product: multiply its numbers by those of `looker` in the same place, and add up. `softmax` turns all the scores into shares. Print the shares, and then the mix of the rows of `words` with those shares, both with `.round(2)`",
          lang: "py",
          fold: SOFTMAX,
          before: `${SOFTMAX}\n\n${table("words", [
            [1, 0],
            [0, 2],
            [2, 1],
          ])}\nlooker = np.array([0, 2])\n`,
          solution:
            "shares = softmax(words @ looker)\nprint(shares.round(2))\nprint((shares @ words).round(2))",
          expected: "[0.02 0.87 0.12]\n[0.25 1.85]",
          cases: [
            {
              when: "there are other words, and another one looks",
              before: `${SOFTMAX}\n\n${table("words", [
                [1, 1, 0],
                [0, 2, 1],
              ])}\nlooker = np.array([2, 0, 1])\n`,
              expected: "[0.73 0.27]\n[0.73 1.27 0.27]",
            },
          ],
          hints: [
            "There are three things to work out, in this order: the scores, the shares and the mix",
            "One @ gives a score for every row of words. Another @ makes the mix, with the shares in front",
            "shares is softmax(words @ looker). The mix is shares @ words",
          ],
        },
        {
          kind: "quiz",
          title: "Five words with the same score",
          question:
            "A word looks at five words, and all five get the same score. What's in its mix?",
          options: [
            "Nothing, because none of the words stands out",
            "Only the numbers of the first word",
            "The average of the five words",
          ],
          answer: 2,
          why: "Softmax makes shares that are 1 together. With five equal scores, each word gets 1 / 5 = 0.2, and a mix with equal shares is the average. The mix is never empty, even when none of the words is useful, because the shares always have to go somewhere",
        },
        {
          kind: "write",
          title: "Work out the attention of all words at once",
          prompt:
            "In a transformer, all words look around at the same time. `X` has a row for each word, and here every word gets compared with every word, itself too. Make `shares`: a table with a row for each word that looks, and in it the shares for all the words. Each row adds up to 1. Then make `out`: a table with the mix of each word",
          lang: "py",
          fold: SOFTMAX,
          before: `${SOFTMAX}\n\n${table("X", [
            [2, 0],
            [0, 1],
            [2, 1],
          ])}\n`,
          after: "\nprint(shares.round(2))\nprint(out.round(2))",
          solution: "shares = softmax(X @ X.T)\nout = shares @ X",
          expected:
            "[[0.5  0.01 0.5 ]\n [0.16 0.42 0.42]\n [0.27 0.01 0.72]]\n[[1.98 0.5 ]\n [1.16 0.84]\n [1.97 0.73]]",
          cases: [
            {
              when: "there are only two words",
              before: `${SOFTMAX}\n\n${table("X", [
                [1, 0],
                [0, 3],
              ])}\n`,
              expected:
                "[[0.73 0.27]\n [0.   1.  ]]\n[[0.73 0.81]\n [0.   3.  ]]",
            },
          ],
          visual: {
            kind: "grid",
            rows: ["word 0", "word 1", "word 2"],
            cols: ["0", "1", "2"],
            cells: "shares",
          },
          hints: [
            "In the last exercise one word looked around. Now every row of X does that",
            "X @ X.T gives a score for each pair of words. This softmax works on each row by itself",
            "shares is softmax(X @ X.T), and out is shares @ X",
          ],
        },
        {
          kind: "quiz",
          title: "What a picture of attention shows",
          question:
            'In "The cat ate the fish because it was hungry", a model gives most of the attention of "it" to "cat". Someone posts a picture of that and writes: "Look, it understands who\'s hungry!" What does the picture really show?',
          options: [
            'Which words went into the mix of "it", but not why',
            "That the model knows what a cat is, and that cats get hungry",
            "The reason for the next word that the model writes",
          ],
          answer: 0,
          why: "The picture is a table of shares, and those come from multiplying and adding. The same model has hundreds of such tables, and many look odd to us. In older kinds of models, researchers changed the shares a lot and often got the same answer, and others disagree about what that proves. So the shares don't show a reason, and whether a model understands something is another question that no such table answers",
        },
        {
          kind: "quiz",
          title: "The scores for a text that's twice as long",
          question:
            "Every word gets compared with every word, so a text of 1,000 words needs 1,000,000 scores. How many does a text of 2,000 words need?",
          options: ["2,000,000", "4,000,000", "1,002,000"],
          answer: 1,
          why: "There are 2,000 words, and each one gets compared with 2,000 words: 2,000 × 2,000 = 4,000,000. So a text that's twice as long needs four times as many scores. In a later lesson you cover about half of the table, but it still grows four times. That's why very long texts take so much work, and why people look for ways to skip some of the scores",
        },
      ],
    },
    {
      slug: "ask-match-take",
      title: "Query, key and value",
      summary: "Give every word three roles, so it can find what it needs",
      blocks: [
        {
          kind: "read",
          title: "Every word gets a query, a key and a value",
          body: "In the last lesson, words with similar numbers got big shares. But a hat needs its color, and “red” isn't similar to “hat”. So every word gets three rows of numbers. The query says what the word is looking for. The key says what kind of word it is. The value is what other words take over from it.\n\nThe query of a word is compared with the keys of all words. The scores become shares, and the mix is made of values.\n\nIn the drawing, the yellow note is the query of “hat”: is there a color? The label on a drawer is a key, and its contents are the value. Only “red” has a label that fits. In a real mix, other words get a small share too.",
          figure: "cabinet",
        },
        {
          kind: "write",
          title: "Make the queries, keys and values",
          prompt:
            "`X` has the numbers of the words “the red hat”, and we picked them by hand. Each of the three roles has its own table of weights. Make `Q`, `K` and `V`: that's `X` multiplied by `WQ`, by `WK` and by `WV`. Then make `scores`, with a row for each query and a column for each key: the dot product of every query with every key",
          lang: "py",
          fold: SOFTMAX,
          before: HAND(RED_HAT),
          after: "\nprint(scores)\nprint((softmax(scores) @ V).round(2)[2])",
          solution: "Q = X @ WQ\nK = X @ WK\nV = X @ WV\nscores = Q @ K.T",
          expected: "[[0 0 0]\n [0 0 0]\n [0 6 0]]\n[4.98 0.  ]",
          cases: [
            {
              when: "it says “cup the blue”",
              before: HAND(BLUE_CUP),
              expected: "[[0 0 6]\n [0 0 0]\n [0 0 0]]\n[0.   1.33]",
            },
          ],
          visual: {
            kind: "grid",
            rows: ["the", "red", "hat"],
            cols: ["the", "red", "hat"],
            cells: "softmax(scores)",
          },
          hints: [
            "You make four tables, and each one takes a single @",
            "The scores need a row for each query and a column for each key, so you have to turn one of the two on its side",
            "Q is X @ WQ, K is X @ WK, V is X @ WV, and scores is Q @ K.T",
          ],
        },
        {
          kind: "quiz",
          title: "How the hat got the number for red",
          question:
            "At the start, the numbers of “hat” were [0, 1, 0, 0], so its number for red was 0. After attention, its mix has 4.98 for red. How did that happen?",
          options: [
            "Its query matched the key of “red”, so it took over the value of “red”",
            "The numbers of “hat” and “red” were similar, so the score was high",
            "It got the average of the three words",
          ],
          answer: 0,
          why: "The query of “hat” is [3, 0] and the key of “red” is [2, 0], so their score is 6. The other two scores are 0. Softmax gives “red” a share of 0.995, and its value for red is 5: 0.995 × 5 is about 4.98. The average would have been 5 / 3, about 1.67. The numbers of “hat” and “red” in `X` have nothing in common, and that's why a separate query and key are useful",
        },
        {
          kind: "write",
          title: "Divide the scores by the root of the key size",
          prompt:
            "A score adds up as many products as a key has numbers, so with long keys the scores get big. Then softmax gives nearly everything to one word, the slopes come close to 0, and the model hardly learns. That's why all scores are divided by the square root of the number of numbers in a key. For 64 numbers that's 8.\n\nMake `shares` from `Q` and `K` in that way, for keys of any size. The code prints the average of the biggest shares: first without dividing, then with yours",
          lang: "py",
          fold: SOFTMAX,
          before: LONG(0, 64),
          after: "\nprint(shares.max(axis=1).mean().round(2))",
          solution: "shares = softmax(Q @ K.T / np.sqrt(K.shape[1]))",
          expected: "0.86\n0.39",
          cases: [
            {
              when: "a key has 256 numbers",
              before: LONG(1, 256),
              expected: "0.87\n0.38",
            },
          ],
          hints: [
            "Only the scores change. Softmax still comes after that",
            "The number of numbers in a key is the number of columns of K, so K.shape[1]",
            "shares is softmax(Q @ K.T / np.sqrt(K.shape[1]))",
          ],
        },
        {
          kind: "write",
          title: "Write attention as one function",
          prompt:
            "Now put the parts together. This is the formula from the 2017 paper that introduced the transformer, and its full name is scaled dot-product attention. `Q`, `K` and `V` are there already. Write the rest of `attention`: return a row for each word, with the mix of the values. Divide the scores by the root of the key size before the softmax",
          lang: "py",
          fold: SOFTMAX,
          before: `${HAND(RED_HAT)}
def attention(X):
    Q, K, V = X @ WQ, X @ WK, X @ WV`,
          after: "\nprint(attention(X).round(2))",
          solution:
            "    scores = Q @ K.T / np.sqrt(K.shape[1])\n    return softmax(scores) @ V",
          expected: "[[1.67 0.  ]\n [1.67 0.  ]\n [4.86 0.  ]]",
          cases: [
            {
              when: "it says “cup the blue”",
              before: `${HAND(BLUE_CUP)}
def attention(X):
    Q, K, V = X @ WQ, X @ WK, X @ WV`,
              expected: "[[0.   3.89]\n [0.   1.33]\n [0.   1.33]]",
            },
          ],
          hints: [
            "You wrote both halves earlier in this lesson: the shares, and what they're multiplied by",
            "Work out the scores of all queries with all keys, divided by the root. Then comes softmax, and those shares go in front of V",
            "scores is Q @ K.T / np.sqrt(K.shape[1]). Give back softmax(scores) @ V",
          ],
        },
        {
          kind: "sort",
          title: "Which of the three roles is it",
          question:
            "Each of these is one of the three roles, in a model or in daily life. Which one is it?",
          groups: ["Query", "Key", "Value"],
          items: [
            {
              text: "What you type into the search box of a shop",
              group: 0,
              why: "It's what somebody is looking for, and the shop compares it with everything it has",
            },
            {
              text: "At the word hat: numbers that mean, is there a color around here?",
              group: 0,
              why: "Here “hat” is the word that's looking. These numbers describe what it needs",
            },
            {
              text: "The title on the spine of a book in a bookcase",
              group: 1,
              why: "You use the title to decide which book you want, but the title isn't what you came to read",
            },
            {
              text: "At the word red: numbers that mean, I'm a color",
              group: 1,
              why: "Other words get compared with these numbers, to find out if this word is what they need",
            },
            {
              text: "The page you read after you picked it from the results",
              group: 2,
              why: "This is what you were after. The search compared something shorter, like the title",
            },
            {
              text: "What hat carries away from red, once it has looked there",
              group: 2,
              why: "This is what goes into the mix. The match only decided how big its share is",
            },
          ],
          hint: "Ask this about each one: does it say what somebody is looking for, is it what gets compared with that, or is it what gets taken over in the end?",
        },
        {
          kind: "quiz",
          title: "Where the tables of a real model come from",
          question:
            "We picked the numbers in WQ, WK and WV by hand, so that things look for colors. Where do they come from in a real model?",
          options: [
            "From people who know grammar, with one table for each rule of the language",
            "They're random and stay that way, and only the softmax learns",
            "From training: they start random, and every wrong guess changes them a bit",
          ],
          answer: 2,
          why: "They're tables of weights, like the ones in your digit reader, and backpropagation works out their slopes too. Softmax has no weights, so it has nothing to learn. Because nobody chooses the numbers, nobody knows beforehand what a query will look for. It's rarely as clear as in our example, and often nobody can say what it is",
        },
      ],
    },
    {
      slug: "no-peeking",
      title: "The mask",
      summary: "Cover the words that come later, so the model has to guess",
      blocks: [
        {
          kind: "read",
          title: "A mask hides the words that come later",
          body: "A model learns by guessing the next word at every place in a text. All those guesses are made at once, so the whole text is there. But in “the red hat is red”, the right guess after “hat” is “is”, and that's simply the next word. With attention the model could look at it and copy it, and it wouldn't learn anything.\n\nThat's why each word may only look at itself and at the words before it. The words after it are covered. That cover is called a mask.\n\nIn the drawing, the purple cloths are the mask. At “hat” they cover the last two words. For the next word, “is”, only the last word is covered.",
          figure: "cover",
        },
        {
          kind: "write",
          title: "Make training questions from one text",
          prompt:
            "One text gives many questions: every word in `words` is a question, and the word right after it is the answer. Print each pair on its own line, like `the -> red`, in the order of the text. Nothing comes after the last word, so it isn't a question",
          lang: "py",
          before: 'words = "the red hat is".split()\n',
          solution:
            'for word, right in zip(words[:-1], words[1:]):\n    print(word, "->", right)',
          expected: "the -> red\nred -> hat\nhat -> is",
          cases: [
            {
              when: "it's another text",
              before: 'words = "a cat sat on a mat".split()\n',
              expected: "a -> cat\ncat -> sat\nsat -> on\non -> a\na -> mat",
            },
          ],
          hints: [
            "You need two lists of words next to each other: the text, and the same text moved up by one word",
            "words[:-1] leaves out the last word, and words[1:] leaves out the first. zip goes through both lists at the same time",
            'for word, right in zip(words[:-1], words[1:]), print word, "->" and right',
          ],
        },
        {
          kind: "write",
          title: "Give the later words a share of 0",
          prompt:
            "`later` is a table with a 1 wherever the column stands for a later word than the row, and `np.triu` made it. Take `scores`, but use `-np.inf`, minus infinity, in every place where `later` is 1. `np.exp` turns minus infinity into 0, so those words get a share of 0. Then make `shares` with `softmax`",
          lang: "py",
          fold: SOFTMAX,
          before: CASTING(0, 4),
          after: "\nprint(shares.round(2))",
          solution: "shares = softmax(np.where(later == 1, -np.inf, scores))",
          expected:
            "[[0. 1. 1. 1.]\n [0. 0. 1. 1.]\n [0. 0. 0. 1.]\n [0. 0. 0. 0.]]\n[[1.   0.   0.   0.  ]\n [0.29 0.71 0.   0.  ]\n [0.38 0.21 0.42 0.  ]\n [0.06 0.48 0.18 0.29]]",
          cases: [
            {
              when: "there are three words",
              before: CASTING(1, 3),
              expected:
                "[[0. 1. 1.]\n [0. 0. 1.]\n [0. 0. 0.]]\n[[1.   0.   0.  ]\n [0.1  0.9  0.  ]\n [0.15 0.46 0.38]]",
            },
          ],
          visual: {
            kind: "grid",
            rows: ["the", "red", "hat", "is"],
            cols: ["the", "red", "hat", "is"],
            cells: "shares",
          },
          hints: [
            "Change the scores before the softmax. When you change the shares afterwards, a row doesn't add up to 1 anymore",
            "np.where(check, a, b) takes a where the check is true and b everywhere else. Multiplying doesn't work here, because infinity times 0 isn't a number",
            "shares is softmax(np.where(later == 1, -np.inf, scores))",
          ],
        },
        {
          kind: "quiz",
          title: "Use 0 in place of minus infinity",
          question:
            "A teammate gives the later words a score of 0, and not minus infinity. What goes wrong?",
          options: [
            "Nothing, because a score of 0 also gives a share of 0",
            "Those words still get a share, because 0 is a normal score",
            "Python stops with an error, because the rows don't add up to 1",
          ],
          answer: 1,
          why: "Softmax first uses np.exp, and np.exp(0) is 1. That's more than any score below 0 gets, so the later words can even get a big share. The rows still add up to 1, so there's no error. You only notice it because the loss in training is much too good",
        },
        {
          kind: "quiz",
          title: "Two models, with and without a mask",
          question:
            "We trained the same small model twice, on lists like “hat red . cup blue . cup blue”: once with a mask and once without. After that, both had to fill in colors in lists they had never seen. Which model do you use?",
          table: {
            caption: "How the two models did, in training and on new lists",
            head: [
              "The model",
              "Loss in training",
              "Right colors on new lists",
            ],
            rows: [
              ["Trained with a mask", "0.6", "100%"],
              ["Trained without a mask", "0.0", "51%"],
            ],
          },
          options: [
            "The one with the mask, because the other one only learned to copy",
            "The one without, because no loss is lower than 0.0",
            "The one without, but train it longer until it also gets 100%",
          ],
          answer: 0,
          why: "Without a mask, the model could copy the next word in training. So its loss went to 0.0, but it never had to learn which color belongs to which thing. When it writes, there's no next word to copy, and it's wrong half of the time. That's a leak, like the antibiotics in Machine learning. A loss of 0.6 is fine here: when a thing is new in the list, nobody can guess its color",
        },
        {
          kind: "quiz",
          title: "What a new word changes for the earlier words",
          question:
            "A chatbot is writing its answer, and adds a new word at the end of the text. What happens to the numbers that it worked out for the earlier words?",
          options: [
            "They change, because those words can now look at the new word too",
            "They get a bit smaller, because the shares are split over more words",
            "They stay the same, because no word looks at a word after it",
          ],
          answer: 2,
          why: "With the mask, the shares of a word only go to itself and to the words before it. A new word at the end isn't one of those, so it changes nothing for them. That's useful, because the model can keep those numbers and doesn't have to work them out again for every new word. A later lesson is about that",
        },
      ],
    },
    {
      slug: "many-looks",
      title: "Several heads",
      summary: "Let a word look for different things at the same time",
      blocks: [
        {
          kind: "read",
          title: "Each head makes its own mix",
          body: "One attention gives each word one mix. But a word can need several things at once. The last word of a list may need its color, and also where the previous item ended. In a single mix, the numbers for both are added together, and you can't tell them apart anymore.\n\nSo a transformer has several small attentions next to each other, called heads. Each head has its own tables for the query, the key and the value, so it can look for something else. Each one makes its own mix.\n\nThe mixes are put next to each other in one long row, and a last table of weights combines them. With two heads that give 8 numbers each, that row has 16 numbers. This is called multi-head attention.",
        },
        {
          kind: "write",
          title: "Combine the mixes of two heads",
          prompt:
            "`look` is one head: it returns a table with 8 numbers for each word. `one` and `two` are lists with the three tables of each head, and in `look(X, *one)` the star passes those three on one by one. Make `out`: put the mixes of both heads next to each other with `np.concatenate([a, b], axis=1)`, and multiply the result by `WO`, the last table",
          lang: "py",
          fold: SOFTMAX,
          before: HEADS(0),
          after: "\nprint(out.shape)\nprint(out[0, :3].round(2))",
          solution:
            "out = np.concatenate([look(X, *one), look(X, *two)], axis=1) @ WO",
          expected: "(5, 16)\n[-23.3    5.9   -0.41]",
          cases: [
            {
              when: "all the numbers are different",
              before: HEADS(1),
              expected: "(5, 16)\n[12.78 -2.95  5.43]",
            },
          ],
          hints: [
            "Both heads get the same X. After that, you make one table out of two",
            "Two tables of (5, 8) next to each other make one of (5, 16), and that fits WO",
            "out is np.concatenate([look(X, *one), look(X, *two)], axis=1) @ WO",
          ],
        },
        {
          kind: "write",
          title: "See where each head looks",
          prompt:
            "This is a small transformer that we trained ourselves, on made-up lists of colored things. It has 2 blocks with 2 heads each. `seen[0][1]` is the table of shares of the second head in the first block, with a row for each word. The loop picks two words: “blue” at place 4 and the last “cup” at place 9.\n\nFor each block, and in it for each head, print the place with the biggest share in the row of that word, the word at that place, and the share, rounded to 2 decimals. In the picture, 1.2 means block 1, head 2",
          lang: "py",
          files: FILES,
          before: LOOKS(LIST, "[4, 9]"),
          solution: `    for block in seen:
        for shares in block:
            best = shares[at].argmax()
            print(best, words[best], round(shares[at][best], 2))`,
          expected:
            "2 2 (10, 10)\nblue\n3 cup 0.91\n3 cup 0.88\n2 . 0.67\n0 hat 0.99\ncup\n0 hat 0.23\n6 kite 0.84\n4 blue 0.98\n5 . 0.99",
          cases: [
            {
              when: "it's another list, and it asks about the kite",
              before: LOOKS("kite black . ball red . kite", "[1, 6]"),
              expected:
                "2 2 (7, 7)\nblack\n0 kite 0.78\n0 kite 0.78\n0 kite 0.99\n0 kite 0.93\nkite\n1 black 0.36\n6 kite 0.93\n1 black 0.98\n5 . 0.99",
            },
          ],
          visual: {
            kind: "grid",
            rows: ["blue, 1.1", "blue, 1.2", "cup, 2.1", "cup, 2.2"],
            cols: LIST.split(" "),
            cells:
              "[seen[0][0][4], seen[0][1][4], seen[1][0][9], seen[1][1][9]]",
          },
          hints: [
            "Each of the two words has four tables, and in each table you only need the row of that word",
            "You need two loops: one over the blocks, and in it one over the heads of a block. shares[at] is the row of the word, and argmax gives the place of the biggest number",
            "In both loops: best is shares[at].argmax(). Print best, words[best] and round(shares[at][best], 2)",
          ],
        },
        {
          kind: "quiz",
          title: "Why the model needs two blocks for this",
          question:
            "You saw that in block 1, “blue” looks at “cup”, the word before it. In block 2, one head of the last “cup” gives “blue” a share of 0.98. Why does finding the color take two blocks?",
          options: [
            "“blue” first has to take over whose color it is, and only then can “cup” find it",
            "The first block makes a rough guess at the color, and the second one checks it",
            "The first block finds the color as a number, and the second one turns it into a word",
          ],
          answer: 0,
          why: "After block 1, the numbers of “blue” also hold something of “cup”. The key of “blue” in block 2 is made from those numbers, so now it matches the query of the last “cup”. We tested this: when colors couldn't look one word back in block 1, the model dropped from 100% to about 30% right. That's hardly better than picking one of the four colors at random. So in our small model, this is the main way it finds a color",
        },
        {
          kind: "quiz",
          title: "A list of what every head does",
          question:
            "In a big model, someone finds a head that seems to match opening and closing brackets. Their boss now wants a list of what each head does. What do you say?",
          options: [
            "That's easy, because each head gets its job before the training starts",
            "It'll be a short list, because for many heads nobody can name a job",
            "That's impossible, because you can't see from outside where a head looks",
          ],
          answer: 1,
          why: "You can see where a head looks, because you just printed it. But nobody gives heads a job, so what they do comes out of training. In our small model, one head in block 2 mostly looks at a dot, and we don't know why. When we switch it off, the model still gets every color right. In big models, a few heads can often be removed too. Researchers are working on this, and most of it isn't known yet",
        },
        {
          kind: "quiz",
          title: "One big head or eight small ones",
          question:
            "A word has 512 numbers. You can use 1 head with 512 numbers, or 8 heads with 64 numbers each. What do you give up when you choose 8?",
          options: [
            "Speed, because 8 heads take eight times as much computing",
            "Nothing, because more heads always see more, so 64 would be better still",
            "Room in each head, because it only has 64 numbers to work with",
          ],
          answer: 2,
          why: "The 512 numbers are divided over the heads: 8 × 64 = 512. So the amount of computing stays about the same. But every head has to describe what it's looking for with fewer numbers. With 512 heads, each would have only one number for that, and that's too little. So people try out how many heads work best",
        },
      ],
    },
    {
      slug: "first-or-last",
      title: "Word order",
      summary: "Tell the model at which place each word stands",
      blocks: [
        {
          kind: "read",
          title: "Attention by itself doesn't know the word order",
          body: "“Dog bites man” and “man bites dog” have the same words but mean something else. Attention can't tell them apart by itself. A mix is a sum, and a sum is the same in any order, like 2 + 3 and 3 + 2. So a word that comes after them gets the same mix from both texts.\n\nThat's why every place in a text gets its own row of numbers, learned in training. That row is added to the numbers of the word there. This is called a position embedding. Now “dog” at place 0 has other numbers than “dog” at place 2.\n\nIn the drawing, a bag is the sum of its words. At first both bags are the same. With a number on every word, they're different.",
          figure: "bag",
        },
        {
          kind: "write",
          title: "Get the same mix from two different texts",
          prompt:
            "`table[word]` has the numbers of a word, and `attention` works without places here. Write the inside of `last`: make a table with a row for each word in `text`, in order, send it through `attention`, and return the last row. The first line printed says if that row is the same for both texts",
          lang: "py",
          fold: SOFTMAX,
          before: `${ORDER("dog bites man the", "man bites dog the")}
def last(text):`,
          after:
            "\nprint(np.allclose(last(one), last(two)))\nprint(last(one)[:2].round(2))",
          solution:
            "    X = np.array([table[word] for word in text.split()])\n    return attention(X)[-1]",
          expected: "True\n[1.01 0.09]",
          cases: [
            {
              when: "the last word is another one",
              before: `${ORDER("the dog bites man", "man the dog bites")}
def last(text):`,
              expected: "False\n[1.26 0.16]",
            },
          ],
          hints: [
            "First turn the words into rows of numbers, then use attention, and then take one row of the result",
            "A list comprehension gives the numbers of all the words, and np.array makes a table of that. The last row is [-1]",
            "X is np.array([table[word] for word in text.split()]). Give back attention(X)[-1]",
          ],
        },
        {
          kind: "write",
          title: "Add the numbers of the places",
          prompt:
            "In our small model, `WORD` has a row for each word it knows, and `PLACE` has a row for each place in a text: 0, 1, 2 and so on. `ids` has the row number in `WORD` of every word in the text. Write the end of `start`: return a table with a row for each word in the text, with the numbers of the word plus the numbers of its place",
          lang: "py",
          files: [FILES[0]],
          before: PLACES,
          after: `
x = start("hat red . cup red . hat")
print(x.shape)
print(np.allclose(x[1], x[4]), np.allclose(x[1] - x[4], PLACE[1] - PLACE[4]))
print(np.allclose(x[3] - PLACE[3], WORD[WORDS.index("cup")]))`,
          solution: "    return WORD[ids] + PLACE[:len(ids)]",
          expected: "(7, 16)\nFalse True\nTrue",
          cases: [
            {
              when: "the text is shorter",
              after: `
x = start("cup red cup")
print(x.shape)
print(np.allclose(x[0], x[2]), np.allclose(x[1] - PLACE[1], WORD[1]))`,
              expected: "(3, 16)\nFalse True",
            },
          ],
          hints: [
            "You add up two tables of the same size: one for the words and one for the places",
            "WORD[ids] gives a row for each word in the text. From PLACE you need the first rows, as many as there are words",
            "Give back WORD[ids] + PLACE[:len(ids)]",
          ],
        },
        {
          kind: "quiz",
          title: "A model without places still gets it right",
          question:
            "We trained our small model again, with everything the same but without the numbers for places. On new lists it still got every color right. How can that be, when attention by itself doesn't know the order?",
          options: [
            "In a list like “hat red . cup blue”, the order of the words doesn't matter",
            "The mask shows the order a bit, because each word can see one word more",
            "It learned the lists by heart, so it didn't need the order",
          ],
          answer: 1,
          why: "This is the most likely reason: the word at place 4 can see five words, and the word at place 5 can see six. So their mixes are different, and the next part of the model can use that. These lists were new, so it can't have known them by heart. Researchers saw the same in bigger models. Without a mask, the order really is lost. Nearly all models still get numbers for places, because it helps. We only found this out by leaving a part out and measuring again",
        },
        {
          kind: "quiz",
          title: "A text that's longer than the table",
          question:
            "Our `PLACE` table has 24 rows, for the places 0 to 23, because the longest text in training had 24 words. Someone gives the model a text of 30 words. What happens?",
          options: [
            "It works, but the last 6 words count less than the others",
            "It works, because the places after 23 start again at 0",
            "It can't read them, because there are no numbers for the places 24 to 29",
          ],
          answer: 2,
          why: "There are only numbers for places that the table has a row for. That's why many newer models don't have such a table. They rotate each query and key a bit, further for every place, so that the score of two words also depends on the distance between them. That also works after place 23. But on texts much longer than the ones in training, those models get worse too",
        },
      ],
    },
    {
      slug: "one-block-many-times",
      title: "Transformer blocks",
      summary: "Put attention and a small network together, and repeat that",
      blocks: [
        {
          kind: "read",
          title: "Each block adds something to the numbers of a word",
          body: "A transformer is a row of blocks, and every block has two parts. First comes attention, which takes over something from other words. Then comes a small network, like the ones you built in Machine learning. It works on each word by itself.\n\nNeither part replaces the numbers of a word. What comes out is added to them, so the old numbers still count. That's called a residual connection. After that, the next block does the same with its own weights. Big models have dozens of blocks.\n\nIn the drawing, the sheet is the row of numbers of “cup”. The magnifying glass is attention, and the cogs are the small network. Each colored note is something that one part added.",
          figure: "stations",
        },
        {
          kind: "write",
          title: "Bring every word to the same scale",
          prompt:
            "Every part adds something, so the numbers can get bigger and bigger. That's why each row is brought to the same scale before every part. This is called layer normalization, and here you write a simple form of it.\n\nWrite the inside of `norm`: divide each row of `x` by the root of the mean of its squares. For [3, 4] the squares are 9 and 16, their mean is 12.5, and the root of that is about 3.54. With `keepdims=True` the mean stays a column, so you can divide the rows by it",
          lang: "py",
          before: `${NP}\ndef norm(x):`,
          after:
            "\nx = np.array([[3.0, 4.0], [30.0, 40.0], [1.0, -1.0]])\nprint(norm(x).round(2))",
          solution:
            "    return x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True))",
          expected: "[[ 0.85  1.13]\n [ 0.85  1.13]\n [ 1.   -1.  ]]",
          cases: [
            {
              when: "a word has four numbers",
              after:
                "\nx = np.array([[2.0, 0.0, 0.0, 0.0], [5.0, 5.0, 5.0, 5.0]])\nprint(norm(x).round(2))",
              expected: "[[2. 0. 0. 0.]\n [1. 1. 1. 1.]]",
            },
          ],
          hints: [
            "Work from the inside out: the squares, their mean, the root of that, and then divide",
            "You need a mean for the numbers of each word, so along axis=1, with keepdims=True",
            "Give back x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True))",
          ],
        },
        {
          kind: "write",
          title: "Write one transformer block",
          prompt:
            "Write the inside of `block`. First comes `attention`, then `network`. Both get `norm(x)`, and what they return is added to `x` itself. The second part starts from the `x` that the first part made. Return the result. The `attention` and `network` in this code are simple stand-ins, so you can check the numbers yourself",
          lang: "py",
          fold: `${NP}\n${NORM}`,
          before: `${NP}
${NORM}

def attention(x):
    return np.full(x.shape, x.mean())

def network(x):
    return x * 10

def block(x):`,
          after: "\nprint(block(np.array([[3.0, 4.0], [1.0, 1.0]])).round(2))",
          solution:
            "    x = x + attention(norm(x))\n    return x + network(norm(x))",
          expected: "[[12.83 16.04]\n [11.99 11.99]]",
          cases: [
            {
              when: "there's only one word",
              after: "\nprint(block(np.array([[2.0, 0.0, 1.0]])).round(2))",
              expected: "[[16.98  4.74 10.86]]",
            },
          ],
          hints: [
            "You need two lines that look almost the same, one for each part",
            "Use norm on what a part gets, and never on the x that you add the result to",
            "First x = x + attention(norm(x)), then give back x + network(norm(x))",
          ],
        },
        {
          kind: "quiz",
          title: "Why a block adds and doesn't replace",
          question:
            "Someone wants to leave out the `x +`, so that every part replaces the numbers. With 2 blocks that may work, but with 40 it probably won't. What's an important reason?",
          options: [
            "Without the +, the numbers of a word keep growing until they're too big",
            "Without the +, attention can only see the word itself and not the others",
            "Without the +, the slopes get close to 0 on the way back to the first blocks",
          ],
          answer: 2,
          why: "Backpropagation multiplies the slopes of all the parts it goes through, and after 40 blocks there can be almost nothing left. You saw that with ten sigmoids in a row. The slope of `x + something` for x itself is 1, plus the slope of the part. So a change also goes through directly, and the first blocks can still learn. The + also lets a block that has nothing useful to add leave the numbers nearly as they are",
        },
        {
          kind: "write",
          title: "Run the whole model",
          prompt:
            "These are the real parts of our small model. `BLOCKS` has the tables of weights of each block. Send `x` through all the blocks in order, with `block(x, tables)`. After that, `x @ OUT` gives each word in the text a score for every word that the model knows. Softmax turns those scores into chances. Print the word that's most likely to come after the last word of the text, and its chance, rounded with `round` to 2 decimals",
          lang: "py",
          files: FILES,
          before: RUN(LIST),
          solution: `for tables in BLOCKS:
    x = block(x, tables)
chances = softmax(x @ OUT)[-1]
print(WORDS[chances.argmax()], round(chances.max(), 2))`,
          expected: "blue 1.0",
          cases: [
            {
              when: "the kite comes up for the first time",
              before: RUN("hat red . cup blue . kite"),
              expected: "green 0.27",
            },
            {
              when: "it asks about the ball",
              before: RUN("ball black . cup red . kite blue . ball"),
              expected: "black 1.0",
            },
          ],
          hints: [
            "First a loop over the blocks. After that it's like your digit reader: scores, chances, and the highest one",
            "In the loop, x becomes block(x, tables). After the loop you only need the last row of the chances, because that's the guess for the next word",
            "chances is softmax(x @ OUT)[-1]. Print WORDS[chances.argmax()] and round(chances.max(), 2)",
          ],
        },
        {
          kind: "sort",
          title: "Which part of the block does this",
          question: "A block has two parts. Which one is each card about?",
          groups: ["Attention", "Small network"],
          items: [
            {
              text: "The word “it” gets something from a name three lines up",
              group: 0,
              why: "Something goes from one word to another here, and only one of the two parts can do that",
            },
            {
              text: "Every word goes through it alone, as if the others weren't there",
              group: 1,
              why: "It gets one row at a time. When you shuffle the words, each word still gets the same result from it",
            },
            {
              text: "This is where the mask is needed",
              group: 0,
              why: "You only have to cover later words where words can see each other",
            },
            {
              text: "It's two tables of weights with a ReLU in between",
              group: 1,
              why: "You built this one yourself in Machine learning, with a hidden layer",
            },
            {
              text: "Twice as many words in the text make this four times as much work",
              group: 0,
              why: "Every word is compared with every word. Work on each word by itself only doubles",
            },
          ],
          hint: "Ask this about each card: does it need more than one word at a time?",
        },
        {
          kind: "quiz",
          title: "Six blocks or two",
          question:
            "On new lists, our small model gets about half of the colors right with 1 block, and all of them with 2 blocks. A teammate says: use 6, because more is better. What do you answer?",
          options: [
            "Good idea, because every extra block makes a model a bit better",
            "Here they only cost time, but a harder job may need them",
            "Don't do it, because with 6 blocks it would surely learn the lists by heart",
          ],
          answer: 1,
          why: "With 2 blocks all the colors are right already, so more blocks can't improve that. They do make every word slower, because each word goes through all the blocks. Real text needs many more steps than our lists, so real models have dozens of blocks. How many are worth the time is something people find out by testing",
        },
      ],
    },
    {
      slug: "from-guessing-to-helping",
      title: "From next words to answers",
      summary: "Follow the three stages of training behind a chatbot",
      blocks: [
        {
          kind: "read",
          title: "A chatbot is trained in three stages",
          body: "A model that only learned from text can continue any text. But it doesn't know yet that you want an answer to your question. So a chatbot is trained in stages, and each stage changes the same weights a bit further.\n\nThe first stage is pretraining. The model reads a huge amount of text and guesses the next word, billions of times. The second is fine-tuning with examples: questions with a good answer, written or checked by people or by other models. The model learns to answer like that.\n\nThe third stage is feedback. The model writes two answers, and someone says which one is better. From many of those choices it learns which kind of answer people like. A common way to do this is called RLHF.",
        },
        {
          kind: "quiz",
          title: "Ask a model that only did the first stage",
          question:
            "A model has only done the first stage, pretraining. You type: “How do I boil an egg?” What are you likely to get?",
          options: [
            "Nothing, because it can't write anything without examples",
            "Text that could come next, like: “How do I fry one?”",
            "A short, clear recipe, because it has read thousands of them",
          ],
          answer: 1,
          why: "This model continues a text the way it would go on in its training text, and on a web page a question is often followed by more questions. It did read how to boil an egg, but nothing has shown it that a question should get an answer. The examples in the second stage do that, and it takes surprisingly few of them",
        },
        {
          kind: "sort",
          title: "In which stage did the model learn this",
          question:
            "For each card, which stage taught the model this the most?",
          groups: ["Lots of text", "Examples", "Feedback"],
          items: [
            {
              text: "That “in the” is often followed by a place or a month",
              group: 0,
              why: "Nobody has to write this down for a model. You see it in any big pile of sentences",
            },
            {
              text: "Answering a question, where it first continued it with more questions",
              group: 1,
              why: "It got a set of questions with a good reply to each, and learned to do the same",
            },
            {
              text: "Between two correct replies, choosing the one most people find clearer",
              group: 2,
              why: "Both replies are good enough to copy. Only a comparison shows which one people like more",
            },
            {
              text: "Facts about a small town, mentioned on a few web pages",
              group: 0,
              why: "Nearly everything it knows about the world comes from the stage with the most words",
            },
            {
              text: "Agreeing with you a bit too fast, partly because raters liked that",
              group: 2,
              why: "People often choose the reply that says they're right, so the model learns to write such replies",
            },
          ],
          hint: "Ask this about each card: could it come from any text, from copying a good answer, or only from someone who compares two answers?",
        },
        {
          kind: "write",
          title: "Work out the loss for people's choices",
          prompt:
            "A common way to use feedback starts with a second network that gives every answer a score. It has to learn to score the answer that people like higher than the other one. `liked` has the scores of the answers that people chose, and `other` those of the answers next to them. The loss for one pair: take the liked score minus the other one, put it through `sigmoid`, and take minus the log.\n\nPrint the mean loss of all pairs, rounded to 2 decimals. After this, the chatbot itself is trained to write answers with a high score",
          lang: "py",
          before: `${NP}
def sigmoid(score):
    return 1 / (1 + np.exp(-score))

liked = np.array([2.0, 0.5, 1.0])
other = np.array([0.0, 1.5, 1.0])
`,
          solution: "print(round(np.mean(-np.log(sigmoid(liked - other))), 2))",
          expected: "0.71",
          cases: [
            {
              when: "the scores already agree with the people",
              before: `${NP}
def sigmoid(score):
    return 1 / (1 + np.exp(-score))

liked = np.array([4.0, 3.0])
other = np.array([0.0, -1.0])
`,
              expected: "0.02",
            },
          ],
          hints: [
            "This is log loss again. The sigmoid gives the chance that the liked answer wins",
            "liked - other works for all pairs at once. Put the sigmoid around that, then minus the log, then the mean",
            "Print np.mean(-np.log(sigmoid(liked - other))), rounded",
          ],
        },
        {
          kind: "quiz",
          title: "Are answers that people like more often true",
          question:
            "After the feedback stage, people like the answers more. Does that mean that the answers are more often true?",
          options: [
            "Not always, because people also choose answers that sound sure",
            "Yes, because people wouldn't choose an answer that's wrong",
            "No, because feedback only changes how polite the answers are",
          ],
          answer: 0,
          why: "People can only choose the true answer when they notice the mistake in the other one. If they don't, a smooth wrong answer wins from an honest “I'm not sure”, and the model learns to write more of those. Feedback can make answers truer, when the people who judge can check them. So it matters who judges, and how",
        },
        {
          kind: "essay",
          title: "Should the bicycle shop train a model",
          question:
            "A bicycle shop has 60 pages about repairs, and prices that change every week. The owner wants to train a model on those pages, so that it knows them. Explain what training again would and wouldn't fix, what you'd do instead, and one reason why training with examples could still be worth it later.",
          points: [
            "Training again on a few pages is a poor way to store facts: it can still make things up, and prices are out of date a week later, so it would have to be trained again and again",
            "Better: look up the right pages and the current prices and put them in the prompt (on the desk), so the answer comes from text that can be checked and changed at any time",
            "Examples mainly teach how to answer: a fixed form, the tone, short replies, or when to pass on to a person. That can be worth it later",
          ],
          sample:
            "Training changes the weights a little. That works well for how the model answers, but badly for storing facts. It might mix up two repair pages, and next Monday it would still give last week's price and sound very sure. So I'd leave the model as it is. For each question, our code finds the two or three pages that fit and puts them in the prompt, together with today's prices. When a price changes, you change one line, and you can see which page an answer came from. Later, if it keeps writing long texts where a mechanic wants three steps, we could train it with a few hundred good answers. That teaches it the form, and the facts still come from the pages.",
        },
      ],
    },
    {
      slug: "why-the-first-word-is-slow",
      title: "Reading and writing speed",
      summary: "Find out what you wait for when a chatbot answers",
      blocks: [
        {
          kind: "read",
          title: "A model reads all at once and writes word by word",
          body: "When you send a question, a chatbot is quiet for a moment. Then the words of the answer come one by one.\n\nAll the words of your question are there already, so they can go through the blocks of the model together. The words of the answer aren't there yet. To write word 5, the model needs word 4 first, so it has to write them one after another.\n\nIn the drawing, the press stands for the blocks of the model. The six pieces of the question go through it at once. After that, each new word goes in alone, and the next one comes out. The shelf holds what was worked out for the earlier words, so the model doesn't have to do that again.",
          figure: "press-line",
        },
        {
          kind: "write",
          title: "Count the work when nothing is kept",
          prompt:
            "To write one word, all the words so far have to go through the blocks. When the model keeps nothing, it has to do that again for every new word. `prompt` and `answer` are numbers of words. Write the inside of `again`: return how many words go through the blocks in total. For the first word of the answer that's the whole `prompt`, for the second word it's one more, and so on",
          lang: "py",
          before: "def again(prompt, answer):",
          after: "\nprint(again(1000, 3))\nprint(again(1000, 200))",
          solution: "    return sum(prompt + i for i in range(answer))",
          expected: "3003\n219900",
          cases: [
            {
              when: "the answer is only one word",
              after: "\nprint(again(50, 1))",
              expected: "50",
            },
          ],
          hints: [
            "For a prompt of 1000 words, the first three numbers are 1000, 1001 and 1002. What do you do with them?",
            "range(answer) counts the words of the answer, starting at 0. For each of them, prompt plus that number go through the blocks",
            "Give back sum(prompt + i for i in range(answer))",
          ],
        },
        {
          kind: "write",
          title: "Keep the keys and values of earlier words",
          prompt:
            "Because of the mask, the keys and values of earlier words never change. So a model keeps them, and that's called a KV cache. `x` is the new word.\n\nAdd its key as a last row to `K` and its value as a last row to `V`, with `np.concatenate([K, [new]])`. Then make `mix`: the attention of the new word only, so with the query of `x` and all the keys and values. The key size is 4, so divide the scores by the root of 4. The last lines compare your result with doing all 7 words from the start",
          lang: "py",
          fold: SOFTMAX,
          before: KEEP(0),
          after: KEEP_CHECK(0),
          solution:
            "K = np.concatenate([K, [x @ WK]])\nV = np.concatenate([V, [x @ WV]])\nmix = softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
          expected: "(7, 4) (7, 4) True\nTrue",
          cases: [
            {
              when: "all the numbers are different",
              before: KEEP(1),
              after: KEEP_CHECK(1),
              expected: "(7, 4) (7, 4) True\nTrue",
            },
          ],
          hints: [
            "The new word needs one key, one value and one query. The keys and values of the other words are there already",
            "x @ WK is the new key, and with square brackets around it it's a row that you can add. The mix is the usual attention formula, with only one query",
            "After both lines with np.concatenate: mix is softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
          ],
        },
        {
          kind: "write",
          title: "Work out how long people wait",
          prompt:
            "We made up a machine that reads 4,000 words a second and writes 50 words a second. `prompt` and `answer` are numbers of words. Write the inside of `wait`: return two numbers, first the seconds until the writing starts, and then the seconds until the whole answer is done",
          lang: "py",
          before: "def wait(prompt, answer):",
          after: "\nprint(wait(8000, 200))\nprint(wait(400, 600))",
          solution:
            "    first = prompt / 4000\n    return first, first + answer / 50",
          expected: "(2.0, 6.0)\n(0.1, 12.1)",
          cases: [
            {
              when: "both are long",
              after: "\nprint(wait(40000, 1000))",
              expected: "(10.0, 30.0)",
            },
          ],
          hints: [
            "The machine first reads the whole prompt, and only starts writing after that",
            "Words divided by words a second gives seconds. The second number is the time for reading plus the time for writing",
            "first is prompt / 4000. Give back first and first + answer / 50",
          ],
        },
        {
          kind: "quiz",
          title: "Shorten the prompt or the answer",
          question:
            "On the machine from the last exercise, people send 4,000 words and get answers of 500 words. They complain that it takes 11 seconds in total. You can halve the prompt or halve the answer. Which one makes the total a lot shorter?",
          options: [
            "The prompt, because it has eight times as many words",
            "Both save the same, because half the words take half the time",
            "The answer, because writing it takes 10 of the 11 seconds",
          ],
          answer: 2,
          why: "Reading takes 4,000 / 4,000 = 1 second, and writing takes 500 / 50 = 10 seconds. So half the prompt saves half a second, and half the answer saves 5. But ask people first what bothers them. If it's the wait before the first word, you have to shorten the prompt. Real services have other waits too, like a line of requests in front of yours, or a model that thinks first",
        },
        {
          kind: "quiz",
          title: "What the KV cache costs",
          question:
            "Keeping the keys and values saves almost all the work of going through the earlier words again. What does it cost?",
          options: [
            "Memory, for every word of every chat that's going on",
            "Quality, because old keys and values get less exact over time",
            "Nothing, and that's why every service does it",
          ],
          answer: 0,
          why: "The quality stays the same: apart from rounding, you got the same result as doing all the words again. But every block needs a key and a value for every word, and they have to stay in fast memory during the whole chat. With long chats and many people at once, that memory is often full first. It's a big part of what a long text costs",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "Tomi's small transformer",
      summary: "Write the missing parts, and find out when you can trust it",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Half of Tomi's code is gone",
          body: "Tomi has a toy shop, and he trained a small transformer for it. It reads a list, like “hat red . cup blue . kite green .”. When a thing comes up again later in the list, it fills in the color.\n\nThe 4,864 numbers that the model learned are saved, but half of the code around them is gone. Tomi asks you to write the missing parts and to let the model finish a list.\n\nTonight he wants to use it for the lists of his suppliers. So you also try it on lists that look different from the ones it learned from, and tell him how far he can trust it.",
        },
        {
          kind: "write",
          title: "Write the missing head",
          prompt:
            "Write the inside of `head`, one attention head. It gets the queries `Q`, the keys `K` and the values `V`, with a row for each word, and returns the mix for each word. Divide the scores by the root of the key size, for keys of any size, and make sure that no word can look at a later one. `softmax` is there already",
          lang: "py",
          files: BROKEN,
          before: `${TOP}
def head(Q, K, V):`,
          after: `
rng = np.random.default_rng(0)
Q, K, V = rng.normal(size=(3, 4, 8))
print(head(Q, K, V).shape)
print(head(Q, K, V)[:, 0].round(2))
print(np.allclose(head(Q, K, V)[:2], head(Q[:2], K[:2], V[:2])))`,
          solution: `    later = np.triu(np.ones((len(Q), len(Q))), 1)
    scores = np.where(later == 1, -np.inf, Q @ K.T / np.sqrt(K.shape[1]))
    return softmax(scores) @ V`,
          expected: "(4, 8)\n[0.33 0.45 0.57 0.06]\nTrue",
          cases: [
            {
              when: "there are 6 words, and a key has 2 numbers",
              after: `
rng = np.random.default_rng(1)
Q, K, V = rng.normal(size=(3, 6, 2))
print(head(Q, K, V).round(2)[-2:])
print(np.allclose(head(Q, K, V)[:3], head(Q[:3], K[:3], V[:3])))`,
              expected: "[[-0.19 -0.15]\n [-0.   -0.04]]\nTrue",
            },
          ],
          hints: [
            "The order is: scores, mask, shares, mix",
            "np.triu(np.ones((n, n)), 1) has a 1 for every later word. The scores in those places have to be minus infinity before the softmax",
            "scores is np.where(later == 1, -np.inf, Q @ K.T / np.sqrt(K.shape[1])). Give back softmax(scores) @ V",
          ],
        },
        {
          kind: "write",
          title: "Put the model together",
          prompt:
            "`attention(x, block)` uses your head twice, and `network(x, block)` is the small network. Write the rest of `chances`.\n\nAdd the rows of `PLACE` for the places in this text to `x`. Then send `x` through every block in `BLOCKS`: first attention, then the network. Each of them gets `norm(x)`, and what it returns is added to `x`. Return the chances for the word after the last one, one for each word the model knows. The scores for that come from `OUT`",
          lang: "py",
          files: BROKEN,
          fold: `${TOP}\n${HEAD}`,
          before: `${MODEL}

def chances(text):
    ids = [WORDS.index(word) for word in text.split()]
    x = WORD[ids]`,
          after: `
c = chances("hat red . cup blue . kite green . cup")
print(c.shape, WORDS[c.argmax()], round(c.max(), 2))
print(WORDS)
print(chances("hat red . cup blue . kite").round(2))`,
          solution: `    x = x + PLACE[:len(ids)]
    for block in BLOCKS:
        x = x + attention(norm(x), block)
        x = x + network(norm(x), block)
    return softmax(x[-1] @ OUT)`,
          expected:
            "(9,) blue 1.0\n['.', 'red', 'blue', 'green', 'black', 'hat', 'cup', 'kite', 'ball']\n[0.   0.27 0.24 0.27 0.23 0.   0.   0.   0.  ]",
          cases: [
            {
              when: "the text is about other things",
              after: `
c = chances("ball black . hat green . ball")
print(WORDS[c.argmax()], round(c.max(), 2))
print(chances("ball black . hat green .").round(2))`,
              expected:
                "black 1.0\n[0.   0.   0.   0.   0.   0.21 0.3  0.33 0.16]",
            },
          ],
          hints: [
            "Start with the places, then do the blocks, and turn the numbers into chances at the end",
            "In a block, each part gets norm(x), and its result is added to x. At the end you only need the last row",
            "In the loop over BLOCKS: x = x + attention(norm(x), block), and the same with network. Give back softmax(x[-1] @ OUT)",
          ],
        },
        {
          kind: "write",
          title: "Let the model finish a list",
          prompt:
            "`chances(text)` gives the chance of each word to come next. Write the inside of `finish`: add the word with the highest chance to the end of `text`, with a space in front, and do that `times` times. Every new word counts for the next guess. Return the whole text. When `times` is 0, that's the text you got",
          lang: "py",
          files: BROKEN,
          fold: MODEL,
          before: `${WHOLE}

def finish(text, times):`,
          after: `
print(finish("hat red . cup blue . kite green . cup", 2))
print(finish("hat red . cup blue . kite green . cup blue . hat", 1))`,
          solution: `    for _ in range(times):
        text = text + " " + WORDS[chances(text).argmax()]
    return text`,
          expected:
            "hat red . cup blue . kite green . cup blue .\nhat red . cup blue . kite green . cup blue . hat red",
          cases: [
            {
              when: "it goes on by itself for 6 words, or for none",
              after: `
print(finish("cup blue . hat", 6))
print(finish("hat red", 0))`,
              expected: "cup blue . hat green . kite red . ball\nhat red",
            },
          ],
          hints: [
            "You wrote this loop in Basic too, for the small model. Only the way the next word is chosen is different",
            "chances(text).argmax() gives a number, and WORDS has the word for it. In the next round you start from the longer text",
            'In a loop: text = text + " " + WORDS[chances(text).argmax()]. Give back text after the loop, not in it',
          ],
        },
        {
          kind: "write",
          title: "Try the model on other lists",
          prompt:
            "Tomi wants to know what the model does with other lists. `questions` has three texts by name: one like the lists it learned from, one that asks about a thing that isn't in the list, and one from a supplier who writes the color before the thing. For each text, print the name, the word with the highest chance, and that chance, rounded with `round` to 2 decimals",
          lang: "py",
          files: BROKEN,
          fold: MODEL,
          before: `${WHOLE}

questions = {
    "on the list": "hat red . cup blue . kite green . cup",
    "not there": "hat red . cup blue . kite green . ball",
    "color first": "red hat . blue cup . green kite . cup",
}
`,
          solution: `for name, text in questions.items():
    c = chances(text)
    print(name, WORDS[c.argmax()], round(c.max(), 2))`,
          expected:
            "on the list blue 1.0\nnot there green 0.29\ncolor first red 0.87",
          cases: [
            {
              when: "the lists are different",
              before: `${WHOLE}

questions = {
    "on the list": "ball black . cup red . kite blue . kite",
    "not there": "ball black . cup red . kite blue . hat",
    "color first": "black ball . red cup . blue kite . cup",
}
`,
              expected:
                "on the list blue 1.0\nnot there green 0.3\ncolor first black 1.0",
            },
          ],
          hints: [
            "You need a loop over a dictionary that gives you a name and a text each time",
            "questions.items() gives both. Ask for the chances once for each text, and keep them, because you use them twice",
            "for name, text in questions.items(): c is chances(text). Print name, WORDS[c.argmax()] and round(c.max(), 2)",
          ],
        },
        {
          kind: "essay",
          title: "Tell Tomi how far he can trust the model",
          question:
            'Tomi writes: "It got 900 out of 900 colors right, on lists it had never seen! So it understands lists. Tonight it reads the ones from my suppliers." You saw what it said about a ball that wasn\'t there (0.29), and about a list with the color first (red, 0.87, and it was blue). On 20,000 lists like that last one it was right 38% of the time, and 75% sure on average. Explain to him how the model finds a color, what the two odd answers tell you, and what he should do before tonight.',
          points: [
            "How it finds a color: in the first block a color looks back at the thing before it and notes it, and in the second block the last word looks for the color that carries its own note. It's looking back and mixing numbers, step by step",
            "The two odd answers: for the ball, 0.29 is a guess between four colors, and it still names one, because it can't say it isn't there. For the color first it's sure and wrong, because it never trained on lists in that form. So its chance only means something on texts like the ones it learned from",
            "What to do: try it on lists from each supplier by hand first, and put them in the same form or train on that form too, instead of trusting how sure it is",
          ],
          sample:
            "What the model does is clever, but it's less than understanding. When it reads “cup blue”, the word “blue” looks one word back and takes over something from “cup”. When “cup” comes up again, it looks for the color that has that. This works for any list that's written like the ones it learned from. When you ask about a ball that isn't in the list, it still names a color, with a chance of 0.29. That's a guess between four colors, because it has no way to say that the ball is missing. Your supplier writes “blue cup”. Then the word before “blue” isn't the thing it belongs to, so the model finds the wrong color, but it still says red with 0.87. So don't let it read those lists tonight. Take 50 lists from each supplier and check them yourself. Then turn them around so the thing comes first, or train the model on both forms. A real language model has the same parts, but many more blocks and far more text, so it can handle many more forms. It can also be sure about something that it never really learned.",
        },
      ],
    },
  ],
})
