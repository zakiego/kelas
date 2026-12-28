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
  goal: "clean up a messy file and work out what's in it, without a loop for every number",
  needs: "Python Basic",
  lessons: [
    {
      slug: "list-in-one-line",
      title: "A list in one line",
      summary: "Turn a loop that fills a list into one line",
      blocks: [
        {
          kind: "read",
          title: "The loop moves inside",
          body: "You often make a new list out of an old one: start empty, loop, append. Python has a short way to write that, called a list comprehension. Read it from the `for`: for every price in `prices`, put `price * 2` in the new list. The old list stays as it is. With an `if` at the end, only some of the items get in.",
          code: {
            lang: "python",
            src: "prices = [3, 8, 5]\n\n# the long way\ndoubled = []\nfor price in prices:\n    doubled.append(price * 2)\n\n# the same in one line\ndoubled = [price * 2 for price in prices]\nprint(doubled) # [6, 16, 10]\n\ncheap = [p for p in prices if p < 6]\nprint(cheap) # [3, 5]",
          },
        },
        {
          kind: "write",
          title: "Badges for the guests",
          prompt:
            "Every guest gets a badge with a greeting on it. Make the list `badges` out of `guests`, in one line",
          lang: "py",
          before: 'guests = ["Ana", "Budi", "Citra"]\n',
          after: "\nprint(badges)",
          solution: 'badges = [f"Hi {name}" for name in guests]',
          expected: "['Hi Ana', 'Hi Budi', 'Hi Citra']",
          needs: {
            match: /\[(?:[^[\]]|\[[^[\]]*\])*\bfor\b/,
            say: "The list is right. Now write it as one line, with the loop inside the square brackets",
          },
          cases: [
            {
              when: "only Dodi comes",
              before: 'guests = ["Dodi"]\n',
              expected: "['Hi Dodi']",
            },
          ],
          hints: [
            "Each name goes in, and a slightly longer text comes out",
            "Between the square brackets, first comes what you want in the new list, then the loop",
            "It's badges = [ ], and inside it an f-string with the name in a blank, followed by for name in guests",
          ],
        },
        {
          kind: "quiz",
          title: "In front or at the end",
          question: "What does this print?",
          code: {
            lang: "python",
            src: "ages = [4, 19, 2]\nprint([age > 3 for age in ages])",
          },
          options: ["[4, 19]", "[True, True, False]", "[False, False, True]"],
          answer: 1,
          why: "What's in front of the for goes into the list, and here that's the answer to a check. To keep the ages themselves, the check goes at the end, after an if",
        },
        {
          kind: "write",
          title: "The long runs in meters",
          prompt:
            "`runs` is in kilometers. Make `far`, with only the runs over 5 kilometers, each one in meters",
          lang: "py",
          before: "runs = [3, 8, 5, 12]\n",
          after: "\nprint(far)",
          solution: "far = [run * 1000 for run in runs if run > 5]",
          expected: "[8000, 12000]",
          cases: [
            {
              when: "nobody ran far",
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
            "Two things happen to a run: is it kept, and what does it turn into?",
            "What it turns into goes in front of the for, and the check goes after an if at the end. The check still sees kilometers",
            "It's run * 1000, then for run in runs, then if run > 5, all between square brackets",
          ],
        },
        {
          kind: "sort",
          title: "When a loop is better",
          question: "How would you write each of these?",
          groups: ["Comprehension", "Normal loop"],
          items: [
            {
              text: "Print a greeting for every guest",
              group: 1,
              why: "Something happens here, but nothing new is made. You'd be left with a list full of None",
            },
            {
              text: "Get the email address out of every user in a list of dictionaries",
              group: 0,
              why: "One new value for each user, in the same order, and together they make a list",
            },
            {
              text: "Try passwords one by one, and stop at the first that works",
              group: 1,
              why: "You stop halfway here, and a list between brackets always goes over all of them",
            },
            {
              text: "Keep only the names that are longer than five letters",
              group: 0,
              why: "The items stay what they are, and one check decides who gets in",
            },
            {
              text: "Follow the money in an account through a hundred payments",
              group: 1,
              why: "Every round needs what the round before it left behind",
            },
          ],
          hint: "Does every item turn into at most one value in a new list, without looking at the other items?",
        },
      ],
    },
    {
      slug: "two-at-once",
      title: "Two at once",
      summary: "Walk along pairs and hand back two answers",
      blocks: [
        {
          kind: "read",
          title: "Values that travel together",
          body: "A tuple is a few values that belong together, with commas between them. It's like a list that can't change. Write as many names as there are values, and you've taken it apart. That's called unpacking, and a `for` can do it too: `.items()` gives every key with its value, and `zip` walks along two lists side by side.",
          code: {
            lang: "python",
            src: 'spot = (3, 7)\nrow, seat = spot\nprint(seat) # 7\n\nstock = {"tea": 4, "milk": 0}\nfor name, left in stock.items():\n    print(name, left) # tea 4, then milk 0\n\nnames = ["Ana", "Budi"]\nages = [31, 28]\nfor name, age in zip(names, ages):\n    print(name, age) # Ana 31, then Budi 28',
          },
        },
        {
          kind: "write",
          title: "What has to be ordered",
          prompt:
            "Print the name of every product that has fewer than 3 left, each on its own line",
          lang: "py",
          before: 'stock = {"tea": 4, "milk": 0, "sugar": 2}\n',
          solution:
            "for name, left in stock.items():\n    if left < 3:\n        print(name)",
          expected: "milk\nsugar",
          cases: [
            {
              when: "there are exactly 3 of everything",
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
            "You need the number to decide, and the name to print",
            "In the reading step, .items() gives both at the same time, and the for has a name for each",
            "It's for name, left in stock.items(), then an if on left, and print the name inside it",
          ],
        },
        {
          kind: "write",
          title: "How far off",
          prompt:
            "Slot by slot, `guesses` belongs to `real`. Make the list `misses`, with each guess minus the real price",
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
            "You need the first of one list with the first of the other, then both seconds",
            "zip hands you a pair for each slot, and you can give its two parts a name",
            "Between square brackets: g - r, then for g, r in zip(guesses, real)",
          ],
        },
        {
          kind: "quiz",
          title: "One list is longer",
          question:
            "Three names, but only two ages. How often does the loop run?",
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
          why: "zip stops at the end of the shortest list and doesn't say so. zip(names, ages, strict=True) makes it an error, which is safer when they have to match",
        },
        {
          kind: "write",
          title: "Two answers from one function",
          prompt:
            "`min` gives the smallest value of a list and `max` the biggest. Write the inside of `ends`, so the last lines get both",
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
            "The line below unpacks what comes back into two names. So what has to come back?",
            "A function stops at its first return, so both values have to be in the same one",
            "It's one return, with the smallest, a comma and the biggest",
          ],
        },
      ],
    },
    {
      slug: "named-arguments",
      title: "Say which is which",
      summary: "Give values a name when you call a function",
      blocks: [
        {
          kind: "read",
          title: "What does True mean here",
          body: '`book("Ana", 2, True)` works, but nobody can tell what `True` is for. So say it: `window=True`. Values with a name come last, in any order. The `def` line can also give a parameter a default, and then you can leave it out. Machine learning tools have dozens of those, and people only write the few they change.',
          code: {
            lang: "python",
            src: 'def book(name, people=2, window=False):\n    print(name, people, window)\n\nbook("Ana") # Ana 2 False\nbook("Budi", 4) # Budi 4 False\nbook("Citra", window=True) # Citra 2 True',
          },
        },
        {
          kind: "write",
          title: "The usual coffee",
          prompt:
            "Most people want one shot and no sugar, so they shouldn't have to say it. Write the first line of `coffee`, so all three calls work",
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
            "The print line uses three names. Which of them does every call give a value?",
            "A default is written in the def line, with an equals sign right after the name",
            "Start with def coffee(size, and give shots the default 1 and sugar the default False. It ends with a colon",
          ],
        },
        {
          kind: "write",
          title: "Only the urgent part",
          prompt:
            "Send the text `Server is down` to the team as an urgent message, and keep every other setting as it is. Someone who reads your line has to see what's switched on",
          lang: "py",
          before:
            'def send(text, to="team", copy=False, urgent=False):\n    print(text, "/", to, "/", copy, "/", urgent)\n',
          solution: 'send("Server is down", urgent=True)',
          expected: "Server is down / team / False / True",
          needs: {
            match: /urgent\s*=\s*True/,
            say: "It works, but a reader can't see what True is for. Say its name, and leave out what doesn't change",
          },
          hints: [
            "Three of the four settings are already what you want, or have no default",
            "Without a name, a second value would go to to. You want to skip that one",
            "Call send with the text, and after a comma urgent=True",
          ],
        },
        {
          kind: "quiz",
          title: "The call that breaks",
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
          why: "Values without a name go by their place, so they come first. After a value with a name, Python can't tell anymore which place is next",
        },
        {
          kind: "quiz",
          title: "Read someone else's code",
          question:
            "This line comes from a machine learning program. The tool has more than ten settings. What does the line tell you?",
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
          why: "Every setting has a default, so you only read what someone chose on purpose. With names, the order says nothing",
        },
      ],
    },
    {
      slug: "two-tags",
      title: "Two tags on one list",
      summary: "Find out why a list changes by itself",
      blocks: [
        {
          kind: "read",
          title: "Another tag isn't another list",
          body: "A variable is a name tag. `b = a` hangs a second tag on the same list, it doesn't make a new one. So what you add through `b` is there through `a` too. `a.copy()` does make a new list, with the same items in it. Numbers and text can't change, so there you never notice: you only move a tag.",
          figure: "two-tags",
          code: {
            lang: "python",
            src: "a = [1, 2]\nb = a\nb.append(3)\nprint(a) # [1, 2, 3]\n\nc = a.copy()\nc.append(4)\nprint(a) # [1, 2, 3]",
          },
        },
        {
          kind: "write",
          title: "Tomorrow has soup",
          prompt:
            "Tomorrow's menu is today's menu with `soup` at the end. Make `tomorrow`, and leave today's menu alone",
          lang: "py",
          before: 'today = ["rice", "fish"]\n',
          after: "\nprint(today)\nprint(tomorrow)",
          solution: 'tomorrow = today.copy()\ntomorrow.append("soup")',
          expected: "['rice', 'fish']\n['rice', 'fish', 'soup']",
          cases: [
            {
              when: "there's only noodles today",
              before: 'today = ["noodles"]\n',
              expected: "['noodles']\n['noodles', 'soup']",
            },
          ],
          hints: [
            "If today changes as well, both names are on the same list",
            "First make a list of its own for tomorrow. The reading step shows how",
            "tomorrow is today.copy(). append gives nothing back, so the soup goes in on a line of its own: tomorrow.append",
          ],
        },
        {
          kind: "trace",
          title: "Change it or replace it",
          prompt:
            "`b = a` gives one value two names. Fill in the values to see when both names notice a change",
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
          title: "The list that remembers",
          body: "Python makes a default once, when it reads the `def` line, and not again for every call. With a list as the default, all calls share that one list, and it keeps growing. So people write `None` as the default, and make a new list inside. `is None` asks if a value is `None`.",
          code: {
            lang: "python",
            src: "# wrong: one list for every call\ndef note(text, notes=[]):\n    notes.append(text)\n    return notes\n\nprint(note(\"call Ana\")) # ['call Ana']\nprint(note(\"buy tea\")) # ['call Ana', 'buy tea']",
          },
        },
        {
          kind: "write",
          title: "A fresh cart for everyone",
          prompt:
            "Without a cart, someone gets a new empty one. With a cart, theirs is used. Write the lines that are missing",
          lang: "py",
          before: "def add(item, cart=None):",
          after:
            '    cart.append(item)\n    return cart\n\nprint(add("tea"))\nprint(add("milk"))\nprint(add("rice", ["salt"]))',
          solution: "    if cart is None:\n        cart = []",
          expected: "['tea']\n['milk']\n['salt', 'rice']",
          cases: [
            {
              when: "someone brings an empty cart of their own",
              after:
                '    cart.append(item)\n    return cart\n\nmine = []\nadd("tea", mine)\nadd("rice", mine)\nprint(mine)',
              expected: "['tea', 'rice']",
            },
          ],
          hints: [
            "Only one of the two kinds of calls needs a new list",
            "Which value does cart have when nobody gives one? Check for exactly that value, because an empty cart is a cart too",
            "It's an if on cart is None, and inside it cart gets a new empty list",
          ],
        },
      ],
    },
    {
      slug: "read-a-file",
      title: "Read a file",
      summary: "Get rows out of a file and numbers out of text",
      blocks: [
        {
          kind: "read",
          title: "A table made of text",
          body: "A .csv file is a table as plain text: a line per row, commas in between, the column names on top. `import csv` brings in a tool that reads it. `with open` opens the file and closes it again when its block ends. `DictReader` turns each line into a dictionary. Everything in it is text, so `int` and `float` have to make numbers of it.",
          code: {
            lang: "python",
            src: '# team.csv starts with:\n# name,age\n# Ana,31\nimport csv\n\nwith open("team.csv") as f:\n    for row in csv.DictReader(f):\n        print(row["name"]) # Ana\n        print(int(row["age"]) + 1) # 32',
          },
        },
        {
          kind: "write",
          title: "Read the menu aloud",
          prompt:
            "Print every drink on the menu with its price behind it, each on its own line",
          lang: "py",
          files: [csv("menu.csv", "drink,price", "tea,2", "latte,4.5")],
          before: "import csv\n",
          solution:
            'with open("menu.csv") as f:\n    for row in csv.DictReader(f):\n        print(row["drink"], row["price"])',
          expected: "tea 2\nlatte 4.5",
          cases: [
            {
              when: "there's one more drink",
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
            "Open the file, then go over its rows. Each row knows its values by the names in the first line of the file",
            "The reading step does the same with another file. Mind the spaces: the loop is inside the with, and the print is inside the loop",
            'with open("menu.csv") as f, in it for row in csv.DictReader(f), and in that print row["drink"] and row["price"]',
          ],
        },
        {
          kind: "quiz",
          title: "Twice the price",
          question: "In the file, the price of tea is 3. What does this print?",
          code: {
            lang: "python",
            src: 'for row in csv.DictReader(f):\n    print(row["price"] * 2)',
          },
          options: ["6", "33", "It's an error"],
          answer: 1,
          why: "What comes out of a file is text, and text times 2 is that text twice. No error, just a wrong number, so turn it into a number first",
        },
        {
          kind: "write",
          title: "What the day brought in",
          prompt:
            "Every row of the file is one order. Add up what they all bring in, the price times the cups",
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
              when: "it was a quiet day",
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
            "It's a total that grows in a loop, and the loop goes over the rows of the file",
            "Both columns are text. A price can have a point in it, a number of cups can't",
            'In the loop, add float(row["price"]) times int(row["cups"]) to total',
          ],
        },
        {
          kind: "quiz",
          title: "After the block",
          question: "The loop isn't inside the `with`. What happens?",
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
          why: "DictReader only reads a line when the loop asks for one, and by then the file is closed. Put the loop inside the with, or keep all rows first with list(csv.DictReader(f))",
        },
      ],
    },
    {
      slug: "when-it-goes-wrong",
      title: "When it goes wrong",
      summary: "Skip one bad row without hiding real mistakes",
      blocks: [
        {
          kind: "read",
          title: "A net under one step",
          body: '`float("n/a")` stops your whole program with a `ValueError`. Put that line in a `try`, and Python jumps to the `except` instead and goes on below it. Name the error you expect there, because that\'s the only kind it catches. An `except` without a name also catches your own typos, and then nobody ever hears about them.',
          code: {
            lang: "python",
            src: 'for text in ["3.5", "n/a", "4"]:\n    try:\n        print(float(text))\n    except ValueError:\n        print("skipped", text)\n# 3.5\n# skipped n/a\n# 4.0',
          },
        },
        {
          kind: "write",
          title: "Add up what can be added",
          prompt:
            "Some of these prices were never filled in. Add up the ones that are numbers, and count the others in `skipped`",
          lang: "py",
          before: 'prices = ["12", "", "8.5", "n/a"]\ntotal = 0\nskipped = 0\n',
          after: "\nprint(total, skipped)",
          solution:
            "for text in prices:\n    try:\n        total += float(text)\n    except ValueError:\n        skipped += 1",
          expected: "20.5 2",
          needs: {
            match: /except\s*\(?[^:\n]*\bValueError/,
            say: "The numbers are right, but this net also catches your own typos. Name the error you expect",
          },
          cases: [
            {
              when: "every price is fine",
              before: 'prices = ["3", "4"]\ntotal = 0\nskipped = 0\n',
              expected: "7.0 0",
            },
            {
              when: "the first one is bad",
              before: 'prices = ["?", "10", "5"]\ntotal = 0\nskipped = 0\n',
              expected: "15.0 1",
            },
          ],
          hints: [
            "One bad price shouldn't stop the others. So where does the net go, around the loop or inside it?",
            "Inside the loop, try to add the number. What happens in the except is your count",
            "for text in prices, then try with total += float(text), then except ValueError with skipped += 1",
          ],
        },
        {
          kind: "quiz",
          title: "Where did the money go",
          question:
            "There's a typo in this code, and `pass` means do nothing. What do you see when it runs?",
          code: {
            lang: "python",
            src: 'total = 0\nfor text in ["1", "2"]:\n    try:\n        total += flaot(text)\n    except:\n        pass\nprint(total)',
          },
          options: ["3.0", "An error about flaot", "0"],
          answer: 2,
          why: "Every round fails on the typo, and an except without a name hides it. With except ValueError you'd see the error right away",
        },
        {
          kind: "read",
          title: "Stop before it gets worse",
          body: "Some mistakes don't break anything. A discount of 500 percent just gives a price below zero, and somebody finds out a month later. `raise` stops right there, with an error of your own and a text that says what's wrong. Whoever called your function can catch it, or fix what they sent.",
          code: {
            lang: "python",
            src: 'def book(people):\n    if people < 1:\n        raise ValueError("too few people")\n    return people\n\nbook(0) # ValueError: too few people',
          },
        },
        {
          kind: "write",
          title: "No strange discounts",
          prompt:
            "A discount is between 0 and 100, and both ends are fine. For anything else, stop with a ValueError that says `not a discount`. Below, `as error` gives that error a name, so its text can be printed",
          lang: "py",
          before: "def price_after(price, percent):",
          after:
            '    return price - price * percent / 100\n\nfor percent in [10, 500]:\n    try:\n        print("price", price_after(50, percent))\n    except ValueError as error:\n        print("stopped:", error)',
          solution:
            '    if percent < 0 or percent > 100:\n        raise ValueError("not a discount")',
          expected: "price 45.0\nstopped: not a discount",
          cases: [
            {
              when: "it's 0, 100, -1 or 101 percent",
              after:
                '    return price - price * percent / 100\n\nfor percent in [0, 100, -1, 101]:\n    try:\n        print("price", price_after(50, percent))\n    except ValueError as error:\n        print("stopped:", error)',
              expected:
                "price 50.0\nprice 0.0\nstopped: not a discount\nstopped: not a discount",
            },
            {
              when: "it's 12.5 percent",
              after:
                "    return price - price * percent / 100\n\nprint(price_after(50, 12.5))",
              expected: "43.75",
            },
          ],
          hints: [
            "Check the value before the line that uses it",
            "Two things are wrong with a discount: it's too low or it's too high. Then raise, like in the reading step",
            'If percent is under 0 or over 100, raise ValueError("not a discount")',
          ],
        },
        {
          kind: "sort",
          title: "Catch it or not",
          question:
            "You read a file with 900 orders for a report. What do you do with each of these?",
          groups: ["Skip and count", "Let it stop"],
          items: [
            {
              text: "One order has a question mark where the price should be",
              group: 0,
              why: "One row out of 900 is bad, and you know exactly which error it gives. The report can say it's missing",
            },
            {
              text: "The column you read is called `cost` in this file",
              group: 1,
              why: "It fails for all 900 rows, so the report would be empty and still look finished",
            },
            {
              text: "A date says February 30",
              group: 0,
              why: "Somebody made a typo in one row. The others are still good, as long as you say how many you left out",
            },
            {
              text: "The file isn't there",
              group: 1,
              why: "There's nothing to report on, so an error is the honest answer",
            },
            {
              text: "Your own code calls a function by the wrong name",
              group: 1,
              why: "That's a bug and not bad data. You want to hear about it at once",
            },
          ],
          hint: "Is one row bad, or is something wrong with the whole job?",
        },
      ],
    },
    {
      slug: "use-whats-there",
      title: "Use what's there",
      summary: "Bring in code that somebody already wrote",
      blocks: [
        {
          kind: "read",
          title: "A toolbox for every job",
          body: "A module is a file full of code that's ready to use, and Python comes with about 200. `import statistics` brings in the whole box, and you write its name in front of each tool. `from collections import Counter` takes out one tool, without the box. `Counter` counts how often each value is in a list. A date from text can say its month.",
          code: {
            lang: "python",
            src: 'import statistics\nfrom collections import Counter\nfrom datetime import date\n\nprint(statistics.median([2, 3, 40])) # 3\n\nvotes = Counter(["tea", "milk", "tea"])\nprint(votes["tea"]) # 2\nprint(votes.most_common(1)) # [(\'tea\', 2)]\n\nday = date.fromisoformat("2026-03-09")\nprint(day.month) # 3',
          },
        },
        {
          kind: "write",
          title: "The best seller",
          prompt:
            "Print the drink that was sold most, and how often. `most_common` from the reading step gives a list with one pair in it",
          lang: "py",
          before: 'sold = ["tea", "latte", "tea", "cocoa", "latte", "tea"]\n',
          solution:
            "from collections import Counter\n\nname, times = Counter(sold).most_common(1)[0]\nprint(name, times)",
          expected: "tea 3",
          cases: [
            {
              when: "cocoa sells best",
              before: 'sold = ["tea", "cocoa", "cocoa"]\n',
              expected: "cocoa 2",
            },
          ],
          hints: [
            "Counting by hand takes a dictionary and a loop. There's a tool for it, and it has to be brought in first",
            "most_common(1) is a list, the first thing in it is a pair, and a pair can be unpacked into two names",
            "Import Counter from collections. Then name, times = Counter(sold).most_common(1)[0], and print both",
          ],
        },
        {
          kind: "quiz",
          title: "One big order",
          question:
            "Four people bought a drink and one bought a coffee machine. Which number tells you what a normal sale is?",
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
          why: "Nobody paid anything close to 20.4. The mean is pulled up by one big value, and the median only looks at who's in the middle",
        },
        {
          kind: "write",
          title: "Days on the road",
          prompt:
            "Print how many days the package took. One date minus another gives a stretch of time, and `.days` is the number in it, without parentheses",
          lang: "py",
          before:
            'from datetime import date\n\nsent = "2026-02-26"\narrived = "2026-03-03"\n',
          solution:
            "trip = date.fromisoformat(arrived) - date.fromisoformat(sent)\nprint(trip.days)",
          expected: "5",
          cases: [
            {
              when: "it's 2024, when February had 29 days",
              before:
                'from datetime import date\n\nsent = "2024-02-26"\narrived = "2024-03-03"\n',
              expected: "6",
            },
            {
              when: "it arrives the same day",
              before:
                'from datetime import date\n\nsent = "2026-05-01"\narrived = "2026-05-01"\n',
              expected: "0",
            },
          ],
          hints: [
            "Counting the days of each month yourself goes wrong in February. Let the dates do it",
            "sent and arrived are still text. The reading step turns such a text into a date",
            "Take date.fromisoformat(sent) away from date.fromisoformat(arrived), and print .days of what you get",
          ],
        },
        {
          kind: "write",
          title: "A file of your own",
          prompt:
            "`tax.py` is a module too, because you can import any Python file next to yours. Use the function in it to print what something of 50 costs with tax",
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
              when: "the tax goes up to 20",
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
            "It works like the modules that come with Python. The name is the file without .py",
            "After import tax, the function is still inside the box. How do you reach a tool in a box?",
            "Import tax, then print tax.with_tax(50)",
          ],
        },
      ],
    },
    {
      slug: "classes",
      title: "Your own kind of thing",
      summary: "Keep data and the code that works on it together",
      blocks: [
        {
          kind: "read",
          title: "One mold and many cakes",
          body: "A class is a cake mold. You write it once, and every call gives you an object with its own values. `__init__` runs when an object is made and puts the first values on it. `self` is the object you're working on. A function in a class is called a method, and Python fills in `self` for you.",
          figure: "mold",
          code: {
            lang: "python",
            src: 'class Cake:\n    def __init__(self, kind):\n        self.kind = kind\n        self.cherries = 0\n\n    def add(self):\n        self.cherries += 1\n\na = Cake("lemon")\nb = Cake("lemon")\na.add()\na.add()\nprint(a.cherries, b.cherries) # 2 0',
          },
        },
        {
          kind: "write",
          title: "A new water tank",
          prompt:
            "Write the class `Tank`. A new tank gets a `size` and remembers it, and it starts with 0 `liters`",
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
            "It has the same shape as the cake in the reading step: a class line, and in it the function that runs when one is made",
            "A plain size = size is gone when the function ends. A value stays when it's on the object itself",
            "class Tank, in it def __init__(self, size), and in that two lines: size goes on self.size and 0 on self.liters",
          ],
        },
        {
          kind: "write",
          title: "Never over the edge",
          prompt:
            "Write the inside of `fill`, so the tank gets more water. What doesn't fit runs over, so there's never more in it than its size",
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
              when: "two small buckets are too much together",
              after:
                "\ntank = Tank(40)\ntank.fill(30)\ntank.fill(30)\nprint(tank.liters)",
              expected: "40",
            },
          ],
          hints: [
            "Two things can change the water: more goes in, and some runs over",
            "Both the water and the size are on self. A name without self is only there inside this function",
            "Add amount to self.liters. If that's more than self.size, set self.liters to self.size",
          ],
        },
        {
          kind: "quiz",
          title: "The other tank",
          question: "What does this print?",
          code: {
            lang: "python",
            src: "a = Tank(40)\nb = Tank(40)\na.fill(10)\nprint(b.liters)",
          },
          options: ["10", "It's an error", "0"],
          answer: 2,
          why: "Each call to Tank makes a new object with its own liters. Only b = a would give one tank two names",
        },
        {
          kind: "write",
          title: "A model is an object",
          prompt:
            "Machine learning tools look like this: `fit` learns something and keeps it, `predict` uses it later. This one is lazy and guesses the average for every house. They want a table, so every house is a row of its own. Write the inside of `predict`, so it gives back a list with one guess per house",
          lang: "py",
          before:
            "class LazyModel:\n    def fit(self, rows, prices):\n        self.average = sum(prices) / len(prices)\n\n    def predict(self, rows):",
          after:
            "\nmodel = LazyModel()\nmodel.fit([[50], [100]], [200, 400])\nprint(model.predict([[70], [80], [90]]))",
          solution: "        return [self.average for row in rows]",
          expected: "[300.0, 300.0, 300.0]",
          cases: [
            {
              when: "it learns from other prices and guesses for one house",
              after:
                "\nmodel = LazyModel()\nmodel.fit([[50], [80], [90]], [100, 300, 800])\nprint(model.predict([[60]]))",
              expected: "[400.0]",
            },
          ],
          hints: [
            "What fit found out is still on the object",
            "It's the same guess every time, as often as there are rows. You know a short way to make a list out of another one",
            "Return a list in one line: self.average, for row in rows",
          ],
        },
        {
          kind: "sort",
          title: "Class or dictionary",
          question: "What would you use for each of these?",
          groups: ["Dictionary", "Class"],
          items: [
            {
              text: "One row of a file, that's read once and then printed",
              group: 0,
              why: "It's only a few values with names. Nothing is done with them that needs code of its own",
            },
            {
              text: "A cart that can add, remove and total, used all over a program",
              group: 1,
              why: "The same data always comes with the same three actions, so they belong in one place",
            },
            {
              text: "How many pieces are left of every product",
              group: 0,
              why: "You look up a number by a name that's only known when the program runs",
            },
            {
              text: "Something that learns from data first, and answers questions later",
              group: 1,
              why: "It has to remember what it learned between two calls, and there can be more than one of them",
            },
            {
              text: "The answer of a server: a name, a city and an age",
              group: 0,
              why: "It arrives as names with values, and you only read them",
            },
          ],
          hint: "Is it only values with names, or do certain actions always come along with them?",
        },
      ],
    },
    {
      slug: "numbers-in-bulk",
      title: "Numbers in bulk",
      summary: "Do the same thing to every number at once",
      blocks: [
        {
          kind: "read",
          title: "One move for all of them",
          body: "Most machine learning in Python is built on NumPy. Its array is a row of numbers that acts as one: `prices * 2` doubles them all, without a loop. A check answers for each one too. `True` counts as 1 and `False` as 0, so the mean of a check is the part that passes, and 0.5 is half. People call it `np` for short.",
          code: {
            lang: "python",
            src: "import numpy as np\n\nprices = np.array([3, 8, 5, 2])\nprint(prices * 2) # [ 6 16 10  4]\nprint(prices.max()) # 8\nprint(prices.mean()) # 4.5\nprint(prices > 4) # [False  True  True False]\nprint(np.mean(prices > 4)) # 0.5",
          },
        },
        {
          kind: "quiz",
          title: "A list and an array",
          question: "What do these two lines print?",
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
          why: "A list is a shelf of anything, so times 2 means two of them. An array is numbers, so times 2 is math. Without commas in the output, you're looking at an array",
        },
        {
          kind: "write",
          title: "Shrink the sizes",
          prompt:
            "Make `small`, with every size divided by the biggest one, so all of them end up between 0 and 1",
          lang: "py",
          before:
            "import numpy as np\n\nsizes = np.array([50, 100, 150, 200])\n",
          after: "\nprint(small)",
          solution: "small = sizes / sizes.max()",
          expected: "[0.25 0.5  0.75 1.  ]",
          cases: [
            {
              when: "the biggest one comes first",
              before: "import numpy as np\n\nsizes = np.array([80, 20, 40])\n",
              expected: "[1.   0.25 0.5 ]",
            },
          ],
          hints: [
            "Dividing goes for all of them at once, so there's no loop here",
            "The reading step shows how to ask an array for its biggest number",
            "small is sizes divided by sizes.max()",
          ],
        },
        {
          kind: "write",
          title: "How wrong in one number",
          prompt:
            "Print how wrong these guesses are as one number: the mean of every miss times itself. Two arrays subtract slot by slot, and `** 2` multiplies a number by itself",
          lang: "py",
          before:
            "import numpy as np\n\nguesses = np.array([200, 400, 600, 800])\nreal = np.array([220, 380, 620, 790])\n",
          solution: "print(np.mean((guesses - real) ** 2))",
          expected: "325.0",
          cases: [
            {
              when: "the guesses are right",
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
            "Three small steps: the misses, each one times itself, and then the mean",
            "First comes the subtraction, so it needs its own parentheses before ** 2",
            "Print np.mean of (guesses - real) ** 2",
          ],
        },
        {
          kind: "write",
          title: "Only the long calls",
          prompt:
            "Between square brackets, a check keeps only what passes: `a[a > 4]`. Print how many of these calls took over 10 minutes, and then their mean",
          lang: "py",
          before:
            "import numpy as np\n\ncalls = np.array([3, 25, 10, 15, 2])\n",
          solution:
            "long = calls[calls > 10]\nprint(len(long))\nprint(long.mean())",
          expected: "2\n20.0",
          cases: [
            {
              when: "almost everyone talks for long",
              before:
                "import numpy as np\n\ncalls = np.array([11, 12, 19, 9])\n",
              expected: "3\n14.0",
            },
          ],
          hints: [
            "First get an array with only the long ones. After that it's two short questions about it",
            "The check goes between the square brackets, with the name of the array in it again",
            "Keep calls[calls > 10] in a variable. Print its len, and then its .mean()",
          ],
        },
        {
          kind: "quiz",
          title: "One that isn't a number",
          question:
            "Somebody typed `nan` in a file. `float` accepts it, and it stands for not a number. What does this print?",
          code: {
            lang: "python",
            src: 'heights = np.array([2.0, float("nan"), 4.0])\nprint(heights.mean())',
          },
          options: ["3.0", "nan", "It's an error"],
          answer: 1,
          why: "Anything you calculate with nan becomes nan, without an error, so a try doesn't catch it. np.isnan(heights) tells you where they are. Look for them before you trust a mean",
        },
        {
          kind: "quiz",
          title: "Three and two",
          question: "What does this print?",
          code: {
            lang: "python",
            src: "a = np.array([1, 2, 3])\nb = np.array([10, 20])\nprint(a + b)",
          },
          options: ["[11 22  3]", "It's an error", "[11 22]"],
          answer: 1,
          why: "Arrays add slot by slot, and the 3 has no partner. zip would drop it without a word, NumPy stops and tells you both sizes. Some other sizes do fit, and that's in Shapes that fit",
        },
      ],
    },
    {
      slug: "rows-and-columns",
      title: "Rows and columns",
      summary: "Take a column and squeeze a table the right way",
      blocks: [
        {
          kind: "read",
          title: "Which way it's squeezed",
          body: "A table is an array of rows, and `shape` says how many rows and columns. `t[0]` is the first row. `t[:, 1]` is column 1, because `:` means every row. A sum can go two ways. `axis=0` squeezes all rows into one, so you get a number per column. `axis=1` squeezes the columns, so you get one per row.",
          figure: "squeeze",
          code: {
            lang: "python",
            src: "import numpy as np\n\n# a row per day: tea, latte\nt = np.array([[3, 10], [5, 20], [4, 30]])\nprint(t.shape) # (3, 2)\nprint(t[0]) # [ 3 10]\nprint(t[:, 1]) # [10 20 30]\nprint(t.sum(axis=0)) # [12 60]\nprint(t.sum(axis=1)) # [13 25 34]",
          },
        },
        {
          kind: "quiz",
          title: "How many numbers",
          question:
            "`houses` has 200 rows and 3 columns: size, rooms and price. How many numbers does `houses.mean(axis=0)` give?",
          options: ["1", "3", "200"],
          answer: 1,
          why: "axis=0 squeezes the 200 rows into one, so what's left is a mean for each column. axis=1 would mix size, rooms and price of one house, which means nothing",
        },
        {
          kind: "write",
          title: "The price of a square meter",
          prompt:
            "The columns are size, rooms and price. Print the price per square meter of every house, all at once",
          lang: "py",
          before:
            "import numpy as np\n\nhouses = np.array([\n    [50, 2, 200],\n    [100, 3, 300],\n    [80, 3, 400],\n])\n",
          solution: "print(houses[:, 2] / houses[:, 0])",
          expected: "[4. 3. 5.]",
          cases: [
            {
              when: "there are two other houses",
              before:
                "import numpy as np\n\nhouses = np.array([\n    [40, 1, 100],\n    [60, 2, 90],\n])\n",
              expected: "[2.5 1.5]",
            },
          ],
          hints: [
            "It's one column divided by another one",
            "houses[2] is a whole house. For a column, say every row first, then the number of the column",
            "Print houses[:, 2] divided by houses[:, 0]",
          ],
        },
        {
          kind: "write",
          title: "Every column on its own scale",
          prompt:
            "Sizes go up to 200 and rooms up to 4. Make `scaled`, with every column divided by its own biggest number. NumPy uses a row with one number per column for every row of the table",
          lang: "py",
          before:
            "import numpy as np\n\ntable = np.array([\n    [50, 1],\n    [100, 3],\n    [200, 4],\n])\n",
          after: "\nprint(scaled)",
          solution: "scaled = table / table.max(axis=0)",
          expected: "[[0.25 0.25]\n [0.5  0.75]\n [1.   1.  ]]",
          cases: [
            {
              when: "the numbers are different",
              before:
                "import numpy as np\n\ntable = np.array([\n    [10, 6],\n    [5, 8],\n])\n",
              expected: "[[1.   0.75]\n [0.5  1.  ]]",
            },
          ],
          hints: [
            "You need two biggest numbers, one for each column",
            "max takes an axis too, just like sum. Which one leaves a number per column?",
            "scaled is table divided by table.max(axis=0)",
          ],
        },
        {
          kind: "quiz",
          title: "Rain per week",
          question:
            "`rain` has a row for every week and a column for every day. You want the total of each week. Which one is it?",
          options: ["rain.sum(axis=1)", "rain.sum(axis=0)", "rain.sum()"],
          answer: 0,
          why: "The days have to be squeezed together, and those are the columns. axis=0 gives all Mondays together, all Tuesdays together, and so on",
        },
        {
          kind: "write",
          title: "Rows that pass",
          prompt:
            "A check on one column can pick whole rows. Print the mean price of the houses with 3 rooms or more. The columns are size, rooms and price",
          lang: "py",
          before:
            "import numpy as np\n\nhouses = np.array([\n    [50, 2, 200],\n    [100, 3, 300],\n    [80, 4, 400],\n    [40, 1, 150],\n])\n",
          solution: "big = houses[houses[:, 1] >= 3]\nprint(big[:, 2].mean())",
          expected: "350.0",
          cases: [
            {
              when: "the biggest house has few rooms",
              before:
                "import numpy as np\n\nhouses = np.array([\n    [200, 2, 900],\n    [50, 3, 100],\n    [60, 3, 200],\n    [70, 4, 600],\n])\n",
              expected: "300.0",
            },
          ],
          hints: [
            "First keep the rows you need, then look at one column of them",
            "The check is about the rooms, so about houses[:, 1]. It goes between square brackets after houses",
            "Keep houses[houses[:, 1] >= 3] in a variable, and print the mean of its column 2",
          ],
        },
      ],
    },
    {
      slug: "shapes-that-fit",
      title: "Shapes that fit",
      summary: "Cut a table for a model and catch a wrong shape",
      blocks: [
        {
          kind: "read",
          title: "What it knows and what it guesses",
          body: "A model gets two things: a table with what you know, and a row of numbers with the answers. By custom they're called `X` and `y`. You cut them out of one table with a `:`. `t[:2]` is every row before row 2, and `t[:, :2]` every column before column 2. Counting from the end works too, so `:-1` is all but the last.",
          code: {
            lang: "python",
            src: "import numpy as np\n\n# size, rooms, price\nt = np.array([\n    [50, 2, 200],\n    [90, 3, 350],\n    [70, 3, 280],\n])\nprint(t[:2]) # the first two houses\nprint(t[:, :2]) # size and rooms\nprint(t[:, -1]) # [200 350 280]\nprint(t[:, -1].shape) # (3,)",
          },
        },
        {
          kind: "write",
          title: "Ready for a model",
          prompt:
            "The last column is the price, and all the others are what you know about a house. Cut `houses` into `X` and `y`, for a table with any number of columns",
          lang: "py",
          before:
            "import numpy as np\n\nhouses = np.array([\n    [50, 2, 200],\n    [90, 3, 350],\n    [70, 3, 280],\n])\n",
          after: "\nprint(X)\nprint(y)",
          solution: "X = houses[:, :-1]\ny = houses[:, -1]",
          expected: "[[50  2]\n [90  3]\n [70  3]]\n[200 350 280]",
          cases: [
            {
              when: "there's one more column",
              before:
                "import numpy as np\n\nhouses = np.array([\n    [50, 2, 1, 200],\n    [90, 3, 2, 350],\n])\n",
              expected: "[[50  2  1]\n [90  3  2]]\n[200 350]",
            },
          ],
          hints: [
            "Both take every row. They only differ in the columns",
            "The table can get wider, so count from the end. One of the two is a single column, the other is everything before it",
            "X is houses[:, :-1] and y is houses[:, -1]",
          ],
        },
        {
          kind: "read",
          title: "A 1 stretches",
          body: "NumPy compares two shapes from the right. Each pair has to be equal, or one of them is 1 and gets used again and again. So a table of `(200, 3)` fits a row of `(3,)`. But a mix-up can pass without an error too: `(3, 1)` is one column, `(3,)` is a row, and together they stretch into 3 by 3.",
          code: {
            lang: "python",
            src: "import numpy as np\n\na = np.array([[1], [2], [3]]) # (3, 1)\nb = np.array([1, 2, 3]) # (3,)\nprint(a - b)\n# [[ 0 -1 -2]\n#  [ 1  0 -1]\n#  [ 2  1  0]]",
          },
        },
        {
          kind: "quiz",
          title: "Perfect guesses and still a loss",
          question:
            "Every guess here is exactly right, but the loss isn't 0. What's going on?",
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
          why: "The two shapes stretch into 9 misses, and only 3 of those are a guess next to its own answer. No error, just a wrong number. When a loss looks strange, print both shapes first",
        },
        {
          kind: "write",
          title: "The right pairs",
          prompt:
            "Some tools give their guesses as a table with one column. Print the loss again, with every guess next to its own real price only",
          lang: "py",
          before:
            "import numpy as np\n\nguesses = np.array([[210], [340], [280]])\nreal = np.array([200, 350, 280])\n",
          solution: "print(np.mean((guesses[:, 0] - real) ** 2))",
          expected: "66.66666666666667",
          cases: [
            {
              when: "all guesses are right",
              before:
                "import numpy as np\n\nguesses = np.array([[1], [2]])\nreal = np.array([1, 2])\n",
              expected: "0.0",
            },
          ],
          hints: [
            "One of the two is a table and the other a row. They have to become the same thing first",
            "The table has only one column. Take that column out, and you have a row of numbers",
            "Use guesses[:, 0] instead of guesses. The rest is the mean of every miss times itself",
          ],
        },
        {
          kind: "quiz",
          title: "A piece of the table",
          question: "What does this print?",
          code: {
            lang: "python",
            src: "t = np.array([[1, 10], [2, 20]])\nprices = t[:, 1]\nprices[0] = 99\nprint(t[0])",
          },
          options: ["[ 1 99]", "[ 1 10]", "It's an error"],
          answer: 0,
          why: "A piece cut out with : is a second tag on the same numbers, not a copy, so the table changes too. Write t[:, 1].copy() when you want to change it on its own",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The messy sales file",
      summary: "Read it, survive the bad rows and report per month",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Dewi's coffee cart",
          body: "Dewi sells drinks from a cart. Her cousin typed three months of sales into a file, late at night. A price is missing here and there, and one date doesn't exist. She wants to know what each month brought in and which drink earns the most. And she wants to hear how many rows you left out, because a total that hides that isn't honest.",
        },
        {
          kind: "write",
          title: "One row at a time",
          prompt:
            "Every value in `row` is text. Write the inside of `read`, so it gives back three values: the number of the month, the drink and the money it brought in. Fewer than 1 cup is a mistake, so stop with a ValueError that says `no cups`",
          lang: "py",
          before: "from datetime import date\n\ndef read(row):",
          after:
            '\nmonth, drink, money = read({"date": "2026-03-05", "drink": "latte", "price": "4.5", "cups": "2"})\nprint(month, drink, money)\ntry:\n    print(read({"date": "2026-03-05", "drink": "tea", "price": "2", "cups": "0"}))\nexcept ValueError as error:\n    print(error)',
          solution:
            '    cups = int(row["cups"])\n    if cups < 1:\n        raise ValueError("no cups")\n    month = date.fromisoformat(row["date"]).month\n    return month, row["drink"], float(row["price"]) * cups',
          expected: "3 latte 9.0\nno cups",
          cases: [
            {
              when: "it's 10 teas in December",
              after:
                '\nmonth, drink, money = read({"date": "2025-12-31", "drink": "tea", "price": "2", "cups": "10"})\nprint(month, drink, money)',
              expected: "12 tea 20.0",
            },
            {
              when: "there are -3 cups",
              after:
                '\ntry:\n    print(read({"date": "2026-03-05", "drink": "tea", "price": "2", "cups": "-3"}))\nexcept ValueError as error:\n    print(error)',
              expected: "no cups",
            },
          ],
          hints: [
            "Four texts come in, and three values go out together",
            "Make a number of the cups first, because the check needs it. A date made from the text knows its own month",
            'Raise ValueError("no cups") when int(row["cups"]) is under 1. Then return date.fromisoformat(row["date"]).month, the drink, and float(row["price"]) times the cups',
          ],
        },
        {
          kind: "write",
          title: "Survive the file",
          prompt:
            "Write the inside of `load`. It reads the file called `name` and gives back a list with what `read` makes of every good row, and how many rows had a wrong value. When a whole column is missing, the error has to come through",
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
              when: "the first row is bad and the rest is fine",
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
            "It's a loop over a file, with a net inside it, and two things to give back",
            "read stops with a ValueError for a missing price, a date that doesn't exist and 0 cups. A missing column is a KeyError. Which of the two do you catch?",
            "Start rows as an empty list and skipped at 0. Inside with open(name) and the loop, try to append read(row), and on a ValueError add 1 to skipped. Return both after the with",
          ],
        },
        {
          kind: "write",
          title: "Put them in a table",
          prompt:
            '`table` has a row per month and a column per drink. Go over `rows` and add the money of each one to its place. January goes in row 0, and `DRINKS.index("latte")` gives the number of latte\'s column',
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
              when: "a drink sells twice in one month",
              before: ROWS(
                '    (2, "tea", 5.0),\n    (2, "tea", 7.0),\n    (3, "latte", 10.0),'
              ),
              expected: "[[ 0.  0.  0.]\n [12.  0.  0.]\n [ 0. 10.  0.]]",
            },
          ],
          hints: [
            "Every row has three parts, and two of them say where the third one goes",
            "Unpack all three in the for. The month counts from 1 and the rows of the table from 0",
            "In the loop, add money to table[month - 1, DRINKS.index(drink)]. With only an equals sign, the second sale would wipe out the first",
          ],
        },
        {
          kind: "write",
          title: "A report to use every month",
          prompt:
            "Write the class `Report`. It's made with a table and the names of its columns. `months()` gives back the total of every month. `best()` gives back the name of the drink that brought in the most. For an array, `.argmax()` says in which slot the biggest number is",
          lang: "py",
          before: "import numpy as np\n",
          after:
            '\ntable = np.array([[20, 20, 0], [0, 48, 0], [0, 0, 60]])\nreport = Report(table, ["tea", "latte", "cocoa"])\nprint(report.months())\nprint(report.best())',
          solution:
            "class Report:\n    def __init__(self, table, drinks):\n        self.table = table\n        self.drinks = drinks\n\n    def months(self):\n        return self.table.sum(axis=1)\n\n    def best(self):\n        return self.drinks[self.table.sum(axis=0).argmax()]",
          expected: "[40 48 60]\nlatte",
          cases: [
            {
              when: "there are two reports next to each other",
              after:
                '\na = Report(np.array([[5, 1], [9, 2]]), ["tea", "latte"])\nb = Report(np.array([[1, 7], [2, 3]]), ["juice", "water"])\nprint(a.months(), a.best())\nprint(b.months(), b.best())',
              expected: "[ 6 11] tea\n[8 5] water",
            },
          ],
          hints: [
            "Both methods need the table, so it has to stay on the object",
            "A total per month squeezes the columns, and a total per drink squeezes the rows. For the best one, find the slot first and then its name",
            "Keep both values on self. months returns self.table.sum(axis=1). best uses self.table.sum(axis=0).argmax() as the slot in self.drinks",
          ],
        },
        {
          kind: "essay",
          title: "A report full of zeros",
          question:
            "Dewi's cousin wrote his own version. In April she renamed the column `price` to `cost` in her file, and since then his report says 0 for every month, without any error. Explain to him why nobody saw an error, and what he has to change",
          code: {
            lang: "python",
            src: "def load(name):\n    rows = []\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except:\n                pass\n    return rows",
          },
          points: [
            "An except without a name catches every kind of error, also the KeyError for the column that isn't there anymore, so all rows were skipped",
            "He should only catch the error he expects from a bad value (ValueError), so that a missing column stops the program and shows up",
            "The skipped rows have to be counted or shown, so someone sees it when many or all of them are left out",
          ],
          sample:
            "Your except has no name, so it catches everything. After the column got another name, read failed with a KeyError on every single row, and your code quietly skipped them all. So the list stayed empty and every month became 0. Write except ValueError. That still skips a row with a bad price, but a missing column stops the program with an error you can read. And count the rows you skip and show that number, because then she sees right away that something's off.",
        },
      ],
    },
  ],
})
