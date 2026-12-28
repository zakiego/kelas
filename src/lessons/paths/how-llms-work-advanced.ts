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
  goal: "explain the inside of a transformer, and fill in its parts",
  needs: "How LLMs work Basic, Machine learning Advanced",
  lessons: [
    {
      slug: "who-to-look-at",
      title: "Who to look at",
      summary: "A word takes home a mix of the others",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A look back",
          body: "Hat red, cup blue, kite green. And the cup? The model from Basic only sees the last word, so every color is as good as another. It should look back at the right place. That's what attention does. Each word shares out its attention, 1 in total. Then it takes home a mix: a lot from where it looks hard, almost nothing from the rest.",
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
          title: "Scores first",
          prompt:
            "Where do the shares come from? From match scores. `looker` is the word that looks around. Multiply its numbers with those of each word in `words` and add up, so there's one score for each word. Softmax makes the shares. Print the shares and then the mix, both with `.round(2)`",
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
            "Three moves: scores, shares, mix. You've done each of them before",
            "One @ gives a score for every row of words. Another @ takes the mix, with the shares in front",
            "shares is softmax(words @ looker). The mix is shares @ words",
          ],
        },
        {
          kind: "quiz",
          title: "When nothing stands out",
          question:
            "A word gets the same score for all five words it looks at. What does it take home?",
          options: [
            "Nothing, because there's no match",
            "The word that comes first",
            "The plain average of the five",
          ],
          answer: 2,
          why: "Softmax always shares out the whole cake, so each one gets a fifth. A word always has to look somewhere, also when nothing here is of any use to it",
        },
        {
          kind: "write",
          title: "Everybody looks at once",
          prompt:
            "In a transformer every word looks around at the same time. `X` has a row for each word, and here the words get scored against each other. Make `shares`, a table where each row says how that word shares out its attention over all the words. Then make `out`, with the mix of every word",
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
            "The step before did one looker. Now every row of X is one",
            "X @ X.T has a score for each pair of words. This softmax works on every row by itself",
            "shares is softmax(X @ X.T), and out is shares @ X",
          ],
        },
        {
          kind: "quiz",
          title: "Proof that it understands",
          question:
            'In "The cat ate the fish because it was hungry", a model gives most of the attention of "it" to "cat". Someone posts the picture: "Look, it understands who\'s hungry!" What does the picture really show?',
          options: [
            "Which numbers went into the mix of one word, and nothing about why",
            "That the model knows what a cat is, and that cats can be hungry",
            "The reason for whatever it writes next",
          ],
          answer: 0,
          why: "It's a table of shares, made by multiplying and adding, and the same model has hundreds of them that look odd to us. In older kinds of models, researchers changed the shares a lot and often got the same answer. Others disagree about what that proves. If something understands is another question, and no table settles it",
        },
        {
          kind: "quiz",
          title: "Twice the text",
          question:
            "Each word looks at every word, so 1,000 words take 1,000,000 scores. What does a text of 2,000 words take?",
          options: ["2,000,000", "4,000,000", "1,002,000"],
          answer: 1,
          why: "2,000 times 2,000. Twice the text is four times the scores. In two lessons you'll cover about half of them, and it still grows like that. So a very long text costs more than you'd expect, and people keep looking for ways to skip some of the looking",
        },
      ],
    },
    {
      slug: "ask-match-take",
      title: "Ask, match, take",
      summary: "Every word gets three roles, and learns each one",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "A cabinet full of drawers",
          body: "Looking for words like yourself isn't much use. A hat wants to find its color, not another hat. So every word gets three versions of itself. The query says what it's looking for. The key is the label on its drawer. The value is what's inside. A query gets matched with all the keys, and what comes home is a mix of the values.",
          figure: "cabinet",
        },
        {
          kind: "write",
          title: "Three versions of each word",
          prompt:
            "These are the words of “the red hat”, with numbers we picked by hand. Each version is `X` times its own table: make `Q` with `WQ`, `K` with `WK` and `V` with `WV`. Then make `scores`: every query with every key",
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
            "Four tables to make, and every one is a single @",
            "The scores need a row for each query and a column for each key, so one of the two has to turn",
            "Q is X @ WQ, K is X @ WK, V is X @ WV, and scores is Q @ K.T",
          ],
        },
        {
          kind: "quiz",
          title: "What the hat took home",
          question:
            "The numbers for hat were [0, 1, 0, 0], so not red at all. After attention, its mix says 4.98 for red. What happened?",
          options: [
            "Its query matched the key of red, so it got the value of red",
            "Hat and red have similar numbers, so they were close",
            "It got the average of the three words",
          ],
          answer: 0,
          why: "We made the query of a thing look for a color, and the key of a color say so. Hat and red have nothing in common, and that's the point of having a separate query and key. Now a word knows something about its neighbor",
        },
        {
          kind: "write",
          title: "Keep the scores calm",
          prompt:
            "With 64 numbers in a key, a score adds up 64 pieces, so scores get big. Then softmax gives nearly everything to one word, and the slopes shrink to almost nothing. The cure: divide all scores by the square root of the size of a key. Make `shares` that way, for keys of any size. The first line printed is without the cure",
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
            "Only the scores change. The softmax comes after",
            "The size of a key is the number of columns of K, so K.shape[1]",
            "shares is softmax(Q @ K.T / np.sqrt(K.shape[1]))",
          ],
        },
        {
          kind: "write",
          title: "All of it in one function",
          prompt:
            "This is the formula that a famous paper from 2017 is about. Write the rest of `attention`: scores that are kept calm, shares, and the mix of the values",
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
            "You wrote both halves in this lesson. Put them after each other",
            "Scores of all queries with all keys, divided by the root. Then softmax, and the shares go in front of V",
            "scores is Q @ K.T / np.sqrt(K.shape[1]). Give back softmax(scores) @ V",
          ],
        },
        {
          kind: "sort",
          title: "Which role is it",
          question:
            "Each of these is one of the three roles, in a model or in daily life. Which one?",
          groups: ["Query", "Key", "Value"],
          items: [
            {
              text: "What you type into the search box of a shop",
              group: 0,
              why: "It's what somebody wants, and it gets compared with everything the shop has",
            },
            {
              text: "At the word hat: numbers that mean, is there a color around here?",
              group: 0,
              why: "The hat is the one looking. These numbers describe what would help it",
            },
            {
              text: "The title on the spine of a book in a bookcase",
              group: 1,
              why: "You only use it to decide which one to pull out. You don't take it home",
            },
            {
              text: "At the word red: numbers that mean, I'm a color",
              group: 1,
              why: "Others compare themselves with it, to know if this word is worth a look",
            },
            {
              text: "The page you read after you picked it from the results",
              group: 2,
              why: "This is what you came for. It was no part of the comparing",
            },
            {
              text: "What hat carries away from red, once it has looked there",
              group: 2,
              why: "It ends up in the mix. How good the match was only decides how much of it",
            },
          ],
          hint: "Is somebody looking for something, is it what gets compared, or is it what gets taken along?",
        },
        {
          kind: "quiz",
          title: "Who fills in the tables",
          question:
            "We picked WQ, WK and WV by hand, so that things look for colors. Who does that in a real model?",
          options: [
            "People who know grammar, with one table for each rule of the language",
            "Nobody, they start random and stay that way, and only the softmax learns",
            "Training: they start random, and every guess of a next word turns them a bit",
          ],
          answer: 2,
          why: "They're tables of weights like in your digit reader, and backpropagation walks through them too. So nobody knows beforehand what a query will look for. It's rarely as neat as ours, and often nobody can say what it is",
        },
      ],
    },
    {
      slug: "no-peeking",
      title: "No peeking",
      summary: "Cover the words that come later",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "The answer is right there",
          body: "To learn, a model reads real text and guesses the next word at every place. All those guesses happen at once, so the whole text lies on the table. But for the word “hat”, the right answer is simply the word after it. Attention could just look there. So every word may look only at itself and back. That cover is called the mask.",
          figure: "cover",
        },
        {
          kind: "write",
          title: "One text, many questions",
          prompt:
            "Every word is a question, and the word after it is the answer. Print each pair as `the -> red`, in order. The last word has no answer, so it isn't a question",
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
            "Two rows of words: the same text, and the same text moved by one",
            "words[:-1] leaves out the last word, and words[1:] the first. zip walks through both",
            'for word, right in zip(words[:-1], words[1:]), print word, "->" and right',
          ],
        },
        {
          kind: "write",
          title: "Put the cover on",
          prompt:
            "`np.triu` makes a table with a 1 wherever a column comes later than its row. Take the `scores`, but put `-np.inf` where `later` is 1. That's minus infinity, and `np.exp` makes 0 of it. Then make `shares` with softmax",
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
            "Change the scores before the softmax, not the shares after it",
            "np.where(check, a, b) takes a where the check is true and b everywhere else. Multiplying doesn't work here, because infinity times 0 isn't a number",
            "shares is softmax(np.where(later == 1, -np.inf, scores))",
          ],
        },
        {
          kind: "quiz",
          title: "Why not a 0",
          question:
            "A colleague puts 0 where the later words are, instead of minus infinity. What goes wrong?",
          options: [
            "Nothing, a score of 0 means it doesn't look there",
            "A 0 is a normal score, so those words still get a share",
            "Python stops with an error, because the row doesn't add up to 1",
          ],
          answer: 1,
          why: "np.exp(0) is 1, and that's more than any score below zero gets. So it peeks, and there's no error. You only notice because the loss is too good",
        },
        {
          kind: "quiz",
          title: "The one with the better loss",
          question:
            "We trained the same tiny model twice, on lists like “hat red . cup blue . cup blue”. Then both had to fill in a color, for lists they had never seen. Which one do you want?",
          code: {
            lang: "text",
            src: "              loss while learning   right color\nwith mask           0.6                100%\nwithout mask        0.0                 51%",
          },
          options: [
            "The one with the mask, because the other one only learned to copy",
            "The one without, because a loss of 0.00 can't be beaten",
            "The one without, and train it longer until its writing catches up",
          ],
          answer: 0,
          why: "In training the next word was there to copy, so it never had to learn which color belongs to which thing. When it writes, there is no next word yet. It's a leak, like the antibiotics in Machine learning. And 0.6 isn't bad: nobody can guess the color of a thing that's new on the list",
        },
        {
          kind: "quiz",
          title: "While it's writing",
          question:
            "A chatbot has read your question and writes its answer, word by word. A new word comes in at the end. What happens to the numbers of the words before it?",
          options: [
            "They change, because now they can look at the new word too",
            "They get a bit smaller, because the shares are split over more words",
            "They stay exactly the same, because no word may look ahead",
          ],
          answer: 2,
          why: "With the mask, a word only depends on what came before it. So a new word at the end changes nothing for the others, and their numbers can be kept. That saves an enormous amount of work, and there's a whole lesson about it further on",
        },
      ],
    },
    {
      slug: "many-looks",
      title: "Many looks",
      summary: "Several small attentions that look for different things",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "One mix isn't enough",
          body: "With one attention, a word gets one mix. But the last word may want to find its color, and also know where the list ends. Looking at both blurs the two. So there are several small attentions next to each other, called heads. Each has its own tables and its own mix. The mixes are laid in a row, and one last table blends them.",
        },
        {
          kind: "write",
          title: "Two heads in a row",
          prompt:
            "`look` is one head, and it gives back 8 numbers for each word. `one` and `two` hold the three tables of each head, and `look(X, *one)` hands over all three. Make `out`: lay the mixes of both heads next to each other with `np.concatenate([a, b], axis=1)`, and send that through `WO`",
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
            "Both heads look at the same X. Then there's one table to make of two",
            "Two tables of (5, 8) next to each other are (5, 16), and that fits WO",
            "out is np.concatenate([look(X, *one), look(X, *two)], axis=1) @ WO",
          ],
        },
        {
          kind: "write",
          title: "Look over its shoulder",
          prompt:
            "This is our own tiny transformer, trained on made-up lists of colored things. It has 2 blocks with 2 heads each. `seen[0][1]` holds the shares of the second head in the first block, with a row for each word. We look at two words: “blue” at place 4 and the last “cup” at place 9. For every head, in order, print three things: the place it looks at most from there, the word at that place, and the share, rounded to 2 decimals",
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
            "Four tables for each of the two words, and from each table only one row matters",
            "Two loops: over the blocks, and over the heads in a block. shares[at] is the row of the word at that place, and argmax says where it looks",
            "In both loops: best is shares[at].argmax(). Print best, words[best] and round(shares[at][best], 2)",
          ],
        },
        {
          kind: "quiz",
          title: "Two looks that work together",
          question:
            "In block 1, “blue” looks back at “cup”, the word before it. In block 2, one head of the last “cup” looks at “blue”, almost fully. Why does it take two blocks?",
          options: [
            "First “blue” has to note whose color it is, and only then can “cup” find it",
            "The first block makes a rough guess at the color, and the second one checks it",
            "Looking twice makes it surer, and one block would only be a bit less sure",
          ],
          answer: 0,
          why: "After block 1, the numbers of “blue” hold something of “cup”. Its key in block 2 is made from those, so now it matches what the last “cup” is looking for. We tested that: when colors can't look one word back in block 1, it drops from 100% to about 25%, no better than picking one of the four at random. So this is the main road in our tiny model",
        },
        {
          kind: "quiz",
          title: "A job for every head",
          question:
            "In a big model someone finds a head that seems to match brackets. Their boss now wants a list of what each head does. What do you say?",
          options: [
            "Fine, each head was given its job before the training started",
            "It'll be a short list, many heads do nothing anyone can name",
            "Not possible, what a head looks at can't be seen from outside",
          ],
          answer: 1,
          why: "You can see where a head looks, you just did. But nobody handed out jobs. In our tiny one, a head in block 2 stares at a dot, and we don't know why. Switch it off, and it still gets every color right. In big ones a few can often be taken out too. Finding out more is a field of research, and it's far from done",
        },
        {
          kind: "quiz",
          title: "What does a head cost",
          question:
            "A word has 512 numbers. You can use 1 head of 512, or 8 heads of 64. What do you give up with 8?",
          options: [
            "Eight times as much computing for each word",
            "Nothing, more heads always see more, so 64 heads would be better still",
            "Hardly any computing, but every head has only 64 numbers to work with",
          ],
          answer: 2,
          why: "The numbers get divided, so the work stays about the same. With 512 heads, each would have a single number to match with, and that can't say much. So the number of heads is a choice in the middle, found by trying",
        },
      ],
    },
    {
      slug: "first-or-last",
      title: "First or last",
      summary: "Tell the model where each word stands",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A bag of words",
          body: "Dog bites man. Man bites dog. Not the same news. But attention only multiplies and adds, and a sum doesn't care about the order. To a word that comes after them, both look like the same bag of words. So every place in a text gets numbers of its own, learned like everything else. They're added to the numbers of the word that stands there.",
          figure: "bag",
        },
        {
          kind: "write",
          title: "The same bag",
          prompt:
            "`table[word]` has the numbers of a word. Write the inside of `last`: make a table with a row for each word of the text, send it through `attention`, and give back the last row. Then see if the two texts differ",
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
            "First from words to numbers, then the attention, then one row of it",
            "A list in one line gives the numbers of all the words, and np.array makes a table of it. The last row is [-1]",
            "X is np.array([table[word] for word in text.split()]). Give back attention(X)[-1]",
          ],
        },
        {
          kind: "write",
          title: "A number on every seat",
          prompt:
            "In our tiny model, `WORD` has a row for each word it knows, and `PLACE` a row for each place in a text: 0, 1, 2 and so on. `ids` are the numbers of the words. Give back the numbers of the words, plus those of the places they stand on",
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
            "Two tables of the same size, added up",
            "WORD[ids] takes a row for each word. From PLACE you need the first rows, as many as there are words",
            "Give back WORD[ids] + PLACE[:len(ids)]",
          ],
        },
        {
          kind: "quiz",
          title: "We expected trouble",
          question:
            "We trained our tiny model once more, with everything the same but without places. On lists it had never seen, it still got every color right. How can that be, if attention is a bag of words?",
          options: [
            "In a list like “hat red . cup blue”, the order of the words doesn't matter",
            "The mask gives it away: every word looks back into a bag that's one word bigger",
            "It learned the lists by heart, so it didn't need the order anymore",
          ],
          answer: 1,
          why: "That's the likely reason: word 5 can see five words and word 6 can see six, so their mixes differ, and the next station can work with that. Researchers saw the same in bigger models. Without a mask, order really is lost. Nearly all models still get places, because it helps. But this is why people leave a part out and measure",
        },
        {
          kind: "quiz",
          title: "A text that's too long",
          question:
            "Our PLACE table has 24 rows, for the places 0 to 23, because its longest text had 24 words. Someone hands it 30 words. What happens?",
          options: [
            "It works, but the last 6 words count less than the others",
            "It works, because places after 23 simply start again at 0",
            "There are no numbers for places 24 to 29, so it can't read them",
          ],
          answer: 2,
          why: "A table has as many rows as it has. That's why many newer models have no such table. They turn each query and key a bit, further for every place, so that the distance between two words shows in their score. That goes on past 23, but on lengths they never trained on they get worse too",
        },
      ],
    },
    {
      slug: "one-block-many-times",
      title: "One block, many times",
      summary: "Look around, think, add it up, and again",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "Notes on the same sheet",
          body: "A block has two stations. At the first, attention fetches something from other words. At the second, a small network, like the one for the bakery, works on each word by itself. Neither replaces the numbers of a word. They add to them, like notes on one sheet. Then comes the next block. Big models have dozens, each with weights of its own.",
          figure: "stations",
        },
        {
          kind: "write",
          title: "All on the same scale",
          prompt:
            "When every station adds something, the numbers would grow and grow. So before each station the row of a word is put on the same scale: divided by the root of the mean of its squares. Write the inside of `norm`. With `keepdims=True` the mean stays a column, so it fits next to the rows",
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
            "Read the task from the inside out: squares, their mean, the root, and then divide",
            "The mean is over the numbers of one word, so along axis=1, with keepdims=True",
            "Give back x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True))",
          ],
        },
        {
          kind: "write",
          title: "Build the block",
          prompt:
            "Write the inside of `block`. First `attention`, then `network`. Each one gets `norm(x)`, and what it gives back is added to `x`. The second station starts from what the first one made. Our own `attention` and `network` are only stand-ins here, so you can follow the numbers",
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
            "Two lines that look almost the same",
            "The norm goes around what a station gets, and never around the x that you add to",
            "First x = x + attention(norm(x)), then give back x + network(norm(x))",
          ],
        },
        {
          kind: "quiz",
          title: "Why add",
          question:
            "Someone wants to leave out the `x +`, so every station replaces the numbers. That may work with 2 blocks, but with 40 you'd expect trouble. What's an important reason?",
          options: [
            "Without the +, the numbers of a word keep growing until they're too big",
            "Without the +, attention can only see the word itself and not the others",
            "On the way back, the + is a road with slope 1, so the slopes don't fade out",
          ],
          answer: 2,
          why: "It's the ten sigmoids in a row again. Multiplied through 40 blocks, little arrives at the first one. Along the + a change goes through as it is, so the first block hears about the mistake too. And a block that has nothing to add can simply leave the sheet alone",
        },
        {
          kind: "write",
          title: "Run the whole thing",
          prompt:
            "Here are the real parts of our tiny model. Send `x` through both blocks, in order: `BLOCKS` has the tables of each. Then `x @ OUT` gives a score for every word it knows. Print the word that comes next after the last one, and its chance with `round` to 2 decimals",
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
            "A loop over the blocks, and then the end of your digit reader: scores, chances, the highest",
            "In the loop, x becomes block(x, tables). After it, only the last row of the chances matters, because that's where the next word goes",
            "chances is softmax(x @ OUT)[-1]. Print WORDS[chances.argmax()] and round(chances.max(), 2)",
          ],
        },
        {
          kind: "sort",
          title: "Which station does it",
          question: "Which of the two stations in a block is this about?",
          groups: ["Attention", "Small network"],
          items: [
            {
              text: "The word “it” gets something from a name three lines up",
              group: 0,
              why: "This travels between two words, and only one station can do that",
            },
            {
              text: "Every word goes through it alone, as if the others weren't there",
              group: 1,
              why: "It gets one row at a time. Shuffle the text, and each word still gets the same out of it",
            },
            {
              text: "This is where the mask is needed",
              group: 0,
              why: "Covering later words only makes sense where words can see each other",
            },
            {
              text: "It's two tables of weights with a ReLU in between",
              group: 1,
              why: "You built this one yourself for the loaves and the digits",
            },
            {
              text: "Twice as many words in the text make this four times as much work",
              group: 0,
              why: "Every word is compared with every word. Working on each word alone only gets twice as much",
            },
          ],
          hint: "Does it need more than one word at a time?",
        },
        {
          kind: "quiz",
          title: "One more block",
          question:
            "On new lists, our tiny model with 1 block gets about half of the colors right. With 2 blocks it gets all of them. A colleague says: put in 6, more is better. What do you answer?",
          options: [
            "Right, every extra block makes a model a bit smarter",
            "For this job they only cost time, a harder job may need them",
            "No, with 6 blocks it would certainly learn the lists by heart",
          ],
          answer: 1,
          why: "Two looks after each other were enough here, and it can't get better than all right. Real text needs far more steps, so real models have dozens. People test how many are worth it, because each block costs time with every word it ever writes",
        },
      ],
    },
    {
      slug: "from-guessing-to-helping",
      title: "From guessing to helping",
      summary: "Lots of text, then examples, then feedback",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Three schools",
          body: "A model that read a lot of text can continue any text. That isn't the same as helping you. So there are more stages. First, lots of text: guess the next word, billions of times. Then examples: good answers, written or checked by people or other models. Then feedback: of two answers, which one is better? All three turn the same weights a bit further.",
        },
        {
          kind: "quiz",
          title: "Fresh from the first school",
          question:
            "A model has only had the first stage. You type: “How do I boil an egg?” What are you likely to get?",
          options: [
            "Nothing, it can't answer without examples",
            "Text that could come next, like: “How do I fry one?”",
            "A short, clear recipe, because it has read thousands of them",
          ],
          answer: 1,
          why: "On a web page, a question is often followed by more questions. It knows how to boil an egg, in a way, but nothing told it that you want an answer. Examples do that, and surprisingly few of them change a lot",
        },
        {
          kind: "sort",
          title: "Where did it learn that",
          question: "Which stage taught the model this, most of all?",
          groups: ["Lots of text", "Examples", "Feedback"],
          items: [
            {
              text: "That “in the” is often followed by a place or a month",
              group: 0,
              why: "Nobody writes that down for a model. It shows up in any pile of sentences",
            },
            {
              text: "Answering a question, where it first continued it with more questions",
              group: 1,
              why: "It saw a set of questions with a good reply to each, and copied the pattern",
            },
            {
              text: "Between two correct replies, choosing the one most people find clearer",
              group: 2,
              why: "Both would do as a sample to copy. Only a comparison says which is liked more",
            },
            {
              text: "Facts about a small town, mentioned on a few web pages",
              group: 0,
              why: "Nearly all it knows about the world comes from the stage with the most words",
            },
            {
              text: "Agreeing with you a bit too fast, partly because raters liked that",
              group: 2,
              why: "People tend to pick the reply that says they're right. So that's what gets rewarded",
            },
          ],
          hint: "Could it come from any text, from copying a good answer, or only from somebody comparing two?",
        },
        {
          kind: "write",
          title: "Which one is better",
          prompt:
            "This is one common way. A second network gives every answer a score. People said which of two answers they like more, and training turns the knobs until that one scores higher. The bill for a pair: take the score of the liked one minus the other, put it through `sigmoid`, and take minus the log. Print the mean bill, rounded to 2 decimals. Afterwards the chatbot itself gets trained, to write answers with a high score",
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
            "It's log loss again. The chance is about the liked one winning",
            "liked - other works for all the pairs at once. The rest goes around it",
            "Print np.mean(-np.log(sigmoid(liked - other))), rounded",
          ],
        },
        {
          kind: "quiz",
          title: "What feedback rewards",
          question:
            "After the feedback stage, people like the answers more. Does that mean they're more often true?",
          options: [
            "Not always, because a sure tone gets picked too",
            "Yes, people wouldn't pick an answer that's wrong",
            "No, feedback only changes how polite it is",
          ],
          answer: 0,
          why: "If raters don't notice a mistake, a smooth wrong answer beats an honest “I'm not sure”. Feedback can make answers better and truer, when the people who judge can check them. That's why who judges, and how, matters as much as the math",
        },
        {
          kind: "essay",
          title: "A bot for the bicycle shop",
          question:
            "A bicycle shop has 60 pages about repairs, and prices that change every week. The owner wants to train a model on those pages, so it knows them. Explain what training again would and wouldn't fix, what you'd do instead, and one reason why training with examples could still be worth it later",
          points: [
            "Training again on a few pages is a poor way to store facts: it can still make things up, and prices are out of date a week later, so it would have to be trained again and again",
            "Better: look up the right pages and the current prices and put them in the prompt (on the desk), so the answer comes from text that can be checked and changed at any time",
            "Examples mainly teach how to answer: a fixed form, the tone, short replies, or when to pass on to a person. That can be worth it later",
          ],
          sample:
            "Training turns the weights a little. That's good for how it answers, and bad for looking things up. It might mix two repair pages, and next Monday it still says last week's price, very sure of itself. So I'd leave the model as it is, find the two or three pages that fit the question, and put them in the prompt together with today's prices. If a price changes, you change one line, and you can see which page an answer came from. Later, if it keeps writing long stories where a mechanic wants three steps, we could train it with a few hundred good answers. That teaches the form, and the facts still come from the pages.",
        },
      ],
    },
    {
      slug: "why-the-first-word-is-slow",
      title: "Why the first word is slow",
      summary: "Reading goes all at once, writing one by one",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Read fast, write slowly",
          body: "A chatbot is quiet for a while, and then words come out one by one. Both have the same cause. Everything you sent is there already, so all those words go through the blocks at once. The answer isn't there yet. To write word 5 it needs word 4 first. So reading is one big job, and writing is many small ones in a row.",
          figure: "press-line",
        },
        {
          kind: "write",
          title: "Don't read it all again",
          prompt:
            "To write one word, all the words so far have to go through the blocks. Without keeping anything, that means all of them again for every new word. Write the inside of `again`: how many words go through in total, for an `answer` of that many words. For the first word it's the whole `prompt`, for the next one word more, and so on",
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
            "Write down the first three: 1000, 1001, 1002. What are you adding up?",
            "range(answer) counts the words of the answer, from 0. For each of them, prompt plus that number goes through",
            "Give back sum(prompt + i for i in range(answer))",
          ],
        },
        {
          kind: "write",
          title: "Keep the drawers",
          prompt:
            "Thanks to the mask, the keys and values of old words never change. So keep them. `x` is the new word: add its key and its value as a last row to `K` and `V`, with `np.concatenate([K, [new]])`. Then make `mix`: only the query of `x` looks around, with the scores divided by the root of the key size, 4. The last lines check it against doing all 7 words from the start",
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
            "One new key, one new value, one query. The rest is there",
            "x @ WK is the new key, and in square brackets it's a row to add. The mix is the same formula as always, with a single query",
            "After both lines with np.concatenate: mix is softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
          ],
        },
        {
          kind: "write",
          title: "How long do they wait",
          prompt:
            "A made-up machine reads 4,000 words a second and writes 50 a second. Write the inside of `wait`: give back the seconds until the writing starts, and the seconds until the answer is done",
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
            "Reading comes first, and then writing on top of that",
            "Words divided by words a second gives seconds. The second number holds both parts",
            "first is prompt / 4000. Give back first and first + answer / 50",
          ],
        },
        {
          kind: "quiz",
          title: "What do you cut",
          question:
            "On that machine, people send 4,000 words and get answers of 500. They complain that it takes 11 seconds in total. You can halve the prompt or halve the answer. Which one shortens the total most?",
          options: [
            "The prompt, because it has eight times as many words",
            "Either one, because half of the words is half of the time",
            "The answer, because that's where 10 of the 11 seconds are",
          ],
          answer: 2,
          why: "Half the prompt saves half a second, and half the answer saves 5. But first ask what people mind. If it's the silence before the first word, cut the prompt. And real services have other waits too, like a line of people in front of you, or a model that writes down some thinking first",
        },
        {
          kind: "quiz",
          title: "Nothing is free",
          question:
            "Keeping the keys and values saves almost all the work of reading again. What do you pay for it?",
          options: [
            "Memory, for every word of every chat that's going on",
            "Quality, because old keys and values get less exact over time",
            "Nothing at all, and that's why everybody does it",
          ],
          answer: 0,
          why: "Apart from rounding the answer is the same, you checked it. But every word needs keys and values in each block, and they have to stay ready. With long chats and many people, that memory is often what fills up first. It's a big part of what a long text costs",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "A tiny transformer",
      summary:
        "Fill in the missing parts of one, and find out what it can't do",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Tomi's lost code",
          body: "Tomi trained a tiny transformer for his toy shop. It reads a list, like “hat red . cup blue . kite green .”, and when a thing comes up again, it fills in the color. Its 4,864 numbers are saved, but half of the code is gone. Write the missing parts, let it finish a list, and tell him how far he can trust it.",
        },
        {
          kind: "write",
          title: "The missing head",
          prompt:
            "Write the inside of `head`. It gets the queries, keys and values of one head, and gives back a mix for every word. Keep the scores calm with the root of the key size, and don't let any word look ahead. `softmax` is there",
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
            "Scores, a cover, shares, a mix. In that order",
            "np.triu(np.ones((n, n)), 1) has a 1 for every later word. Those places get minus infinity before the softmax",
            "scores is np.where(later == 1, -np.inf, Q @ K.T / np.sqrt(K.shape[1])). Give back softmax(scores) @ V",
          ],
        },
        {
          kind: "write",
          title: "Put it together",
          prompt:
            "`attention(x, block)` uses your head twice, and `network(x, block)` is the small network. Write the rest of `chances`: add the places in `PLACE` to `x`, and send it through every block in `BLOCKS`. Each of the two stations gets `norm(x)`, and what it gives back is added. Then give back the chance of each word it knows to come next after the last one. The scores come from `OUT`",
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
            "Places first, then the blocks, then from numbers to chances",
            "In a block, each station gets norm(x), and what it gives back is added to x. Only the last row is needed at the end",
            "In the loop over BLOCKS: x = x + attention(norm(x), block), and the same with network. Give back softmax(x[-1] @ OUT)",
          ],
        },
        {
          kind: "write",
          title: "Let it write",
          prompt:
            "Now write the inside of `finish`: again and again, take the word with the highest chance and put it behind the text with a space, `times` times. Give back the whole text",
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
            "It's the loop from the tiny model in Basic. Only what picks the word is better now",
            "chances(text).argmax() gives a number, and WORDS makes a word of it. The longer text goes into the next round",
            'In a loop: text = text + " " + WORDS[chances(text).argmax()]. Give back text after the loop, not in it',
          ],
        },
        {
          kind: "write",
          title: "Three questions for it",
          prompt:
            "Tomi wants to try it on more than his own lists. `questions` has three texts: one like the lists it learned from, one about a thing that isn't on the list, and one from a supplier who writes the color first. For each, print the name of the question, the color the model fills in, and its chance with `round` to 2 decimals",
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
            "A loop over a dictionary, with a name and a text each time",
            "questions.items() gives both. Ask for the chances once for each text, and use them twice",
            "for name, text in questions.items(): c is chances(text). Print name, WORDS[c.argmax()] and round(c.max(), 2)",
          ],
        },
        {
          kind: "essay",
          title: "How far can Tomi trust it",
          question:
            'Tomi writes: "It got 900 out of 900 colors right, on lists it had never seen! So it understands lists. Tonight it reads the ones from my suppliers." You saw what it said about a ball that wasn\'t there (0.29), and about a list with the color first (red, 0.87, and it was blue). On 4,000 lists like that last one it was right 39% of the time, and 77% sure on average. Explain to him how it finds a color inside, what the two odd answers tell, and what he should do before tonight',
          points: [
            "How it finds a color: in the first block a color looks back at the thing before it and notes it, and in the second block the last word looks for the color that carries its own note. It's looking back and mixing numbers, step by step",
            "The two odd answers: for the ball, 0.29 is a guess between four colors, and it still names one, because it can't say it isn't there. For the color first it's sure and wrong, because it never trained on lists in that form. So its chance only means something on texts like the ones it learned from",
            "What to do: try it on lists from each supplier by hand first, and put them in the same form or train on that form too, instead of trusting how sure it is",
          ],
          sample:
            "It does something clever, but it's smaller than understanding. When it reads “cup blue”, the word “blue” looks one word back and notes that it belongs to a cup. When “cup” comes up again, it looks for the color with that note. That works for any list written the way it learned. Ask about a ball that isn't there, and it names a color with 0.29. That's a guess between four, and it has no way to say the ball is missing. Your supplier writes “blue cup”. Then the word before “blue” isn't its thing, and the whole trick goes wrong, but it still says red with 0.87. So don't let it read them tonight. Take 50 lists from each supplier and check them yourself. Then turn them around so the thing comes first, or train it on both forms. A real language model has the same parts, many more blocks and far more text, so it handles far more forms. But it can also be sure about something it never really learned.",
        },
      ],
    },
  ],
})
