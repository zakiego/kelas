import { definePath } from "../types"

// The tiny model of this path counts which word came after which. Every output here
// comes from running it, so change the numbers in the text along with the code. The
// chatbot answers are written for the lessons, and the text says so.

const WORDS =
  'const words = [\n  "the", "cat", "sat", "on", "the", "mat",\n  "and", "the", "cat", "ate", "the", "fish",\n]'
const EACH_SLOT = "for (let i = 0; i < words.length - 1; i = i + 1) {"
const collect = (word: string, words = WORDS) =>
  `${words}\nconst word = "${word}"\nconst next = []\n\n${EACH_SLOT}`

type Pair = [word: string, next: string, times: number]
// What the text above comes down to.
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
  `const pairs = [\n${rows
    .map(
      ([word, next, times]) =>
        `  { word: "${word}", next: "${next}", times: ${times} },`
    )
    .join("\n")}\n]`
const GUESS_TOP = `function guess(word) {
  let best = ""
  let most = 0
  for (const pair of pairs) {`
const GUESS_MIDDLE = `    if (pair.word === word && pair.times > most) {
      best = pair.next
      most = pair.times
    }`
const GUESS_END = "  }\n  return best\n}"
const MODEL = [pairs(PAIRS), "", GUESS_TOP, GUESS_MIDDLE, GUESS_END].join("\n")
const chain = (word: string, times: number) =>
  `${MODEL}\n\nlet word = "${word}"\nlet story = word\n\nfor (let step = 0; step < ${times}; step = step + 1) {`

const LAND = `const options = [
  { word: "coffee", chance: 60 },
  { word: "tea", chance: 30 },
  { word: "soup", chance: 10 },
]

function land(spin) {
  let edge = 0
  for (const option of options) {`
const landOn = (...spins: number[]) =>
  `  }\n}\n\n${spins.map((n) => `console.log(land(${n}))`).join("\n")}`

const cool = (chances: number[]) => `const chances = [${chances.join(", ")}]
let total = 0
for (const chance of chances) {
  total = total + chance * chance
}
const sharper = []
`

const CHAT = `const chat = [
  "You: I'm allergic to nuts",
  "Bot: Thanks for telling me!",
]
const question = "You: What should I bake?"
const desk = []
`
const SEND = "\nfor (const paper of desk) {\n  console.log(paper)\n}"

const fits = (room: number) => `const room = ${room}
const newestFirst = [
  { says: "What about dessert?", tokens: 20 },
  { says: "Here's a full dinner menu", tokens: 45 },
  { says: "Six people are coming", tokens: 25 },
  { says: "I'm allergic to nuts", tokens: 30 },
]
const desk = []
let used = 0
`

const CAPITALS = `// made-up counts of how often each city was named
const seen = [
  { country: "France", city: "Paris", times: 900 },
  { country: "Australia", city: "Canberra", times: 30 },
  { country: "Australia", city: "Sydney", times: 40 },
]
const favorite = "Paris"

function capital(country) {
  let best = ""
  let most = 0
  for (const row of seen) {
    if (row.country === country && row.times > most) {
      best = row.city
      most = row.times
    }
  }`

const askFor = (...countries: string[]) =>
  `}\n\n${countries
    .map((c) => `console.log(\`The capital of ${c} is \${capital("${c}")}\`)`)
    .join("\n")}`

type Message = [text: string, tokens: number]
const LOG: Message[] = [
  ["So where is it now?", 40],
  ["It's order 5521, thanks", 30],
  ["A long story about the lamp", 160],
  ["Send it to my new address", 60],
  ["Hi, I moved last week", 50],
]
const botLog = (room: number, log = LOG) => `const room = ${room}
const log = [
${log.map(([text, tokens]) => `  { says: "${text}", tokens: ${tokens} },`).join("\n")}
]
let used = 0
`
const days = (rows: [days: number, times: number][]) =>
  `const options = [\n${rows
    .map(([n, times]) => `  { days: ${n}, times: ${times} },`)
    .join("\n")}\n]`

export const howLlmsWork = definePath({
  slug: "how-llms-work",
  title: "How LLMs work",
  summary: "Build a tiny text model and see why chatbots slip up",
  levels: [
    {
      id: "basic",
      goal: "predict what a chatbot is good and bad at",
      needs: "JavaScript Basic",
      lessons: [
        {
          slug: "tokens",
          title: "Pieces, not letters",
          summary: "What a chatbot gets when you type a word",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "Your words get cut up",
              body: "Behind a chatbot is a large language model, an LLM. Before it gets your message, the text is cut into tokens: whole words, parts of words, a comma. Each has a number in a fixed list, and only the numbers go in. It's like a print shop with ready-made blocks, where the printer reads the number on the back and never the letters.",
              figure: "blocks",
            },
            {
              kind: "token-lab",
              title: "Cut a word",
              pieces: 3,
            },
            {
              kind: "write",
              title: "Back to text",
              prompt:
                "A model answers in numbers too. `pieces` is the list, and every number in `ids` is a slot in it. Glue what's there to the end of `answer`, in the same order",
              lang: "js",
              before:
                'const pieces = ["I ", "straw", "like ", "berry", " jam"]\nconst ids = [0, 2, 1, 3, 4]\nlet answer = ""\n',
              after: "\nconsole.log(answer)",
              solution:
                "for (const id of ids) {\n  answer = answer + pieces[id]\n}",
              expected: "I like strawberry jam",
              cases: [
                {
                  when: "the numbers are 1 and 3",
                  before:
                    'const pieces = ["I ", "straw", "like ", "berry", " jam"]\nconst ids = [1, 3]\nlet answer = ""\n',
                  expected: "strawberry",
                },
              ],
              hints: [
                "Go past the numbers one at a time. Each one stands for a piece of text",
                "The number you're holding is the slot to look in, so it goes between the square brackets after pieces",
                "Loop over ids, and put answer plus pieces[id] back into answer",
              ],
            },
            {
              kind: "quiz",
              title: "Twice the tokens",
              question:
                'In the real list you used to cut a word, "Good morning, how are you today?" is 8 tokens. The same greeting in Indonesian, "Selamat pagi, apa kabar hari ini?", is 16. Why?',
              options: [
                "It was made from mostly English text, so common English words got a piece of their own",
                "Indonesian words are longer, so they need more pieces",
                "It translates the Indonesian to English first, and that takes extra pieces",
              ],
              answer: 0,
              why: "What comes up a lot gets its own piece. Everything else is put together from smaller ones. Newer lists are made from more languages, so the gap is often smaller there",
            },
            {
              kind: "quiz",
              title: "Two r's",
              question:
                "A chatbot says there are two r's in strawberry. There are three. What's the best explanation?",
              options: [
                "It read the word too quickly",
                "The word was too rare in the text it learned from",
                "It got pieces, so it has to remember the spelling instead of looking at it",
              ],
              answer: 2,
              why: "Often it does remember, and then it gets this right. But it can't look at the letters like you do, so counting letters or spelling backwards goes wrong more than you'd expect",
            },
            {
              kind: "write",
              title: "Let code count",
              prompt:
                "Code does see the letters: a loop can go through a word one letter at a time, like through an array. Write the inside of `count`, so it gives back how often the letter `wanted` is in `word`",
              lang: "js",
              before: "function count(word, wanted) {",
              after: '}\n\nconsole.log(count("strawberry", "r"))',
              solution:
                "  let found = 0\n  for (const one of word) {\n    if (one === wanted) {\n      found = found + 1\n    }\n  }\n  return found",
              expected: "3",
              cases: [
                {
                  when: "you count the a's in banana",
                  after: '}\n\nconsole.log(count("banana", "a"))',
                  expected: "3",
                },
                {
                  when: "the letter isn't there",
                  after: '}\n\nconsole.log(count("tea", "z"))',
                  expected: "0",
                },
              ],
              hints: [
                "You need a number that starts at nothing and goes up now and then",
                "Loop over word. The letter you're holding either is the one you want or it isn't",
                "Start at 0, add 1 inside an if that compares with wanted, and return the number after the loop",
              ],
            },
          ],
        },
        {
          slug: "what-comes-next",
          title: "What comes next",
          summary: "Build a model that writes one word at a time",
          minutes: 8,
          blocks: [
            {
              kind: "read",
              title: "One piece, then the next",
              body: "A model does one small job. It looks at the text so far and guesses which token comes next. That token goes at the end, and it guesses again, until the answer is done. The guesses come from training: before anyone could use it, it went through a huge amount of text and picked up what tends to follow what.",
              figure: "next-block",
            },
            {
              kind: "write",
              title: "What came after",
              prompt:
                "Train a tiny model on one sentence, with whole words as tokens. `i` counts through the slots, all but the last. Each time `words` has `word` in slot `i`, add the word right after it to `next`",
              lang: "js",
              before: collect("the"),
              after: "}\n\nconsole.log(next)",
              solution:
                "  if (words[i] === word) {\n    next.push(words[i + 1])\n  }",
              expected: '["cat","mat","cat","fish"]',
              cases: [
                {
                  when: "the word is cat",
                  before: collect("cat"),
                  expected: '["sat","ate"]',
                },
                {
                  when: "the text is about tea",
                  before: collect(
                    "hot",
                    'const words = ["hot", "tea", "or", "hot", "milk"]'
                  ),
                  expected: '["tea","milk"]',
                },
              ],
              hints: [
                "Most slots don't matter. Which ones do?",
                "words[i] is the word you're at. The one after it is a slot further",
                "If words[i] is the same as word, push words[i + 1] to next",
              ],
            },
            {
              kind: "write",
              title: "The likeliest one",
              prompt:
                "Here's all your model learned: how many `times` each `next` came right after a `word`. Write the inside of the loop, so `guess` gives back the next word that came most often. `most` is the highest count so far",
              lang: "js",
              before: `${pairs(PAIRS)}\n\n${GUESS_TOP}`,
              after: `${GUESS_END}\n\nconsole.log(guess("the"))`,
              solution: GUESS_MIDDLE,
              expected: "cat",
              cases: [
                {
                  when: "the word is sat",
                  after: `${GUESS_END}\n\nconsole.log(guess("sat"))`,
                  expected: "on",
                },
                {
                  when: "the word is and",
                  after: `${GUESS_END}\n\nconsole.log(guess("and"))`,
                  expected: "the",
                },
                {
                  when: "it read a text about hot tea",
                  before: `${pairs([
                    ["hot", "tea", 5],
                    ["hot", "milk", 2],
                    ["cold", "milk", 9],
                  ])}\n\n${GUESS_TOP}`,
                  after: `${GUESS_END}\n\nconsole.log(guess("hot"))`,
                  expected: "tea",
                },
              ],
              hints: [
                "Two things have to be true before a pair wins: it's about this word, and it came up more often than the best one so far",
                "When a pair wins, you have to remember two things about it, or the next one is compared with the wrong number",
                "An if with pair.word === word && pair.times > most. Inside it, put pair.next in best and pair.times in most",
              ],
            },
            {
              kind: "write",
              title: "Again and again",
              prompt:
                "Now let it write. Each time around, `word` becomes the model's guess for what follows it, and that goes at the end of `story` after a space",
              lang: "js",
              fold: MODEL,
              before: chain("the", 6),
              after: "}\n\nconsole.log(story)",
              solution: "  word = guess(word)\n  story = `${story} ${word}`",
              expected: "the cat sat on the cat sat",
              cases: [
                {
                  when: "it starts with mat and adds 4 words",
                  before: chain("mat", 4),
                  expected: "mat and the cat sat",
                },
              ],
              hints: [
                "Two things change each time: the word you're at, and the story so far",
                "guess(word) gives the next word. Put it back in word first, so the next round goes on from there",
                "word = guess(word), and then put the old story, a space and the word together in story",
              ],
            },
            {
              kind: "quiz",
              title: "Going in circles",
              question:
                'Let it go on and it writes "the cat sat on the cat sat on the cat". Why does it go in circles?',
              options: [
                "The sentence it learned from goes in circles too",
                'It only looks at the last word, so "the" always leads to the same place',
                "It has used up all the words it knows",
              ],
              answer: 1,
              why: "A real LLM looks at all the text in front of it, not at one word. It has no list of pairs either. Training sets billions of numbers inside it, and those can also handle text nobody wrote before",
            },
            {
              kind: "quiz",
              title: "A poem for a goat",
              question:
                "Your goat is called Pempek. You ask a chatbot for a birthday poem about Pempek's love of laundry, and it's there in seconds. Where did it come from?",
              options: [
                "It found a goat poem in its memory and changed the name",
                "People at the company wrote poems for it to fill in",
                "It guessed a token that fits the text so far, over and over",
              ],
              answer: 2,
              why: "It can repeat a text it saw very often, but there's no shelf inside with answers to pick from. So it can write things that never existed. Keep that in mind when you ask it for facts",
            },
          ],
        },
        {
          slug: "spin-the-wheel",
          title: "Spin the wheel",
          summary: "Why the same question gets different answers",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Not always the favorite",
              body: "Your model took the likeliest word every time, so it always wrote the same. A chatbot usually spins a wheel instead: every token gets a slice, and likely ones get a wide slice. Temperature changes the slices. Low makes wide ones wider, high makes them more alike. It doesn't add ideas, it only changes the odds.",
              figure: "wheel",
            },
            {
              kind: "write",
              title: "Where it lands",
              prompt:
                "This wheel has notches from 0 to 99: first 60 for coffee, then 30 for tea, then 10 for soup. Go slice by slice and move `edge` to where the slice ends. Give back the word when `spin` is before that",
              lang: "js",
              before: LAND,
              after: landOn(10, 75, 95),
              solution:
                "    edge = edge + option.chance\n    if (spin < edge) {\n      return option.word\n    }",
              expected: "coffee\ntea\nsoup",
              cases: [
                {
                  when: "it lands on 59 and on 60, on both sides of an edge",
                  after: landOn(59, 60),
                  expected: "coffee\ntea",
                },
              ],
              hints: [
                "Coffee ends at 60. Where does tea end?",
                "Each slice starts where the last one stopped, so edge grows by the chance of the slice you're at. Then look if spin is before it",
                "Add option.chance to edge first. Then, if spin < edge, return option.word",
              ],
            },
            {
              kind: "write",
              title: "Turn it down",
              prompt:
                "At temperature 0.5, each chance is multiplied by itself, then divided by the `total` of those and multiplied by 100. Fill `sharper` with the new chances. They're rounded when they print",
              lang: "js",
              before: cool([60, 30, 10]),
              after:
                "\nfor (const chance of sharper) {\n  console.log(Math.round(chance))\n}",
              solution:
                "for (const chance of chances) {\n  sharper.push(((chance * chance) / total) * 100)\n}",
              expected: "78\n20\n2",
              cases: [
                {
                  when: "two words are just as likely",
                  before: cool([50, 50]),
                  expected: "50\n50",
                },
                {
                  when: "one word is almost certain already",
                  before: cool([90, 10]),
                  expected: "99\n1",
                },
              ],
              hints: [
                "One new number for every old one, so go past them one by one",
                "The total is worked out already. For 60 it's 60 times 60, divided by that total, times 100",
                "Loop over chances and push chance * chance / total * 100 to sharper",
              ],
            },
            {
              kind: "quiz",
              title: "Set it to zero",
              question:
                "A shop's chatbot keeps giving the wrong opening hours. A teammate sets the temperature to 0, so it stops making things up. What will happen?",
              options: [
                "It gives almost the same wrong hours every time",
                "It says it doesn't know when it isn't sure",
                "It gets the hours right, because it's stricter now",
              ],
              answer: 0,
              why: "At 0 it takes the widest slice. If a wrong answer has the widest slice, you now get it nearly every time. Low means steady, not true",
            },
            {
              kind: "quiz",
              title: "Twenty names",
              question:
                "You ask for a name for your cafe, twenty times, each in a new chat. You keep getting the same three names. Which setting helps, and what does it cost?",
              options: [
                "A lower temperature, but it gets slower",
                "A higher one. Far too high, and the text stops making sense",
                "A higher one, as high as it goes, because that's the most creative",
              ],
              answer: 1,
              why: "More alike slices give rare names a turn, and nonsense too. Many chatbots don't let you change this at all. Then ask for twenty different names in one go, so it can see the ones it already wrote",
            },
          ],
        },
        {
          slug: "the-desk",
          title: "The desk",
          summary: "What it can see, and what it forgot",
          minutes: 7,
          blocks: [
            {
              kind: "read",
              title: "Only what's in front of it",
              body: "Chatting doesn't change the model. It doesn't remember your last message either. So the whole chat goes along with every new one. Picture a desk: the model only knows what it learned in training and the papers in front of it now. The desk holds a limited number of tokens, called the context window. When it's full, something has to go.",
              figure: "desk",
            },
            {
              kind: "write",
              title: "Send it all again",
              prompt:
                "You're the app. Put every message of the `chat` on the `desk`, oldest first, and the new `question` after them",
              lang: "js",
              before: CHAT,
              after: SEND,
              solution:
                "for (const message of chat) {\n  desk.push(message)\n}\ndesk.push(question)",
              expected:
                "You: I'm allergic to nuts\nBot: Thanks for telling me!\nYou: What should I bake?",
              cases: [
                {
                  when: "the chat is new, so it's empty",
                  before:
                    'const chat = []\nconst question = "You: What should I bake?"\nconst desk = []\n',
                  expected: "You: What should I bake?",
                },
              ],
              hints: [
                "The model should get everything it needs, in the order it was said",
                "The old messages are an array, so they go on the desk one by one. The question is a single text",
                "Loop over chat and push each message to desk. After the loop, push question",
              ],
            },
            {
              kind: "quiz",
              title: "I'll remember that",
              question:
                "You tell a chatbot your name is Dwi, not Dewi. It writes: Sorry, I'll remember that! Tomorrow you open a new chat. Does it know?",
              options: [
                "Yes, it learned your name when you corrected it",
                "Yes, it always sees every chat you ever had",
                "Only if the app kept a note and puts it on the desk",
              ],
              answer: 2,
              why: "Some apps do keep notes, and that's what their memory is. The company may also train a later model on chats. But the model you talk to doesn't change while you talk",
            },
            {
              kind: "write",
              title: "When it's full",
              prompt:
                "This desk has `room` for 100 tokens, and the newest message goes first. Put the text of a message on the `desk` only if it still fits next to the `used` tokens",
              lang: "js",
              before: fits(100),
              after: SEND,
              solution:
                "for (const message of newestFirst) {\n  if (used + message.tokens <= room) {\n    desk.push(message.says)\n    used = used + message.tokens\n  }\n}",
              expected:
                "What about dessert?\nHere's a full dinner menu\nSix people are coming",
              cases: [
                {
                  when: "there's room for 120, so everything just fits",
                  before: fits(120),
                  expected:
                    "What about dessert?\nHere's a full dinner menu\nSix people are coming\nI'm allergic to nuts",
                },
                {
                  when: "there's only room for 20",
                  before: fits(20),
                  expected: "What about dessert?",
                },
              ],
              hints: [
                "Before a message goes down, work out how full the desk would be with it",
                "Compare used plus the tokens of this message with room. When it goes on the desk, used has to grow",
                "Loop over newestFirst. If used + message.tokens <= room, push message.says and add its tokens to used",
              ],
            },
            {
              kind: "quiz",
              title: "Almond cake",
              question:
                "Weeks ago you told a chatbot about your nut allergy. You've been writing in that same long chat since. Today it suggests an almond cake. What's the likeliest reason?",
              options: [
                "You didn't say it was important",
                "That message isn't on the desk anymore",
                "It takes a few reminders before it learns something",
              ],
              answer: 1,
              why: "In a long chat, the oldest messages get left out or squeezed into a short summary. So say it again when it matters. And even with it on the desk, check a recipe yourself when an allergy is involved",
            },
            {
              kind: "quiz",
              title: "The whole manual",
              question:
                "You have one question about page 12 of a 300-page manual. All 300 pages fit on the desk. What do you paste?",
              options: [
                "Page 12, and the pages around it that it needs",
                "All of it, because more text always gives a better answer",
                "Page 12 three times, so it can't be missed",
              ],
              answer: 0,
              why: "It can work with long texts, but a detail in the middle of a big pile is easier to miss. It's also slower, and you pay for every token",
            },
          ],
        },
        {
          slug: "sure-and-wrong",
          title: "Sure and wrong",
          summary: "It writes what's likely, not what's true",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "The same neat letters",
              body: "Likely and true are often the same, but not always. A mistake that many people write down is likely too. And about something it hardly saw, a model can still write a sentence that looks right. Either way it comes out in the same neat letters, like a poster from a print shop that never checks the facts. That's called a hallucination.",
              figure: "print",
            },
            {
              kind: "write",
              title: "The capital of Narnia",
              prompt:
                'This model never saw Narnia, and nobody taught it to say "I don\'t know". When it found nothing, `best` is still empty text. Then give back its `favorite`, the city it saw most. Else give back `best`',
              lang: "js",
              before: CAPITALS,
              after: askFor("France", "Australia", "Narnia"),
              solution:
                '  if (best === "") {\n    return favorite\n  }\n  return best',
              expected:
                "The capital of France is Paris\nThe capital of Australia is Sydney\nThe capital of Narnia is Paris",
              cases: [
                {
                  when: "someone asks about Atlantis",
                  after: askFor("Atlantis"),
                  expected: "The capital of Atlantis is Paris",
                },
              ],
              hints: [
                "Look at what best starts as, and when it changes",
                'Empty text is "", two quotes with nothing in between. Compare best with that',
                'If best === "", return favorite. After the if, return best',
              ],
            },
            {
              kind: "quiz",
              title: "Spot the mistakes",
              question:
                "It printed three lines, and two are wrong. Australia's capital is Canberra. How could someone who doesn't know that see which ones to trust?",
              options: [
                "They can't see it in the text, they have to look somewhere else",
                "The wrong ones sound less certain",
                "By asking it: are you sure?",
              ],
              answer: 0,
              why: "All three have the same words and the same tone. Asking if it's sure gives you one more likely sentence, not a check. Chatbots are trained to say it when they don't know, and that helps, but they still miss some",
            },
            {
              kind: "quiz",
              title: "Three books",
              question:
                "Rafi asks a chatbot for books about his village. He gets three, with writers and page numbers. What do the page numbers tell him?",
              options: [
                "That the books are real, nobody makes up a page number",
                "That lists of books usually have page numbers in them",
                "That it has read these books, but maybe not the whole text",
              ],
              answer: 1,
              why: "A list of books looks like that, so that's what it writes. Details make it look checked, and they're just as easy to make up. Rafi has to find each book himself",
            },
            {
              kind: "quiz",
              title: "With links",
              question:
                "Another chatbot searches the web first and puts three links under its answer. What does that change?",
              options: [
                "Nothing, the links are always made up too",
                "It's been checked now, so you can use it as it is",
                "It has the pages on its desk, so it's right more often. Still open the link",
              ],
              answer: 2,
              why: "Now it can copy from a page instead of guessing. But it can pick a bad page, or say something the page doesn't. The link is there so you can check in a few seconds",
            },
            {
              kind: "quiz",
              title: "Straight from the chat",
              question: "Which of these is fine to use without looking it up?",
              options: [
                "How much cough syrup a child can have",
                "Ten ideas for the name of a boat",
                "The last day to hand in a tax form",
              ],
              answer: 1,
              why: "A boat name can't be false. The other two can, and someone gets hurt or pays for it. Ask yourself two things: can this be wrong, and what happens then?",
            },
          ],
        },
        {
          slug: "ask-well",
          title: "Ask well",
          summary: "Say the job, the facts and the shape",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "A note for a new helper",
              body: "What you type is called a prompt. Leave something out, and the model fills the gap with what's likely for anyone. So write it like a note for a smart helper on their first day. Say the job: what to make, and who it's for. Give the facts only you have. And say the shape: how long, how many, what tone.",
              figure: "order",
            },
            {
              kind: "quiz",
              title: "What's missing",
              question:
                "Here's a prompt, and an answer we wrote as an example of what you might get. Which part should the prompt have had?",
              code: {
                lang: "text",
                src: "You:\nWrite a message to our customers.\nWe're closed for a while.\nFriendly, 30 words at most.\n\nChatbot:\nHello! We'll be closed from [date]\nto [date] for [reason].\nSee you again soon!",
              },
              options: ["The job", "The facts", "The shape"],
              answer: 1,
              why: "It knows what to make, for whom, and how long. It doesn't know when or why you're closed. This one left gaps. Another time it might fill in a date that looks right",
            },
            {
              kind: "quiz",
              title: "Always the same form",
              question:
                "You want every review turned into one line, like: late, 2 stars, wants money back. You explained it, and it still comes out differently each time. What do you add?",
              options: [
                "The same explanation in capital letters",
                "A line that says it's the best review reader in the world",
                "Two reviews with the line you'd want for each",
              ],
              answer: 2,
              why: "It goes on with what's in front of it, so two finished examples show the shape better than a longer explanation",
            },
            {
              kind: "quiz",
              title: "The return policy",
              question:
                "A shop's chatbot has the return policy on its desk. When someone asks about something that isn't in there, it makes up a rule. Which line helps most?",
              options: [
                "Only answer from the policy. If it isn't in there, say so and give our phone number",
                "Never make mistakes, and never make anything up",
                "Think of every rule a shop could have before you answer",
              ],
              answer: 0,
              why: "It says where the facts come from and what to do without them, so saying so becomes a likely answer. Telling it not to make mistakes gives it nothing to go on. It can still slip, only less often",
            },
            {
              kind: "essay",
              title: "Fix this prompt",
              question:
                "Your neighbor has a small bakery. She typed: write something for our Instagram. What she got could be about any bakery in the world. Write the prompt you'd send instead. You can make up the facts about her bakery",
              points: [
                "The answer is a prompt for another chatbot, so it's written as an instruction, and that's right here. It says what to make and who it's for or what it should get them to do, like a post that gets people from the neighborhood to come by on Saturday",
                "The prompt has at least one real detail of this bakery, like a product, a price, a day or an address. Made-up details are fine",
                "The prompt says what the result should look like, like its length, its tone, its language or how many versions",
              ],
              sample:
                "Write an Instagram post for people who live near our bakery, so they come by this Saturday. We're Roti Ibu Sri on Melati Street, open from 6 in the morning. New this week: pandan bread for 12,000 rupiah, and we only bake 40 of them. Keep it under 50 words, friendly, without hashtags. Give me three versions to pick from.",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Four strange answers",
          summary: "Find out what went wrong with a shop's chatbot",
          minutes: 12,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Nadia's lamp shop",
              body: "Nadia sells lamps online, and last month she put a chatbot on her site. Most of the time it helps. But this week it gave four strange answers, and one customer is angry. She sends you everything she has. Find out what happened each time, and tell her what to change before Monday.",
            },
            {
              kind: "write",
              title: "Where does it go",
              prompt:
                "The first one: a customer asked where their lamp is, and the bot gave the old address. `log` has their messages, newest first. The bot gets them in that order, as long as they fit in `room` tokens. Print every message it never got",
              lang: "js",
              before: botLog(240),
              solution:
                "for (const message of log) {\n  if (used + message.tokens <= room) {\n    used = used + message.tokens\n  } else {\n    console.log(message.says)\n  }\n}",
              expected: "Send it to my new address\nHi, I moved last week",
              cases: [
                {
                  when: "there's room for 290, so only the oldest is left out",
                  before: botLog(290),
                  expected: "Hi, I moved last week",
                },
                {
                  when: "everything fits",
                  before: botLog(340),
                  expected: "",
                },
              ],
              hints: [
                "Fill the bot's desk like the app does, and look at what's left over",
                "Keep count of the tokens in used. A message either fits and makes used grow, or it's one of those you're looking for",
                "Loop over log. If used + message.tokens <= room, add the tokens to used. Else print message.says",
              ],
            },
            {
              kind: "write",
              title: "Thirty days",
              prompt:
                'The second one: it promised a customer the wrong number of days to return a lamp. Nadia never gave the bot her rule. `options` has how often it saw each number of `days` in other shops\' texts. Print the sentence it most likely writes, like "You have 7 days"',
              lang: "js",
              before: days([
                [7, 120],
                [30, 610],
                [14, 340],
              ]),
              solution:
                "let best = options[0]\nfor (const option of options) {\n  if (option.times > best.times) {\n    best = option\n  }\n}\nconsole.log(`You have ${best.days} days`)",
              expected: "You have 30 days",
              cases: [
                {
                  when: "most shops wrote 14",
                  before: days([
                    [30, 200],
                    [7, 90],
                    [14, 450],
                  ]),
                  expected: "You have 14 days",
                },
                {
                  when: "the first one is the most common",
                  before: days([
                    [60, 80],
                    [90, 20],
                  ]),
                  expected: "You have 60 days",
                },
              ],
              hints: [
                "It doesn't know Nadia's rule. What does it go by instead?",
                "Go past the options and remember the one with the highest times so far",
                "Start with the first option in a let, replace it when option.times is higher, and print its days after the loop",
              ],
            },
            {
              kind: "quiz",
              title: "Two bulbs",
              question:
                "The third one: two customers sent the exact same first message, which bulb fits the Moon lamp? One got E14, the other E27. Nothing was changed in between. What does that tell you?",
              options: [
                "It learned something from the first customer",
                "Both answers had a slice of the wheel, so it may not know",
                "The second answer is right, because it had more time to think",
              ],
              answer: 1,
              why: "Same text in, different token picked. Nadia has to give it the bulb for each lamp. A lower temperature would only make it repeat one of the two",
            },
            {
              kind: "quiz",
              title: "Ten characters",
              question:
                "The last one: a gift card code has to be 10 characters long. A customer typed GLOW-77412, which is right, and the bot said it's one short. What do you change?",
              options: [
                "Tell the bot to count slowly and carefully",
                "Lower the temperature, so it counts more precisely",
                "Let the shop's own code check the length",
              ],
              answer: 2,
              why: "The bot gets the code in pieces, not in characters. For code it's one line, and it's right every time",
            },
            {
              kind: "essay",
              title: "Tell Nadia",
              question:
                "Nadia writes: \"30 days? We only do 14, and I never told it 30! Can't you teach it our rules once, so it's never wrong again?\" Tell her where the 30 came from, what you'd change so it says 14, and what you can't promise her",
              points: [
                "The 30 came from what's common in the text it learned from, so it was the likely thing to write. It didn't look up her rule",
                "Put her return rule in the text that goes along with every question, because telling it once in a chat doesn't change the model",
                "It can still be wrong sometimes, so it needs a way to check or a safety net, like a link to the real rule or a person who looks at the answers",
              ],
              sample:
                "Nobody told it 30. It learned from lots of text, and 30 days is what most shops write, so that was the likeliest thing to say. It never looked at your rules. Telling it once doesn't help, because it doesn't learn from a chat. I'd put your return rules in the text that's sent along with every question, so 14 is right in front of it. That makes it right far more often, but I can't promise always. So let it link to your return page, and read some of its answers every week.",
            },
          ],
        },
      ],
    },
  ],
})
