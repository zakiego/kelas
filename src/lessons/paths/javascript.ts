import { definePath } from "../types"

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
          minutes: 2,
          blocks: [
            {
              kind: "read",
              title: "Numbers and text",
              body: "Code works with values, like a calculator works with numbers. Text goes inside quotes and is called a string, and `console.log` prints a value so you can see it.",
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
          minutes: 3,
          blocks: [
            {
              kind: "read",
              title: "A labeled box",
              body: "A variable is a box with a label on it. Put a value in once with `const`, or use `let` when you plan to swap what's inside later.",
              figure: "box",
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
          minutes: 3,
          blocks: [
            {
              kind: "read",
              title: "Fill in the blanks",
              body: "A template string is like a form letter with blanks. Write it in backticks and drop a value into each `${}` blank.",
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
                "Use backticks around the whole sentence, and ${ } around each variable name",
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
                "It's one length plus the other, inside console.log",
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
          minutes: 3,
          blocks: [
            {
              kind: "read",
              title: "If this, do that",
              body: "`if` is a fork in the road: when the check is true, the code goes one way, and `else` takes the other way. `===` checks if two values are the same.",
              code: {
                lang: "js",
                src: 'const age = 20\nif (age >= 18) {\n  console.log("Welcome")\n} else {\n  console.log("Too young")\n}',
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
          minutes: 3,
          blocks: [
            {
              kind: "read",
              title: "A shelf of values",
              body: "An array is a shelf with numbered slots, and the first slot is 0, not 1. `.push` puts a new item at the end, and `.length` tells you how many there are. `const` seals the name on the shelf, not what's on it, so you can still add to it.",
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
          minutes: 4,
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
              kind: "write",
              title: "Keep a total",
              prompt:
                "Add up every price in the cart, so `total` is right when it prints",
              lang: "js",
              before: "const prices = [5, 10, 15]\nlet total = 0",
              after: "console.log(total)",
              solution:
                "for (const price of prices) {\n  total = total + price\n}",
              expected: "30",
              cases: [
                {
                  when: "the prices are 7 and 3",
                  before: "const prices = [7, 3]\nlet total = 0",
                  expected: "10",
                },
                {
                  when: "the cart is empty",
                  before: "const prices = []\nlet total = 0",
                  expected: "0",
                },
              ],
              hints: [
                "total starts at 0 and should grow with every price",
                "Visit each price with a loop, and change total inside the loop",
                "Inside the loop, put total plus this price back into total",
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
          minutes: 4,
          blocks: [
            {
              kind: "read",
              title: "A recipe you can reuse",
              body: "A function is a recipe: write the steps once, then cook it with different ingredients. The ingredients are parameters, and `return` hands back the dish.",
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
              kind: "quiz",
              title: "Check yourself",
              question: "What does this print?",
              code: {
                lang: "js",
                src: 'function greet(name) {\n  return `Hi, ${name}`\n}\n\nconsole.log(greet("Budi"))',
              },
              options: ["Hi, name", "Hi, Budi", "greet"],
              answer: 1,
              why: '"Budi" goes in as name, so the blank becomes Budi',
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The shop receipt",
          summary: "Total a cart, take off a discount and print it",
          minutes: 9,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Ana's snack kiosk",
              body: "Ana adds up every order by hand, and in a rush she gets it wrong. She wants a receipt that does it for her: add up the prices, take the discount off big orders, then print every line. You'll build it one piece at a time.",
            },
            {
              kind: "write",
              title: "Add it up",
              prompt:
                "Write the inside of `total`, so it gives back the sum of any order",
              lang: "js",
              before: "function total(prices) {",
              after: "}\n\nconsole.log(total([12, 8, 5]))",
              solution:
                "  let sum = 0\n  for (const price of prices) {\n    sum = sum + price\n  }\n  return sum",
              expected: "25",
              cases: [
                {
                  when: "the order has one thing in it",
                  after: "}\n\nconsole.log(total([7]))",
                  expected: "7",
                },
                {
                  when: "nobody ordered anything yet",
                  after: "}\n\nconsole.log(total([]))",
                  expected: "0",
                },
              ],
              hints: [
                "You need something that starts at nothing and grows with every price",
                "That's a variable, a loop that changes it, and one last line that hands it back",
                "Start a sum at 0 before the loop, add each price inside it, and return the sum after it",
              ],
            },
            {
              kind: "write",
              title: "The discount",
              prompt:
                "An order of 50 or more gets 10 off. Write the inside of `toPay`, and let `total` do the adding",
              lang: "js",
              before:
                "function total(prices) {\n  let sum = 0\n  for (const price of prices) sum = sum + price\n  return sum\n}\n\nfunction toPay(prices) {",
              after:
                "}\n\nconsole.log(toPay([30, 20]))\nconsole.log(toPay([30, 19]))",
              solution:
                "  const sum = total(prices)\n  if (sum >= 50) {\n    return sum - 10\n  }\n  return sum",
              expected: "40\n49",
              cases: [
                {
                  when: "someone buys one thing for 100",
                  after: "}\n\nconsole.log(toPay([100]))",
                  expected: "90",
                },
                {
                  when: "the order is empty",
                  after: "}\n\nconsole.log(toPay([]))",
                  expected: "0",
                },
              ],
              hints: [
                "First find out what the order costs, then decide",
                "You can call total inside toPay and keep its answer in a variable. Does exactly 50 get the discount?",
                "Put total(prices) in a const. If it's 50 or more, return it minus 10. After the if, return it as it is",
              ],
            },
            {
              kind: "write",
              title: "Print the receipt",
              prompt:
                "Print one line for each price, numbered from 1, then a last line with what to pay",
              lang: "js",
              before:
                "function toPay(prices) {\n  let sum = 0\n  for (const price of prices) sum = sum + price\n  if (sum >= 50) return sum - 10\n  return sum\n}\n\nconst prices = [30, 20]",
              solution:
                "let line = 1\nfor (const price of prices) {\n  console.log(`${line}. ${price}`)\n  line = line + 1\n}\nconsole.log(`To pay: ${toPay(prices)}`)",
              expected: "1. 30\n2. 20\nTo pay: 40",
              cases: [
                {
                  when: "the order is 5, 12 and 3",
                  before:
                    "function toPay(prices) {\n  let sum = 0\n  for (const price of prices) sum = sum + price\n  if (sum >= 50) return sum - 10\n  return sum\n}\n\nconst prices = [5, 12, 3]",
                  expected: "1. 5\n2. 12\n3. 3\nTo pay: 20",
                },
              ],
              hints: [
                "The loop gives you the price, but not its number. Who keeps count?",
                "Keep a variable for the line number next to the loop. The last line only prints once, so where does it go?",
                "Start line at 1, print it with the price in a template string, and make it 1 bigger. After the loop, print To pay: and toPay(prices)",
              ],
            },
            {
              kind: "quiz",
              title: "A friend changes it",
              question:
                "A friend starts the sum in `total` with const instead of let. What happens to the order 12, 8, 5?",
              options: [
                "It still gives 25",
                "It gives 0",
                "It stops with an error",
              ],
              answer: 2,
              why: "The first price already tries to put a new value in a sealed box",
            },
          ],
        },
      ],
    },
  ],
})
