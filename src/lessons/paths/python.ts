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
  summary:
    "Write your first programs, in the language people use most for data and AI",
  levels: [
    {
      id: "basic",
      goal: "write a small Python program that makes decisions, goes through a list and looks up a value by its name",
      lessons: [
        {
          slug: "values",
          title: "Numbers and text",
          summary:
            "Show numbers and text on the screen, and let Python calculate",
          blocks: [
            {
              kind: "read",
              title: "Show something with print",
              body: 'A program is a list of instructions for the computer. Python carries them out one by one, from top to bottom. `print` is the instruction that shows something on the screen. What you want to see goes between the parentheses, and every `print` starts on a new line.\n\nYou can print a number or a text. You write a number as it is, like `42`. A text goes between quotes, like `"hello"`, and is called a string. Single quotes work too, as long as both ends are the same.\n\nPython can also calculate. `*` means times, so the last line prints 12. Everything after a `#` is a comment. That\'s a note for people, and Python skips it. Here the comments say what the line prints.',
              code: {
                lang: "python",
                src: 'print(42)\nprint("hello")\nprint(2 + 3) # 5\nprint(4 * 3) # 12',
              },
            },
            {
              kind: "write",
              title: "Print the price of six coffees",
              prompt:
                "A cup of coffee costs 5, and you buy 6 cups. Print the text `Coffee`, and on the next line what the 6 cups cost together. Let Python calculate that amount",
              lang: "py",
              solution: 'print("Coffee")\nprint(5 * 6)',
              expected: "Coffee\n30",
              needs: {
                match: /[-+*/]/,
                say: "30 is the right amount, but let Python calculate it from the price and the number of cups",
              },
              hints: [
                "You print two things here. Which one is a text, and which one is a number?",
                "Look at the code in the reading step again. One line prints a text, and another prints the result of a calculation",
                "You need two print lines. The text goes between quotes. The calculation has no quotes, because Python has to work it out",
              ],
            },
            {
              kind: "read",
              title: "Dividing gives a number with a decimal point",
              body: "Python has two kinds of numbers. Whole numbers, like 5, are called integers. Numbers with a decimal point, like 2.5, are called floats.\n\nWhen you add, subtract or multiply whole numbers, the result is a whole number again. Dividing is different. The sign for it is `/`, and it always gives a number with a decimal point, even when the result comes out even.\n\nYou can see both cases below. 7 divided by 2 is 3.5, so it needs the point. 10 divided by 2 is exactly 5, but Python still prints `5.0`. That's the same amount as 5, only written as the other kind of number.",
              code: {
                lang: "python",
                src: "print(7 / 2) # 3.5\nprint(10 / 2) # 5.0",
              },
            },
            {
              kind: "write",
              title: "Split a bill between four friends",
              prompt:
                "Four friends share a bill of 90, and everyone pays the same. Print how much each of them pays, and let Python calculate it",
              lang: "py",
              solution: "print(90 / 4)",
              expected: "22.5",
              needs: {
                match: /[-+*/]/,
                say: "22.5 is the right amount, but let Python divide the bill",
              },
              hints: [
                "Everyone pays an equal part of the 90. Which kind of calculation gives you that?",
                "The last reading step shows the sign that splits a number into equal parts",
                "You need one print line. Between the parentheses go the bill, the sign for dividing and the number of friends",
              ],
            },
            {
              kind: "quiz",
              title: "Divide 8 by 4",
              question: "What does this code print?",
              code: { lang: "python", src: "print(8 / 4)" },
              options: ["2", "2.0", "8 / 4"],
              answer: 1,
              why: "`/` always gives a number with a decimal point, even when it comes out even, like here. So you get 2.0 and not 2. And because there are no quotes, Python calculates first and doesn't print `8 / 4` itself",
            },
          ],
        },
        {
          slug: "variables",
          title: "Variables",
          summary: "Give a value a name, so you can use it again and change it",
          blocks: [
            {
              kind: "read",
              title: "A variable is a name for a value",
              body: "You write a variable with a name, an `=` sign and a value, like `score = 0`. From then on, `score` stands for 0, and you can use the name wherever you need the value.\n\nYou can give the same name a new value. After `score = 10` it stands for 10, and no longer for 0. In `score = score + 5`, Python works out the right side first. That's 10 + 5, so `score` is now 15. `score += 1` is a shorter way to write `score = score + 1`.\n\nNames are usually in lowercase, with a `_` between words. Capitals matter, so `Price` and `price` are two different names. With a comma, `print` shows two values on one line, with a space between them.",
              code: {
                lang: "python",
                src: 'user_name = "Ana"\nscore = 0\nscore = 10\nprint(user_name, score) # Ana 10\nscore = score + 5\nprint(score) # 15\nscore += 1 # the short way\nprint(score) # 16',
              },
            },
            {
              kind: "write",
              title: "Set the time on a parking ticket",
              prompt:
                "The code below your line takes 15 off `minutes` and prints what's left. But `minutes` doesn't exist yet. Make that variable, with 60 as its first value",
              lang: "py",
              after: "minutes = minutes - 15\nprint(minutes)",
              solution: "minutes = 60",
              expected: "45",
              cases: [
                {
                  when: "20 minutes go off instead of 15",
                  after: "minutes = minutes - 20\nprint(minutes)",
                  expected: "40",
                },
              ],
              hints: [
                "The code below uses a name that doesn't stand for anything yet",
                "In the reading step, score gets its first value on a line of its own. In which order are the parts of that line?",
                "Write the name, then one equals sign, then the number",
              ],
            },
            {
              kind: "write",
              title: "Add ten visitors",
              prompt:
                "Ten more people walk into the museum. Change `visitors` so it's 10 higher than it was. It also has to work when it starts with another number than 25",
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
                "The variable already exists. You only have to give it a new value",
                "You need the old value to work out the new one, so visitors can be on both sides of the equals sign",
                "On the left of the equals sign goes visitors, and on the right visitors plus 10",
              ],
            },
            {
              kind: "quiz",
              title: "A capital letter in a name",
              question: "What does this code print?",
              code: {
                lang: "python",
                src: "price = 5\nPrice = 8\nprint(price)",
              },
              options: ["5", "8", "It's an error"],
              answer: 0,
              why: "`price` and `Price` are two different names, because Python looks at capitals too. The second line makes a new variable with the value 8, and `price` still stands for 5. It isn't an error, but it's easy to mix them up, so people keep names in lowercase",
            },
          ],
        },
        {
          slug: "strings",
          title: "Text with values in it",
          summary: "Put variables into a text and count its characters",
          blocks: [
            {
              kind: "read",
              title: "Put values into a text with an f-string",
              body: 'Often you need a text with a value in it, like a greeting with someone\'s name. Put the letter `f` right before the first quote. Then you can write a variable between `{` and `}`, and Python fills in its value. Below, `{name}` becomes Ana. A text like this is called an f-string.\n\n`len` counts the characters in a text and gives you a number. A space is a character too, so `len("a b")` is 3. You can calculate with that number, like with any other.\n\nThere\'s a second way to put texts together. `"Hi, " + "Ana"` joins two texts into `Hi, Ana`. That only works with two texts, so a `+` can\'t join a text and a number.',
              code: {
                lang: "python",
                src: 'name = "Ana"\nprint(f"Hi, {name}!") # Hi, Ana!\nprint(len(name)) # 3\nprint(len("a b")) # 3',
              },
            },
            {
              kind: "write",
              title: "Print a price tag",
              prompt:
                "Print the sentence for a price tag, with the product from `item` and the number from `price` in it. When those two variables change, the sentence has to change too",
              lang: "py",
              before: 'item = "Bread"\nprice = 3',
              solution: 'print(f"{item} costs {price} dollars")',
              expected: "Bread costs 3 dollars",
              cases: [
                {
                  when: "the product is milk and it costs 2",
                  before: 'item = "Milk"\nprice = 2',
                  expected: "Milk costs 2 dollars",
                },
              ],
              hints: [
                "Compare the sentence with the two variables. Which words come from a variable, and which are always the same?",
                "The greeting in the reading step has one variable inside the text. This sentence needs two",
                "Start with an f and a quote. Write the whole sentence, but put item and price in it, each between { and }",
              ],
            },
            {
              kind: "write",
              title: "Count the free places on a sign",
              prompt:
                "A sign has room for 20 characters. Print how many characters are still free when `message` is on it. The message can be any text of up to 20 characters",
              lang: "py",
              before: 'message = "On my way"',
              solution: "print(20 - len(message))",
              expected: "11",
              cases: [
                {
                  when: "the message is `Running late, sorry`",
                  before: 'message = "Running late, sorry"',
                  expected: "1",
                },
                {
                  when: "the message is empty",
                  before: 'message = ""',
                  expected: "20",
                },
              ],
              hints: [
                "First find out how many characters the message uses",
                "len gives you a number, and you can calculate with it",
                "Inside print, take len(message) away from 20",
              ],
            },
            {
              kind: "quiz",
              title: "A text plus a number",
              question: "What happens when you run this code?",
              code: {
                lang: "python",
                src: 'age = 30\nprint("Age: " + age)',
              },
              options: ["Age: 30", "It's an error", "Age: age"],
              answer: 1,
              why: '`+` can join two texts, but `age` is the number 30, so Python stops with an error. An f-string solves it: `f"Age: {age}"`. You can also turn the number into a text first, with `str(age)`. Some languages, like JavaScript, do join them, so people often expect it here too',
            },
          ],
        },
        {
          slug: "decisions",
          title: "Decisions with if",
          summary: "Run some lines only when a condition is true",
          blocks: [
            {
              kind: "read",
              title: "if runs a line only when a condition is true",
              body: "Not every line has to run every time. After `if` you write a condition. That's a comparison that's either true or false, like `age > 17`. `>` means more than, and `<` means less than.\n\nThe line ends with a colon, `:`. The lines that belong to the `if` come below it and start with 4 spaces. The editor adds those spaces when you press Enter. These lines only run when the condition is true. The lines under `else` run when it isn't.\n\nIn the code below, `age` is 20. That's more than 17, so Python prints Welcome and skips the line under `else`. If `age` were 15, it would skip the first `print` and show Too young.",
              code: {
                lang: "python",
                src: 'age = 20\nif age > 17:\n    print("Welcome")\nelse:\n    print("Too young")',
              },
            },
            {
              kind: "write",
              title: "Tell people to take an umbrella",
              prompt:
                "`rain` says how many millimeters of rain will fall today. Print `Take an umbrella` when that's more than 5. When it's 5 or less, print nothing",
              lang: "py",
              before: "rain = 8\n",
              solution: 'if rain > 5:\n    print("Take an umbrella")',
              expected: "Take an umbrella",
              cases: [
                {
                  when: "exactly 5 mm of rain falls",
                  before: "rain = 5\n",
                  expected: "",
                },
                { when: "no rain falls", before: "rain = 0\n", expected: "" },
                {
                  when: "6 mm of rain falls",
                  before: "rain = 6\n",
                  expected: "Take an umbrella",
                },
              ],
              hints: [
                "The text shouldn't appear every day. What decides if it does?",
                "Compare rain with a number. Exactly 5 mm isn't more than 5, so then nothing should appear",
                "Write if, the condition rain > 5 and a colon. The print goes on the next line, 4 spaces in. You don't need an else",
              ],
            },
            {
              kind: "read",
              title: "Check more conditions with elif",
              body: "With `elif` you add another condition below an `if`. It's short for else if. Python checks the conditions from top to bottom, and only runs the lines under the first one that's true. The rest is skipped.\n\nBelow, `temp` is 25. `temp > 30` isn't true, so Python goes on to `temp > 20`. That's true, so it prints Nice and skips the `else`. The `else` only runs when none of the conditions is true.\n\n`elif` and `else` start at the same place as their `if`, so delete the spaces the editor added. There are more signs to compare with: `>=` is more than or equal to, `<=` is less than or equal to, and `==` is equal to.",
              code: {
                lang: "python",
                src: 'temp = 25\nif temp > 30:\n    print("Hot")\nelif temp > 20:\n    print("Nice")\nelse:\n    print("Cold")',
              },
            },
            {
              kind: "write",
              title: "Choose the size of a parcel",
              prompt:
                "`weight` is how heavy a parcel is, in kilos. Print `Small` for up to 1 kilo, `Medium` for more than that and up to 5 kilos, and `Large` for anything heavier. Exactly 1 is still small, and exactly 5 is still medium",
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
                "There are three possible answers, so one if and one else aren't enough. What goes between them?",
                "Start with the lightest parcels. When that condition isn't true, you already know the parcel is heavier than 1 kilo",
                "Use if for weight <= 1, elif for weight <= 5 and else for the rest. Each of those lines ends with a colon, with its print below it",
              ],
            },
            {
              kind: "quiz",
              title: "When two conditions are true",
              question:
                "95 is more than 50, and also more than 90. What does this code print?",
              code: {
                lang: "python",
                src: 'points = 95\nif points > 50:\n    print("Good")\nelif points > 90:\n    print("Great")',
              },
              options: ["Great", "Good and Great", "Good"],
              answer: 2,
              why: "Python checks from top to bottom. 95 is more than 50, so it prints Good and skips the `elif`, even though that condition is true as well. To get Great for 95 points, check for more than 90 first",
            },
          ],
        },
        {
          slug: "indentation",
          title: "Indentation: the spaces before a line",
          summary: "See which lines belong to an if, and which ones always run",
          blocks: [
            {
              kind: "read",
              title: "The spaces show which lines belong to the if",
              body: "Python looks at the spaces before a line to see where it belongs. This is called indentation. Lines that start further in than the `if` above them are inside the `if`, so they only run when its condition is true. The first line that's back in line with the `if` is outside it, so it runs either way.\n\nPeople use 4 spaces for one step further in. Many other languages use `{` and `}` instead.\n\nIn the drawing, the snake is Python going through your code. The room is what's inside the `if`, and the door is the condition: it only opens when that's true. The hallway is the code outside the `if`, so the snake always comes past those lines.",
              figure: "hallway",
            },
            {
              kind: "quiz",
              title: "Which lines run with 0 tickets",
              question: "What does this code print?",
              code: {
                lang: "python",
                src: 'tickets = 0\nif tickets > 0:\n    print("Come in")\n    print("Enjoy the show")\nprint("Bye")',
              },
              options: ["Bye", "Enjoy the show, then Bye", "Nothing"],
              answer: 0,
              why: "`tickets` is 0, and 0 isn't more than 0, so the condition isn't true. Both lines with 4 spaces are inside the `if`, so Python skips both, not only the first. The last line starts at the left edge, so it's outside the `if` and always runs",
            },
            {
              kind: "write",
              title: "Greet guests with and without a booking",
              prompt:
                '`booked` is `"yes"` when a guest has booked a table. Print `Your table is ready` only for those guests. After that, print `Enjoy your meal` for every guest, booked or not',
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
                "Which of the two sentences depends on the booking, and which one doesn't?",
                "One line goes inside the if, and the other one outside it. After Enter the editor keeps the 4 spaces, so for a line outside the if you have to delete them",
                'Compare booked with "yes", using two equals signs. The first print goes 4 spaces in, and the second one starts at the left edge. On a phone, use the arrow buttons under the code',
              ],
            },
            {
              kind: "write",
              title: "Put an if inside an if",
              prompt:
                "The code starts with an `if` for suitcases that weigh more than `limit`, and you write the lines inside it. Print `Too heavy` for all of those suitcases. When one weighs more than 30, also print `Needs two people`. For that you need another `if` inside the first one, and the line that belongs to it starts with 8 spaces",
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
                  when: "the suitcase weighs 25",
                  before: "weight = 25\nlimit = 20\nif weight > limit:",
                  expected: "Too heavy\nNext, please",
                },
                {
                  when: "the suitcase weighs exactly 30",
                  before: "weight = 30\nlimit = 20\nif weight > limit:",
                  expected: "Too heavy\nNext, please",
                },
              ],
              hints: [
                "Every suitcase over the limit gets the first text. Only some of those get the second one too",
                "Your first print and your own if both belong to the if that's already there, so both start with 4 spaces",
                "Print Too heavy. Below that goes an if with weight > 30 and a colon. The other print goes on the next line, with 8 spaces",
              ],
            },
            {
              kind: "quiz",
              title: "A line with the wrong indentation",
              question:
                "Every visitor should see Bye, also when there's still stock. What does this code print now?",
              code: {
                lang: "python",
                src: 'stock = 3\nif stock == 0:\n    print("Sold out")\n    print("Bye")',
              },
              options: ["Bye", "Nothing", "It's an error"],
              answer: 1,
              why: '`print("Bye")` has 4 spaces before it, so it\'s inside the `if`. `stock` is 3, the condition isn\'t true, and both lines are skipped. You don\'t get an error, because for Python this is normal code. To fix it, move `print("Bye")` back to the left edge',
            },
          ],
        },
        {
          slug: "both-either-not",
          title: "Conditions with and, or, not",
          summary: "Combine two conditions in one if",
          blocks: [
            {
              kind: "read",
              title: "Combine conditions with and, or and not",
              body: "A condition gives a value, `True` or `False`, and you can keep it in a variable. Such a value is called a boolean. Two of them can be combined. With `and`, both sides have to be true. With `or`, one true side is enough. `not` turns `True` into `False`, and the other way around. `!=` means not equal to.\n\nIn the code below, `adult` is `True` and `paid` is `False`. Only one of the two is true, so `adult and paid` gives `False`, and `adult or paid` gives `True`. In the `if`, `not paid` is `True`. Now both sides are true, so it prints Pay first.\n\nIf you know JavaScript, these are its `&&`, `||`, `!` and `!==`.",
              code: {
                lang: "python",
                src: 'adult = 20 >= 18 # True\npaid = False\nprint(adult and paid) # False\nprint(adult or paid) # True\nprint(20 != 18) # True\nif adult and not paid:\n    print("Pay first") # Pay first',
              },
            },
            {
              kind: "write",
              title: "Check who parks for free",
              prompt:
                "Members of a club park for free when they stay 120 minutes or less. Print `Free` for them, and `Please pay` for everyone else. `member` says if someone is a member, and `minutes` how long they stay",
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
                "How many things have to be true before someone parks for free?",
                "Both things have to be true at the same time. member already holds True or False, so you don't have to compare it with anything",
                "Write an if with member and minutes <= 120, joined by the word that needs both sides. The other text goes under else",
              ],
            },
            {
              kind: "write",
              title: "Check if there's a lesson today",
              prompt:
                "There's a lesson on days that aren't a holiday, when the teacher isn't ill. Print `Lesson today` on those days, and nothing on all other days. `holiday` and `teacher_ill` say if that's the case today",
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
                  when: "it's a holiday and the teacher is ill",
                  before: "holiday = True\nteacher_ill = True\n",
                  expected: "",
                },
              ],
              hints: [
                "Say the rule in your own words first. Which two things may not be true today?",
                "One word turns True into False and False into True. Another word joins two conditions that both have to be true",
                "Write an if. On one side goes not holiday, on the other side not teacher_ill, with and between them",
              ],
            },
            {
              kind: "quiz",
              title: "A shop that's closed on weekends",
              question:
                "This shop should only be closed on Saturday and Sunday, and today is Monday. What does the code print?",
              code: {
                lang: "python",
                src: 'day = "Monday"\nif day == "Saturday" or "Sunday":\n    print("Closed")\nelse:\n    print("Open")',
              },
              options: ["Open", "Closed", "It's an error"],
              answer: 1,
              why: 'Python reads this as two conditions: `day == "Saturday"`, or just `"Sunday"`. The first isn\'t true. But the second is only a text, and Python counts every text that isn\'t empty as true. So it prints Closed on every day. Write both comparisons in full: `day == "Saturday" or day == "Sunday"`',
            },
          ],
        },
        {
          slug: "lists",
          title: "Lists",
          summary: "Keep many values in one variable, in order",
          blocks: [
            {
              kind: "read",
              title: "A list keeps values in numbered slots",
              body: 'A list holds several values in one variable. You write them between square brackets, with commas in between. Every value has its own place, called a slot, and the slots are numbered. Counting starts at 0. So in the code below, `fruits[0]` is apple and `fruits[1]` is banana. The number of a slot is called its index.\n\n`fruits[-1]` is always the last value, however long the list is. `fruits.append("mango")` adds a value at the end. It changes the list itself, so mango is now the last one. `len` works for lists too, and gives you the number of values.\n\nWhen you print a whole list, Python usually shows the texts in single quotes, even though you wrote double ones.',
              code: {
                lang: "python",
                src: "fruits = [\"apple\", \"banana\"]\nprint(fruits[0]) # apple\nfruits.append(\"mango\")\nprint(len(fruits)) # 3\nprint(fruits[-1]) # mango\nprint(fruits)\n# ['apple', 'banana', 'mango']",
              },
            },
            {
              kind: "quiz",
              title: "Read a value from a list of days",
              question: "What does this code print?",
              code: {
                lang: "python",
                src: 'days = ["Mon", "Tue", "Wed", "Thu"]\nprint(days[2])',
              },
              options: ["Tue", "Thu", "Wed"],
              answer: 2,
              why: "The slots are numbered from 0: Mon is slot 0, Tue is slot 1 and Wed is slot 2. So slot 2 holds the third value. If you count from 1, you end up at Tue",
            },
            {
              kind: "write",
              title: "Add a song to the end of a playlist",
              prompt:
                "Ana wants to hear the song `Halo` after all the songs in `playlist`. Add it to the list. It also has to work when the playlist is still empty",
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
                "You can add a value to a list that already exists",
                "In the reading step, mango is added at the end of the list of fruits. Here you do the same with a song",
                "Write playlist, a dot, append, and the song as a text between parentheses. This changes the list itself, so there's no equals sign on this line",
              ],
            },
            {
              kind: "write",
              title: "Print where a bus starts and ends",
              prompt:
                "`stops` holds the stops of a bus, in order. Print the first stop, the word `to`, and the last stop, like the sign on the front of a bus. It has to work for a route with any number of stops",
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
                "The sentence needs two values from the list, with one word between them",
                "The first slot always has the same number. And there's a number that always gives you the last value, however long the list is",
                "Use an f-string. Put stops[0] between the first { and }, and stops[-1] between the second",
              ],
            },
          ],
        },
        {
          slug: "loops",
          title: "Loops",
          summary: "Run the same lines for every value in a list",
          blocks: [
            {
              kind: "read",
              title: "A for loop goes through a list one by one",
              body: "A loop runs the same lines for every value in a list. The first loop below takes apple, calls it `fruit`, and runs the line with 4 spaces under it. Then it does the same with banana. Each time is called a round, so 2 fruits make 2 rounds. You can choose the name after `for` yourself.\n\n`print(\"That's all\")` starts at the left edge, so it isn't part of the loop. It runs once, when the loop is done.\n\nThe second loop has an `if` inside it. In the first round `n` is 3, which isn't more than 5, so nothing is printed. In the second round it's 8, so that one is. The `print` has 8 spaces, because it's inside the `if`, and the `if` is inside the loop.",
              code: {
                lang: "python",
                src: 'for fruit in ["apple", "banana"]:\n    print(fruit)\nprint("That\'s all")\n\nfor n in [3, 8]:\n    if n > 5:\n        print(n) # 8',
              },
            },
            {
              kind: "write",
              title: "Call in every patient",
              prompt:
                "`patients` holds the names of the people in the waiting room. Print a line for each of them, like `Ana, come in`. It has to work for any number of patients",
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
                "The same line has to run once for every patient",
                "A for loop takes the names from the list one by one, and calls the current one by a name you choose",
                "Loop over patients and end that line with a colon. On the next line, 4 spaces in, print an f-string with the name of the patient in it",
              ],
            },
            {
              kind: "write",
              title: "Add up the steps of every day",
              prompt:
                "`steps` holds how many steps someone walked each day. Add them all up in `total`, so the last line prints the right number. When the list is empty, `total` stays 0",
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
                  when: "the list is empty",
                  before: "steps = []\ntotal = 0\n",
                  expected: "0",
                },
              ],
              hints: [
                "total starts at 0 and should get higher with every day",
                "Go through the days with a loop, and change total inside it",
                "Inside the loop, give total a new value: the old total plus the steps of this day",
              ],
            },
            {
              kind: "sort",
              title: "Which lines go inside the loop",
              question:
                "A program goes through the products in a shopping cart and prints a receipt. Where in the code does each of these jobs go?",
              groups: ["Before the loop", "Inside the loop", "After the loop"],
              items: [
                {
                  text: "Set the total to 0",
                  group: 0,
                  why: "The total needs a first value, once. If you did this again for every product, the total would go back to 0 each time",
                },
                {
                  text: "Add the price of a product to the total",
                  group: 1,
                  why: "Every product has its own price, so this has to happen again for each of them",
                },
                {
                  text: "Print what the customer has to pay",
                  group: 2,
                  why: "The customer pays one amount, and it's only right when all the prices are added up",
                },
                {
                  text: "Print the name of a product with its price",
                  group: 1,
                  why: "Every product gets its own line on the receipt, so this has to happen for each of them",
                },
                {
                  text: "Take 10 off when the cart costs more than 100",
                  group: 2,
                  why: "This is about the whole cart, so you need the complete total. And the 10 may only come off once",
                },
                {
                  text: "Skip a product that costs nothing",
                  group: 1,
                  why: "This is a decision about one product, so you have to make it again for each of them",
                },
              ],
              hint: "Does this happen once, or for every product? And if it happens once, does it need the complete total?",
            },
            {
              kind: "write",
              title: "Count the days with more than 5000 steps",
              prompt:
                "Count in `busy` how many days in `steps` have more than 5000 steps, so the last line prints the right number. A day with exactly 5000 doesn't count",
              lang: "py",
              before: "steps = [4000, 6500, 5000, 8200]\nbusy = 0\n",
              after: "\nprint(busy)",
              solution:
                "for day in steps:\n    if day > 5000:\n        busy = busy + 1",
              expected: "2",
              cases: [
                {
                  when: "every day has more than 5000 steps",
                  before: "steps = [7000, 9000, 6000]\nbusy = 0\n",
                  expected: "3",
                },
                {
                  when: "no day has more than 5000 steps",
                  before: "steps = [100, 5000]\nbusy = 0\n",
                  expected: "0",
                },
              ],
              hints: [
                "You count days here, so you don't add up the steps. When should the count go up by 1?",
                "Not every day counts, so you need an if inside the loop, like in the second loop of the reading step. The line inside that if starts with 8 spaces",
                "Loop over steps. When the steps of that day are more than 5000, make busy 1 higher",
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
                  why: "This line starts with the same 4 spaces as the one above, so it's inside the loop and runs every round. It prints what `total` is at that moment",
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
          title: "Repeat with range",
          summary: "Repeat something a number of times, without a list",
          blocks: [
            {
              kind: "read",
              title: "range gives a loop its numbers",
              body: "Sometimes you want to repeat something a number of times, but you have no list to go through. `range(3)` gives the loop three numbers, one per round: 0, 1 and 2. So the first loop below has 3 rounds, and `n` is a different number in each of them.\n\nWith one number, `range` starts at 0. With two numbers, it starts at the first one, so `range(1, 4)` gives 1, 2 and 3.\n\nThe last number is never included. `range(3)` stops before 3, and `range(1, 4)` stops before 4. That's easy to forget, so check which number is really the last one.",
              code: {
                lang: "python",
                src: "for n in range(3):\n    print(n) # 0, then 1, then 2\n\nfor n in range(1, 4):\n    print(n) # 1, then 2, then 3",
              },
            },
            {
              kind: "quiz",
              title: "The first and last number of a range",
              question: "Which numbers does this code print?",
              code: {
                lang: "python",
                src: "for n in range(4):\n    print(n)",
              },
              options: ["1 up to 4", "0 up to 4", "0 up to 3"],
              answer: 2,
              why: "With one number, `range` starts at 0, and the 4 itself isn't included. So you get 0, 1, 2 and 3. That's still 4 numbers, so the loop has 4 rounds",
            },
            {
              kind: "write",
              title: "Print a sign for every row",
              prompt:
                "A theater has `rows` rows of seats. Print a sign for every row, on its own line, from `Row 1` up to the last row. It has to work for any number of rows",
              lang: "py",
              before: "rows = 3\n",
              solution: 'for n in range(1, rows + 1):\n    print(f"Row {n}")',
              expected: "Row 1\nRow 2\nRow 3",
              cases: [
                {
                  when: "there are 5 rows",
                  before: "rows = 5\n",
                  expected: "Row 1\nRow 2\nRow 3\nRow 4\nRow 5",
                },
                {
                  when: "there's only 1 row",
                  before: "rows = 1\n",
                  expected: "Row 1",
                },
              ],
              hints: [
                "The rows are numbered from 1. Where does range start when you give it one number?",
                "Give range two numbers. It stops before the second one, so what does that number have to be to include the last row?",
                "Loop from 1 up to rows + 1, and print Row and the number in an f-string",
              ],
            },
            {
              kind: "write",
              title: "Print your savings every month",
              prompt:
                "You save 50 every month, for `months` months. `saved` is the amount you start with. For each month, add the 50 and print how much you have then, each on its own line",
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
                  when: "you start with 20 and save for 2 months",
                  before: "months = 2\nsaved = 20\n",
                  expected: "70\n120",
                },
              ],
              hints: [
                "Every month the same two things happen. Which two?",
                "Here range only decides how many rounds there are. You don't use its numbers, so it doesn't matter that they start at 0",
                "Loop over range(months). Inside the loop, make saved 50 higher, and print it on the line below",
              ],
            },
          ],
        },
        {
          slug: "functions",
          title: "Functions",
          summary:
            "Give a piece of code a name, and run it whenever you need it",
          blocks: [
            {
              kind: "read",
              title: "A function is code you can run by its name",
              body: "`def` makes a function. After it come the name, and between the parentheses the parameters: names for the values the function needs. The lines inside it start with 4 spaces. They don't run yet. They run when you call the function, which means writing its name with values between the parentheses.\n\n`add(2, 3)` is a call. For this call, `a` is 2 and `b` is 3. `return` gives the result back to the place of the call, and ends the function. So `add(2, 3)` stands for 5 there. You can print that, or keep it in a variable, like `total` below.\n\nA function without a `return` gives back `None`. That's Python's value for nothing.",
              code: {
                lang: "python",
                src: "def add(a, b):\n    return a + b\n\nprint(add(2, 3)) # 5\ntotal = add(10, 1)\nprint(total) # 11",
              },
            },
            {
              kind: "write",
              title: "Return a trip in minutes",
              prompt:
                "`to_minutes` gets the length of a trip as hours and minutes, and gives back the whole trip in minutes. Write the inside of the function. A trip of 2 hours and 15 minutes gives 135",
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
                "The last line already prints. Your function only has to give the number back",
                "An hour is 60 minutes. The hours and the minutes of the trip are in the two parameters on the first line",
                "Write return, and after it hours times 60, plus minutes. The line starts with 4 spaces",
              ],
            },
            {
              kind: "write",
              title: "Return the price of a ticket",
              prompt:
                "`ticket` gets someone's age and gives back what they pay. Children under 12 pay 20, and so do people of 65 or older. Everyone else pays 50. Write the inside of the function",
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
                  when: "one person is 11 and another is 80",
                  after: "\nprint(ticket(11))\nprint(ticket(80))",
                  expected: "20\n20",
                },
              ],
              hints: [
                "Two groups pay the low price. Someone only has to be in one of them, so which word joins the two conditions?",
                "A function can have more than one return. It ends at the first one it gets to, so a return below the if only runs for the other ages",
                "Inside if age < 12 or age >= 65, return 20. Below that, in line with the if, return 50",
              ],
            },
            {
              kind: "write",
              title: "Write a whole function",
              prompt:
                "The last line calls `greet`, but that function doesn't exist yet. Write all of it. It gets a name and gives back a greeting with that name in it, like the one below. It has to work for any name",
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
                "Start with the line that makes a function. It holds the name of the function and its parameters",
                "The call gives one value, a name. So you need one parameter, and you use it in the text you give back",
                "Write def greet(name) and a colon. On the next line, 4 spaces in, return an f-string with the greeting and name in it",
              ],
            },
            {
              kind: "quiz",
              title: "A function that only prints",
              question: "What does this code print, line by line?",
              code: {
                lang: "python",
                src: "def add(a, b):\n    print(a + b)\n\nresult = add(2, 3)\nprint(result)",
              },
              options: ["5, then 5", "5, then None", "Only 5"],
              answer: 1,
              why: "Calling `add(2, 3)` runs its `print`, so 5 appears first. But the function has no `return`, so it gives back `None`, and that's what `result` holds. The last line prints it. Printing shows a value on the screen, and only `return` gives it to the code that made the call",
            },
          ],
        },
        {
          slug: "dictionaries",
          title: "Dictionaries",
          summary: "Keep values under a name, and look them up with it",
          blocks: [
            {
              kind: "read",
              title: "A dictionary finds a value by its key",
              body: 'In a list you find a value by its number, so you\'d have to remember that slot 1 is the age. In a dictionary every value has a name instead, called its key. You write a dictionary between `{` and `}`, with a colon between each key and its value.\n\n`user["name"]` reads the value with the key `name`, which is Ana. With an `=` after it, you write a value. `user["age"] = 31` changes the age, because that key already exists. `user["city"] = "Solo"` adds a new key with its value.\n\nA dictionary fits when you have different facts about one thing, or when you want to look something up by name. The contacts in your phone are an example: you search for a name and get a number.',
              code: {
                lang: "python",
                src: 'user = {"name": "Ana", "age": 30}\nprint(user["name"]) # Ana\nuser["age"] = 31\nuser["city"] = "Solo"\nprint(user)\n# {\'name\': \'Ana\', \'age\': 31, \'city\': \'Solo\'}',
              },
            },
            {
              kind: "write",
              title: "Add the shelf to a book",
              prompt:
                "A library keeps facts about each book in a dictionary. Add one to `book`: the key is `shelf` and the value is the number 12",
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
                "The dictionary already exists, and it only gets one more key",
                "In the reading step, Ana gets a city that wasn't in the dictionary before. How is that line written?",
                "Write book, the key shelf in square brackets, an equals sign and the number. The key is a text, so it needs quotes",
              ],
            },
            {
              kind: "write",
              title: "Print a weather report",
              prompt:
                "`report` holds a city and its temperature. Print them in a sentence like the one below. It has to work for any city and temperature",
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
                "Compare the sentence with the dictionary. Which two words come from it?",
                "You read a value with its key in square brackets. Put both values in a variable first, then the sentence is easier to write",
                "Make the variables city and temp from report, and use both of them in an f-string",
              ],
            },
            {
              kind: "sort",
              title: "Choose between a list and a dictionary",
              question:
                "You want to keep each of these in a program. Which one fits best?",
              groups: ["List", "Dictionary"],
              items: [
                {
                  text: "What every product in the shop costs, so the till can look it up",
                  group: 1,
                  why: "The till knows the name of the product and needs its price, so you find the price by a name",
                },
                {
                  text: "The people waiting at the dentist, in the order they came in",
                  group: 0,
                  why: "Only the order matters here, and someone new comes at the end",
                },
                {
                  text: "One person's name, birthday and phone number",
                  group: 1,
                  why: "These are three different facts about one person. Without a name for each, you'd have to remember which slot holds what",
                },
                {
                  text: "The temperature at noon, for thirty days in a row",
                  group: 0,
                  why: "These are thirty values of the same kind, in order. The number of the slot already says which day it was",
                },
                {
                  text: "How many points each player in a game has",
                  group: 1,
                  why: "When Ana scores, you need the points of Ana, so you find them by the name of the player",
                },
              ],
              hint: "Imagine you need one of these values later. Would you find it by its place in the order, or by a name?",
            },
            {
              kind: "quiz",
              title: "Read a key that doesn't exist",
              question:
                "This dictionary has no key `email`. What happens when you run the code?",
              code: {
                lang: "python",
                src: 'user = {"name": "Ana", "age": 30}\nprint(user["email"])',
              },
              options: ["It prints None", "It prints nothing", "It's an error"],
              answer: 2,
              why: "Python can't find the key, so the program stops with an error called `KeyError`. That's useful, because a typing mistake in a key shows up right away. Some languages don't stop here. JavaScript gives you the value `undefined` and goes on, so there you notice the mistake later",
            },
            {
              kind: "write",
              title: "Find the plants that need water",
              prompt:
                "In `plants`, every plant is a dictionary, and `days` is how many days ago it got water. Print the name of every plant that got water more than 3 days ago, each on its own line",
              lang: "py",
              before:
                'plants = [\n    {"name": "Fern", "days": 5},\n    {"name": "Cactus", "days": 2},\n    {"name": "Rose", "days": 4},\n]\n',
              solution:
                'for plant in plants:\n    if plant["days"] > 3:\n        print(plant["name"])',
              expected: "Fern\nRose",
              cases: [
                {
                  when: "only the lily needs water",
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
                "plants is a list, and every value in it is a dictionary. How do you go through a list one by one?",
                "In every round you get one plant, with all its keys. You need one key for the condition, and the other one to print",
                "Loop over plants. When the days of that plant are more than 3, print its name",
              ],
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "A price list for Rina's laundry",
          summary:
            "Calculate what each order costs, find who still has to pay, and print an overview of the day",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "What Rina's program has to do",
              body: "Rina runs a laundry. She writes every order in a notebook: the name of the customer, the weight in kilos, and if it's an express order. Every evening she works out all the prices by hand. That takes hours, and she makes mistakes.\n\nYou write a small Python program that does it for her. First you write a function that gives the price of one order. Then you find the customers whose laundry is ready but not paid yet, so Rina can call them. After that you print an overview of the day, with the total. At the end you explain a mistake in someone else's code.",
            },
            {
              kind: "write",
              title: "Calculate the price of one order",
              prompt:
                "Washing costs 3 per kilo. An order under 2 kilos costs as much as one of 2 kilos, and an express order costs 5 extra. Write the inside of `price`, which gives back what the order costs. `kilos` is the weight, and `express` is `True` or `False`",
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
                "There are two decisions here, one about the weight and one about express. At the end you give back one number",
                "First make sure that kilos is at least 2. Then calculate the price, and add the extra amount for an express order",
                "An if can give kilos the value 2. Keep kilos times 3 in a variable, and add 5 to it inside a second if. Return it after that",
              ],
            },
            {
              kind: "write",
              title: "Find who can come and pay",
              prompt:
                "Rina wants to call the customers whose laundry is ready but not paid yet. Add their names to `waiting`, in the order of `orders`",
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
                "You have to look at every order. Two facts about it decide if the name goes into the list",
                "ready has to be True, and paid has to be False. Which word turns False into True?",
                'Loop over orders. When order["ready"] is true and order["paid"] isn\'t, append the name of the order to waiting',
              ],
            },
            {
              kind: "write",
              title: "Print an overview of the day",
              prompt:
                "Print one line for every order: its number starting at 1, the name, and what the order costs. After the orders, print the total of all prices. `price` is the function from before, and you can use it here",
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
                  when: "there are no orders",
                  before: PRICE + "\n\norders = []\n",
                  expected: "Total: 0",
                },
              ],
              hints: [
                "One kind of line is printed for every order, and one only once. Which one goes inside the loop?",
                "Two numbers have to grow while you go through the orders: one counts them, and one adds up the prices. Call price with the kilos and the express of each order",
                "Start both numbers at 0. In every round, add 1 to the count, keep what price gives back in a variable, add that to the total and print the line. Print the total after the loop",
              ],
            },
            {
              kind: "essay",
              title: "Explain why the total is wrong",
              question:
                "Rina's nephew wrote this function for the total of the day. But every evening it gives back only the price of the first order. Explain to him why that happens, and what he has to change.",
              code: {
                lang: "python",
                src: 'def day_total(orders):\n    total = 0\n    for order in orders:\n        total = total + order["cost"]\n        return total',
              },
              points: [
                "A return ends the function right away, so the loop doesn't go on to the next order",
                "His return is inside the loop, because it has the same spaces before it as the line above, so it already runs in the first round",
                "He has to move the return to the left, in line with the for, so it runs once, after the loop is done",
              ],
              sample:
                "Your `return` has the same spaces before it as the line that adds up the costs, so Python sees it as part of the loop. In the first round, the loop adds the cost of one order. Then it gets to `return`, and that ends the whole function, so the loop never gets to the second order. That's why you only see the first price. Move `return` to the left until it's in line with `for`. Then it's outside the loop, and it runs once, when all the orders are in the total.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
