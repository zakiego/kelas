import { defineLevel } from "../types"

// Every output comes from running the code in Python 3.14 with NumPy 2.4, so run it
// again when you change a number.

const csv = (name: string, ...lines: string[]) => ({
  name,
  src: `${lines.join("\n")}\n`,
})

const TANK = `class Tank:
    def __init__(self, size):
        self.size = size
        self.liters = 0`

// What the learner wrote in the steps of the checkpoint.
const READ = `import csv
from datetime import date

def read(row):
    cups = int(row["cups"])
    if cups < 1:
        raise ValueError("no cups")
    month = date.fromisoformat(row["date"]).month
    return month, row["drink"], float(row["price"]) * cups`

const SALES = csv(
  "sales.csv",
  "date,drink,price,cups",
  "2026-01-05,tea,2,10",
  "2026-01-19,latte,4,5",
  "2026-02-02,tea,,8",
  "2026-02-11,latte,4,12",
  "2026-02-30,cocoa,3,6",
  "2026-03-08,cocoa,3,20",
  "2026-03-21,tea,2,two"
)
const RENAMED = csv(
  "renamed.csv",
  "date,drink,cost,cups",
  "2026-01-05,tea,2,10"
)
const LOADS =
  '\nrows, skipped = load("sales.csv")\nprint(len(rows), skipped)\nprint(rows[0])\n\ntry:\n    load("renamed.csv")\nexcept KeyError as error:\n    print("stopped at", error)'

const ROWS = (rows: string) =>
  `import numpy as np\n\nDRINKS = ["tea", "latte", "cocoa"]\nrows = [\n${rows}\n]\n\ntable = np.zeros((3, 3))\n`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "read a CSV file that has mistakes in it, and calculate with whole tables of numbers in NumPy",
  needs: "Python Basic",
  lessons: [
    {
      slug: "list-in-one-line",
      title: "List comprehensions",
      summary: "Make a new list out of an old one, in one line",
      blocks: [
        {
          kind: "read",
          title: "A list comprehension makes a list in one line",
          body: "Often you make a new list out of an old one. You start with an empty list, loop over the old one, and append a new value in every round. Python has a shorter way to write that, called a list comprehension.\n\nYou write it between square brackets. `price * 2` comes first: that's the value that goes into the new list. After it comes the loop, `for price in prices`. So 3, 8 and 5 become 6, 16 and 10. The old list doesn't change.\n\nWith an `if` at the end, only some of the items go into the new list. `cheap` keeps the prices for which `p < 6` is true, so 8 is left out.",
          code: {
            lang: "python",
            src: "prices = [3, 8, 5]\n\n# the long way\ndoubled = []\nfor price in prices:\n    doubled.append(price * 2)\n\n# the same in one line\ndoubled = [price * 2 for price in prices]\nprint(doubled) # [6, 16, 10]\n\ncheap = [p for p in prices if p < 6]\nprint(cheap) # [3, 5]",
          },
        },
        {
          kind: "write",
          title: "Make a badge for every guest",
          prompt:
            "Every guest gets a badge with a greeting on it, like `Hi Ana`. Make the list `badges` from the names in `guests`, in the same order. Use a list comprehension",
          lang: "py",
          before: 'guests = ["Ana", "Budi", "Citra"]\n',
          after: "\nprint(badges)",
          solution: 'badges = [f"Hi {name}" for name in guests]',
          expected: "['Hi Ana', 'Hi Budi', 'Hi Citra']",
          needs: {
            match: /\[(?:[^[\]]|\[[^[\]]*\])*\bfor\b/,
            say: "The list is right. Now write it in one line, with the loop inside the square brackets",
          },
          cases: [
            {
              when: "only Dodi comes",
              before: 'guests = ["Dodi"]\n',
              expected: "['Hi Dodi']",
            },
          ],
          hints: [
            "For each name in the old list, one text goes into the new list",
            "Between the square brackets, you first write the value that goes into the new list, and then the loop",
            "Give badges a pair of square brackets. Inside go an f-string with Hi and the name, and then for name in guests",
          ],
        },
        {
          kind: "quiz",
          title: "A comparison at the start",
          question:
            "Here the comparison is written before the `for`. What does this code print?",
          code: {
            lang: "python",
            src: "ages = [4, 19, 2]\nprint([age > 3 for age in ages])",
          },
          options: ["[4, 19]", "[True, True, False]", "[False, False, True]"],
          answer: 1,
          why: "What you write before the `for` goes into the new list. Here that's the result of `age > 3`, so you get `True` for 4, `True` for 19 and `False` for 2. To keep the ages themselves, write `[age for age in ages if age > 3]`",
        },
        {
          kind: "write",
          title: "Keep the long runs, in meters",
          prompt:
            "`runs` holds the distance of each run in kilometers. Make the list `far` with only the runs of more than 5 kilometers, and turn those into meters. Write it as one list comprehension",
          lang: "py",
          before: "runs = [3, 8, 5, 12]\n",
          after: "\nprint(far)",
          solution: "far = [run * 1000 for run in runs if run > 5]",
          expected: "[8000, 12000]",
          cases: [
            {
              when: "no run is longer than 5 kilometers",
              before: "runs = [2, 5]\n",
              expected: "[]",
            },
            {
              when: "the first run is the longest",
              before: "runs = [21, 4, 6]\n",
              expected: "[21000, 6000]",
            },
          ],
          hints: [
            "Two things have to happen: some runs are left out, and the others become meters",
            "The value for the new list goes before the for, and the condition after an if at the end. In that condition, run is still in kilometers",
            "Between the square brackets go run * 1000, then for run in runs, and then if with run > 5",
          ],
        },
        {
          kind: "sort",
          title: "Choose a comprehension or a loop",
          question: "Which way of writing fits each of these jobs?",
          groups: ["Comprehension", "Normal loop"],
          items: [
            {
              text: "Print a greeting for every guest",
              group: 1,
              why: "You only want something to appear on the screen. No new list is needed, and you'd get one filled with None",
            },
            {
              text: "Get the email address of every user, out of a list of dictionaries",
              group: 0,
              why: "Every user gives one value, and together those values are the new list you want",
            },
            {
              text: "Try passwords one by one, and stop at the first one that works",
              group: 1,
              why: "You have to stop halfway. The one-line form always goes through the whole list",
            },
            {
              text: "Keep only the names that are longer than five letters",
              group: 0,
              why: "You want a new list with some of the old values, and one condition decides which ones",
            },
            {
              text: "Work out an account balance after each of a hundred payments",
              group: 1,
              why: "Every new balance depends on the one before it, so each round needs the result of the last one",
            },
          ],
          hint: "Do you want a new list, where every value comes from one item, without looking at the other items?",
        },
      ],
    },
    {
      slug: "two-at-once",
      title: "Tuples and pairs of values",
      summary:
        "Give two values a name at the same time, and return two from a function",
      blocks: [
        {
          kind: "read",
          title: "Unpacking gives each value in a tuple a name",
          body: "A tuple is a few values that belong together, with commas between them, like `(3, 7)`. It looks like a list, but you can't change it after you made it.\n\n`row, seat = spot` gives each value in the tuple its own name: `row` is 3 and `seat` is 7. This is called unpacking, and you need as many names as there are values.\n\nA `for` loop can unpack too. `stock.items()` gives the key and the value of each line in a dictionary, so every round has a `name` and a `left`. `zip(names, ages)` goes through two lists together: first the two first values, then the two second ones. So Ana comes with 31, and Budi with 28.",
          code: {
            lang: "python",
            src: 'spot = (3, 7)\nrow, seat = spot\nprint(seat) # 7\n\nstock = {"tea": 4, "milk": 0}\nfor name, left in stock.items():\n    print(name, left) # tea 4, then milk 0\n\nnames = ["Ana", "Budi"]\nages = [31, 28]\nfor name, age in zip(names, ages):\n    print(name, age) # Ana 31, then Budi 28',
          },
        },
        {
          kind: "write",
          title: "Find the products that are running out",
          prompt:
            "`stock` holds how many are left of each product. Print the name of every product with fewer than 3 left, each on its own line. Exactly 3 is still enough",
          lang: "py",
          before: 'stock = {"tea": 4, "milk": 0, "sugar": 2}\n',
          solution:
            "for name, left in stock.items():\n    if left < 3:\n        print(name)",
          expected: "milk\nsugar",
          cases: [
            {
              when: "there are exactly 3 left of everything",
              before: 'stock = {"tea": 3, "cocoa": 3}\n',
              expected: "",
            },
            {
              when: "only the cups are running out",
              before: 'stock = {"cups": 1, "lids": 40}\n',
              expected: "cups",
            },
          ],
          hints: [
            "You need the number for the condition, and the name to print",
            "In the reading step, .items() gives a loop the key and the value at the same time. The for has a name for each of them",
            "Loop with for name, left in stock.items(). When left is less than 3, print name",
          ],
        },
        {
          kind: "write",
          title: "Compare guesses with real prices",
          prompt:
            "The first guess belongs to the first real price, the second guess to the second price, and so on. Make the list `misses` with the difference for each pair: the guess minus the real price",
          lang: "py",
          before: "guesses = [200, 400, 600]\nreal = [220, 380, 620]\n",
          after: "\nprint(misses)",
          solution: "misses = [g - r for g, r in zip(guesses, real)]",
          expected: "[-20, 20, -20]",
          cases: [
            {
              when: "one guess is exactly right",
              before: "guesses = [50, 90]\nreal = [50, 70]\n",
              expected: "[0, 20]",
            },
          ],
          hints: [
            "You need the first guess with the first price, then the second guess with the second price",
            "zip gives you those pairs. You can unpack each pair into two names, also in a list comprehension",
            "Between square brackets go g - r, and then for g, r in zip with the two lists",
          ],
        },
        {
          kind: "quiz",
          title: "Use zip on lists of different lengths",
          question:
            "`names` has three values and `ages` has only two. How many rounds does the loop make?",
          code: {
            lang: "python",
            src: 'names = ["Ana", "Budi", "Citra"]\nages = [31, 28]\nfor name, age in zip(names, ages):\n    print(name, age)',
          },
          options: [
            "Never, it's an error",
            "Three times, with None for Citra's age",
            "Two times, and Citra is left out",
          ],
          answer: 2,
          why: "`zip` stops when the shortest list is finished. After two rounds there are no more ages, so Citra never comes up, and you don't get a warning. When both lists should be equally long, write `zip(names, ages, strict=True)`. Then a different length is an error",
        },
        {
          kind: "write",
          title: "Return the lowest and highest price",
          prompt:
            "`min` gives the smallest value of a list, and `max` the biggest. Write the inside of `ends`. It gets a list of prices and gives back the lowest and the highest one, in that order",
          lang: "py",
          before: "def ends(prices):",
          after:
            '\nlow, high = ends([12, 5, 30])\nprint(f"from {low} to {high}")',
          solution: "    return min(prices), max(prices)",
          expected: "from 5 to 30",
          cases: [
            {
              when: "there's only one price",
              after: '\nlow, high = ends([8])\nprint(f"from {low} to {high}")',
              expected: "from 8 to 8",
            },
          ],
          hints: [
            "The line that calls ends unpacks the result into two names. How many values does it need?",
            "A function ends at its first return, so both values have to come after the same one",
            "Write return, then the smallest price, a comma, and the biggest price",
          ],
        },
      ],
    },
    {
      slug: "named-arguments",
      title: "Keyword arguments and defaults",
      summary:
        "Name the values in a function call, and leave out the ones that stay the same",
      blocks: [
        {
          kind: "read",
          title: "Give a value the name of its parameter",
          body: 'The values you give to a function are called arguments. In `book("Ana", 2, True)` you can\'t see what `True` is for. You can write the name of the parameter with it, `window=True`, and that\'s called a keyword argument. Those come after the values without a name, and their order doesn\'t matter.\n\nIn the `def` line, a parameter can get a default, a value that\'s used when the call leaves it out. Below, `people` is 2 and `window` is `False`, unless you say something else. So `book("Ana")` prints `Ana 2 False`.\n\n`book("Citra", window=True)` only changes the window. Machine learning tools often have dozens of settings, and there you write only the ones you want to change.',
          code: {
            lang: "python",
            src: 'def book(name, people=2, window=False):\n    print(name, people, window)\n\nbook("Ana") # Ana 2 False\nbook("Budi", 4) # Budi 4 False\nbook("Citra", window=True) # Citra 2 True',
          },
        },
        {
          kind: "write",
          title: "Set defaults for a coffee order",
          prompt:
            "Write the first line of the function `coffee`. Its parameters are `size`, `shots` and `sugar`. Most people want 1 shot and no sugar, so that's what they get when they don't mention it. The size has to be given every time",
          lang: "py",
          after:
            '    print(f"{size}, shots: {shots}, sugar: {sugar}")\n\ncoffee("small")\ncoffee("big", shots=2)\ncoffee("big", sugar=True)',
          solution: "def coffee(size, shots=1, sugar=False):",
          expected:
            "small, shots: 1, sugar: False\nbig, shots: 2, sugar: False\nbig, shots: 1, sugar: True",
          cases: [
            {
              when: "someone names all three in another order",
              after:
                '    print(f"{size}, shots: {shots}, sugar: {sugar}")\n\ncoffee(sugar=True, size="big", shots=3)',
              expected: "big, shots: 3, sugar: True",
            },
          ],
          hints: [
            "Look at the three calls. Which of the parameters gets a value in all of them?",
            "You write a default in the def line, with an equals sign right after the name of the parameter",
            "Start with def coffee(size, and after that give shots the default 1 and sugar the default False. The line ends with a colon",
          ],
        },
        {
          kind: "write",
          title: "Change only one setting in a call",
          prompt:
            "Call `send` with the text `Server is down`, and mark it as urgent. Leave the other settings on their default, and write the call so a reader can see what you turned on",
          lang: "py",
          before:
            'def send(text, to="team", copy=False, urgent=False):\n    print(text, "/", to, "/", copy, "/", urgent)\n',
          solution: 'send("Server is down", urgent=True)',
          expected: "Server is down / team / False / True",
          needs: {
            match: /urgent\s*=\s*True/,
            say: "It works, but a reader can't see what True is for. Write the name of the setting with it, and leave out the settings that don't change",
          },
          hints: [
            "Look at the def line. Which parameters already have the default you want?",
            "Without a name, your second value would end up in the parameter to. So how do you say which one you mean?",
            "Call send with the text, then a comma, and then urgent with the value True",
          ],
        },
        {
          kind: "quiz",
          title: "Find the call that gives an error",
          question: "Which of these calls is an error?",
          code: {
            lang: "python",
            src: "def trip(city, days=3, hotel=False):\n    print(city, days, hotel)",
          },
          options: [
            'trip("Solo", hotel=True)',
            'trip(days=2, city="Solo")',
            'trip(days=5, "Solo")',
          ],
          answer: 2,
          why: "Python puts values without a name into the parameters from left to right, so they have to come first. In `trip(days=5, \"Solo\")` one comes after a value with a name, and Python doesn't allow that. In the second call every value has a name, so there the order doesn't matter",
        },
        {
          kind: "quiz",
          title: "Read a line of machine learning code",
          question:
            "This line makes a machine learning model. The tool has more than ten settings, and only two of them are written here. What does that tell you?",
          code: {
            lang: "python",
            src: "model = DecisionTreeClassifier(max_depth=3, random_state=0)",
          },
          options: [
            "Most settings are missing, so it can't run yet",
            "All the other settings keep their default",
            "max_depth has to come first, because it's the most important one",
          ],
          answer: 1,
          why: "Every setting of this tool has a default, so the line shows only what someone chose on purpose. The program runs fine without the others. And because both values have a name, it doesn't matter which one comes first",
        },
      ],
    },
    {
      slug: "two-tags",
      title: "Two variables for one list",
      summary: "Find out why a list can change when you didn't touch it",
      blocks: [
        {
          kind: "read",
          title: "b = a doesn't copy a list",
          body: "A variable is a name for a value. When you write `b = a`, Python doesn't copy the list. It gives the same list a second name. So when you append 3 through `b`, you see it through `a` too, because there's only one list.\n\nIf you want a second list, write `a.copy()`. It makes a new list with the same items. Below, `c` gets the 4, and `a` stays as it is.\n\nIn the drawing, the nest is the list, the eggs are its items, and the tags are the variables.\n\nWith numbers and text you don't notice this, because they can't be changed. You can only give the variable another value.",
          figure: "two-tags",
          code: {
            lang: "python",
            src: "a = [1, 2]\nb = a\nb.append(3)\nprint(a) # [1, 2, 3]\n\nc = a.copy()\nc.append(4)\nprint(a) # [1, 2, 3]",
          },
        },
        {
          kind: "write",
          title: "Make a new menu from an old one",
          prompt:
            "Tomorrow's menu is the same as today's, with `soup` added at the end. Make the list `tomorrow`. The list `today` has to stay as it is",
          lang: "py",
          before: 'today = ["rice", "fish"]\n',
          after: "\nprint(today)\nprint(tomorrow)",
          solution: 'tomorrow = today.copy()\ntomorrow.append("soup")',
          expected: "['rice', 'fish']\n['rice', 'fish', 'soup']",
          cases: [
            {
              when: "there are only noodles today",
              before: 'today = ["noodles"]\n',
              expected: "['noodles']\n['noodles', 'soup']",
            },
          ],
          hints: [
            "If today changes as well, both variables are names for the same list",
            "Tomorrow needs a list of its own first. The reading step shows how you make one",
            "Give tomorrow a copy of today. append doesn't give anything back, so add the soup on a line of its own",
          ],
        },
        {
          kind: "trace",
          title: "Change it or replace it",
          prompt:
            "`b = a` gives one value two names. `+` between two lists makes a new list with the items of both. Fill in the values to see when both names notice a change",
          code: {
            lang: "python",
            src: 'a = 5\nb = a\nb = b + 1\n\nfirst = ["tea"]\nsecond = first\nsecond.append("cake")\nsecond = second + ["milk"]',
          },
          watch: ["a", "b", "len(first)", "len(second)"],
          asks: [
            {
              line: 3,
              value: "a",
              why: "`b + 1` makes a new number, and only the name `b` moves to it. `a` still belongs to the old number",
            },
            {
              line: 7,
              value: "len(first)",
              why: "`append` changes the list itself. `first` and `second` are two names for that one list",
            },
            {
              line: 8,
              value: "len(first)",
              why: "`+` makes a new list, and only the name `second` moves to it. The old list didn't change on this line",
            },
          ],
        },
        {
          kind: "read",
          title: "A list as a default is shared by all calls",
          body: "Python makes a default value once, when it reads the `def` line. It doesn't make a new one for every call. With a number that's no problem, but a list can change.\n\nBelow, `notes=[]` makes one list, and every call without its own list uses that one. The first call adds `call Ana`. The second call adds `buy tea` to the same list, so it gives back both notes.\n\nThe usual solution is `None` as the default. Then the function makes a new list itself, every time it gets no list. To check for that, you write `is None`. For example, `notes is None` is `True` when nobody gave a list.",
          code: {
            lang: "python",
            src: "# wrong: one list for every call\ndef note(text, notes=[]):\n    notes.append(text)\n    return notes\n\nprint(note(\"call Ana\")) # ['call Ana']\nprint(note(\"buy tea\")) # ['call Ana', 'buy tea']",
          },
        },
        {
          kind: "write",
          title: "Start every customer with an empty cart",
          prompt:
            "`add` puts an item in a cart and gives the cart back. When the call gives no `cart`, the customer should get a new, empty one. When it does give one, that cart is used, also if it's still empty. Write the missing lines",
          lang: "py",
          before: "def add(item, cart=None):",
          after:
            '    cart.append(item)\n    return cart\n\nprint(add("tea"))\nprint(add("milk"))\nprint(add("rice", ["salt"]))',
          solution: "    if cart is None:\n        cart = []",
          expected: "['tea']\n['milk']\n['salt', 'rice']",
          cases: [
            {
              when: "the call gives an empty cart",
              after:
                '    cart.append(item)\n    return cart\n\nmine = []\nadd("tea", mine)\nadd("rice", mine)\nprint(mine)',
              expected: "['tea', 'rice']",
            },
          ],
          hints: [
            "Some calls give a cart and some don't. For which of the two do you have to make a new list?",
            "Which value does cart have when the call leaves it out? Check for exactly that value, because an empty cart is also a cart",
            "Write an if that checks cart with is None. Inside it, give cart a new empty list",
          ],
        },
      ],
    },
    {
      slug: "read-a-file",
      title: "Read a CSV file",
      summary: "Go through the rows of a file, and turn its text into numbers",
      blocks: [
        {
          kind: "read",
          title: "A CSV file is a table written as text",
          body: 'Spreadsheets can save a table as a .csv file. Every row is one line of text, with commas between the values, and the first line has the names of the columns.\n\n`import csv` loads the code Python has for these files. `with open("team.csv") as f` opens the file and calls it `f`. When the lines inside the `with` are done, Python closes the file for you. `csv.DictReader(f)` makes a dictionary of each row, with the column names as keys. So `row["name"]` is Ana.\n\nEverything in the file is text, also the ages. `int` turns a text into a whole number, and `float` into one with a decimal point. That\'s why `int(row["age"]) + 1` gives 32.',
          code: {
            lang: "python",
            src: '# team.csv starts with:\n# name,age\n# Ana,31\nimport csv\n\nwith open("team.csv") as f:\n    for row in csv.DictReader(f):\n        print(row["name"]) # Ana\n        print(int(row["age"]) + 1) # 32',
          },
        },
        {
          kind: "write",
          title: "Print the menu from a file",
          prompt:
            "The file `menu.csv` has the columns drink and price. Print a line for every drink, with its name first and then its price. The columns can also be in another order in the file",
          lang: "py",
          files: [csv("menu.csv", "drink,price", "tea,2", "latte,4.5")],
          before: "import csv\n",
          solution:
            'with open("menu.csv") as f:\n    for row in csv.DictReader(f):\n        print(row["drink"], row["price"])',
          expected: "tea 2\nlatte 4.5",
          cases: [
            {
              when: "there's a third drink",
              files: [
                csv("menu.csv", "drink,price", "tea,2", "latte,4.5", "cocoa,3"),
              ],
              expected: "tea 2\nlatte 4.5\ncocoa 3",
            },
            {
              when: "the price is the first column",
              files: [csv("menu.csv", "price,drink", "2,tea")],
              expected: "tea 2",
            },
          ],
          hints: [
            "First open the file, then loop over its rows. You get a value from a row with the name of its column",
            "The code in the reading step does this with another file. Look at the spaces: the loop is inside the with, and the print is inside the loop",
            "Open menu.csv with with open and call it f. Inside, loop over csv.DictReader(f), and print the drink and the price of each row",
          ],
        },
        {
          kind: "quiz",
          title: "Double a price from a file",
          question:
            "In the file, the price of tea is 3. What does this code print for tea?",
          code: {
            lang: "python",
            src: 'for row in csv.DictReader(f):\n    print(row["price"] * 2)',
          },
          options: ["6", "33", "It's an error"],
          answer: 1,
          why: 'Values from a file are text, so the price is `"3"` and not the number 3. When you multiply a text by 2, Python repeats it, and that gives 33. You don\'t get an error, only a wrong price. With `float(row["price"]) * 2` you get 6.0',
        },
        {
          kind: "write",
          title: "Add up the orders in a file",
          prompt:
            "Every row in `orders.csv` is an order, with the columns drink, price and cups. An order brings in the price times the number of cups. Add up what all the orders bring in, and keep it in `total`",
          lang: "py",
          files: [
            csv("orders.csv", "drink,price,cups", "tea,2,3", "latte,4.5,2"),
          ],
          before: "import csv\n\ntotal = 0",
          after: "\nprint(total)",
          solution:
            'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        total += float(row["price"]) * int(row["cups"])',
          expected: "15.0",
          cases: [
            {
              when: "there's only one order",
              files: [csv("orders.csv", "drink,price,cups", "cocoa,3.5,1")],
              expected: "3.5",
            },
            {
              when: "there are three orders",
              files: [
                csv(
                  "orders.csv",
                  "drink,price,cups",
                  "tea,2,10",
                  "tea,2,5",
                  "latte,4.5,4"
                ),
              ],
              expected: "48.0",
            },
          ],
          hints: [
            "You've added up a total in a loop before. This time the loop goes through the rows of a file",
            "Both columns are text, so you have to turn them into numbers. A price can have a decimal point, and a number of cups can't",
            "In the loop, turn the price into a number with float and the cups with int. Multiply them, and add the result to total",
          ],
        },
        {
          kind: "quiz",
          title: "A loop after the file is closed",
          question:
            "Here the loop comes after the `with`, and not inside it. What happens?",
          code: {
            lang: "python",
            src: 'with open("menu.csv") as f:\n    rows = csv.DictReader(f)\nfor row in rows:\n    print(row["drink"])',
          },
          options: [
            "It's an error",
            "It prints every drink",
            "It prints nothing",
          ],
          answer: 0,
          why: "`DictReader` doesn't read the file in one go. It reads a line each time the loop asks for one. When this loop starts, the `with` is done and the file is already closed, so Python stops with an error. Put the loop inside the `with`, or keep all rows first with `rows = list(csv.DictReader(f))`",
        },
      ],
    },
    {
      slug: "when-it-goes-wrong",
      title: "Handle errors",
      summary:
        "Skip a bad value without hiding other mistakes, and stop with an error of your own",
      blocks: [
        {
          kind: "read",
          title: "try and except keep a program running after an error",
          body: "`float(\"n/a\")` can't work, because that text isn't a number. Python stops the whole program with an error called `ValueError`.\n\nYou can prevent that. Put the line that can fail inside `try`. When it gives an error, Python skips the rest of the `try` and runs the lines under `except`. After that, the program goes on. Below, `n/a` prints `skipped n/a`, and the loop still gets to 4.\n\nAfter `except` comes the name of the error you expect. Only that kind is caught, and other errors still stop the program. You can leave the name out, but then every error is caught, also the one from a typing mistake in your own code. You wouldn't see that mistake.",
          code: {
            lang: "python",
            src: 'for text in ["3.5", "n/a", "4"]:\n    try:\n        print(float(text))\n    except ValueError:\n        print("skipped", text)\n# 3.5\n# skipped n/a\n# 4.0',
          },
        },
        {
          kind: "write",
          title: "Add up the prices that are numbers",
          prompt:
            "The texts in `prices` should be numbers, but some are empty or say `n/a`. Add up the ones that are numbers in `total`, and count in `skipped` how many aren't",
          lang: "py",
          before: 'prices = ["12", "", "8.5", "n/a"]\ntotal = 0\nskipped = 0\n',
          after: "\nprint(total, skipped)",
          solution:
            "for text in prices:\n    try:\n        total += float(text)\n    except ValueError:\n        skipped += 1",
          expected: "20.5 2",
          needs: {
            match: /except\s*\(?[^:\n]*\bValueError/,
            say: "The numbers are right, but this except also catches typing mistakes in your own code. Write the name of the error you expect",
          },
          cases: [
            {
              when: "every price is a number",
              before: 'prices = ["3", "4"]\ntotal = 0\nskipped = 0\n',
              expected: "7.0 0",
            },
            {
              when: "the first price isn't a number",
              before: 'prices = ["?", "10", "5"]\ntotal = 0\nskipped = 0\n',
              expected: "15.0 1",
            },
          ],
          hints: [
            "One bad price shouldn't stop the others from being added. So does the try go around the loop, or inside it?",
            "Inside the loop, try to turn the text into a number and add it. What should happen when that fails?",
            "Loop over prices. In the try, add float(text) to total. In the except for a ValueError, add 1 to skipped",
          ],
        },
        {
          kind: "quiz",
          title: "A typing mistake inside a try",
          question:
            "Someone typed `flaot` instead of `float`. `pass` is a line that does nothing. What do you see when this code runs?",
          code: {
            lang: "python",
            src: 'total = 0\nfor text in ["1", "2"]:\n    try:\n        total += flaot(text)\n    except:\n        pass\nprint(total)',
          },
          options: ["3.0", "An error about flaot", "0"],
          answer: 2,
          why: "Python doesn't know `flaot`, so every round gives an error. The `except` has no name, so it catches that error too, and `pass` does nothing with it. The total stays 0, and nothing tells you why. With `except ValueError`, the program would stop and point to `flaot`",
        },
        {
          kind: "read",
          title: "raise stops with an error of your own",
          body: "Some wrong values don't give an error by themselves. If someone books a table for 0 people, Python just goes on with that 0, and the mistake shows up much later, in another place.\n\nWith `raise` you stop the function yourself. You write the kind of error and a text that says what's wrong, like `raise ValueError(\"too few people\")`. A `ValueError` is the usual choice for a value that can't be right.\n\nBelow, `book(0)` stops with that error, and the `return` isn't reached. For `book(4)` the condition isn't true, so it gives back 4. The code that called the function can catch the error with `except`. If it doesn't, the program stops and shows the text.",
          code: {
            lang: "python",
            src: 'def book(people):\n    if people < 1:\n        raise ValueError("too few people")\n    return people\n\nbook(0) # ValueError: too few people',
          },
        },
        {
          kind: "write",
          title: "Refuse a discount that can't be right",
          prompt:
            "`price_after` gives the price after a discount of `percent`. A discount has to be between 0 and 100, and both 0 and 100 are allowed. For any other number, stop with a `ValueError` that says `not a discount`. The code below catches it: `as error` gives the error a name, so its text can be printed",
          lang: "py",
          before: "def price_after(price, percent):",
          after:
            '    return price - price * percent / 100\n\nfor percent in [10, 500]:\n    try:\n        print("price", price_after(50, percent))\n    except ValueError as error:\n        print("stopped:", error)',
          solution:
            '    if percent < 0 or percent > 100:\n        raise ValueError("not a discount")',
          expected: "price 45.0\nstopped: not a discount",
          cases: [
            {
              when: "the discount is 0, 100, -1 or 101 percent",
              after:
                '    return price - price * percent / 100\n\nfor percent in [0, 100, -1, 101]:\n    try:\n        print("price", price_after(50, percent))\n    except ValueError as error:\n        print("stopped:", error)',
              expected:
                "price 50.0\nprice 0.0\nstopped: not a discount\nstopped: not a discount",
            },
            {
              when: "the discount is 12.5 percent",
              after:
                "    return price - price * percent / 100\n\nprint(price_after(50, 12.5))",
              expected: "43.75",
            },
          ],
          hints: [
            "The check has to come before the line that uses the discount",
            "A discount can be wrong in two ways, too low or too high. One of them is enough to stop",
            "Write an if for percent below 0 or above 100. Inside it, raise a ValueError with the text not a discount",
          ],
        },
        {
          kind: "sort",
          title: "Skip a row or stop the program",
          question:
            "Your program makes a report from a file with 900 orders. What should it do in each of these situations?",
          groups: ["Skip and count", "Stop with an error"],
          items: [
            {
              text: "One order has a question mark where the price should be",
              group: 0,
              why: "Only one of the 900 rows is bad, and you know which error it gives. The report can say that one order is missing",
            },
            {
              text: "The column with the prices has another name in this file",
              group: 1,
              why: "This goes wrong in all 900 rows. You'd get an empty report that looks as if it's finished",
            },
            {
              text: "The date of one order is February 30",
              group: 0,
              why: "Someone made a mistake in one row. The other orders are fine, as long as the report says one is missing",
            },
            {
              text: "The file doesn't exist",
              group: 1,
              why: "There are no orders at all, so a report without a warning would be wrong",
            },
            {
              text: "Your own code calls a function by the wrong name",
              group: 1,
              why: "This is a mistake in the code and not in the data, so you want to see it right away",
            },
          ],
          hint: "Is something wrong with one row, or with the whole file or the code?",
        },
      ],
    },
    {
      slug: "use-whats-there",
      title: "Import modules",
      summary: "Use code that comes with Python, and code from another file",
      blocks: [
        {
          kind: "read",
          title: "A module holds code you can import",
          body: "A module is a file with code that other programs can use. Python comes with about 200 of them. `import statistics` loads a module, and you write its name before what you use from it, like `statistics.median`. The median is the middle value when you sort the numbers. `from collections import Counter` gets only `Counter`, so you don't write the module name before it.\n\n`Counter` counts how often each value is in a list. `most_common(1)` gives a list with the most frequent value, together with its count.\n\n`date.fromisoformat` turns a text into a date. Python can calculate with a date, and it knows its parts, so `day.month` is 3.",
          code: {
            lang: "python",
            src: 'import statistics\nfrom collections import Counter\nfrom datetime import date\n\nprint(statistics.median([2, 3, 40])) # 3\n\nvotes = Counter(["tea", "milk", "tea"])\nprint(votes["tea"]) # 2\nprint(votes.most_common(1)) # [(\'tea\', 2)]\n\nday = date.fromisoformat("2026-03-09")\nprint(day.month) # 3',
          },
        },
        {
          kind: "write",
          title: "Find the drink that sold most",
          prompt:
            "`sold` holds every drink that was sold today. Print the one that was sold most, and how often. `most_common` gives a list, and the pair you need is its first value",
          lang: "py",
          before: 'sold = ["tea", "latte", "tea", "cocoa", "latte", "tea"]\n',
          solution:
            "from collections import Counter\n\nname, times = Counter(sold).most_common(1)[0]\nprint(name, times)",
          expected: "tea 3",
          cases: [
            {
              when: "cocoa was sold most",
              before: 'sold = ["tea", "cocoa", "cocoa"]\n',
              expected: "cocoa 2",
            },
          ],
          hints: [
            "You don't have to count yourself. The reading step shows a tool for this, and you have to import it first",
            "most_common(1) gives a list with one pair in it. Take that pair out of slot 0, and unpack it into two names",
            "Import Counter from collections. Unpack slot 0 of Counter(sold).most_common(1) into a name and a number, and print both",
          ],
        },
        {
          kind: "quiz",
          title: "Mean or median for a normal sale",
          question:
            "Four customers bought a drink, and one bought a coffee machine for 90. The mean is the total divided by the number of sales. Which number tells you best what a normal sale is?",
          code: {
            lang: "python",
            src: "sales = [2, 3, 3, 4, 90]\nprint(statistics.mean(sales)) # 20.4\nprint(statistics.median(sales)) # 3",
          },
          options: [
            "The mean, 20.4",
            "The median, 3",
            "Both, they say the same thing",
          ],
          answer: 1,
          why: "The median is the middle value, 3, and that's close to what four of the five customers paid. The mean is (2 + 3 + 3 + 4 + 90) / 5 = 20.4, and nobody paid anything near that. One very big value pulls the mean up, but it hardly changes the median",
        },
        {
          kind: "write",
          title: "Count how long a package took",
          prompt:
            "`sent` and `arrived` are dates, written as text. Print how many days the package took. When you subtract one date from another you get a length of time, and `.days` gives its number of days. It's a value and not a function, so it has no parentheses",
          lang: "py",
          before:
            'from datetime import date\n\nsent = "2026-02-26"\narrived = "2026-03-03"\n',
          solution:
            "trip = date.fromisoformat(arrived) - date.fromisoformat(sent)\nprint(trip.days)",
          expected: "5",
          cases: [
            {
              when: "the year is 2024, when February had 29 days",
              before:
                'from datetime import date\n\nsent = "2024-02-26"\narrived = "2024-03-03"\n',
              expected: "6",
            },
            {
              when: "the package arrives on the day it was sent",
              before:
                'from datetime import date\n\nsent = "2026-05-01"\narrived = "2026-05-01"\n',
              expected: "0",
            },
          ],
          hints: [
            "Counting the days yourself is hard, because months have different lengths. Dates already know that",
            "sent and arrived are still text, and you can't subtract texts. The reading step shows how to turn such a text into a date",
            "Make a date of both texts with date.fromisoformat. Subtract sent from arrived, and print the days of the result",
          ],
        },
        {
          kind: "write",
          title: "Import a file of your own",
          prompt:
            "Every Python file is a module, so your program can import other files in the same folder. `tax.py` has a function that adds tax to a price. Use it to print what a product of 50 costs with tax",
          lang: "py",
          files: [
            {
              name: "tax.py",
              src: "RATE = 10\n\ndef with_tax(price):\n    return price + price * RATE / 100",
            },
          ],
          solution: "import tax\n\nprint(tax.with_tax(50))",
          expected: "55.0",
          cases: [
            {
              when: "the tax is 20 percent",
              files: [
                {
                  name: "tax.py",
                  src: "RATE = 20\n\ndef with_tax(price):\n    return price + price * RATE / 100",
                },
              ],
              expected: "60.0",
            },
          ],
          hints: [
            "You import your own file the same way as a module of Python. The name is the file name without .py",
            "After import tax, you write the name of the module before the function, just like with statistics.median",
            "Import tax. Then print the result of with_tax from that module, with 50 between the parentheses",
          ],
        },
      ],
    },
    {
      slug: "classes",
      title: "Classes",
      summary: "Keep values together with the functions that work on them",
      blocks: [
        {
          kind: "read",
          title: "A class makes objects with their own values",
          body: 'A class describes a kind of object: which values it has, and what you can do with it. When you call the class, you get an object. `Cake("lemon")` makes a cake, so `a` and `b` are two cakes, each with its own values.\n\n`__init__` runs whenever an object is made. `self` is that object, so `self.cherries = 0` keeps a 0 on the cake itself. You read it with `a.cherries`.\n\nA function in a class is called a method. When you call `a.add()`, Python fills in `a` for `self`, so only the cherries of `a` go up.\n\nIn the drawing, the mold is the class, every cake is an object, and the tags are the variables.',
          figure: "mold",
          code: {
            lang: "python",
            src: 'class Cake:\n    def __init__(self, kind):\n        self.kind = kind\n        self.cherries = 0\n\n    def add(self):\n        self.cherries += 1\n\na = Cake("lemon")\nb = Cake("lemon")\na.add()\na.add()\nprint(a.cherries, b.cherries) # 2 0',
          },
        },
        {
          kind: "write",
          title: "Write a class for a water tank",
          prompt:
            "Write the class `Tank`. You make a tank with its size, like in the code below. It keeps that number in `size`, and every new tank has 0 in `liters`, because there's no water in it yet",
          lang: "py",
          after: "\ntank = Tank(40)\nprint(tank.size, tank.liters)",
          solution: TANK,
          expected: "40 0",
          cases: [
            {
              when: "there are two tanks",
              after:
                "\na = Tank(40)\nb = Tank(90)\nprint(a.size, a.liters)\nprint(b.size, b.liters)",
              expected: "40 0\n90 0",
            },
          ],
          hints: [
            "Look at the class Cake in the reading step. Which function runs when an object is made?",
            "A line like size = size doesn't keep anything, because that name is gone when the function ends. The value has to go on self",
            "Write class Tank, and inside it __init__ with self and size. That function has two lines: one keeps size on self, the other puts 0 in self.liters",
          ],
        },
        {
          kind: "write",
          title: "Fill the tank without going over its size",
          prompt:
            "Write the inside of the method `fill`. It adds `amount` to the water in the tank. A tank can't hold more than its size, so when there's too much, `liters` becomes equal to `size`",
          lang: "py",
          fold: TANK,
          before: `${TANK}\n\n    def fill(self, amount):`,
          after:
            "\ntank = Tank(40)\ntank.fill(15)\nprint(tank.liters)\ntank.fill(100)\nprint(tank.liters)",
          solution:
            "        self.liters += amount\n        if self.liters > self.size:\n            self.liters = self.size",
          expected: "15\n40",
          cases: [
            {
              when: "there are two tanks",
              after:
                "\na = Tank(40)\nb = Tank(200)\na.fill(50)\nb.fill(50)\nb.fill(50)\nprint(a.liters, b.liters)",
              expected: "40 100",
            },
            {
              when: "filling it twice is more than the tank can hold",
              after:
                "\ntank = Tank(40)\ntank.fill(30)\ntank.fill(30)\nprint(tank.liters)",
              expected: "40",
            },
          ],
          hints: [
            "First add the water, and after that check if it still fits",
            "The water and the size are both kept on the object, so you need self for both of them",
            "Add amount to self.liters. When that's more than self.size, give self.liters the value of self.size",
          ],
        },
        {
          kind: "trace",
          title: "Two tanks and three names",
          prompt:
            "`Tank` is a short version of your class. Fill in how much water is in each tank while the code runs",
          code: {
            lang: "python",
            src: "class Tank:\n    def __init__(self):\n        self.liters = 0\n\n    def fill(self, amount):\n        self.liters += amount\n\na = Tank()\nb = Tank()\na.fill(10)\nc = a\nc.fill(5)\nb.fill(2)",
          },
          watch: ["a.liters", "b.liters", "c.liters"],
          asks: [
            {
              line: 10,
              value: "b.liters",
              why: "`Tank()` was called twice, so there are two objects. `a.fill(10)` only changes the `liters` of `a`",
            },
            {
              line: 12,
              value: "a.liters",
              why: "`c = a` didn't make a new tank. `c` is a second name for the tank of `a`, so the 5 liters go into that one",
            },
            {
              line: 13,
              value: "c.liters",
              why: "`b` is another object. Filling it changes nothing in the tank that `a` and `c` stand for",
            },
          ],
        },
        {
          kind: "write",
          title: "Write the predict method of a model",
          prompt:
            "Machine learning models in Python are often objects with two methods. `fit` learns from examples and keeps what it learned, and `predict` uses that later. This very simple model learns only the average price, and guesses that for every house. Each house is one row in `rows`. Write the inside of `predict`: give back a list with one guess for each row",
          lang: "py",
          before:
            "class LazyModel:\n    def fit(self, rows, prices):\n        self.average = sum(prices) / len(prices)\n\n    def predict(self, rows):",
          after:
            "\nmodel = LazyModel()\nmodel.fit([[50], [100]], [200, 400])\nprint(model.predict([[70], [80], [90]]))",
          solution: "        return [self.average for row in rows]",
          expected: "[300.0, 300.0, 300.0]",
          cases: [
            {
              when: "the model learns from other prices and guesses for one house",
              after:
                "\nmodel = LazyModel()\nmodel.fit([[50], [80], [90]], [100, 300, 800])\nprint(model.predict([[60]]))",
              expected: "[400.0]",
            },
          ],
          hints: [
            "Look at what fit keeps. It's still on the object when predict runs",
            "The guess is the same for every row, so you need that number as many times as there are rows. Which short way of making a list do you know?",
            "Return a list comprehension. It puts self.average in the new list, for every row in rows",
          ],
        },
        {
          kind: "sort",
          title: "Choose a dictionary or a class",
          question: "Which one fits each of these best?",
          groups: ["Dictionary", "Class"],
          items: [
            {
              text: "One row of a file that you read once and then print",
              group: 0,
              why: "These are a few values with names, and you only print them. You don't need methods for that",
            },
            {
              text: "A shopping cart where you can add, remove and add up products, in many parts of a program",
              group: 1,
              why: "The cart always needs the same three functions, so it helps to keep them together with its products",
            },
            {
              text: "How many pieces of each product are left in the shop",
              group: 0,
              why: "You look up a number by the name of a product, and new products can be added at any time",
            },
            {
              text: "A model that first learns from data, and later makes guesses",
              group: 1,
              why: "It has to keep what it learned between two calls, and it comes with functions like fit and predict",
            },
            {
              text: "The answer of a server, with a name, a city and an age",
              group: 0,
              why: "It's a set of names with values, and you only read them",
            },
          ],
          hint: "Do you only store and read values here, or do the same functions always belong to them?",
        },
      ],
    },
    {
      slug: "numbers-in-bulk",
      title: "NumPy arrays",
      summary: "Calculate with a whole row of numbers at once, without a loop",
      blocks: [
        {
          kind: "read",
          title: "You can calculate with a whole array at once",
          body: "NumPy is a package of code for calculating with many numbers. Most machine learning in Python is built on it, and people import it under the short name `np`.\n\nAn array looks like a list of numbers, but you can calculate with all of them at once. `prices * 2` doubles every number, without a loop. `max()` gives the biggest number, and `mean()` the average.\n\nA comparison is also done for every number. `prices > 4` gives an array with `True` or `False` for each price. When you calculate with those, `True` counts as 1 and `False` as 0. So the mean tells you which part of the prices is over 4. Here that's 2 of the 4, so 0.5.",
          code: {
            lang: "python",
            src: "import numpy as np\n\nprices = np.array([3, 8, 5, 2])\nprint(prices * 2) # [ 6 16 10  4]\nprint(prices.max()) # 8\nprint(prices.mean()) # 4.5\nprint(prices > 4) # [False  True  True False]\nprint(np.mean(prices > 4)) # 0.5",
          },
        },
        {
          kind: "quiz",
          title: "Multiply a list and an array by 2",
          question:
            "The first line uses a normal list, the second one a NumPy array. What do they print?",
          code: {
            lang: "python",
            src: "print([1, 2] * 2)\nprint(np.array([1, 2]) * 2)",
          },
          options: [
            "[1, 2, 1, 2], then [2 4]",
            "[2, 4], then [2 4]",
            "[1, 2, 1, 2] both times",
          ],
          answer: 0,
          why: "A list can hold anything, also text, so Python doesn't calculate with its items. `* 2` repeats the whole list. An array holds numbers, so `* 2` doubles each of them. You can also see the difference in the output, because NumPy prints an array without commas",
        },
        {
          kind: "write",
          title: "Scale sizes to numbers between 0 and 1",
          prompt:
            "Many models learn better from small numbers. Make the array `small`, in which every number of `sizes` is divided by the biggest one. The biggest size becomes 1, and the others end up between 0 and 1",
          lang: "py",
          before:
            "import numpy as np\n\nsizes = np.array([50, 100, 150, 200])\n",
          after: "\nprint(small)",
          solution: "small = sizes / sizes.max()",
          expected: "[0.25 0.5  0.75 1.  ]",
          cases: [
            {
              when: "the biggest size comes first",
              before: "import numpy as np\n\nsizes = np.array([80, 20, 40])\n",
              expected: "[1.   0.25 0.5 ]",
            },
          ],
          hints: [
            "You can divide a whole array by one number, so you don't need a loop",
            "The reading step shows how you get the biggest number of an array",
            "Divide sizes by the max() of sizes, and keep the result in small",
          ],
        },
        {
          kind: "write",
          title: "Calculate the loss of four guesses",
          prompt:
            "In machine learning, one number says how wrong a set of guesses is. It's called the loss. Take the difference between each guess and its real price, multiply each difference by itself, and print the mean of the results. Two arrays of the same length are subtracted slot by slot, and `** 2` multiplies a number by itself",
          lang: "py",
          before:
            "import numpy as np\n\nguesses = np.array([200, 400, 600, 800])\nreal = np.array([220, 380, 620, 790])\n",
          solution: "print(np.mean((guesses - real) ** 2))",
          expected: "325.0",
          cases: [
            {
              when: "all the guesses are right",
              before:
                "import numpy as np\n\nguesses = np.array([5, 9])\nreal = np.array([5, 9])\n",
              expected: "0.0",
            },
            {
              when: "one guess is 10 too high",
              before:
                "import numpy as np\n\nguesses = np.array([60, 90])\nreal = np.array([50, 90])\n",
              expected: "50.0",
            },
          ],
          hints: [
            "There are three calculations: the differences, each of them times itself, and the mean of those",
            "Python does ** before the minus sign. Put the subtraction between parentheses, so it happens first",
            "Subtract real from guesses between parentheses, write ** 2 after it, and put all of that inside np.mean",
          ],
        },
        {
          kind: "write",
          title: "Keep only the long calls",
          prompt:
            "With a condition between square brackets, you keep only the numbers for which it's true. For an array `a`, `a[a > 4]` gives every number over 4. `calls` holds the length of phone calls in minutes. Print how many calls took more than 10 minutes, and on the next line the mean of those calls",
          lang: "py",
          before:
            "import numpy as np\n\ncalls = np.array([3, 25, 10, 15, 2])\n",
          solution:
            "long = calls[calls > 10]\nprint(len(long))\nprint(long.mean())",
          expected: "2\n20.0",
          cases: [
            {
              when: "three of the four calls are long",
              before:
                "import numpy as np\n\ncalls = np.array([11, 12, 19, 9])\n",
              expected: "3\n14.0",
            },
          ],
          hints: [
            "First make an array with only the long calls. Then both numbers are easy to get from it",
            "The condition between the brackets needs the name of the array too, so you write calls twice",
            "Keep the calls over 10 in a variable. Print its len, and on the next line its mean()",
          ],
        },
        {
          kind: "quiz",
          title: "The mean of an array with nan",
          question:
            "One height is missing, and the file says `nan` there. That stands for not a number, and `float` accepts it. What does this code print?",
          code: {
            lang: "python",
            src: 'heights = np.array([2.0, float("nan"), 4.0])\nprint(heights.mean())',
          },
          options: ["3.0", "nan", "It's an error"],
          answer: 1,
          why: "Every calculation with `nan` gives `nan`, so one missing value makes the whole mean `nan`. It isn't an error, so `try` doesn't help here. `np.isnan(heights)` gives `True` for the slots that hold it, so you can find them before you calculate",
        },
        {
          kind: "quiz",
          title: "Add arrays of different lengths",
          question:
            "`a` has three numbers and `b` has two. What happens when you run this code?",
          code: {
            lang: "python",
            src: "a = np.array([1, 2, 3])\nb = np.array([10, 20])\nprint(a + b)",
          },
          options: ["[11 22  3]", "It's an error", "[11 22]"],
          answer: 1,
          why: "Arrays are added slot by slot, and the 3 has nothing to be added to. NumPy doesn't guess, so it stops with an error that names both sizes. `zip` would leave the 3 out without telling you. Some different sizes do work together, and you see those in the lesson Shapes of arrays",
        },
      ],
    },
    {
      slug: "rows-and-columns",
      title: "Tables with rows and columns",
      summary:
        "Take one column out of a table, and add up its rows or its columns",
      blocks: [
        {
          kind: "read",
          title: "axis says if you add up the rows or the columns",
          body: "An array can also be a table, with rows in it. `shape` gives the number of rows and then of columns, here 3 and 2. `t[0]` is the first row. In `t[:, 1]`, the row comes before the comma and the column after it. `:` means all of them, so this is column 1 of every row.\n\n`sum` can go in two directions. `axis=0` adds the rows together, so you get a number per column: 3 + 5 + 4 = 12. `axis=1` adds the columns together, so you get a number per row: 3 + 10 = 13.\n\nThe drawing has the same table, as a crate of fruit. A plank presses the fruit together in one direction, and every glass is one sum.",
          figure: "squeeze",
          code: {
            lang: "python",
            src: "import numpy as np\n\n# a row per day: tea, latte\nt = np.array([[3, 10], [5, 20], [4, 30]])\nprint(t.shape) # (3, 2)\nprint(t[0]) # [ 3 10]\nprint(t[:, 1]) # [10 20 30]\nprint(t.sum(axis=0)) # [12 60]\nprint(t.sum(axis=1)) # [13 25 34]",
          },
        },
        {
          kind: "quiz",
          title: "Count the means of a table",
          question:
            "`houses` has 200 rows and 3 columns: size, rooms and price. How many numbers does `houses.mean(axis=0)` give?",
          options: ["1", "3", "200"],
          answer: 1,
          why: "`axis=0` takes the 200 rows together, so one number is left for each of the 3 columns: the mean size, the mean number of rooms and the mean price. `axis=1` gives 200 numbers, but each would mix the size, the rooms and the price of one house, and that says nothing",
        },
        {
          kind: "write",
          title: "Calculate the price per square meter",
          prompt:
            "Every row of `houses` is a house, and the columns are size, rooms and price. Print the price per square meter of every house, which is the price divided by the size. Do it for all houses at once, without a loop",
          lang: "py",
          before:
            "import numpy as np\n\nhouses = np.array([\n    [50, 2, 200],\n    [100, 3, 300],\n    [80, 3, 400],\n])\n",
          solution: "print(houses[:, 2] / houses[:, 0])",
          expected: "[4. 3. 5.]",
          cases: [
            {
              when: "the table has two other houses",
              before:
                "import numpy as np\n\nhouses = np.array([\n    [40, 1, 100],\n    [60, 2, 90],\n])\n",
              expected: "[2.5 1.5]",
            },
          ],
          hints: [
            "You need two columns of the table, and you divide one by the other",
            "houses[2] gives a row, so a whole house. For a column, you write a colon for all rows, a comma, and then the number of the column",
            "Column 2 is the price and column 0 is the size. Print the first divided by the second",
          ],
        },
        {
          kind: "write",
          title: "Scale every column by its own maximum",
          prompt:
            "In `table`, the sizes go up to 200 and the rooms up to 4. Make `scaled`, in which every number is divided by the biggest number of its own column. When you divide a table by a row with one number per column, NumPy uses that row for every row of the table",
          lang: "py",
          before:
            "import numpy as np\n\ntable = np.array([\n    [50, 1],\n    [100, 3],\n    [200, 4],\n])\n",
          after: "\nprint(scaled)",
          solution: "scaled = table / table.max(axis=0)",
          expected: "[[0.25 0.25]\n [0.5  0.75]\n [1.   1.  ]]",
          cases: [
            {
              when: "the table has other numbers",
              before:
                "import numpy as np\n\ntable = np.array([\n    [10, 6],\n    [5, 8],\n])\n",
              expected: "[[1.   0.75]\n [0.5  1.  ]]",
            },
          ],
          hints: [
            "You need two maximums here, one for the sizes and one for the rooms",
            "max can take an axis, just like sum. With which one do you get a number per column?",
            "Divide table by its max with axis=0, and keep the result in scaled",
          ],
        },
        {
          kind: "quiz",
          title: "Add up the rain of each week",
          question:
            "`rain` has a row for every week and a column for every day of the week. You want one total for each week. Which line gives you that?",
          options: ["rain.sum(axis=1)", "rain.sum(axis=0)", "rain.sum()"],
          answer: 0,
          why: "For the total of a week, the seven days of one row have to be added up. The days are the columns, so it's `axis=1`. With `axis=0` you'd add up the weeks, and get one total for all Mondays, one for all Tuesdays, and so on",
        },
        {
          kind: "write",
          title: "Keep the houses with enough rooms",
          prompt:
            "You can also keep whole rows of a table with a condition on one of its columns. Print the mean price of the houses with 3 rooms or more. The columns of `houses` are size, rooms and price",
          lang: "py",
          before:
            "import numpy as np\n\nhouses = np.array([\n    [50, 2, 200],\n    [100, 3, 300],\n    [80, 4, 400],\n    [40, 1, 150],\n])\n",
          solution: "big = houses[houses[:, 1] >= 3]\nprint(big[:, 2].mean())",
          expected: "350.0",
          cases: [
            {
              when: "the biggest house has only 2 rooms",
              before:
                "import numpy as np\n\nhouses = np.array([\n    [200, 2, 900],\n    [50, 3, 100],\n    [60, 3, 200],\n    [70, 4, 600],\n])\n",
              expected: "300.0",
            },
          ],
          hints: [
            "First keep only the rows you need. After that, take the prices out of those rows",
            "The condition is about the column with the rooms, houses[:, 1]. It goes between square brackets after houses, like with calls",
            "Keep the rows where houses[:, 1] is 3 or more in a variable. Print the mean of column 2 of that variable",
          ],
        },
      ],
    },
    {
      slug: "shapes-that-fit",
      title: "Shapes of arrays",
      summary:
        "Cut a table into parts for a model, and find a mistake in a shape",
      blocks: [
        {
          kind: "read",
          title: "Cut a table into what you know and the answers",
          body: "A model learns from two things: a table with what you know about each example, and a row with the right answers. By custom they're called `X` and `y`. For houses, `X` holds the size and the rooms, and `y` the prices.\n\nYou often start with one table, and cut it with a `:`. This is called slicing. `t[:2]` gives the rows before row 2, so rows 0 and 1. `t[:, :2]` gives all rows, but only the columns before column 2.\n\nYou can count from the end as well. `t[:, -1]` is the last column, and `:-1` means everything before the last one. A single column becomes a plain row of numbers. That's why its shape is `(3,)`.",
          code: {
            lang: "python",
            src: "import numpy as np\n\n# size, rooms, price\nt = np.array([\n    [50, 2, 200],\n    [90, 3, 350],\n    [70, 3, 280],\n])\nprint(t[:2]) # the first two houses\nprint(t[:, :2]) # size and rooms\nprint(t[:, -1]) # [200 350 280]\nprint(t[:, -1].shape) # (3,)",
          },
        },
        {
          kind: "write",
          title: "Cut a table into X and y",
          prompt:
            "In `houses`, the last column is the price, and all columns before it are what you know about the house. Put those columns in `X` and the prices in `y`. It has to work for a table with any number of columns",
          lang: "py",
          before:
            "import numpy as np\n\nhouses = np.array([\n    [50, 2, 200],\n    [90, 3, 350],\n    [70, 3, 280],\n])\n",
          after: "\nprint(X)\nprint(y)",
          solution: "X = houses[:, :-1]\ny = houses[:, -1]",
          expected: "[[50  2]\n [90  3]\n [70  3]]\n[200 350 280]",
          cases: [
            {
              when: "the table has one more column",
              before:
                "import numpy as np\n\nhouses = np.array([\n    [50, 2, 1, 200],\n    [90, 3, 2, 350],\n])\n",
              expected: "[[50  2  1]\n [90  3  2]]\n[200 350]",
            },
          ],
          hints: [
            "X and y both need all the rows. Which columns does each of them need?",
            "You don't know how many columns there are, so count from the end. y is only the last column, and X is everything before it",
            "After the colon and the comma, X gets :-1 and y gets -1",
          ],
        },
        {
          kind: "read",
          title: "NumPy repeats a side of size 1",
          body: "NumPy can calculate with two arrays of different shapes, as long as they fit. This is called broadcasting. It compares the shapes from right to left. Two sizes fit when they're equal, or when one of them is 1. That side is then repeated until it's as long as the other. When one shape has no number left, that counts as 1 too.\n\nSo a table of `(200, 3)` fits a row of `(3,)`: the row is used for all 200 rows.\n\nIt can also go wrong without an error. Below, `a` is one column with shape `(3, 1)`, and `b` is a row with shape `(3,)`. Both get repeated, and `a - b` becomes a table of 3 by 3 instead of three numbers.",
          code: {
            lang: "python",
            src: "import numpy as np\n\na = np.array([[1], [2], [3]]) # (3, 1)\nb = np.array([1, 2, 3]) # (3,)\nprint(a - b)\n# [[ 0 -1 -2]\n#  [ 1  0 -1]\n#  [ 2  1  0]]",
          },
        },
        {
          kind: "quiz",
          title: "Right guesses with a loss that isn't 0",
          question:
            "All three guesses are exactly right, so the loss should be 0. Why does this code print 1.333...?",
          code: {
            lang: "python",
            src: "# guesses: [[1], [2], [3]]\n# real: [1, 2, 3]\nprint(guesses.shape, real.shape) # (3, 1) (3,)\nprint(np.mean((guesses - real) ** 2)) # 1.333...",
          },
          options: [
            "It rounds, so a loss is never exactly 0",
            "np.mean needs an axis for a table",
            "Every guess is compared with every real number",
          ],
          answer: 2,
          why: "The shapes are `(3, 1)` and `(3,)`, so NumPy repeats both and makes a table of 3 by 3. That's 9 differences, and only 3 of them compare a guess with its own answer. The other 6 aren't 0, so the mean isn't either. When a loss looks strange, print both shapes first",
        },
        {
          kind: "write",
          title: "Fix the shape before you calculate the loss",
          prompt:
            "Some tools give their guesses as a table with one column, like `guesses` here. Print the loss: the mean of every difference times itself. Every guess may only be compared with its own price in `real`",
          lang: "py",
          before:
            "import numpy as np\n\nguesses = np.array([[210], [340], [280]])\nreal = np.array([200, 350, 280])\n",
          solution: "print(np.mean((guesses[:, 0] - real) ** 2))",
          expected: "66.66666666666667",
          cases: [
            {
              when: "all the guesses are right",
              before:
                "import numpy as np\n\nguesses = np.array([[1], [2]])\nreal = np.array([1, 2])\n",
              expected: "0.0",
            },
          ],
          hints: [
            "guesses has the shape (3, 1) and real has (3,). First make them the same shape",
            "When you take a single column out of a table, you get a plain row of numbers",
            "Use column 0 of guesses. Subtract real from it, square the differences with ** 2, and print the np.mean of that",
          ],
        },
        {
          kind: "quiz",
          title: "Change a column you cut out",
          question:
            "`prices` is cut out of the table `t`, and then its first number changes. What does this code print?",
          code: {
            lang: "python",
            src: "t = np.array([[1, 10], [2, 20]])\nprices = t[:, 1]\nprices[0] = 99\nprint(t[0])",
          },
          options: ["[ 1 99]", "[ 1 10]", "It's an error"],
          answer: 0,
          why: "Cutting with `:` doesn't copy the numbers. `prices` looks at the same numbers as `t`, just like two names for one list, so the 99 is in the table as well. If you want to change the column without changing the table, make a copy first with `t[:, 1].copy()`",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "A sales report from a messy file",
      summary:
        "Read a file with mistakes in it, and report what was sold each month",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "What Dewi wants to know",
          body: "Dewi sells drinks from a coffee cart. Her cousin typed three months of sales into a CSV file, and made some mistakes: a price is missing, one date doesn't exist, and one number of cups is written as a word. Because of that, nobody can add up the file.\n\nDewi wants to know how much money each month brought in, and which drink earned the most. She also wants to know how many rows you had to leave out, because a total without them is too low.\n\nYou write a function that reads one row, and one that reads the whole file. Then you put the sales in a table, and make a report from it. At the end you explain what's wrong with her cousin's own program.",
        },
        {
          kind: "write",
          title: "Read one row of the file",
          prompt:
            "`read` gets one `row` of the file as a dictionary, and all its values are text. Write the inside, so it gives back three values: the number of the month, the drink, and the money it brought in, which is the price times the cups. A row with fewer than 1 cup is a mistake. Then stop with a `ValueError` that says `no cups`",
          lang: "py",
          before: "from datetime import date\n\ndef read(row):",
          after:
            '\nmonth, drink, money = read({"date": "2026-03-05", "drink": "latte", "price": "4.5", "cups": "2"})\nprint(month, drink, money)\ntry:\n    print(read({"date": "2026-03-05", "drink": "tea", "price": "2", "cups": "0"}))\nexcept ValueError as error:\n    print(error)',
          solution:
            '    cups = int(row["cups"])\n    if cups < 1:\n        raise ValueError("no cups")\n    month = date.fromisoformat(row["date"]).month\n    return month, row["drink"], float(row["price"]) * cups',
          expected: "3 latte 9.0\nno cups",
          cases: [
            {
              when: "10 teas are sold in December",
              after:
                '\nmonth, drink, money = read({"date": "2025-12-31", "drink": "tea", "price": "2", "cups": "10"})\nprint(month, drink, money)',
              expected: "12 tea 20.0",
            },
            {
              when: "the number of cups is -3",
              after:
                '\ntry:\n    print(read({"date": "2026-03-05", "drink": "tea", "price": "2", "cups": "-3"}))\nexcept ValueError as error:\n    print(error)',
              expected: "no cups",
            },
          ],
          hints: [
            "The date, the price and the cups are text. What does each of them have to become before you can use it?",
            "Start with the cups, because you have to check them. For the month, turn the text into a date first",
            "Raise the ValueError when int of the cups is below 1. Then return three values with commas between them: the month of the date, the drink, and float of the price times the cups",
          ],
        },
        {
          kind: "write",
          title: "Read the whole file and skip bad rows",
          prompt:
            "Write the inside of `load`. It opens the file called `name` and gives back two things: a list with the result of `read` for every good row, and the number of rows with a wrong value. When a whole column is missing, don't hide that. The error then has to stop the program",
          lang: "py",
          fold: READ,
          files: [SALES, { ...RENAMED, folded: true }],
          before: `${READ}\n\ndef load(name):`,
          after: LOADS,
          solution:
            "    rows = []\n    skipped = 0\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except ValueError:\n                skipped += 1\n    return rows, skipped",
          expected: "4 3\n(1, 'tea', 20.0)\nstopped at 'price'",
          cases: [
            {
              when: "only the first row is bad",
              files: [
                csv(
                  "sales.csv",
                  "date,drink,price,cups",
                  "2026-01-05,tea,2,0",
                  "2026-01-06,tea,2,1",
                  "2026-01-07,latte,4,1"
                ),
              ],
              expected: "2 1\n(1, 'tea', 2.0)\nstopped at 'price'",
            },
          ],
          hints: [
            "You need a loop over the rows of a file. One bad row shouldn't stop the others",
            "A missing price, a date that doesn't exist and 0 cups all give a ValueError. A missing column gives a KeyError. Which of the two should you catch?",
            "Start with an empty list and a count of 0. In the loop, try to append the result of read, and add 1 to the count on a ValueError. Return both after the loop",
          ],
        },
        {
          kind: "write",
          title: "Put the sales in a table",
          prompt:
            '`table` starts with only zeros. It has a row for every month and a column for every drink, and January is row 0. Go through `rows` and add the money of each sale to the right place in the table. `DRINKS.index("latte")` gives the number of the column for latte',
          lang: "py",
          before: ROWS(
            '    (1, "tea", 20.0),\n    (1, "latte", 20.0),\n    (2, "latte", 48.0),\n    (3, "cocoa", 60.0),'
          ),
          after: "\nprint(table)",
          solution:
            "for month, drink, money in rows:\n    table[month - 1, DRINKS.index(drink)] += money",
          expected: "[[20. 20.  0.]\n [ 0. 48.  0.]\n [ 0.  0. 60.]]",
          cases: [
            {
              when: "the same drink is sold twice in one month",
              before: ROWS(
                '    (2, "tea", 5.0),\n    (2, "tea", 7.0),\n    (3, "latte", 10.0),'
              ),
              expected: "[[ 0.  0.  0.]\n [12.  0.  0.]\n [ 0. 10.  0.]]",
            },
          ],
          hints: [
            "Every sale has a month, a drink and an amount of money. Two of them tell you where the third one goes",
            "Unpack the three values in the for. January is month 1, but its row in the table is 0",
            "In the loop, use += on the slot with row month - 1 and the column of the drink. A plain = would throw away what an earlier sale put there",
          ],
        },
        {
          kind: "write",
          title: "Write the class for the report",
          prompt:
            "Write the class `Report`. You make a report from a table and the names of its columns. The method `months()` gives back the total of each month, and `best()` gives back the name of the drink that brought in the most money. `.argmax()` on an array gives the slot of its biggest number",
          lang: "py",
          before: "import numpy as np\n",
          after:
            '\ntable = np.array([[20, 20, 0], [0, 48, 0], [0, 0, 60]])\nreport = Report(table, ["tea", "latte", "cocoa"])\nprint(report.months())\nprint(report.best())',
          solution:
            "class Report:\n    def __init__(self, table, drinks):\n        self.table = table\n        self.drinks = drinks\n\n    def months(self):\n        return self.table.sum(axis=1)\n\n    def best(self):\n        return self.drinks[self.table.sum(axis=0).argmax()]",
          expected: "[40 48 60]\nlatte",
          cases: [
            {
              when: "there are two reports at the same time",
              after:
                '\na = Report(np.array([[5, 1], [9, 2]]), ["tea", "latte"])\nb = Report(np.array([[1, 7], [2, 3]]), ["juice", "water"])\nprint(a.months(), a.best())\nprint(b.months(), b.best())',
              expected: "[ 6 11] tea\n[8 5] water",
            },
          ],
          hints: [
            "Both methods need the table, and one also needs the names. So the object has to keep both",
            "For the total of a month you add up the columns, and for the total of a drink you add up the rows. For best, find the slot first, and then the name in that slot",
            "In __init__, keep the table and the names on self. months returns a sum with axis=1. best takes a sum with axis=0, and uses the argmax of that as the slot in the names",
          ],
        },
        {
          kind: "essay",
          title: "Explain a report with only zeros",
          question:
            "Dewi's cousin wrote his own version of `load`. In April, Dewi changed the name of the column `price` to `cost` in her file. Since then his report says 0 for every month, and there's no error. Explain to him why nobody saw an error, and what he has to change.",
          code: {
            lang: "python",
            src: "def load(name):\n    rows = []\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except:\n                pass\n    return rows",
          },
          points: [
            "An except without a name catches every kind of error, also the KeyError for the missing column, so every row was skipped",
            "He should only catch the error he expects from a bad value (ValueError), so a missing column stops the program with an error",
            "He should count the skipped rows or show them, so someone notices when many or all of them are left out",
          ],
          sample:
            "Your `except` has no name, so it catches every kind of error. After the column got another name, `read` gave a `KeyError` for every row, because there's no `price` anymore. Your code caught that error and did nothing with it, so the list stayed empty and every month became 0. Write `except ValueError` instead. Then a row with a bad price is still skipped, but a missing column stops the program and you can read what's wrong. Also count the rows you skip, and show that number in the report. If it says that all rows were skipped, Dewi knows right away that something is wrong.",
        },
      ],
    },
  ],
})
