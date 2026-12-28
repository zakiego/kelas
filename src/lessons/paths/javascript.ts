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
  summary:
    "Learn to write code from zero, and run it right here in your browser",
  levels: [
    {
      id: "basic",
      goal: "write a small program that adds up a shopping cart, takes off a discount and prints the receipt",
      lessons: [
        {
          slug: "values",
          title: "Values",
          summary: "Print numbers and text, and let the code calculate",
          blocks: [
            {
              kind: "read",
              title: "Print numbers and text",
              body: "Code is a list of instructions for the computer. It runs them line by line, from top to bottom. The things it works with are called values. Here you use two kinds: numbers, like `42`, and text, like `\"hello\"`.\n\nText goes between quotes, so the computer knows where it starts and ends. Text in code is called a string. Numbers have no quotes, and you can calculate with them: `+` adds and `*` multiplies.\n\n`console.log` shows the value between its parentheses on the screen. That's called printing. In the third line, the computer first works out `2 + 3`, and then prints 5. What's after `//` is a comment, a note for people that the computer skips. Here the comments show what a line prints.",
              code: {
                lang: "js",
                src: 'console.log(42)\nconsole.log("hello")\nconsole.log(2 + 3) // 5\nconsole.log(4 * 3) // 12',
              },
            },
            {
              kind: "write",
              title: "Print a word and a sum",
              prompt:
                "You walked 4 km on Monday and 7 km on Tuesday. Print the text `Total` on the first line, and how many km that is together on the second line. Let the code add the two numbers",
              lang: "js",
              solution: 'console.log("Total")\nconsole.log(4 + 7)',
              expected: "Total\n11",
              needs: {
                match: /[-+*/]/,
                say: "11 is right, but let the code add 4 and 7",
              },
              hints: [
                "You print two things: a word and a number. Which of the two is a string?",
                "Look at the reading step again. One line there prints text, and another one prints the result of a calculation",
                "You need two console.log lines. The text goes between quotes, and the calculation has no quotes",
              ],
            },
            {
              kind: "quiz",
              title: "Tell text and numbers apart",
              question: "Which of these is a string?",
              options: ["42", '"42"', "4 + 2"],
              answer: 1,
              why: '"42" is between quotes, so for the computer it\'s text, even though you only see digits. 42 without quotes is a number, and 4 + 2 is a calculation with two numbers',
            },
          ],
        },
        {
          slug: "variables",
          title: "Variables",
          summary: "Keep a value under a name, so you can use it again",
          blocks: [
            {
              kind: "read",
              title: "A variable keeps a value under a name",
              body: "A program often needs the same value again later, like the score in a game. A variable keeps a value under a name. To make one, write `const` or `let`, then a name, an equals sign and the value.\n\nWith `let` you can give the variable a new value later. In the code, `score` starts at 0, and `score = 10` replaces that with 10. You only write `let` the first time. A variable made with `const` always keeps its first value. Giving it a new one is an error.\n\nIn the drawing, each box is a variable: `name` is made with `const`, and `age` with `let`. Try to replace both values. In the last line of the code, the comma makes `console.log` print two values next to each other.",
              figure: "seal",
              code: {
                lang: "js",
                src: 'const name = "Ana"\nlet score = 0\nscore = 10\nconsole.log(name, score) // Ana 10',
              },
            },
            {
              kind: "write",
              title: "Make a variable that can change",
              prompt:
                "In a game the player starts with 3 lives. Make the variable `lives` with that value. The next line, `lives = lives - 1`, takes one life away and keeps the result in `lives`",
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
                "There are two words to make a variable with. The difference is what may happen to its value later",
                "The next line gives lives a new value. Which of the two words allows that?",
                "Write that word, the name lives, an equals sign and the number 3. The word isn't const, because the value changes",
              ],
            },
            {
              kind: "write",
              title: "Add points to the score",
              prompt:
                "The player finds a coin and gets 5 points. Add them to `score`. It has to work for any value that `score` has before that",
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
                "The variable score is already there, so you don't make a new one. You give it another value",
                "The new value depends on the old one. So you can use score on both sides of the equals sign, like the game did with lives",
                "Write score, an equals sign, and then score plus 5",
              ],
            },
            {
              kind: "quiz",
              title: "A new value for age",
              question: "What happens when you run this code?",
              code: { lang: "js", src: "const age = 30\nage = 31" },
              options: ["age becomes 31", "Nothing", "It's an error"],
              answer: 2,
              why: "`age` is made with `const`, so it can't get a new value. The second line stops the program with an error. If the value has to change later, make the variable with `let`",
            },
          ],
        },
        {
          slug: "strings",
          title: "Strings",
          summary: "Put values into a text, and count its characters",
          blocks: [
            {
              kind: "read",
              title: "Put a value inside a text",
              body: "Often a text needs a value in it, like a greeting with someone's name. For that you use a template string. It goes between backticks instead of quotes. A backtick is the slanted quote that's next to the 1 on many keyboards.\n\nInside a template string, `${}` marks the place for a value, and the name of the variable goes between the curly braces. In the code, `${name}` becomes Ana, so the line prints Hi, Ana! This only works between backticks. Between normal quotes, `${name}` is printed exactly as you typed it.\n\n`.length` after a string gives the number of characters in it. Spaces count too. `name.length` is 3, because Ana has three letters. The result is a number, so you can calculate with it.",
              code: {
                lang: "js",
                src: 'const name = "Ana"\nconsole.log(`Hi, ${name}!`) // Hi, Ana!\nconsole.log(name.length) // 3',
              },
            },
            {
              kind: "write",
              title: "Print the weather in a sentence",
              prompt:
                "Print the sentence about the weather, with the values of `city` and `temp` in it. It has to stay right when the city or the temperature changes",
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
                "Only the city and the number change. The other words in the sentence are always the same",
                "In the reading step, a variable was put into a text. This sentence needs that twice",
                "Put backticks around the whole sentence. Where the city and the number go, write the variable between ${ and }",
              ],
            },
            {
              kind: "write",
              title: "Count the letters of a full name",
              prompt:
                "Someone's name is in two variables, `first` and `last`. Print one number: how many letters the two names have together",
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
                "You can ask a string how many characters it has",
                "Get the number of letters of each name, and then add the two numbers",
                "first.length is the first number. Inside console.log, add the length of last to it",
              ],
            },
            {
              kind: "trace",
              title: "Add numbers or join text",
              prompt:
                "`+` adds two numbers. When one side is text, it joins the two into one longer text. Fill in the values, with quotes around text",
              code: {
                lang: "js",
                src: 'let age = 5\nlet word = "5"\nage = age + 1\nword = word + 1\nlet size = word.length',
              },
              watch: ["age", "word", "size"],
              strict: true,
              asks: [
                {
                  line: 3,
                  value: "age",
                  why: "`age` is a number, and so is the 1. So `+` adds them up",
                },
                {
                  line: 4,
                  value: "word",
                  why: "`word` has quotes, so it's text. Then `+` doesn't add: it puts the 1 behind the text that's already there",
                },
                {
                  line: 5,
                  value: "size",
                  why: "`.length` counts the characters of the text. Look at what `word` is now, without the quotes. The result is a number",
                },
              ],
            },
          ],
        },
        {
          slug: "decisions",
          title: "Decisions with if",
          summary: "Run code only when a condition is true",
          blocks: [
            {
              kind: "read",
              title: "if runs code only when a condition is true",
              body: "With `if`, code only runs when a condition is true. The condition goes between parentheses, and the code between curly braces `{ }`. For a single line, you can leave the braces out.\n\nA condition often compares two values. `===` checks if they're the same, `>=` if the first is as big or bigger, and `<` if it's smaller.\n\nWhen the condition is true, only the code after `if` runs. Otherwise the computer tries the next condition, after `else if`. When none of them is true, the code after `else` runs. Both `else if` and `else` are optional.\n\nIn the code, 20 >= 18 is true, so it prints Welcome and skips the rest. With an `age` of 15 it would print Bring a parent, and with 10 Too young.",
              code: {
                lang: "js",
                src: 'const age = 20\nif (age >= 18) {\n  console.log("Welcome")\n} else if (age >= 13) {\n  console.log("Bring a parent")\n} else {\n  console.log("Too young")\n}',
              },
            },
            {
              kind: "write",
              title: "Print a message when stock runs out",
              prompt:
                "`stock` is how many a shop has left. Print `Sold out` when there are none left. When there are still some, print nothing",
              lang: "js",
              before: "const stock = 0",
              solution: 'if (stock === 0) {\n  console.log("Sold out")\n}',
              expected: "Sold out",
              cases: [
                { when: "stock is 4", before: "const stock = 4", expected: "" },
              ],
              hints: [
                "The message shouldn't always be printed. What does that depend on?",
                "Nothing left means that stock is the same as one exact number. Which sign checks if two values are the same?",
                "Write an if that compares stock with 0, and print the message inside it. You don't need an else",
              ],
            },
            {
              kind: "write",
              title: "Pass or retry a test",
              prompt:
                "With a `score` of 70 or more you pass a test. Print `Pass` for those scores, and `Retry` for every lower one",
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
                "There are two possible words, and score decides which one is printed",
                "Someone with exactly 70 passes too. Which way of comparing is also true for 70?",
                "Use if with score >= 70 and print Pass inside it. Print the other word in else",
              ],
            },
            {
              kind: "quiz",
              title: "Which part of the code runs",
              question: "What does this print?",
              code: {
                lang: "js",
                src: 'const x = 3\nif (x === 5) {\n  console.log("yes")\n} else {\n  console.log("no")\n}',
              },
              options: ["yes", "Nothing", "no"],
              answer: 2,
              why: "`x` is 3, so `x === 5` is false. The computer skips the code after `if` and runs the code after `else`, which prints no. With an `else`, one of the two parts always runs",
            },
          ],
        },
        {
          slug: "arrays",
          title: "Arrays",
          summary: "Keep many values together in one list",
          blocks: [
            {
              kind: "read",
              title: "An array is a numbered list of values",
              body: "An array keeps many values in order, under one name. You write it between square brackets, with commas between the values. Each value is an item, and it sits in a numbered slot. That number is called the index. Counting starts at 0, so the first item has index 0.\n\n`fruits[0]` reads the item with index 0, which is apple. `fruits.push(\"mango\")` adds an item at the end. `fruits.length` is the number of items, so after the push it's 3.\n\nYou can add to `fruits` even though it's made with `const`. That word only means that `fruits` always stays this same array. What's inside the array can change.\n\nIn the drawing, the shelf is an array and each thing on it is an item.",
              figure: "shelf",
              code: {
                lang: "js",
                src: 'const fruits = ["apple", "banana"]\nconsole.log(fruits[0]) // apple\nfruits.push("mango")\nconsole.log(fruits.length) // 3',
              },
            },
            {
              kind: "quiz",
              title: "Read an item by its index",
              question: "What does this print?",
              code: {
                lang: "js",
                src: 'const colors = ["red", "green", "blue"]\nconsole.log(colors[1])',
              },
              options: ["green", "red", "blue"],
              answer: 0,
              why: "The index starts at 0. So red has index 0, green has index 1 and blue has index 2. Many people expect red here, because they count the first item as 1",
            },
            {
              kind: "write",
              title: "Add someone to the queue",
              prompt:
                '`queue` holds the names of the people who are waiting, and the first one is helped first. Citra joins, behind everyone else. Change `queue` so that `"Citra"` is in it, in the right place',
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
                "The queue is an array, and you can still add items to an array after you've made it",
                "In the reading step, mango was added behind the other fruits. Do the same here",
                "Write queue, a dot and push, with her name as a string between the parentheses",
              ],
            },
            {
              kind: "write",
              title: "Print the last name of any list",
              prompt:
                "Print the last name in `names`. It has to work for a list of any length, as long as there's at least one name",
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
                "Counting starts at 0. So which index does the last item have when there are 3 names? And when there are 5?",
                "The last index is always one less than the number of names, and you know how to get that number",
                "Between the square brackets you can also put a calculation. Use names.length in it",
              ],
            },
          ],
        },
        {
          slug: "loops",
          title: "Loops",
          summary: "Run the same code for every item in an array",
          blocks: [
            {
              kind: "read",
              title: "A loop runs the same code for every item",
              body: "Often you want to do the same thing with every item in an array, like printing each one. You could write a line for each item, but then you'd have to know how many there are. A loop runs the same code again for every item, however many there are.\n\n`for...of` goes through the array from the first item to the last. Each time the code between the curly braces runs is called a round. In the first round, `fruit` is apple, so that gets printed. In the second, it's banana. Then there are no items left, so the loop stops.\n\nYou choose the name before `of` yourself. It's a new variable in every round, so `const` works here. After `of` comes the array, or a variable that holds one.",
              code: {
                lang: "js",
                src: 'for (const fruit of ["apple", "banana"]) {\n  console.log(fruit)\n}',
              },
            },
            {
              kind: "write",
              title: "Greet every guest",
              prompt:
                "Print a greeting for every name in `guests`, each on its own line, like `Hi, Ana`. It has to work for any number of guests",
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
                "Every guest gets the same line, and only the name is different. So one line of code has to run once for each guest",
                "Go through guests with for...of. In each round, the variable you name there holds one guest",
                "Loop over guests. Inside the loop, print a template string with Hi, a comma and the name of this round",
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
              title: "Count the scores that pass",
              prompt:
                "A score of 70 or more is a pass. Count how many of the `scores` are a pass, so that `passed` holds that number when the last line prints it",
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
                "You don't add up the scores here, you count them. For which scores does the count go up?",
                "Look at each score with a loop, and check it with an if inside that loop",
                "Loop over scores. When the score of this round is 70 or more, add 1 to passed",
              ],
            },
          ],
        },
        {
          slug: "functions",
          title: "Functions",
          summary:
            "Give a piece of code a name, and run it as often as you want",
          blocks: [
            {
              kind: "read",
              title: "A function is code you can run by its name",
              body: "A function is a piece of code with a name. You write it once, and after that you can run it with different values. Running it is called calling the function.\n\nIn the code, `function add(a, b)` makes a function called `add`. The names between the parentheses are its parameters: variables that get their value when you call it. In `add(2, 3)`, `a` is 2 and `b` is 3.\n\n`return` gives a value back to the place where you called the function. So `add(2, 3)` becomes 5, and `console.log` prints that. `add(10, 1)` runs the same code and gives back 11.\n\n`return` also ends the function. After a `return` has run, the lines below it in the function are skipped.",
              code: {
                lang: "js",
                src: "function add(a, b) {\n  return a + b\n}\n\nconsole.log(add(2, 3)) // 5\nconsole.log(add(10, 1)) // 11",
              },
            },
            {
              kind: "write",
              title: "Return the area of a rectangle",
              prompt:
                "`area` gets the `width` and the `height` of a rectangle. Write the inside of the function, so that it returns the area",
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
                "The last line prints what area gives back. So the function itself doesn't print, it returns",
                "You get the area of a rectangle by multiplying its two sides. Both sides are parameters, so you already have their names",
                "Write return, and then width times height",
              ],
            },
            {
              kind: "write",
              title: "Two prices for a ticket",
              prompt:
                "Children under 12 pay 20 for a ticket, and everyone else pays 50. Write the inside of `ticket`, so that it returns the price for this `age`",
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
                "The price depends on age, so the function has to check age before it returns something",
                "A function can have more than one return. It ends at the first one it gets to",
                "Check if age is under 12, and return the price for children there. Below that if, return the other price",
              ],
            },
            {
              kind: "trace",
              title: "Follow a function call",
              prompt:
                "`addTip` adds 2 to a bill. Follow what goes into the function and what comes back, and fill in the values",
              code: {
                lang: "js",
                src: "function addTip(amount) {\n  amount = amount + 2\n  return amount\n}\n\nlet bill = 10\nconst paid = addTip(bill)\nbill = bill + 5\nconsole.log(bill - paid)",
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
                  why: "It takes `paid` away from `bill` and prints the result. `paid` was saved before `bill` went up, and it didn't go up with it",
                },
              ],
            },
          ],
        },
        {
          slug: "objects",
          title: "Objects",
          summary: "Keep values that belong together, each under its own name",
          blocks: [
            {
              kind: "read",
              title: "An object gives every value a name",
              body: "An object keeps values that belong together, like everything you know about one user. In an array you'd have to remember that index 1 is the age. In an object, every value has its own name.\n\nYou write an object between curly braces. A name with its value is called a field. Between the two goes a colon, and after each field a comma. In the code, `user` has two fields, `name` and `age`.\n\nA dot reads a field: `user.name` is Ana. With an equals sign you give a field a new value, so after `user.age = 31` the age is 31.\n\nThat works even though `user` is made with `const`. Like with an array, `user` always stays the same object, but its fields can change.",
              code: {
                lang: "js",
                src: 'const user = {\n  name: "Ana",\n  age: 30,\n}\nconsole.log(user.name) // Ana\nuser.age = 31\nconsole.log(user.age) // 31',
              },
            },
            {
              kind: "write",
              title: "Print the price of a product",
              prompt:
                "Print what a product costs in a sentence, like `Tea costs 8`. The name and the price come from `product`, so it has to work for any product",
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
                "Two things in the sentence are different for every product. Both are fields of product",
                "The reading step reads the name of a user with a dot. You read the name and the price of a product the same way",
                "Use a template string, with product.name in the first place and product.price in the second",
              ],
            },
            {
              kind: "write",
              title: "Make an object for a book",
              prompt:
                "The last line uses an object `book` that doesn't exist yet. Make it, with the title `Emma` and 474 pages. The last line shows which names the fields need",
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
                "One variable has to hold both values. Look at the last line: what's the variable called, and what comes after each dot?",
                "Use curly braces around the fields, a colon between each name and its value, and a comma between the two fields",
                "Start with const book = { and give it the fields title and pages. The title is a string, so it needs quotes",
              ],
            },
            {
              kind: "write",
              title: "Take one from the stock",
              prompt:
                "Someone buys one of this product. Change `product` so that its `stock` is one lower. It has to work for any number it starts with",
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
                "You don't need a new object. Only one field of this one gets a new value",
                "The new stock depends on the old one, like the score that went up by 5",
                "Give product.stock a new value: product.stock minus 1",
              ],
            },
            {
              kind: "quiz",
              title: "A typing mistake in a field name",
              question:
                "Someone typed `nmae` instead of `name`. What does this print?",
              code: {
                lang: "js",
                src: 'const user = { name: "Ana", age: 30 }\nconsole.log(user.nmae)',
              },
              options: ["Ana", "It's an error", "undefined"],
              answer: 2,
              why: "The object has no field called `nmae`. When you read a field that isn't there, JavaScript gives you `undefined`, the value for \"nothing here\". It doesn't stop with an error, so a mistake like this is easy to miss. When you see undefined somewhere, check how you spelled the name",
            },
            {
              kind: "write",
              title: "List the products that are sold out",
              prompt:
                "`products` is an array, and every item in it is an object. Print the name of each product with no stock left, each on its own line. When everything is in stock, print nothing",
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
                "You have to look at every item of an array, and you know a way to do that",
                "In each round of the loop you get one whole object. You check one of its fields, and print another one",
                "Loop over products. If the stock of the product in this round is 0, print its name",
              ],
            },
          ],
        },
        {
          slug: "both-either-not",
          title: "Combine conditions",
          summary: "Check two things at once with and, or and not",
          blocks: [
            {
              kind: "read",
              title: "Join two conditions with and, or and not",
              body: "A comparison like `20 >= 18` gives one of two values: `true` or `false`. You can keep that value in a variable, like `adult` in the code. With `&&`, `||` and `!` you make one condition out of several.\n\n`&&` means and. The result is only `true` when both sides are true. `adult && paid` is `false`, because `paid` is `false`.\n\n`||` means or. The result is `true` when at least one side is true, so `adult || paid` is `true`.\n\n`!` means not. You put it in front of a value, and it turns `true` into `false` and `false` into `true`. So `!paid` is `true`. `!==` checks if two values are different, the opposite of `===`.",
              code: {
                lang: "js",
                src: "const adult = 20 >= 18 // true\nconst paid = false\nconsole.log(adult && paid) // false\nconsole.log(adult || paid) // true\nconsole.log(!paid) // true\nconsole.log(20 !== 18) // true",
              },
            },
            {
              kind: "write",
              title: "Free delivery for members",
              prompt:
                "Members who spend 50 or more get free delivery. Print `Free delivery` for an `order` like that. For any other order, print nothing. The field `member` is true or false",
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
                "How many things have to be true before the delivery is free? Is one of them enough?",
                "Both have to be true. For the first one you don't have to compare anything, because order.member already holds true or false",
                "Write an if with order.member on one side of && and order.total >= 50 on the other",
              ],
            },
            {
              kind: "write",
              title: "Open or closed today",
              prompt:
                "A shop is closed on Saturday and on Sunday. `day` holds the name of a day. Print `Closed` on those two days, and `Open` on every other day",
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
                "Can day be Saturday and Sunday at the same time? So which sign fits, && or ||?",
                "Each side of the sign needs a complete comparison, with day in it. Text on its own counts as true, so then the shop would be closed every day",
                'Compare day with "Saturday", then write ||, then compare day with "Sunday". Print Closed in the if, and Open in the else',
              ],
            },
            {
              kind: "quiz",
              title: "Who isn't allowed in",
              question:
                "This code runs at the door of a party. A guest can have a ticket, be on the guest list, or both. For which guests does it print Sorry?",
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
              why: "`!guest.ticket` is true for someone without a ticket, and `!guest.onList` for someone who isn't on the list. Between them is `&&`, so both have to be true. Someone who has a ticket or is on the list doesn't get Sorry",
            },
            {
              kind: "write",
              title: "Find the orders that aren't paid yet",
              prompt:
                "Print the name on every order that still has to be paid, each on its own line. Nobody has to pay for a canceled order, so leave those out",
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
                "Say the rule in your own words first. Which two things must not be true for an order?",
                "You need the fields paid and canceled, and both have to be false. Which sign turns false into true?",
                "Loop over orders. When an order isn't paid and also isn't canceled, print its name. Put an exclamation mark in front of each of the two fields",
              ],
            },
          ],
        },
        {
          slug: "counting-loop",
          title: "Counting loops",
          summary:
            "Count with for, and use the number to get items from an array",
          blocks: [
            {
              kind: "read",
              title: "A counting loop changes a number every round",
              body: "`for...of` gives you the items of an array. Sometimes you need a number that changes every round instead, like 0, 1, 2. The plain `for` loop does that. Here we call it a counting loop, so you don't mix up the two.\n\nBetween its parentheses are three parts, with a `;` between them. The start, `let i = 0`, runs once and makes the variable that counts. The condition, `i < 3`, is checked before every round. The step, `i++`, runs after every round and adds 1. It's short for `i = i + 1`.\n\nThe table follows `i` through the code. After the round with 2, `i` becomes 3. Then the condition is false, so the loop stops, and 3 isn't printed.",
              code: {
                lang: "js",
                src: "for (let i = 0; i < 3; i++) {\n  console.log(i)\n}",
              },
              table: {
                caption: "What the loop does each time it checks the condition",
                head: ["Check", "`i`", "`i < 3`", "Then"],
                rows: [
                  ["First", "0", "true", "prints 0"],
                  ["Second", "1", "true", "prints 1"],
                  ["Third", "2", "true", "prints 2"],
                  ["Fourth", "3", "false", "stops"],
                ],
              },
            },
            {
              kind: "trace",
              title: "Follow i through the rounds",
              prompt:
                "This code adds the number of every round to `total`. Run it line by line and fill in the values",
              code: {
                lang: "js",
                src: "let total = 5\nfor (let i = 0; i < 3; i++) {\n  total = total + i\n}\nconsole.log(total * 10)",
              },
              watch: ["i", "total"],
              asks: [
                {
                  line: 3,
                  round: 1,
                  value: "total",
                  why: "In the first round, `i` still has the value from the start, `let i = 0`. Adding that to `total` changes nothing",
                },
                {
                  line: 2,
                  round: 2,
                  value: "i",
                  why: "The first round is done, so the step `i++` has run for the first time. It raised `i`",
                },
                {
                  line: 3,
                  round: 3,
                  value: "total",
                  why: "This is the last round, because `i < 3` is still true for this `i`. The line adds `i` to what `total` was after the second round",
                },
                {
                  line: 5,
                  value: "prints",
                  why: "The loop stopped before a round with `i` at 3, so nothing more was added. This line prints `total` times 10",
                },
              ],
            },
            {
              kind: "write",
              title: "Print a sign for every table",
              prompt:
                "A restaurant has `tables` tables and needs a sign for each of them. You already know `<` and `>=`. There's also `<=`, which is true when the first number is smaller, and when the two are the same.\n\nPrint `Table 1`, `Table 2` and so on, each on its own line, up to and including the last table",
              lang: "js",
              before: "const tables = 4",
              solution:
                "for (let i = 1; i <= tables; i++) {\n  console.log(`Table ${i}`)\n}",
              expected: "Table 1\nTable 2\nTable 3\nTable 4",
              cases: [
                {
                  when: "there are 6 tables",
                  before: "const tables = 6",
                  expected:
                    "Table 1\nTable 2\nTable 3\nTable 4\nTable 5\nTable 6",
                },
                {
                  when: "there's 1 table",
                  before: "const tables = 1",
                  expected: "Table 1",
                },
              ],
              hints: [
                "There's no array here, only a number. So you need a loop that counts. What's the first number on a sign, and what's the last?",
                "The count doesn't have to start at 0. For the last table, `i` is the same as `tables`, and the condition has to be true for that round too",
                "Start with let i = 1, go on while i <= tables, and add 1 after every round. Inside the loop, print a template string with Table and i",
              ],
            },
            {
              kind: "read",
              title: "Use the number as an index",
              body: "The items of an array have numbers too: their index. So in a counting loop, `names[i]` is the item of this round.\n\nThe first index is 0, so `i` starts at 0. The code has 3 names, so `names.length` is 3 and the last index is 2. That's why the condition uses `<`. With `<=` there would be one more round, with `i` at 3. No item has that index, so `names[3]` is `undefined`, the value for \"nothing here\".\n\nWhen you only need the items, `for...of` is the better choice. It's shorter, and you can't get the start or the end wrong. Use a counting loop when you also need the number, or when `i` has to move in another way. The step can be `i = i + 2`, for example.",
              code: {
                lang: "js",
                src: 'const names = ["Ana", "Budi", "Citra"]\nfor (let i = 0; i < names.length; i++) {\n  console.log(i, names[i])\n}\n// 0 Ana\n// 1 Budi\n// 2 Citra',
              },
            },
            {
              kind: "quiz",
              title: "A loop with two mistakes",
              question:
                "Someone wants to print every color, but the start and the condition are both wrong. What does this code print?",
              code: {
                lang: "js",
                src: 'const colors = ["red", "green", "blue"]\nfor (let i = 1; i <= colors.length; i++) {\n  console.log(colors[i])\n}',
              },
              options: [
                "`green, blue, undefined`",
                "`red, green, blue`",
                "`green, blue`",
                "`red, green, blue, undefined`",
              ],
              answer: 0,
              why: "`i` starts at 1, and `colors[1]` is green, so red is skipped. `colors.length` is 3, and with `<=` there's also a round with `i` at 3. The last index is 2, so `colors[3]` is `undefined`. For red, green, blue you write `let i = 0` and `i < colors.length`",
            },
            {
              kind: "sort",
              title: "Choose the loop for each job",
              question:
                "Both loops can go through an array. Which one fits each job best?",
              groups: ["for...of", "Counting loop"],
              items: [
                {
                  text: "Add up all the prices in a cart",
                  group: 0,
                  why: "You need every price once, and it doesn't matter which place it has in the array",
                },
                {
                  text: "Print the five fastest runners, with 1 to 5 in front of their names",
                  group: 1,
                  why: "Next to the name you also need the runner's place, and an item doesn't know its own place",
                },
                {
                  text: "Find out how many guests are older than 18",
                  group: 0,
                  why: "The total goes up in a variable of your own. To check a guest you only need that guest",
                },
                {
                  text: "Print a line of dashes 20 times",
                  group: 1,
                  why: "There's no array to go through here, only a number of times",
                },
                {
                  text: "Say for each day if it was warmer than the day before",
                  group: 1,
                  why: "In one round you need two items next to each other: the one at `i` and the one at `i - 1`",
                },
                {
                  text: "Print the names of all products that are sold out",
                  group: 0,
                  why: "You look at each product on its own, from the first to the last, and print some of them",
                },
              ],
              hint: "Is the item of this round enough, or do you also need its place, another item, or only a number of rounds?",
            },
            {
              kind: "write",
              title: "Print the newest message first",
              prompt:
                "`messages` holds the messages of a chat, from the oldest to the newest. Print them the other way around: the newest one first and the oldest one last, each on its own line. When there are no messages, print nothing",
              lang: "js",
              before: 'const messages = ["Hi", "Are you there?", "Call me"]',
              solution:
                "for (let i = messages.length - 1; i >= 0; i = i - 1) {\n  console.log(messages[i])\n}",
              expected: "Call me\nAre you there?\nHi",
              cases: [
                {
                  when: "there are 4 messages",
                  before: 'const messages = ["One", "Two", "Three", "Four"]',
                  expected: "Four\nThree\nTwo\nOne",
                },
                {
                  when: "there's 1 message",
                  before: 'const messages = ["Hello"]',
                  expected: "Hello",
                },
                {
                  when: "nobody has written anything",
                  before: "const messages = []",
                  expected: "",
                },
              ],
              hints: [
                "All three parts of the loop can be different. Which index do you need in the first round, and which one in the last?",
                "Start at the index of the last item, which you know from the lesson about arrays. After every round, `i` has to go down, not up. The round with index 0 has to run too",
                "Start with let i = messages.length - 1, go on while i >= 0, and take 1 away from i after every round. Inside the loop, print messages[i]",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The shop receipt",
          summary: "Add up a cart, take off a discount and print the receipt",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Ana needs receipts for her kiosk",
              body: "Ana sells snacks from a small kiosk. She adds up every order by hand, and when it's busy she makes mistakes. Members get a discount on big orders, and sometimes she forgets that too.\n\nShe wants a program that makes the receipt for her. In this checkpoint you write it in three parts. First, a function that works out what everything in the cart costs. Then a function that takes off the discount for members. At the end, you print the receipt, with one line for each product and the amount to pay at the bottom.",
            },
            {
              kind: "write",
              title: "Work out what a cart costs",
              prompt:
                "`total` gets an array of products. `price` is what one costs, and `count` is how many someone takes. Write the inside of the function, so that it returns what everything costs together. For an empty cart, that's 0",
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
                "You need a sum that starts at 0 and gets bigger with every product in the cart",
                "That takes a variable, a loop that changes it, and a line that returns it at the end. What do two teas of 8 cost?",
                "Before the loop, make sum with the value 0. Inside the loop, add price times count of that product to it. After the loop, return sum",
              ],
            },
            {
              kind: "write",
              title: "Take off the discount for members",
              prompt:
                "Members get 10 off when their cart costs 50 or more. Everyone else pays the full price. Write the inside of `toPay`, so that it returns what someone has to pay. Use `total` to add up the cart. `member` is true or false",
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
                "You need to know what the cart costs before you can decide about the discount",
                "You can call total inside toPay, and keep what it returns in a variable. Two things have to be true for the discount. Does it also count at exactly 50?",
                "Put total(items) in a const. When member is true and that amount is 50 or more, return it minus 10. After the if, return the full amount",
              ],
            },
            {
              kind: "write",
              title: "Print the receipt",
              prompt:
                "Print one line for each product in `cart`: how many, the name, a colon and what they cost together. Then print one last line with `To pay:` and the amount this customer has to pay. The customer is a member",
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
                "Some lines are printed once for each product, and the last one is printed only once. Which of them go inside a loop?",
                "In each round you have one product with the fields count, name and price. For the last line you can call toPay, which needs the cart and whether they're a member",
                "Loop over cart and print a template string with count, name, a colon, and price times count. After the loop, print To pay: and what toPay(cart, true) returns",
              ],
            },
            {
              kind: "quiz",
              title: "Someone changes let to const",
              question:
                "In `total`, the variable `sum` is made with `let`. A friend changes that to `const`. What happens now with a cart that has one tea in it?",
              options: [
                "It still gives the right total",
                "It gives 0",
                "It stops with an error",
              ],
              answer: 2,
              why: "In the first round of the loop, the code gives `sum` a new value. A variable made with `const` can't get one, so the program stops with an error right there. It never gets to the `return`",
            },
          ],
        },
      ],
    },
    intermediate,
    advanced,
  ],
})
