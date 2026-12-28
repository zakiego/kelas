import { definePath } from "../types"
import { advanced } from "./javascript-advanced"
import { intermediate } from "./javascript-intermediate"

// What the learner wrote in the first two steps of the checkpoint.
const RECEIPT = `function total(items) {
  let sum = 0
  for (const item of items) {
    sum = sum + item.price * item.count
  }
  return sum
}

function toPay(items, member) {
  const sum = total(items)
  if (member && sum >= 50) return sum - 10
  return sum
}`

export const javascript = definePath({
  slug: "javascript",
  title: "Learn JavaScript",
  summary: "Write your first lines of code and run them right here",
  levels: [
    {
      id: "basic",
      goal: "write a small program that decides, repeats and reuses code",
      lessons: [
        {
          slug: "values",
          title: "Values",
          summary: "Numbers, text and printing them",
          blocks: [
            {
              kind: "read",
              title: "Numbers and text",
              body: "Code works with values, like a calculator works with numbers. Text goes inside quotes and is called a string, and `console.log` prints a value so you can see it. `*` means times. What's after `//` is a note for people, and the computer skips it.",
              code: {
                lang: "js",
                src: 'console.log(42)\nconsole.log("hello")\nconsole.log(2 + 3) // 5\nconsole.log(4 * 3) // 12',
              },
            },
            {
              kind: "write",
              title: "Do the math",
              prompt:
                "You walked 4 km on Monday and 7 km on Tuesday. Print the text Total, then the sum on its own line. Let the code add it up",
              lang: "js",
              solution: 'console.log("Total")\nconsole.log(4 + 7)',
              expected: "Total\n11",
              needs: {
                match: /[-+*/]/,
                say: "11 is right, but let the code add the two walks together",
              },
              hints: [
                "Text and numbers are written differently. Only one of these two lines is text",
                "Look at the reading step again. One line prints text, another prints the result of a sum",
                "You need two console.log lines. The text goes in quotes, the sum doesn't",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "Which one is a string?",
              options: ["42", '"42"', "4 + 2"],
              answer: 1,
              why: 'Quotes make it text, so "42" is a string',
            },
          ],
        },
        {
          slug: "variables",
          title: "Variables",
          summary: "Give a value a name",
          blocks: [
            {
              kind: "read",
              title: "A labeled box",
              body: "A variable is a box with a label on it. Put a value in once with `const`, or use `let` when you plan to swap what's inside later. With a comma, `console.log` prints two values next to each other.",
              figure: "seal",
              code: {
                lang: "js",
                src: 'const name = "Ana"\nlet score = 0\nscore = 10\nconsole.log(name, score) // Ana 10',
              },
            },
            {
              kind: "write",
              title: "Make a box",
              prompt:
                "The game takes a life away on the next line. Before that, give `lives` its start value, 3",
              lang: "js",
              after: "lives = lives - 1\nconsole.log(lives)",
              solution: "let lives = 3",
              expected: "2",
              cases: [
                {
                  when: "the game takes 2 lives",
                  after: "lives = lives - 2\nconsole.log(lives)",
                  expected: "1",
                },
              ],
              hints: [
                "There are two kinds of box. One is sealed after you fill it",
                "The next line puts a new value in lives. Which word from the reading step allows that?",
                "A new variable is a word, a name, an equals sign and a value. The word here isn't const",
              ],
            },
            {
              kind: "write",
              title: "Change what's inside",
              prompt:
                "The player finds a coin worth 5. Add it to whatever `score` holds right now",
              lang: "js",
              before: "let score = 10",
              after: "console.log(score)",
              solution: "score = score + 5",
              expected: "15",
              cases: [
                {
                  when: "score starts at 40",
                  before: "let score = 40",
                  expected: "45",
                },
              ],
              hints: [
                "You're changing a box that already exists, so you don't make a new one",
                "The new value depends on the old one. You can use score on both sides of the equals sign",
                "Put score plus 5 back into score",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "What happens here?",
              code: { lang: "js", src: "const age = 30\nage = 31" },
              options: ["age becomes 31", "Nothing", "It's an error"],
              answer: 2,
              why: "A const box is sealed. Use let if the value needs to change",
            },
          ],
        },
        {
          slug: "strings",
          title: "Strings",
          summary: "Build text from values",
          blocks: [
            {
              kind: "read",
              title: "Fill in the blanks",
              body: "A template string is like a form letter with blanks. Write it in backticks, the slanted quotes that are next to the 1 on many keyboards, and drop a value into each `${}` blank. Normal quotes print the blanks as they are. `.length` after a text counts its characters.",
              code: {
                lang: "js",
                src: 'const name = "Ana"\nconsole.log(`Hi, ${name}!`) // Hi, Ana!\nconsole.log(name.length) // 3',
              },
            },
            {
              kind: "write",
              title: "Build a sentence",
              prompt:
                "Print the weather sentence from the two variables. It has to stay right when the city or the temperature changes",
              lang: "js",
              before: 'const city = "Jakarta"\nconst temp = 31',
              solution: "console.log(`${city} is ${temp} degrees`)",
              expected: "Jakarta is 31 degrees",
              cases: [
                {
                  when: "it's 19 degrees in Malang",
                  before: 'const city = "Malang"\nconst temp = 19',
                  expected: "Malang is 19 degrees",
                },
              ],
              hints: [
                "Only the city and the number change. The words around them stay the same",
                "The reading step puts a value into text with a blank. This sentence needs two of them",
                "Use backticks around the whole sentence and no normal quotes, and ${ } around each variable name",
              ],
            },
            {
              kind: "write",
              title: "Count the letters",
              prompt:
                "Print one number: how many letters the first and last name have together",
              lang: "js",
              before: 'const first = "Ana"\nconst last = "Putri"',
              solution: "console.log(first.length + last.length)",
              expected: "8",
              cases: [
                {
                  when: "the name is Budi Santoso",
                  before: 'const first = "Budi"\nconst last = "Santoso"',
                  expected: "11",
                },
              ],
              hints: [
                "Every string knows how many characters it has",
                "Get the count of each name, then add the two counts",
                "first.length is the first count. Add the other one to it, inside console.log",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "What does this print?",
              code: { lang: "js", src: 'console.log("cat".length)' },
              options: ["cat", "3", "1"],
              answer: 1,
              why: ".length counts the characters: c, a, t",
            },
          ],
        },
        {
          slug: "decisions",
          title: "Decisions",
          summary: "Run code only when something is true",
          blocks: [
            {
              kind: "read",
              title: "If this, do that",
              body: "`if` is a fork in the road: when the check is true, code goes one way, and `else` takes the other. The curly braces `{ }` hold what happens on each way, and one line can do without them. `===` checks if two values are the same, `>=` if the first is as big or bigger. For a third way, put `else if` in between.",
              code: {
                lang: "js",
                src: 'const age = 20\nif (age >= 18) {\n  console.log("Welcome")\n} else if (age >= 13) {\n  console.log("Bring a parent")\n} else {\n  console.log("Too young")\n}',
              },
            },
            {
              kind: "write",
              title: "Only sometimes",
              prompt:
                "Print Sold out when there's no stock left. When there is some left, print nothing",
              lang: "js",
              before: "const stock = 0",
              solution: 'if (stock === 0) {\n  console.log("Sold out")\n}',
              expected: "Sold out",
              cases: [
                { when: "stock is 4", before: "const stock = 4", expected: "" },
              ],
              hints: [
                "This line should only run some of the time. What decides that?",
                "No stock left means stock is the same as one exact number",
                "Write an if that compares stock to 0 with ===. You don't need an else",
              ],
            },
            {
              kind: "write",
              title: "Pass or retry",
              prompt:
                "A score of 70 or more is a Pass. Anything lower is a Retry. Print the right word",
              lang: "js",
              before: "const score = 70",
              solution:
                'if (score >= 70) {\n  console.log("Pass")\n} else {\n  console.log("Retry")\n}',
              expected: "Pass",
              cases: [
                {
                  when: "score is 69",
                  before: "const score = 69",
                  expected: "Retry",
                },
                {
                  when: "score is 95",
                  before: "const score = 95",
                  expected: "Pass",
                },
              ],
              hints: [
                "There are two roads, and the score picks one",
                "Is exactly 70 a Pass or a Retry? Pick a check that gets that one right too",
                "Use if with score >= 70, print Pass inside it, and print the other word in else",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "What does this print?",
              code: {
                lang: "js",
                src: 'const x = 3\nif (x === 5) {\n  console.log("yes")\n} else {\n  console.log("no")\n}',
              },
              options: ["yes", "Nothing", "no"],
              answer: 2,
              why: "3 isn't 5, so the else path runs",
            },
          ],
        },
        {
          slug: "arrays",
          title: "Arrays",
          summary: "Keep many values in a row",
          blocks: [
            {
              kind: "read",
              title: "A shelf of values",
              body: "An array is a shelf with numbered slots. The number of a slot is its index, and the first one is 0, not 1. `.push` puts a new item at the end, and `.length` tells you how many there are. `const` seals the name on the shelf, not what's on it, so you can still add to it.",
              figure: "shelf",
              code: {
                lang: "js",
                src: 'const fruits = ["apple", "banana"]\nconsole.log(fruits[0]) // apple\nfruits.push("mango")\nconsole.log(fruits.length) // 3',
              },
            },
            {
              kind: "quiz",
              title: "Find the slot",
              question: "What does this print?",
              code: {
                lang: "js",
                src: 'const colors = ["red", "green", "blue"]\nconsole.log(colors[1])',
              },
              options: ["green", "red", "blue"],
              answer: 0,
              why: "Slots start at 0, so slot 1 is the second item",
            },
            {
              kind: "write",
              title: "Join the queue",
              prompt:
                "Citra joins the queue behind everyone else. Change `queue` so she's in it",
              lang: "js",
              before: 'const queue = ["Ana", "Budi"]',
              after: "console.log(queue)",
              solution: 'queue.push("Citra")',
              expected: '["Ana","Budi","Citra"]',
              cases: [
                {
                  when: "the queue starts empty",
                  before: "const queue = []",
                  expected: '["Citra"]',
                },
              ],
              hints: [
                "The queue is an array, and arrays can grow after you make them",
                "The reading step puts a mango on the end of the shelf. Same move here",
                "Call push on queue, with her name as text inside the parentheses",
              ],
            },
            {
              kind: "write",
              title: "Grab the last one",
              prompt:
                "Print the last name in the list. It has to work for a list of any length",
              lang: "js",
              before: 'const names = ["Ana", "Budi", "Citra"]',
              solution: "console.log(names[names.length - 1])",
              expected: "Citra",
              cases: [
                {
                  when: "there are 5 names",
                  before:
                    'const names = ["Ana", "Budi", "Citra", "Dodi", "Eka"]',
                  expected: "Eka",
                },
                {
                  when: "there's 1 name",
                  before: 'const names = ["Zoe"]',
                  expected: "Zoe",
                },
              ],
              hints: [
                "Slots start at 0. With 3 names, what number is the last slot?",
                "The last slot is always one less than how many names there are",
                "Put a small sum inside the square brackets, using names.length",
              ],
            },
          ],
        },
        {
          slug: "loops",
          title: "Loops",
          summary: "Do something for every item",
          blocks: [
            {
              kind: "read",
              title: "One by one",
              body: "A loop is a cashier scanning a cart: pick up the next item, do the same thing, repeat until the cart is empty. `for...of` hands you each item of an array in turn.",
              code: {
                lang: "js",
                src: 'for (const fruit of ["apple", "banana"]) {\n  console.log(fruit)\n}',
              },
            },
            {
              kind: "write",
              title: "Greet everyone",
              prompt:
                "Say Hi to every guest, each on their own line, however many there are",
              lang: "js",
              before: 'const guests = ["Ana", "Budi"]',
              solution:
                "for (const guest of guests) {\n  console.log(`Hi, ${guest}`)\n}",
              expected: "Hi, Ana\nHi, Budi",
              cases: [
                {
                  when: "Citra, Dodi and Eka come",
                  before: 'const guests = ["Citra", "Dodi", "Eka"]',
                  expected: "Hi, Citra\nHi, Dodi\nHi, Eka",
                },
              ],
              hints: [
                "You want the same line to run once per guest",
                "A for...of loop gives you one guest at a time, under a name you pick",
                "Loop over guests, and inside the loop print Hi, and the guest you're holding",
              ],
            },
            {
              kind: "trace",
              title: "Add up in a loop",
              prompt:
                "This code adds up the prices in a cart. Run it line by line and fill in the values",
              code: {
                lang: "js",
                src: "const prices = [5, 10, 3]\nlet total = 0\nfor (const price of prices) {\n  total = total + price\n}\nconsole.log(total)",
              },
              watch: ["price", "total"],
              asks: [
                {
                  line: 4,
                  round: 1,
                  value: "total",
                  why: "The right side runs first: the old `total` plus `price`. `total` was 0 here",
                },
                {
                  line: 3,
                  round: 2,
                  value: "price",
                  why: "Every round, `price` gets the next item of the array. This is the second round",
                },
                {
                  line: 4,
                  round: 2,
                  value: "total",
                  why: "`total` still has the value from the round before. This line adds `price` to it and saves the result",
                },
                {
                  line: 4,
                  round: 3,
                  value: "total",
                  why: "The line does the same every round: the old `total` plus the `price` of this round",
                },
              ],
            },
            {
              kind: "write",
              title: "Count some of them",
              prompt:
                "Count how many scores are 70 or more, so `passed` is right when it prints",
              lang: "js",
              before: "const scores = [40, 90, 70, 60]\nlet passed = 0",
              after: "console.log(passed)",
              solution:
                "for (const score of scores) {\n  if (score >= 70) {\n    passed = passed + 1\n  }\n}",
              expected: "2",
              cases: [
                {
                  when: "everyone passes",
                  before: "const scores = [80, 71, 99]\nlet passed = 0",
                  expected: "3",
                },
                {
                  when: "nobody passes",
                  before: "const scores = [12, 69]\nlet passed = 0",
                  expected: "0",
                },
              ],
              hints: [
                "You're counting, not adding up scores. When should the count grow?",
                "Put a decision inside a loop: look at each score, and only sometimes change passed",
                "Loop over scores. When the one you hold is 70 or more, passed goes up by 1",
              ],
            },
          ],
        },
        {
          slug: "functions",
          title: "Functions",
          summary: "Name a piece of code and reuse it",
          blocks: [
            {
              kind: "read",
              title: "A recipe you can reuse",
              body: "A function is a recipe: write the steps once, then cook it with different ingredients. The ingredients are parameters, and `return` hands back the dish. The recipe ends right there: what's below a `return` that ran doesn't run anymore.",
              code: {
                lang: "js",
                src: "function add(a, b) {\n  return a + b\n}\n\nconsole.log(add(2, 3)) // 5\nconsole.log(add(10, 1)) // 11",
              },
            },
            {
              kind: "write",
              title: "Hand it back",
              prompt:
                "Write the inside of `area`, so it gives back the area of a rectangle",
              lang: "js",
              before: "function area(width, height) {",
              after: "}\n\nconsole.log(area(3, 4))",
              solution: "  return width * height",
              expected: "12",
              cases: [
                {
                  when: "it's called with 5 and 2",
                  after: "}\n\nconsole.log(area(5, 2))",
                  expected: "10",
                },
              ],
              hints: [
                "Printing shows a value. A recipe has to hand it back to whoever called it",
                "The area is one side times the other. Your ingredients are already named at the top",
                "Start with the word that hands a value back, then width times height",
              ],
            },
            {
              kind: "write",
              title: "A recipe that decides",
              prompt:
                "Children under 12 pay 20, everyone else pays 50. Write the inside of `ticket`, so it gives back the price",
              lang: "js",
              before: "function ticket(age) {",
              after: "}\n\nconsole.log(ticket(8))\nconsole.log(ticket(30))",
              solution: "  if (age < 12) {\n    return 20\n  }\n  return 50",
              expected: "20\n50",
              cases: [
                {
                  when: "someone is exactly 12",
                  after: "}\n\nconsole.log(ticket(12))",
                  expected: "50",
                },
                {
                  when: "someone is 11",
                  after: "}\n\nconsole.log(ticket(11))",
                  expected: "20",
                },
              ],
              hints: [
                "The answer depends on age, so the recipe has to make a choice first",
                "A function can have more than one return. It stops at the first one it reaches",
                "Check if age is under 12 and return one price there. Return the other price after it",
              ],
            },
            {
              kind: "trace",
              title: "Follow a function call",
              prompt:
                "`addTip` adds 2 to a bill. Follow what goes into the function and what comes back",
              code: {
                lang: "js",
                src: "function addTip(amount) {\n  amount = amount + 2\n  return amount\n}\n\nlet bill = 10\nconst paid = addTip(bill)\nbill = bill + 5\nconsole.log(bill, paid)",
              },
              watch: ["amount", "bill", "paid"],
              asks: [
                {
                  line: 2,
                  value: "amount",
                  why: "`amount` got the value of `bill`, which is 10. This line adds 2 to it",
                },
                {
                  line: 7,
                  value: "paid",
                  why: "The function is done. What it returned is now the value of `addTip(bill)`, and it's saved in `paid`",
                },
                {
                  line: 8,
                  value: "bill",
                  why: "The function changed `amount`, not `bill`. So `bill` was still 10 before this line, and 5 is added",
                },
                {
                  line: 9,
                  value: "prints",
                  why: "It prints both values with a space between them. `paid` was saved before `bill` changed, and nothing changed `paid` after that",
                },
              ],
            },
          ],
        },
        {
          slug: "objects",
          title: "Objects",
          summary: "Keep facts that belong together under names",
          blocks: [
            {
              kind: "read",
              title: "A card with named lines",
              body: "In an array you have to remember what slot 1 is for. An object is like an ID card: every line has a name, so you ask for what you want. Each line is a field. A dot reads it, and an equals sign after it writes a new value. `const` seals the name, not what's on the card.",
              code: {
                lang: "js",
                src: 'const user = {\n  name: "Ana",\n  age: 30,\n}\nconsole.log(user.name) // Ana\nuser.age = 31\nconsole.log(user.age) // 31',
              },
            },
            {
              kind: "write",
              title: "The price tag",
              prompt:
                "Print a price tag for whatever product comes in, in the same words as the one below",
              lang: "js",
              before: 'const product = { name: "Tea", price: 8 }',
              solution: "console.log(`${product.name} costs ${product.price}`)",
              expected: "Tea costs 8",
              cases: [
                {
                  when: "the product is cake for 15",
                  before: 'const product = { name: "Cake", price: 15 }',
                  expected: "Cake costs 15",
                },
              ],
              hints: [
                "Two words on the tag change with the product. Both are on its card",
                "The reading step gets a name off a card with a dot. The price works the same way",
                "Use a template string, with product.name in one blank and product.price in the other",
              ],
            },
            {
              kind: "write",
              title: "Make the card",
              prompt:
                "The last line needs a `book` that isn't there yet. Make it: the title is Emma, and it has 474 pages",
              lang: "js",
              after: "console.log(`${book.title}, ${book.pages} pages`)",
              solution: 'const book = { title: "Emma", pages: 474 }',
              expected: "Emma, 474 pages",
              cases: [
                {
                  when: "someone adds a page",
                  after: "book.pages = book.pages + 1\nconsole.log(book.pages)",
                  expected: "475",
                },
              ],
              hints: [
                "One variable holds both facts. What does the last line call them?",
                "Curly braces around the card, a comma between the lines, and a colon between each name and its value",
                "Start with const book = { and give it a title in quotes and pages as a number",
              ],
            },
            {
              kind: "write",
              title: "One sold",
              prompt:
                "Someone buys one. Change the product, so its stock is right however many there were",
              lang: "js",
              before: 'const product = { name: "Tea", stock: 5 }',
              after: "console.log(product.stock)",
              solution: "product.stock = product.stock - 1",
              expected: "4",
              cases: [
                {
                  when: "there were 12",
                  before: 'const product = { name: "Cake", stock: 12 }',
                  expected: "11",
                },
              ],
              hints: [
                "The card stays the same card. Only one line on it changes",
                "It's like adding to a score: the new value starts from the old one",
                "Put product.stock minus 1 back into product.stock",
              ],
            },
            {
              kind: "quiz",
              title: "One letter off",
              question: "The field name has a typo. What does this print?",
              code: {
                lang: "js",
                src: 'const user = { name: "Ana", age: 30 }\nconsole.log(user.nmae)',
              },
              options: ["Ana", "It's an error", "undefined"],
              answer: 2,
              why: "There's no line called nmae on the card, so you get undefined, which means nothing here. No error, so a typo like this is easy to miss",
            },
            {
              kind: "write",
              title: "What ran out",
              prompt:
                "Print the name of every product that has run out, each on its own line",
              lang: "js",
              before:
                'const products = [\n  { name: "Tea", stock: 0 },\n  { name: "Cake", stock: 3 },\n  { name: "Juice", stock: 0 },\n]',
              solution:
                "for (const product of products) {\n  if (product.stock === 0) {\n    console.log(product.name)\n  }\n}",
              expected: "Tea\nJuice",
              cases: [
                {
                  when: "only the coffee is gone",
                  before:
                    'const products = [\n  { name: "Coffee", stock: 0 },\n  { name: "Milk", stock: 1 },\n]',
                  expected: "Coffee",
                },
                {
                  when: "everything is in stock",
                  before: 'const products = [{ name: "Tea", stock: 9 }]',
                  expected: "",
                },
              ],
              hints: [
                "It's an array of cards. You've visited every item of an array before",
                "The loop hands you one whole card at a time. One field decides, another one gets printed",
                "Loop over products. If the stock of the one you hold is 0, print its name",
              ],
            },
          ],
        },
        {
          slug: "both-either-not",
          title: "Both, either, not",
          summary: "Join two checks into one rule",
          blocks: [
            {
              kind: "read",
              title: "Two locks or two doors",
              body: "A check gives `true` or `false`, and you can join two of them. `&&` is one door with two locks: both have to open. `||` is a room with two doors: one is enough. `!` turns an answer around, and `!==` means not the same.",
              code: {
                lang: "js",
                src: "const adult = 20 >= 18 // true\nconst paid = false\nconsole.log(adult && paid) // false\nconsole.log(adult || paid) // true\nconsole.log(!paid) // true\nconsole.log(20 !== 18) // true",
              },
            },
            {
              kind: "write",
              title: "Free delivery",
              prompt:
                "Members who spend 50 or more get free delivery. Print Free delivery for them, and nothing for anyone else",
              lang: "js",
              before: "const order = { total: 60, member: true }",
              solution:
                'if (order.member && order.total >= 50) {\n  console.log("Free delivery")\n}',
              expected: "Free delivery",
              cases: [
                {
                  when: "a member spends 49",
                  before: "const order = { total: 49, member: true }",
                  expected: "",
                },
                {
                  when: "someone who isn't a member spends 200",
                  before: "const order = { total: 200, member: false }",
                  expected: "",
                },
                {
                  when: "a member spends exactly 50",
                  before: "const order = { total: 50, member: true }",
                  expected: "Free delivery",
                },
              ],
              hints: [
                "How many things have to be true before delivery is free?",
                "It's the door with two locks. One lock is a field that already holds true or false",
                "Use if with order.member on one side of && and order.total >= 50 on the other",
              ],
            },
            {
              kind: "write",
              title: "Closed at the weekend",
              prompt:
                "The shop is closed on Saturday and on Sunday. Print Closed on those days, and Open on any other day",
              lang: "js",
              before: 'const day = "Sunday"',
              solution:
                'if (day === "Saturday" || day === "Sunday") {\n  console.log("Closed")\n} else {\n  console.log("Open")\n}',
              expected: "Closed",
              cases: [
                {
                  when: "it's Monday",
                  before: 'const day = "Monday"',
                  expected: "Open",
                },
                {
                  when: "it's Saturday",
                  before: 'const day = "Saturday"',
                  expected: "Closed",
                },
              ],
              hints: [
                "Can a day be Saturday and Sunday at the same time? Then which of the two signs fits?",
                "Each side of the sign has to be a whole check of its own, with day in it. A word alone counts as true",
                'Compare day with "Saturday", then ||, then compare day with "Sunday". Print Closed in the if and Open in the else',
              ],
            },
            {
              kind: "quiz",
              title: "At the door",
              question: "Who gets to hear Sorry?",
              code: {
                lang: "js",
                src: 'if (!guest.ticket && !guest.onList) {\n  console.log("Sorry")\n}',
              },
              options: [
                "Someone without a ticket, on the list or not",
                "Someone with no ticket who isn't on the list either",
                "Someone with a ticket who isn't on the list",
              ],
              answer: 1,
              why: "Both locks are a not: no ticket, and not on the list. One of the two is enough to get in",
            },
            {
              kind: "write",
              title: "Who gets a reminder",
              prompt:
                "Print the name on every order that still has to be paid. Leave out the canceled ones, because nobody has to pay for those",
              lang: "js",
              before:
                'const orders = [\n  { name: "Ana", paid: true, canceled: false },\n  { name: "Budi", paid: false, canceled: false },\n  { name: "Citra", paid: false, canceled: true },\n]',
              solution:
                "for (const order of orders) {\n  if (!order.paid && !order.canceled) {\n    console.log(order.name)\n  }\n}",
              expected: "Budi",
              cases: [
                {
                  when: "Dodi and Eka haven't paid",
                  before:
                    'const orders = [\n  { name: "Dodi", paid: false, canceled: false },\n  { name: "Eka", paid: false, canceled: false },\n]',
                  expected: "Dodi\nEka",
                },
                {
                  when: "Fani paid and then canceled",
                  before:
                    'const orders = [{ name: "Fani", paid: true, canceled: true }]',
                  expected: "",
                },
              ],
              hints: [
                "Say the rule out loud first. What has to be not true about an order?",
                "Two fields decide, and both have to be false. One sign turns false into true",
                "Loop over orders. If !order.paid && !order.canceled, print order.name",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The shop receipt",
          summary: "Total a cart, take off a discount and print it",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Ana's snack kiosk",
              body: "Ana adds up every order by hand, and in a rush she gets it wrong. She wants a receipt that does it for her: add up what's in the cart, take the discount off for members with a big order, then print every line. You'll build it one piece at a time.",
            },
            {
              kind: "write",
              title: "Add it up",
              prompt:
                "`price` is for one, and `count` is how many they take. Write the inside of `total`, so it gives back what any cart costs",
              lang: "js",
              before: "function total(items) {",
              after:
                '}\n\nconst cart = [\n  { name: "Tea", price: 8, count: 2 },\n  { name: "Cake", price: 15, count: 1 },\n]\nconsole.log(total(cart))',
              solution:
                "  let sum = 0\n  for (const item of items) {\n    sum = sum + item.price * item.count\n  }\n  return sum",
              expected: "31",
              cases: [
                {
                  when: "someone takes 3 juices for 7 each",
                  after:
                    '}\n\nconst cart = [{ name: "Juice", price: 7, count: 3 }]\nconsole.log(total(cart))',
                  expected: "21",
                },
                {
                  when: "nobody ordered anything yet",
                  after: "}\n\nconsole.log(total([]))",
                  expected: "0",
                },
              ],
              hints: [
                "You need something that starts at nothing and grows with every item",
                "That's a variable, a loop that changes it, and one last line that hands it back. What does one item cost when they take two?",
                "Start a sum at 0 before the loop, add item.price * item.count inside it, and return the sum after it",
              ],
            },
            {
              kind: "write",
              title: "The discount",
              prompt:
                "Members get 10 off when their cart costs 50 or more. Write the inside of `toPay`, and let `total` do the adding. `member` is true or false",
              lang: "js",
              before:
                "function total(items) {\n  let sum = 0\n  for (const item of items) {\n    sum = sum + item.price * item.count\n  }\n  return sum\n}\n\nfunction toPay(items, member) {",
              after:
                '}\n\nconst cart = [{ name: "Cake", price: 25, count: 2 }]\nconsole.log(toPay(cart, true))\nconsole.log(toPay(cart, false))',
              solution:
                "  const sum = total(items)\n  if (member && sum >= 50) {\n    return sum - 10\n  }\n  return sum",
              expected: "40\n50",
              cases: [
                {
                  when: "a member buys one thing for 49",
                  after:
                    '}\n\nconst cart = [{ name: "Pie", price: 49, count: 1 }]\nconsole.log(toPay(cart, true))',
                  expected: "49",
                },
                {
                  when: "a member's cart is empty",
                  after: "}\n\nconsole.log(toPay([], true))",
                  expected: "0",
                },
              ],
              hints: [
                "First find out what the cart costs, then decide",
                "You can call total inside toPay and keep its answer in a variable. Two things have to be true for the discount. Does exactly 50 count?",
                "Put total(items) in a const. If member && that is 50 or more, return it minus 10. After the if, return it as it is",
              ],
            },
            {
              kind: "write",
              title: "Print the receipt",
              prompt:
                "Print one line for each item: how many, its name and what they cost together. Then a last line with what this member has to pay",
              lang: "js",
              before:
                RECEIPT +
                '\nconst cart = [\n  { name: "Tea", price: 8, count: 2 },\n  { name: "Cake", price: 20, count: 2 },\n]',
              fold: RECEIPT,
              solution:
                "for (const item of cart) {\n  console.log(`${item.count} ${item.name}: ${item.price * item.count}`)\n}\nconsole.log(`To pay: ${toPay(cart, true)}`)",
              expected: "2 Tea: 16\n2 Cake: 40\nTo pay: 46",
              cases: [
                {
                  when: "the cart has 1 pie for 12 and 3 juices for 7",
                  before:
                    RECEIPT +
                    '\nconst cart = [\n  { name: "Pie", price: 12, count: 1 },\n  { name: "Juice", price: 7, count: 3 },\n]',
                  expected: "1 Pie: 12\n3 Juice: 21\nTo pay: 33",
                },
              ],
              hints: [
                "One kind of line repeats and one prints once. Where does each go?",
                "The loop hands you an item with three fields. The amount on its line is a small sum. toPay is ready to use, and it wants to know if they're a member",
                "Loop over cart and print count, name, a colon and price times count in a template string. After the loop, print To pay: and toPay(cart, true)",
              ],
            },
            {
              kind: "quiz",
              title: "A friend changes it",
              question:
                "A friend starts the sum in `total` with const instead of let. What happens to a cart with one tea in it?",
              options: [
                "It still gives the right total",
                "It gives 0",
                "It stops with an error",
              ],
              answer: 2,
              why: "The first item already tries to put a new value in a sealed box",
            },
          ],
        },
      ],
    },
    intermediate,
    advanced,
  ],
})
