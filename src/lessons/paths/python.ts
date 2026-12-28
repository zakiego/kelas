import { definePath } from "../types"
import { intermediate } from "./python-intermediate"

// What the learner wrote in the first step of the checkpoint.
const PRICE = `def price(kilos, express):
    if kilos < 2:
        kilos = 2
    cost = kilos * 3
    if express:
        cost = cost + 5
    return cost`

export const python = definePath({
  slug: "python",
  title: "Learn Python",
  summary: "The language of data and AI, from the very first line",
  levels: [
    {
      id: "basic",
      goal: "write a small Python program that decides, repeats and looks things up",
      lessons: [
        {
          slug: "values",
          title: "Values",
          summary: "Numbers, text and printing them",
          blocks: [
            {
              kind: "read",
              title: "Numbers and text",
              body: "Python works with values, like a calculator works with numbers. `print` shows one, and every `print` starts a new line. Text goes inside quotes and is called a string. Double and single quotes both work, as long as both ends match. `*` means times. Anything after a `#` is a note for people, and Python skips it.",
              code: {
                lang: "python",
                src: 'print(42)\nprint("hello")\nprint(2 + 3) # 5\nprint(4 * 3) # 12',
              },
            },
            {
              kind: "write",
              title: "Coffee for the office",
              prompt:
                "A cup of coffee costs 5 and you buy 6. Print the text `Coffee`, then what they cost together on its own line. Let the code work it out",
              lang: "py",
              solution: 'print("Coffee")\nprint(5 * 6)',
              expected: "Coffee\n30",
              needs: {
                match: /[-+*/]/,
                say: "30 is right, but let the code work it out from the price and the cups",
              },
              hints: [
                "Text and numbers are written differently. Only one of these two lines is text",
                "Look at the reading step again. One line prints text, another prints the result of a calculation",
                "You need two print lines. The text goes in quotes, the calculation doesn't",
              ],
            },
            {
              kind: "read",
              title: "With or without a point",
              body: "Python has two kinds of numbers: whole ones like 5, and ones with a decimal point like 2.5. Add or multiply whole numbers and you get a whole one back. Dividing with `/` always gives one with a point, also when it comes out even. So 5.0 is the same amount as 5, it only looks different.",
              code: {
                lang: "python",
                src: "print(7 / 2) # 3.5\nprint(10 / 2) # 5.0",
              },
            },
            {
              kind: "write",
              title: "Split the bill",
              prompt:
                "Four friends share a bill of 90. Print what each one pays, and let the code work it out",
              lang: "py",
              solution: "print(90 / 4)",
              expected: "22.5",
              needs: {
                match: /[-+*/]/,
                say: "22.5 is right, but let the code divide the bill",
              },
              hints: [
                "Everyone pays the same part of the 90",
                "Which sign from the reading step splits a number into equal parts?",
                "It's one print line, with the bill, the sign and the number of friends",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "What does this print?",
              code: { lang: "python", src: "print(8 / 4)" },
              options: ["2", "2.0", "8 / 4"],
              answer: 1,
              why: "It comes out even, but dividing with / always gives a number with a point",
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
              title: "A name tag",
              body: "A variable is a name tag you hang on a value: the name, an equals sign, then the value. Later you can move the tag to another value. Names are lowercase, with a `_` between words, and `Price` is another name than `price`. With a comma, `print` puts two values next to each other.",
              code: {
                lang: "python",
                src: 'user_name = "Ana"\nscore = 0\nscore = 10\nprint(user_name, score) # Ana 10\nscore = score + 5\nprint(score) # 15\nscore += 1 # the short way\nprint(score) # 16',
              },
            },
            {
              kind: "write",
              title: "The parking clock",
              prompt:
                "The next line takes 15 minutes off the clock. Before that, give `minutes` its start value, 60",
              lang: "py",
              after: "minutes = minutes - 15\nprint(minutes)",
              solution: "minutes = 60",
              expected: "45",
              cases: [
                {
                  when: "the clock loses 20 minutes",
                  after: "minutes = minutes - 20\nprint(minutes)",
                  expected: "40",
                },
              ],
              hints: [
                "The next line uses a name that isn't there yet",
                "In the reading step, the name comes first. What comes after it?",
                "Write the name, one equals sign and the number",
              ],
            },
            {
              kind: "write",
              title: "More people walk in",
              prompt:
                "Ten more people enter the museum. Add them to whatever `visitors` holds right now",
              lang: "py",
              before: "visitors = 25",
              after: "print(visitors)",
              solution: "visitors = visitors + 10",
              expected: "35",
              cases: [
                {
                  when: "there were 40 visitors",
                  before: "visitors = 40",
                  expected: "50",
                },
              ],
              hints: [
                "The name is already there. You only give it another value",
                "The new value depends on the old one, so visitors can be on both sides of the equals sign",
                "Give visitors the value of visitors plus 10",
              ],
            },
            {
              kind: "quiz",
              title: "Check yourself",
              question: "What does this print?",
              code: {
                lang: "python",
                src: "price = 5\nPrice = 8\nprint(price)",
              },
              options: ["5", "8", "It's an error"],
              answer: 0,
              why: "A capital letter makes it another name, so there are two of them. One stands for 5 and the other for 8",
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
              body: "Put an `f` right before the quotes, and the text can have blanks, like a form letter. Whatever is between `{` and `}` gets worked out and filled in. That's called an f-string. `+` joins two texts, but never a text and a number. `len` counts the characters of a text, spaces too.",
              code: {
                lang: "python",
                src: 'name = "Ana"\nprint(f"Hi, {name}!") # Hi, Ana!\nprint(len(name)) # 3\nprint(len("a b")) # 3',
              },
            },
            {
              kind: "write",
              title: "The price tag",
              prompt:
                "Print the sentence on the tag from the two variables. It has to stay right when the product or the price changes",
              lang: "py",
              before: 'item = "Bread"\nprice = 3',
              solution: 'print(f"{item} costs {price} dollars")',
              expected: "Bread costs 3 dollars",
              cases: [
                {
                  when: "it's milk for 2",
                  before: 'item = "Milk"\nprice = 2',
                  expected: "Milk costs 2 dollars",
                },
              ],
              hints: [
                "Only the product and the number change. The words around them stay the same",
                "The reading step puts a value into text with a blank. This sentence needs two of them",
                "Start the text with f and a quote, and put { } around each variable name",
              ],
            },
            {
              kind: "write",
              title: "Room for more",
              prompt:
                "A sign has room for 20 characters. Print how many are still free after `message`",
              lang: "py",
              before: 'message = "On my way"',
              solution: "print(20 - len(message))",
              expected: "11",
              cases: [
                {
                  when: "the message is Running late, sorry",
                  before: 'message = "Running late, sorry"',
                  expected: "1",
                },
                {
                  when: "there's no message yet",
                  before: 'message = ""',
                  expected: "20",
                },
              ],
              hints: [
                "First find out how much room the message takes",
                "len gives you a number, and you can calculate with it",
                "Take len(message) away from 20, inside print",
              ],
            },
            {
              kind: "quiz",
              title: "Text and a number",
              question: "What does this print?",
              code: {
                lang: "python",
                src: 'age = 30\nprint("Age: " + age)',
              },
              options: ["Age: 30", "It's an error", "Age: age"],
              answer: 1,
              why: "+ only joins text with text, and 30 is a number. Use an f-string, or str(age) to turn it into text. JavaScript does join them, Python doesn't",
            },
          ],
        },
        {
          slug: "decisions",
          title: "Decisions",
          summary: "Run a line only when something is true",
          blocks: [
            {
              kind: "read",
              title: "If this, do that",
              body: "`if` is a fork in the road: when the check is true, the code goes one way, and `else` takes the other way. The line ends with a `:`, and what belongs to it goes on the next line, after 4 spaces. The editor puts them there when you press Enter.",
              code: {
                lang: "python",
                src: 'age = 20\nif age > 17:\n    print("Welcome")\nelse:\n    print("Too young")',
              },
            },
            {
              kind: "write",
              title: "Only when it rains",
              prompt:
                "Print `Take an umbrella` when there's more than 5 mm of rain. When there's less, print nothing",
              lang: "py",
              before: "rain = 8\n",
              solution: 'if rain > 5:\n    print("Take an umbrella")',
              expected: "Take an umbrella",
              cases: [
                {
                  when: "there's exactly 5 mm",
                  before: "rain = 5\n",
                  expected: "",
                },
                { when: "it's dry", before: "rain = 0\n", expected: "" },
                {
                  when: "there's 6 mm",
                  before: "rain = 6\n",
                  expected: "Take an umbrella",
                },
              ],
              hints: [
                "This line should only run some of the time. What decides that?",
                "Compare rain with a number. Exactly 5 isn't more than 5",
                "Write an if with rain > 5 and a colon, and the print on the line below it. You don't need an else",
              ],
            },
            {
              kind: "read",
              title: "More than two roads",
              body: "`elif` is short for else if: another check, for when the ones above it weren't true. The first road that fits wins, and the rest is skipped. `elif` and `else` start right below their `if`, so take the editor's spaces away first. `>=` means this much or more, `<=` this much or less, and `==` exactly the same.",
              code: {
                lang: "python",
                src: 'temp = 25\nif temp > 30:\n    print("Hot")\nelif temp > 20:\n    print("Nice")\nelse:\n    print("Cold")',
              },
            },
            {
              kind: "write",
              title: "Which box",
              prompt:
                "A parcel up to 1 kg is `Small`, up to 5 kg is `Medium`, and anything heavier is `Large`. Print the right word",
              lang: "py",
              before: "weight = 3\n",
              solution:
                'if weight <= 1:\n    print("Small")\nelif weight <= 5:\n    print("Medium")\nelse:\n    print("Large")',
              expected: "Medium",
              cases: [
                {
                  when: "it weighs exactly 1 kg",
                  before: "weight = 1\n",
                  expected: "Small",
                },
                {
                  when: "it weighs exactly 5 kg",
                  before: "weight = 5\n",
                  expected: "Medium",
                },
                {
                  when: "it weighs 2 kg",
                  before: "weight = 2\n",
                  expected: "Medium",
                },
                {
                  when: "it weighs 6 kg",
                  before: "weight = 6\n",
                  expected: "Large",
                },
              ],
              hints: [
                "There are three roads. Which one do you check first, so the others stay simple?",
                "Start with the smallest. When that check wasn't true, you already know it's heavier than 1. Is exactly 1 still small?",
                "if weight <= 1 prints Small, elif weight <= 5 prints Medium, and else prints Large. Each of those lines ends with a colon",
              ],
            },
            {
              kind: "quiz",
              title: "Two that fit",
              question: "Both checks are true here. What does it print?",
              code: {
                lang: "python",
                src: 'points = 95\nif points > 50:\n    print("Good")\nelif points > 90:\n    print("Great")',
              },
              options: ["Great", "Good and Great", "Good"],
              answer: 2,
              why: "The first road that fits wins, and the rest is skipped. To get Great, the check for 90 has to come first",
            },
          ],
        },
        {
          slug: "indentation",
          title: "Spaces that count",
          summary: "What's inside, and what always runs",
          blocks: [
            {
              kind: "read",
              title: "The space in front",
              body: "Many languages put lines that belong together between `{` and `}`. Python looks at the spaces in front, which is called indentation. Every line further in than its `if` is inside it, like a room behind a door. The first line back in line with the `if` is outside again, so it runs either way. Any number of spaces works, but everyone uses 4.",
              figure: "hallway",
            },
            {
              kind: "quiz",
              title: "Which lines run",
              question: "What does this print?",
              code: {
                lang: "python",
                src: 'tickets = 0\nif tickets > 0:\n    print("Come in")\n    print("Enjoy the show")\nprint("Bye")',
              },
              options: ["Bye", "Enjoy the show, then Bye", "Nothing"],
              answer: 0,
              why: "The two lines with spaces are inside the if, so both are skipped. The last one starts at the left edge",
            },
            {
              kind: "write",
              title: "One inside, one outside",
              prompt:
                "Print `Your table is ready` only for a guest who booked. Then print `Enjoy your meal` for every guest",
              lang: "py",
              before: 'booked = "yes"\n',
              solution:
                'if booked == "yes":\n    print("Your table is ready")\nprint("Enjoy your meal")',
              expected: "Your table is ready\nEnjoy your meal",
              cases: [
                {
                  when: "the guest didn't book",
                  before: 'booked = "no"\n',
                  expected: "Enjoy your meal",
                },
              ],
              hints: [
                "One of the two sentences depends on something, the other one doesn't",
                "The place where a line starts decides if it's inside the if. After Enter the editor keeps the spaces, so take them away yourself",
                'Compare booked with "yes". The first print goes 4 spaces in, and the second one at the left edge again. On a phone, use the arrow buttons under the code',
              ],
            },
            {
              kind: "write",
              title: "One further in",
              prompt:
                "You're inside the `if`. Print `Too heavy`. When the suitcase weighs more than 30, also print `Needs two people`. That takes an `if` inside the `if`, and its own line goes another 4 spaces in",
              lang: "py",
              before: "weight = 35\nlimit = 20\nif weight > limit:",
              after: 'print("Next, please")',
              solution:
                '    print("Too heavy")\n    if weight > 30:\n        print("Needs two people")',
              expected: "Too heavy\nNeeds two people\nNext, please",
              cases: [
                {
                  when: "the suitcase weighs 18",
                  before: "weight = 18\nlimit = 20\nif weight > limit:",
                  expected: "Next, please",
                },
                {
                  when: "it weighs 25",
                  before: "weight = 25\nlimit = 20\nif weight > limit:",
                  expected: "Too heavy\nNext, please",
                },
                {
                  when: "it weighs exactly 30",
                  before: "weight = 30\nlimit = 20\nif weight > limit:",
                  expected: "Too heavy\nNext, please",
                },
              ],
              hints: [
                "Every heavy suitcase hears the first text, and only some of them the second",
                "Your first print and your own if both start 4 spaces in. What's inside your if starts at 8",
                "Print Too heavy, below it if weight > 30 with a colon, and on the next line, 8 spaces in, print the other text",
              ],
            },
            {
              kind: "quiz",
              title: "No error, still wrong",
              question: "Every visitor should hear Bye. What does this print?",
              code: {
                lang: "python",
                src: 'stock = 3\nif stock == 0:\n    print("Sold out")\n    print("Bye")',
              },
              options: ["Bye", "Nothing", "It's an error"],
              answer: 1,
              why: "The spaces put Bye inside the if as well. Python can't know you meant something else, so there's no error, only a line that's missing",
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
              body: "A check gives `True` or `False`, and you can join two of them. `and` is one door with two locks: both have to open. `or` is a room with two doors: one is enough. `not` turns an answer around, and `!=` means not the same. JavaScript writes these as `&&`, `||`, `!` and `!==`.",
              code: {
                lang: "python",
                src: 'adult = 20 >= 18 # True\npaid = False\nprint(adult and paid) # False\nprint(adult or paid) # True\nprint(20 != 18) # True\nif adult and not paid:\n    print("Pay first") # Pay first',
              },
            },
            {
              kind: "write",
              title: "Free parking",
              prompt:
                "Members park for free, up to 120 minutes. Print `Free` for them, and `Please pay` for everyone else",
              lang: "py",
              before: "member = True\nminutes = 90\n",
              solution:
                'if member and minutes <= 120:\n    print("Free")\nelse:\n    print("Please pay")',
              expected: "Free",
              cases: [
                {
                  when: "a member stays 121 minutes",
                  before: "member = True\nminutes = 121\n",
                  expected: "Please pay",
                },
                {
                  when: "a member stays exactly 120 minutes",
                  before: "member = True\nminutes = 120\n",
                  expected: "Free",
                },
                {
                  when: "someone else stays 30 minutes",
                  before: "member = False\nminutes = 30\n",
                  expected: "Please pay",
                },
              ],
              hints: [
                "How many things have to be true before it's free?",
                "It's the door with two locks. One lock is a variable that already holds True or False",
                "Use if with member on one side of and, and minutes <= 120 on the other",
              ],
            },
            {
              kind: "write",
              title: "Is there a lesson",
              prompt:
                "There's a lesson when it isn't a holiday and the teacher isn't ill. Print `Lesson today` on those days, and nothing on all the others",
              lang: "py",
              before: "holiday = False\nteacher_ill = False\n",
              solution:
                'if not holiday and not teacher_ill:\n    print("Lesson today")',
              expected: "Lesson today",
              cases: [
                {
                  when: "it's a holiday and the teacher is fine",
                  before: "holiday = True\nteacher_ill = False\n",
                  expected: "",
                },
                {
                  when: "the teacher is ill",
                  before: "holiday = False\nteacher_ill = True\n",
                  expected: "",
                },
                {
                  when: "both are true",
                  before: "holiday = True\nteacher_ill = True\n",
                  expected: "",
                },
              ],
              hints: [
                "Say the rule out loud first. What has to be not true today?",
                "Both variables already hold True or False. One word turns an answer around, another one joins two checks",
                "Write an if with not in front of holiday, and, and not in front of teacher_ill",
              ],
            },
            {
              kind: "quiz",
              title: "Open on Monday",
              question:
                "The shop should be open on Monday. What does it print?",
              code: {
                lang: "python",
                src: 'day = "Monday"\nif day == "Saturday" or "Sunday":\n    print("Closed")\nelse:\n    print("Open")',
              },
              options: ["Open", "Closed", "It's an error"],
              answer: 1,
              why: 'Each side of or is a check of its own, and a text with something in it counts as true. It has to be day == "Saturday" or day == "Sunday"',
            },
          ],
        },
        {
          slug: "lists",
          title: "Lists",
          summary: "Keep many values in a row",
          blocks: [
            {
              kind: "read",
              title: "A shelf of values",
              body: "A list is a shelf with numbered slots, and the first slot is 0, not 1. Slot -1 is always the last one. `.append` puts a new value at the end, and `len` tells you how many there are. When Python prints a list, text usually gets single quotes.",
              code: {
                lang: "python",
                src: "fruits = [\"apple\", \"banana\"]\nprint(fruits[0]) # apple\nfruits.append(\"mango\")\nprint(len(fruits)) # 3\nprint(fruits[-1]) # mango\nprint(fruits)\n# ['apple', 'banana', 'mango']",
              },
            },
            {
              kind: "quiz",
              title: "Find the slot",
              question: "What does this print?",
              code: {
                lang: "python",
                src: 'days = ["Mon", "Tue", "Wed", "Thu"]\nprint(days[2])',
              },
              options: ["Tue", "Thu", "Wed"],
              answer: 2,
              why: "Slots start at 0, so slot 2 is the third one",
            },
            {
              kind: "write",
              title: "One more song",
              prompt:
                "Ana wants to hear Halo after everything else. Change `playlist` so it's in there",
              lang: "py",
              before: 'playlist = ["Fix You", "Yellow"]',
              after: "print(playlist)",
              solution: 'playlist.append("Halo")',
              expected: "['Fix You', 'Yellow', 'Halo']",
              cases: [
                {
                  when: "the playlist is empty",
                  before: "playlist = []",
                  expected: "['Halo']",
                },
              ],
              hints: [
                "A list can grow after you made it",
                "The reading step puts a mango at the end of the shelf. Same move here",
                "Write playlist, a dot, append, and the song as text between the parentheses. It changes the list itself, so there's no = on this line",
              ],
            },
            {
              kind: "write",
              title: "From where to where",
              prompt:
                "Print the first stop, the word to and the last stop, like the sign on the front of a bus. A route can have any number of stops",
              lang: "py",
              before: 'stops = ["Park", "Museum", "Station"]',
              solution: 'print(f"{stops[0]} to {stops[-1]}")',
              expected: "Park to Station",
              cases: [
                {
                  when: "there are 5 stops",
                  before: 'stops = ["Zoo", "Mall", "Port", "Lake", "Beach"]',
                  expected: "Zoo to Beach",
                },
                {
                  when: "there are 2 stops",
                  before: 'stops = ["School", "Pool"]',
                  expected: "School to Pool",
                },
              ],
              hints: [
                "You need two values from the list and one word between them",
                "The first slot always has the same number. And there's a number that means the last one, however long the list is",
                "Use an f-string with stops[0] in one blank and stops[-1] in the other",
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
              body: "A loop is a cashier scanning a cart: pick up the next item, do the same thing, repeat until the cart is empty. `for` hands you each item of a list in turn, under a name you pick. The lines with 4 spaces run for every item. The line after them runs once, at the end.",
              code: {
                lang: "python",
                src: 'for fruit in ["apple", "banana"]:\n    print(fruit)\nprint("That\'s all")\n\nfor n in [3, 8]:\n    if n > 5:\n        print(n) # 8',
              },
            },
            {
              kind: "write",
              title: "The waiting room",
              prompt:
                "Call every patient in, each on their own line, however many there are",
              lang: "py",
              before: 'patients = ["Ana", "Budi"]\n',
              solution:
                'for patient in patients:\n    print(f"{patient}, come in")',
              expected: "Ana, come in\nBudi, come in",
              cases: [
                {
                  when: "Citra, Dodi and Eka are waiting",
                  before: 'patients = ["Citra", "Dodi", "Eka"]\n',
                  expected: "Citra, come in\nDodi, come in\nEka, come in",
                },
              ],
              hints: [
                "You want the same line to run once per patient",
                "A for loop gives you one patient at a time, under a name you pick",
                "Loop over patients, end the line with a colon, and print the f-string 4 spaces in",
              ],
            },
            {
              kind: "write",
              title: "Keep a total",
              prompt:
                "Add up the steps of every day, so `total` is right when it prints",
              lang: "py",
              before: "steps = [4000, 6500, 3000]\ntotal = 0\n",
              after: "\nprint(total)",
              solution: "for day in steps:\n    total = total + day",
              expected: "13500",
              cases: [
                {
                  when: "there are two days, 800 and 200",
                  before: "steps = [800, 200]\ntotal = 0\n",
                  expected: "1000",
                },
                {
                  when: "nobody walked yet",
                  before: "steps = []\ntotal = 0\n",
                  expected: "0",
                },
              ],
              hints: [
                "total starts at 0 and should grow with every day",
                "Visit each day with a loop, and change total inside the loop",
                "Inside the loop, put total plus this day back into total",
              ],
            },
            {
              kind: "sort",
              title: "Where does the line go",
              question:
                "A program goes over a cart and prints a receipt. Where does each job belong?",
              groups: ["Before the loop", "Inside it", "After the loop"],
              items: [
                {
                  text: "Set the total to 0",
                  group: 0,
                  why: "It happens once, and the total needs a start value. Done for every item, it would keep going back to 0",
                },
                {
                  text: "Add the price of a product to the total",
                  group: 1,
                  why: "It has to happen again for each product",
                },
                {
                  text: "Print what the customer has to pay",
                  group: 2,
                  why: "It's printed once, and only right when every price is in",
                },
                {
                  text: "Print the name of a product with its price",
                  group: 1,
                  why: "It's printing, but every product gets a line of its own",
                },
                {
                  text: "Take 10 off when the cart costs more than 100",
                  group: 2,
                  why: "It's about the whole cart, so it needs the full total, and it may only happen once",
                },
                {
                  text: "Skip a product that costs nothing",
                  group: 1,
                  why: "It's a decision about one product, so it's made again for each of them",
                },
              ],
              hint: "Ask this about each job: does it happen once or for every product, and does it need the full total?",
            },
            {
              kind: "write",
              title: "Count some of them",
              prompt:
                "Count the days with more than 5000 steps, so `busy` is right when it prints",
              lang: "py",
              before: "steps = [4000, 6500, 5000, 8200]\nbusy = 0\n",
              after: "\nprint(busy)",
              solution:
                "for day in steps:\n    if day > 5000:\n        busy = busy + 1",
              expected: "2",
              cases: [
                {
                  when: "every day is busy",
                  before: "steps = [7000, 9000, 6000]\nbusy = 0\n",
                  expected: "3",
                },
                {
                  when: "no day is",
                  before: "steps = [100, 5000]\nbusy = 0\n",
                  expected: "0",
                },
              ],
              hints: [
                "You're counting days, not adding up steps. When should the count grow?",
                "Put a decision inside the loop, like the second loop in the reading step. What's inside the if goes 8 spaces in, because it's inside both",
                "Loop over steps. If the day you hold is over 5000, busy goes up by 1",
              ],
            },
            {
              kind: "trace",
              title: "A total that prints every round",
              prompt:
                "The `print` is inside the loop here. Run the code line by line and fill in the values",
              code: {
                lang: "python",
                src: "total = 0\nfor n in [4, 1, 3]:\n    total = total + n\n    print(total)\nprint(n)",
              },
              watch: ["n", "total"],
              asks: [
                {
                  line: 3,
                  round: 1,
                  value: "total",
                  why: "The right side runs first: the old `total`, which is 0, plus `n`",
                },
                {
                  line: 4,
                  round: 2,
                  value: "prints",
                  why: "This line has the same indent as the one above, so it runs every round. It prints what `total` is at that moment",
                },
                {
                  line: 3,
                  round: 3,
                  value: "total",
                  why: "`total` keeps its value between rounds. This line adds the `n` of the third round",
                },
                {
                  line: 5,
                  value: "prints",
                  why: "The loop is over, but `n` still exists. It has the value of the last round",
                },
              ],
            },
          ],
        },
        {
          slug: "range",
          title: "Count with range",
          summary: "Repeat something a number of times",
          blocks: [
            {
              kind: "read",
              title: "It stops right before",
              body: "Sometimes there's no list, only a number of times. `range(3)` hands out 0, 1 and 2: three numbers, starting at 0. Give it two numbers and it starts at the first one. Either way it stops right before the number at the end, like a shop that's open until 5 and closed at 5.",
              code: {
                lang: "python",
                src: "for n in range(3):\n    print(n) # 0, then 1, then 2\n\nfor n in range(1, 4):\n    print(n) # 1, then 2, then 3",
              },
            },
            {
              kind: "quiz",
              title: "Where it ends",
              question: "Which numbers does this print?",
              code: {
                lang: "python",
                src: "for n in range(4):\n    print(n)",
              },
              options: ["1 up to 4", "0 up to 4", "0 up to 3"],
              answer: 2,
              why: "It starts at 0 and stops right before 4. That's still four numbers",
            },
            {
              kind: "write",
              title: "Seats in the hall",
              prompt:
                "Print a sign for every row, from `Row 1` up to the last one. The variable `rows` says how many there are",
              lang: "py",
              before: "rows = 3\n",
              solution: 'for n in range(1, rows + 1):\n    print(f"Row {n}")',
              expected: "Row 1\nRow 2\nRow 3",
              cases: [
                {
                  when: "the hall has 5 rows",
                  before: "rows = 5\n",
                  expected: "Row 1\nRow 2\nRow 3\nRow 4\nRow 5",
                },
                {
                  when: "there's 1 row",
                  before: "rows = 1\n",
                  expected: "Row 1",
                },
              ],
              hints: [
                "People count rows from 1. Where does range start when you give it one number?",
                "Give it two numbers. It stops right before the second one, so the last row needs a little more",
                "Loop over range(1, rows + 1) and print Row and the number in an f-string",
              ],
            },
            {
              kind: "write",
              title: "Save every month",
              prompt:
                "You put away 50 every month. For each month, print how much you have by then",
              lang: "py",
              before: "months = 3\nsaved = 0\n",
              solution:
                "for month in range(months):\n    saved = saved + 50\n    print(saved)",
              expected: "50\n100\n150",
              cases: [
                {
                  when: "you save for 5 months",
                  before: "months = 5\nsaved = 0\n",
                  expected: "50\n100\n150\n200\n250",
                },
                {
                  when: "you had 20 already and save for 2 months",
                  before: "months = 2\nsaved = 20\n",
                  expected: "70\n120",
                },
              ],
              hints: [
                "The same two things happen every month",
                "You only need range to repeat, so the number it hands out doesn't matter. One number between the parentheses is enough",
                "Loop over range(months). Inside, add 50 to saved and print it on the next line",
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
              body: "A function is a recipe: write the steps once, then cook it with different ingredients. `def` starts one, and the ingredients between the parentheses are its parameters. `return` hands back the dish and ends the recipe right there. A function without a `return` hands back `None`, Python's word for nothing.",
              code: {
                lang: "python",
                src: "def add(a, b):\n    return a + b\n\nprint(add(2, 3)) # 5\ntotal = add(10, 1)\nprint(total) # 11",
              },
            },
            {
              kind: "write",
              title: "Hand it back",
              prompt:
                "Write the inside of `to_minutes`, so it gives back how many minutes a trip takes in total",
              lang: "py",
              before: "def to_minutes(hours, minutes):",
              after: "\nprint(to_minutes(2, 15))",
              solution: "    return hours * 60 + minutes",
              expected: "135",
              cases: [
                {
                  when: "the trip takes 0 hours and 40 minutes",
                  after: "\nprint(to_minutes(0, 40))",
                  expected: "40",
                },
              ],
              hints: [
                "Printing shows a value. A recipe has to hand it back to whoever called it",
                "An hour is 60 minutes. Your ingredients are already named at the top",
                "Start with the word that hands a value back, then hours times 60 plus minutes",
              ],
            },
            {
              kind: "write",
              title: "A recipe that decides",
              prompt:
                "Children under 12 and people of 65 or older pay 20. Everyone else pays 50. Write the inside of `ticket`, so it gives back the price",
              lang: "py",
              before: "def ticket(age):",
              after: "\nprint(ticket(8))\nprint(ticket(30))\nprint(ticket(65))",
              solution:
                "    if age < 12 or age >= 65:\n        return 20\n    return 50",
              expected: "20\n50\n20",
              cases: [
                {
                  when: "someone is exactly 12",
                  after: "\nprint(ticket(12))",
                  expected: "50",
                },
                {
                  when: "someone is 64",
                  after: "\nprint(ticket(64))",
                  expected: "50",
                },
                {
                  when: "someone is 11 and someone else is 80",
                  after: "\nprint(ticket(11))\nprint(ticket(80))",
                  expected: "20\n20",
                },
              ],
              hints: [
                "Two groups get the low price. One of the two reasons is enough",
                "A function can have more than one return. It stops at the first one it reaches, so the last line only runs for the others",
                "if age < 12 or age >= 65 returns 20, one step further in. Below it, in line with the if, return 50",
              ],
            },
            {
              kind: "write",
              title: "The whole recipe",
              prompt:
                "The last line calls a function that isn't there yet. Write all of it, so any name gets this greeting back",
              lang: "py",
              after: '\nprint(greet("Budi"))',
              solution: 'def greet(name):\n    return f"Good morning, {name}"',
              expected: "Good morning, Budi",
              cases: [
                {
                  when: "it's called with Citra",
                  after: '\nprint(greet("Citra"))',
                  expected: "Good morning, Citra",
                },
              ],
              hints: [
                "A function needs a first line with its name and its ingredients",
                "The last line gives it one ingredient. Pick a name for that, and use it in the text you hand back",
                "Start with def greet(name) and a colon. On the next line, 4 spaces in, return an f-string with the name in a blank",
              ],
            },
            {
              kind: "quiz",
              title: "Nothing handed back",
              question: "What does this print?",
              code: {
                lang: "python",
                src: "def add(a, b):\n    print(a + b)\n\nresult = add(2, 3)\nprint(result)",
              },
              options: ["5, then 5", "5, then None", "Only 5"],
              answer: 1,
              why: "The function shows 5 but never returns anything, so result holds None",
            },
          ],
        },
        {
          slug: "dictionaries",
          title: "Dictionaries",
          summary: "Look a value up by its name",
          blocks: [
            {
              kind: "read",
              title: "A card with labels",
              body: "In a list you have to remember what slot 1 is for. A dictionary is like one contact card in your phone: every line has a label and a value. The label is the key. Put a key in square brackets to read its value. With an equals sign after it, you change that line, or add a new one.",
              code: {
                lang: "python",
                src: 'user = {"name": "Ana", "age": 30}\nprint(user["name"]) # Ana\nuser["age"] = 31\nuser["city"] = "Solo"\nprint(user)\n# {\'name\': \'Ana\', \'age\': 31, \'city\': \'Solo\'}',
              },
            },
            {
              kind: "write",
              title: "On which shelf",
              prompt:
                "The library wants to know where every book stands. Add a line to this one: the key is `shelf` and the value is 12",
              lang: "py",
              before: 'book = {"title": "Emma", "copies": 5}',
              after: "print(book)",
              solution: 'book["shelf"] = 12',
              expected: "{'title': 'Emma', 'copies': 5, 'shelf': 12}",
              cases: [
                {
                  when: "it's another book",
                  before: 'book = {"title": "Dune", "copies": 1}',
                  expected: "{'title': 'Dune', 'copies': 1, 'shelf': 12}",
                },
              ],
              hints: [
                "It stays the same card, and it gets one more line",
                "The reading step gives Ana a city that wasn't there before",
                'Write book["shelf"], an equals sign and the number. The key is text, so it needs its quotes',
              ],
            },
            {
              kind: "write",
              title: "The weather report",
              prompt:
                "Print the report for whatever city comes in, in the same words as the one below",
              lang: "py",
              before: 'report = {"city": "Malang", "temp": 19}',
              solution:
                'city = report["city"]\ntemp = report["temp"]\nprint(f"{city} is {temp} degrees")',
              expected: "Malang is 19 degrees",
              cases: [
                {
                  when: "it's 33 degrees in Medan",
                  before: 'report = {"city": "Medan", "temp": 33}',
                  expected: "Medan is 33 degrees",
                },
              ],
              hints: [
                "Two words in the sentence change with the report. Both have a key",
                "Read each value with its key in square brackets. It's easier to read when you put them in variables first",
                "Make city and temp from the report, then use both names in an f-string",
              ],
            },
            {
              kind: "sort",
              title: "List or dictionary",
              question: "How would you keep each of these?",
              groups: ["List", "Dictionary"],
              items: [
                {
                  text: "What every product in the shop costs, to look up at the till",
                  group: 1,
                  why: "At the till you know the product and want its price, so you look it up by name",
                },
                {
                  text: "The people waiting at the dentist, first come first served",
                  group: 0,
                  why: "All that matters is the order, and new people join at the end",
                },
                {
                  text: "One person's name, birthday and phone number",
                  group: 1,
                  why: "Three different facts about one thing. Each needs a name, or you'd have to remember which slot is which",
                },
                {
                  text: "The temperature at noon, for thirty days in a row",
                  group: 0,
                  why: "It's thirty times the same kind of value, in order. The slot already tells you the day",
                },
                {
                  text: "How many points each player has so far",
                  group: 1,
                  why: "When someone scores, you need that player's number at once, by their name",
                },
              ],
              hint: "How would you find one value again: by its place in the row, or by a name?",
            },
            {
              kind: "quiz",
              title: "A key that isn't there",
              question: "Ana has no email in here. What happens?",
              code: {
                lang: "python",
                src: 'user = {"name": "Ana", "age": 30}\nprint(user["email"])',
              },
              options: ["It prints None", "It prints nothing", "It's an error"],
              answer: 2,
              why: "Python stops with a KeyError, so a typo in a key shows up right away. JavaScript would quietly give you undefined",
            },
            {
              kind: "write",
              title: "Thirsty plants",
              prompt:
                "`days` says how long ago a plant got water. Print the name of every plant that has waited more than 3 days, each on its own line",
              lang: "py",
              before:
                'plants = [\n    {"name": "Fern", "days": 5},\n    {"name": "Cactus", "days": 2},\n    {"name": "Rose", "days": 4},\n]\n',
              solution:
                'for plant in plants:\n    if plant["days"] > 3:\n        print(plant["name"])',
              expected: "Fern\nRose",
              cases: [
                {
                  when: "only the lily is thirsty",
                  before:
                    'plants = [\n    {"name": "Lily", "days": 9},\n    {"name": "Basil", "days": 3},\n]\n',
                  expected: "Lily",
                },
                {
                  when: "all plants got water today",
                  before: 'plants = [{"name": "Fern", "days": 0}]\n',
                  expected: "",
                },
              ],
              hints: [
                "It's a list of dictionaries. You've visited every item of a list before",
                "The loop hands you one whole plant at a time. One key decides, another one gets printed",
                'Loop over plants. If plant["days"] is over 3, print plant["name"]',
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Rina's laundry",
          summary: "Price the orders, find who still has to pay, print the day",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A notebook full of orders",
              body: "Rina runs a laundry and writes every order in a notebook: a name, the weight in kilos, and if it's an express order. Working out the prices takes her all evening. She wants a small program that prices every order, says who can come and pay, and prints the day.",
            },
            {
              kind: "write",
              title: "What one order costs",
              prompt:
                "A kilo costs 3. An order under 2 kilos is charged as 2, and express adds 5 to any order. `express` is `True` or `False`. Write the inside of `price`, so it gives back what the order costs",
              lang: "py",
              before: "def price(kilos, express):",
              after: "\nprint(price(4, False))\nprint(price(1, True))",
              solution:
                "    if kilos < 2:\n        kilos = 2\n    cost = kilos * 3\n    if express:\n        cost = cost + 5\n    return cost",
              expected: "12\n11",
              cases: [
                {
                  when: "it's 2 kilos without express",
                  after: "\nprint(price(2, False))",
                  expected: "6",
                },
                {
                  when: "it's 1 kilo without express",
                  after: "\nprint(price(1, False))",
                  expected: "6",
                },
                {
                  when: "it's 1.5 kilos without express",
                  after: "\nprint(price(1.5, False))",
                  expected: "6",
                },
                {
                  when: "it's 6 kilos with express",
                  after: "\nprint(price(6, True))",
                  expected: "23",
                },
              ],
              hints: [
                "Two small decisions, and one number at the end",
                "First make sure kilos is at least 2. Then work out the cost, and add to it when it's express",
                "An if can set kilos to 2. Keep kilos times 3 in a variable, add 5 to it inside if express, and return it after that",
              ],
            },
            {
              kind: "write",
              title: "Who can come and pay",
              prompt:
                "Go over the orders and put the name of everyone in `waiting` whose laundry is ready and who hasn't paid yet",
              lang: "py",
              before:
                'orders = [\n    {"name": "Ana", "ready": True, "paid": False},\n    {"name": "Budi", "ready": False, "paid": False},\n    {"name": "Citra", "ready": True, "paid": True},\n    {"name": "Dodi", "ready": True, "paid": False},\n]\nwaiting = []\n',
              after: "\nprint(len(waiting), waiting)",
              solution:
                'for order in orders:\n    if order["ready"] and not order["paid"]:\n        waiting.append(order["name"])',
              expected: "2 ['Ana', 'Dodi']",
              cases: [
                {
                  when: "nothing is ready yet",
                  before:
                    'orders = [\n    {"name": "Eka", "ready": False, "paid": False},\n    {"name": "Fani", "ready": False, "paid": True},\n]\nwaiting = []\n',
                  expected: "0 []",
                },
                {
                  when: "only Gita is ready, and she hasn't paid",
                  before:
                    'orders = [{"name": "Gita", "ready": True, "paid": False}]\nwaiting = []\n',
                  expected: "1 ['Gita']",
                },
              ],
              hints: [
                "Visit every order. Two things about it decide if the name goes on the list",
                "ready has to be true and paid has to be false. There's a word that turns False into True",
                'In the loop: if order["ready"] and not order["paid"], append order["name"] to waiting',
              ],
            },
            {
              kind: "write",
              title: "Print the day",
              prompt:
                "Print a numbered line for every order, with the name and what it costs. Then print what the whole day brought in",
              lang: "py",
              fold: PRICE,
              before:
                PRICE +
                '\n\norders = [\n    {"name": "Ana", "kilos": 4, "express": False},\n    {"name": "Budi", "kilos": 1, "express": True},\n]\n',
              solution:
                'number = 0\ntotal = 0\nfor order in orders:\n    number = number + 1\n    name = order["name"]\n    cost = price(order["kilos"], order["express"])\n    total = total + cost\n    print(f"{number}. {name}: {cost}")\nprint(f"Total: {total}")',
              expected: "1. Ana: 12\n2. Budi: 11\nTotal: 23",
              cases: [
                {
                  when: "there are three orders",
                  before:
                    PRICE +
                    '\n\norders = [\n    {"name": "Citra", "kilos": 2, "express": False},\n    {"name": "Dodi", "kilos": 5, "express": True},\n    {"name": "Eka", "kilos": 3, "express": False},\n]\n',
                  expected: "1. Citra: 6\n2. Dodi: 20\n3. Eka: 9\nTotal: 35",
                },
                {
                  when: "nobody came",
                  before: PRICE + "\n\norders = []\n",
                  expected: "Total: 0",
                },
              ],
              hints: [
                "One kind of line repeats and one prints once. Where does each go?",
                "You need two numbers that grow: one counts the orders, one adds up the costs. price is ready to use, and it wants the kilos and the express of the order you hold",
                'Start number and total at 0. In the loop, add 1 to number, keep price(order["kilos"], order["express"]) in a variable, add it to total and print the line. Print the total after the loop',
              ],
            },
            {
              kind: "essay",
              title: "Only the first order",
              question:
                "Rina's nephew wrote this function for the total of the day. Every evening it gives back the price of the first order only. Explain to him what goes wrong and what he has to change",
              code: {
                lang: "python",
                src: 'def day_total(orders):\n    total = 0\n    for order in orders:\n        total = total + order["cost"]\n        return total',
              },
              points: [
                "A return ends the function at once, so nothing after it runs anymore",
                "His return is inside the loop because of the spaces in front of it, so it already happens in the first round, after one order",
                "He has to move the return to the left, in line with the for, so it only runs once, after the loop is done",
              ],
              sample:
                "Your return has the same spaces in front of it as the line that adds up, so Python sees it as part of the loop. In the first round it adds one order, and then return ends the whole function right away. The other orders never get a turn. Take the spaces away until return lines up with for. Then it's outside the loop, and it runs once, after every order is in the total.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
