import { defineLevel } from "../types"

// Every program starts with this. After the first lesson it's folded away.
const TOP = `package main

import "fmt"

`
// For a step that writes a whole function under it.
const HEAD = TOP.trimEnd()
const WITH_STRCONV = `package main

import (
	"fmt"
	"strconv"
)

`

// What the learner wrote in the steps of the checkpoint.
const WEEK = `func week(steps []int, goal int) (int, int) {
	total, days := 0, 0
	for _, n := range steps {
		total += n
		if n >= goal {
			days++
		}
	}
	return total, days
}

`

// Every output comes from running the code in real Go, so run it again when you change
// a number.
export const goBasic = defineLevel({
  id: "basic",
  goal: "write a small Go program with loops, decisions and functions of your own",
  needs: "JavaScript Basic",
  lessons: [
    {
      slug: "hello",
      title: "Your first Go program",
      summary: "See where a Go program starts, and print a line with it",
      blocks: [
        {
          kind: "read",
          title: "A Go program starts in main",
          body: "A Go program starts at the function `main`, and that function has to be in `package main`. A package is a group of code with a name. `import` says which other packages you use. Here that's `fmt`, which can print. The editor here adds that line for you when it's missing.\n\n`fmt.Println` prints the values between its parentheses and then ends the line. It's what `console.log` is in JavaScript.\n\nBefore a Go program runs, a tool called the compiler checks all the code and turns it into one file for the computer. That's called building. When something in the code doesn't fit, the build stops and tells you which line it is. Then nothing runs at all, not even the lines above it.",
          code: {
            lang: "go",
            src: `package main

import "fmt"

func main() {
	fmt.Println("Hello, Go")
}`,
          },
        },
        {
          kind: "quiz",
          title: "What Println does with three values",
          question: "What does this print?",
          code: { lang: "go", src: 'fmt.Println("Go", 1, true)' },
          options: ["Go 1 true", "Go1true", '"Go" 1 true'],
          answer: 0,
          why: "`Println` puts a space between the values, and it prints a text without its quotes. The quotes are only there in the code, to show where the text starts and ends",
        },
        {
          kind: "write",
          title: "Print two values",
          prompt:
            "Print the word `Score` and the number 7 on one line, with a space between them",
          lang: "go",
          before: `${TOP}func main() {`,
          after: "}",
          solution: '\tfmt.Println("Score", 7)',
          expected: "Score 7",
          hints: [
            "The reading step printed one text. Which function from the fmt package did that?",
            "You can give that function more than one value, with a comma between them. Then it adds the space itself",
            "Call fmt.Println. Between the parentheses comes the word in double quotes, then a comma, then the number",
          ],
        },
      ],
    },
    {
      slug: "variables",
      title: "Variables",
      summary:
        "Make variables with var and :=, and know what's in one without a value",
      blocks: [
        {
          kind: "read",
          title: "Make a variable with var or :=",
          body: "A variable keeps a value under a name. `var age int` makes one called `age`. The word after the name is its type: `int` is for whole numbers, `string` for text. In `var limit = 100` the type is left out, because Go sees from the value that it's an `int`.\n\nInside a function there's a shorter way: `name := \"Ana\"` makes the variable and gives it a value. Plain `=` only gives a new value to a variable that's already there. For a value that never changes, write `const` instead of `var`.\n\nIn the drawing, each box is a variable, and its type decides which values fit. The box says number where Go says `int`. In the code, `age` has no value at first. An `int` is 0 then.",
          figure: "box",
          code: {
            lang: "go",
            src: `var limit = 100 // fine outside a function too

func main() {
	var age int // 0
	age = 31
	name := "Ana"                 // only inside a function
	fmt.Println(name, age, limit) // Ana 31 100
}`,
          },
        },
        {
          kind: "write",
          title: "Make two variables",
          prompt:
            "The last line prints two variables that don't exist yet. Make them: `city` is Jakarta, and `year` is 2026. The year can change later in the program",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {`,
          after: "\tfmt.Println(city, year)\n}",
          solution: '\tcity := "Jakarta"\n\tyear := 2026',
          expected: "Jakarta 2026",
          cases: [
            {
              when: "the year goes up by one",
              after: "\tyear = year + 1\n\tfmt.Println(city, year)\n}",
              expected: "Jakarta 2027",
            },
          ],
          hints: [
            "Neither variable exists yet, and plain = only works for one that does",
            "The reading step shows two ways to make a variable. Both of them work here",
            "Write the name, then := and then the value, once for each variable. Only the city is text, so only that one needs quotes",
          ],
        },
        {
          kind: "quiz",
          title: "Add to a variable without a value",
          question: "Nobody has scored yet. What does this print?",
          code: {
            lang: "go",
            src: "var goals int\ngoals = goals + 1\nfmt.Println(goals)",
          },
          options: ["An error, because goals has no value yet", "1", "0"],
          answer: 1,
          why: "`goals` never got a value, so as an `int` it starts at 0. Then the second line makes it 0 + 1 = 1. In JavaScript a variable without a value is `undefined`, but in Go every type has a value to start with, called its zero value",
        },
        {
          kind: "quiz",
          title: "Variables outside a function",
          question:
            "You write this line at the top of the file, outside every function. Which one gives an error?",
          options: ["var x = 1", "x := 1", "const x = 1"],
          answer: 1,
          why: "Outside a function, every line has to start with a word like `var`, `const` or `func`. `x := 1` starts with a name, so it only works inside a function",
        },
      ],
    },
    {
      slug: "loops",
      title: "Loops with for",
      summary: "Count with a loop, and go through a list with range",
      blocks: [
        {
          kind: "read",
          title: "Every loop in Go is a for",
          body: 'A loop runs the same code several times. In Go every loop starts with `for`. The first one below counts, and it has three parts. The start, `i := 0`, runs once. The condition, `i < 3`, is checked before every round, and the loop stops when it\'s false. The step, `i++`, adds 1 to `i` after every round.\n\n`[]string{"Ana", "Budi"}` is a list of texts. To go through a list, use `range`. Every round it gives you the position and the value: first 0 and Ana, then 1 and Budi. With only one name before `:=`, you get the position.\n\nGo refuses a variable in a function that you never use. When you don\'t need the position, write `_` in its place, like in the last loop.',
          code: {
            lang: "go",
            src: `for i := 0; i < 3; i++ {
	fmt.Println(i) // 0, then 1, then 2
}

names := []string{"Ana", "Budi"} // a list of text
for i, name := range names {
	fmt.Println(i, name) // 0 Ana, then 1 Budi
}
for _, name := range names {
	fmt.Println(name) // Ana, then Budi
}`,
          },
        },
        {
          kind: "quiz",
          title: "Which numbers does the loop print",
          question:
            "`fmt.Print` prints a value and stays on the same line. What does this loop print?",
          code: {
            lang: "go",
            src: "for i := 0; i < 3; i++ {\n\tfmt.Print(i)\n}",
          },
          options: ["0123", "123", "012"],
          answer: 2,
          why: "`i` starts at 0, so 0 is printed first. After the round with 2, `i++` makes it 3. Then `i < 3` is false, so the loop stops before it prints 3",
        },
        {
          kind: "write",
          title: "Add up all numbers in a list",
          prompt:
            "Add every number in `nums` to `total`, so the last line prints the sum. It has to work for any number of items",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tnums := []int{4, 8, 15}\n\ttotal := 0`,
          after: "\tfmt.Println(total)\n}",
          solution: "\tfor _, n := range nums {\n\t\ttotal += n\n\t}",
          expected: "27",
          cases: [
            {
              when: "nums holds 10 and 1",
              before: `${TOP}func main() {\n\tnums := []int{10, 1}\n\ttotal := 0`,
              expected: "11",
            },
          ],
          hints: [
            "Every number has to be added once, so go through the list and let total grow in every round",
            "range gives you the position and the value. Which of the two do you add, and what do you write in place of the other?",
            "Write for _, n := range nums. Between the curly braces, give total the value of total plus n",
          ],
        },
      ],
    },
    {
      slug: "decisions",
      title: "Decisions with if",
      summary: "Choose which code runs with if, else if and else",
      blocks: [
        {
          kind: "read",
          title: "A condition has to be true or false",
          body: "An `if` runs its code only when the condition is true. In JavaScript, 0 and an empty text count as false, so there you can write `if (name)`. In Go, the condition has to be a `bool`, the type that's either `true` or `false`. So you write a comparison, like `name == \"\"`. `==` asks if two values are the same.\n\nThere are no parentheses around the condition, but the `{ }` always have to be there. `&&` (and), `||` (or) and `!` (not) work like in JavaScript, but only with a `bool`.\n\nIn the code, `open, age := true, 15` makes two variables at once. The first condition is false, because it's open and 15 isn't under 3. The second one is true, so it prints `Half price`.",
          code: {
            lang: "go",
            src: `name := ""
if name == "" { // !name doesn't work on a text
	fmt.Println("Who's there?")
}

open, age := true, 15
if !open || age < 3 {
	fmt.Println("Not today")
} else if age < 18 { // only asked when the first one is false
	fmt.Println("Half price") // this one
} else {
	fmt.Println("Full price")
}`,
          },
        },
        {
          kind: "quiz",
          title: "A number as the condition",
          question: "What happens when you run this code?",
          code: {
            lang: "go",
            src: `cart := 0
if cart {
	fmt.Println("Pay")
} else {
	fmt.Println("Empty")
}`,
          },
          options: [
            "It doesn't build",
            "It prints Empty",
            "It prints Pay, because cart exists",
          ],
          answer: 0,
          why: "`cart` is a number, and Go never turns a number into true or false for you. So the program doesn't build, and you see: non-boolean condition in if statement. Write the comparison yourself: `cart > 0`. In JavaScript this would run and print Empty",
        },
        {
          kind: "write",
          title: "Print a word for each score",
          prompt:
            "Print `Great` when `score` is 80 or more, `Passed` when it's 50 or more, and `Again` when it's lower",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tscore := 72`,
          after: "}",
          solution: `	if score >= 80 {
		fmt.Println("Great")
	} else if score >= 50 {
		fmt.Println("Passed")
	} else {
		fmt.Println("Again")
	}`,
          expected: "Passed",
          cases: [
            {
              when: "the score is exactly 80",
              before: `${TOP}func main() {\n\tscore := 80`,
              expected: "Great",
            },
            {
              when: "the score is exactly 50",
              before: `${TOP}func main() {\n\tscore := 50`,
              expected: "Passed",
            },
            {
              when: "the score is 12",
              before: `${TOP}func main() {\n\tscore := 12`,
              expected: "Again",
            },
          ],
          hints: [
            "There are three words, and for every score only one of them may be printed",
            "Check the highest limit first. A score that gets to the next check is already below that limit, so you don't have to say it again",
            "Write an if with >= 80, an else if with >= 50, and an else. In Go, else has to be on the same line as the } before it",
          ],
        },
        {
          kind: "read",
          title: "Make a variable inside the if",
          body: "Sometimes you work out a number only to use it in an `if`. You can make that variable in the `if` line itself. First comes the variable, then a `;`, and then the condition: `if left := seats - sold; left > 0`.\n\nThis variable exists in the `if` and in its `else`, and not after them. The part of the code where a name exists is called its scope. A small scope helps, because nobody can use the number further down by mistake, and the name is free again.\n\nIn the code, 5 seats minus 3 sold makes `left` 2. That's more than 0, so it prints `Only 2 left`. If you wrote `left` again below the last `}`, the program wouldn't build.",
          code: {
            lang: "go",
            src: `seats, sold := 5, 3
if left := seats - sold; left > 0 {
	fmt.Println("Only", left, "left") // Only 2 left
} else {
	fmt.Println("Sold out")
}
// there's no left here anymore`,
          },
        },
        {
          kind: "write",
          title: "Change, or money that's missing",
          prompt:
            "Something costs `price`, and a customer gives you `paid`. When that's enough, print `Change` and how much goes back, also when that's 0. When it's too little, print `Missing` and how much is missing, as a number above 0. The line below makes its own variable `change`, so if you use that name, yours can't exist there anymore",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tprice, paid := 18, 20`,
          after: '\tchange := "Thank you"\n\tfmt.Println(change)\n}',
          solution: `	if change := paid - price; change >= 0 {
		fmt.Println("Change", change)
	} else {
		fmt.Println("Missing", -change)
	}`,
          expected: "Change 2\nThank you",
          cases: [
            {
              when: "someone pays exactly enough",
              before: `${TOP}func main() {\n\tprice, paid := 18, 18`,
              expected: "Change 0\nThank you",
            },
            {
              when: "someone pays too little",
              before: `${TOP}func main() {\n\tprice, paid := 18, 5`,
              expected: "Missing 13\nThank you",
            },
          ],
          hints: [
            "Subtract one from the other. The result tells you if it's enough, and also how much is left or missing",
            "The reading step made a variable that only exists in the if and its else. What stood between that variable and the condition?",
            "Start with if change := paid - price; change >= 0. In the else, change is below 0, and -change makes it a number above 0",
          ],
        },
      ],
    },
    {
      slug: "switch",
      title: "Choose with switch",
      summary: "Compare one value with several cases",
      blocks: [
        {
          kind: "read",
          title: "A switch runs the first case that fits",
          body: 'A `switch` compares one value with several cases, from top to bottom. The first case that fits runs, and then the whole `switch` is done. In JavaScript you have to write `break` for that, but not in Go.\n\nOne `case` can have several values, with commas between them. When no case fits, `default` runs. In the code, `day` is `"sat"`, so only `Open late` is printed.\n\nYou can also leave out the value after `switch`. Then every case has its own condition, and the first one that\'s true runs. It does the same as a row of `if` and `else if`. Here `age` is 10, so `age < 4` is false and `age < 12` is true: it prints `Half price`.',
          code: {
            lang: "go",
            src: `day := "sat"
switch day {
case "sat", "sun":
	fmt.Println("Open late") // only this one
case "mon":
	fmt.Println("Closed")
default:
	fmt.Println("Open")
}

age := 10
switch {
case age < 4:
	fmt.Println("Free")
case age < 12:
	fmt.Println("Half price") // this one
}`,
          },
        },
        {
          kind: "quiz",
          title: "The price of a small cup",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `size := "S"
switch size {
case "S":
	fmt.Print("2 ")
case "M":
	fmt.Print("3 ")
default:
	fmt.Print("4")
}`,
          },
          options: ["2 3 4", "2", "2 4"],
          answer: 1,
          why: "`size` is S, so the first case runs and prints 2. In Go a case ends where the next one starts. JavaScript would go on into the next case here, because there's no `break`. And `default` only runs when no case fits",
        },
        {
          kind: "write",
          title: "Prices in a parking garage",
          prompt:
            "`kind` says what drives into the garage. Give `price` the right number: 5 for a `car` or a `van`, 2 for a `motorbike` and 0 for a `bike`. For anything else, `price` stays 10",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tkind := "van"\n\tprice := 10`,
          after: "\tfmt.Println(kind, price)\n}",
          solution: `	switch kind {
	case "car", "van":
		price = 5
	case "motorbike":
		price = 2
	case "bike":
		price = 0
	}`,
          expected: "van 5",
          cases: [
            {
              when: "a motorbike comes",
              before: `${TOP}func main() {\n\tkind := "motorbike"\n\tprice := 10`,
              expected: "motorbike 2",
            },
            {
              when: "a bike comes",
              before: `${TOP}func main() {\n\tkind := "bike"\n\tprice := 10`,
              expected: "bike 0",
            },
            {
              when: "a car comes",
              before: `${TOP}func main() {\n\tkind := "car"\n\tprice := 10`,
              expected: "car 5",
            },
            {
              when: "a truck comes",
              before: `${TOP}func main() {\n\tkind := "truck"\n\tprice := 10`,
              expected: "truck 10",
            },
          ],
          hints: [
            "You compare one value, kind, with a few words it can be. The lesson is about the piece of code that does this",
            "A car and a van pay the same, so they can share one case. And price already exists, so do you need = or :=?",
            'Write switch kind. The first case is "car", "van" with price = 5 under it. The motorbike and the bike each get a case of their own',
          ],
        },
        {
          kind: "quiz",
          title: "Two conditions that are both true",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `points := 15
switch {
case points > 5:
	fmt.Println("bronze")
case points > 10:
	fmt.Println("silver")
}`,
          },
          options: [
            "silver, because it's the higher one",
            "bronze, then silver",
            "bronze",
          ],
          answer: 2,
          why: "15 is more than 5, so the first case is true and prints bronze. Go stops there and never checks the second one. Everyone with more than 10 points also has more than 5, so nobody ever gets silver. Put the highest limit first to fix that",
        },
      ],
    },
    {
      slug: "until",
      title: "Repeat until it's enough",
      summary: "Loop on a condition, and stop early with break",
      blocks: [
        {
          kind: "read",
          title: "A for with only a condition",
          body: "Sometimes you don't know how many rounds a loop needs, only when it should stop. JavaScript has `while` for that. Go uses `for` with only a condition. It's checked before every round, and the loop goes on as long as it's true.\n\nIn the code, every round puts 20 in the jar until there's at least 50: 20, 40, 60. `jar += 20` is short for `jar = jar + 20`, and `jar -= 25` takes 25 away in the same way.\n\nA `for` with nothing behind it never stops by itself. `break` ends the loop from the inside, and the program goes on below it. Here every round takes 25 out, until less than 25 is left: first 35, then 10.",
          code: {
            lang: "go",
            src: `jar := 0
for jar < 50 {
	jar += 20 // short for jar = jar + 20
}
fmt.Println(jar) // 60

for {
	jar -= 25
	if jar < 25 {
		break // out of the loop
	}
}
fmt.Println(jar) // 10`,
          },
        },
        {
          kind: "trace",
          title: "A loop that stops at a limit",
          prompt:
            "A bottle has 100 ml of water, and every glass takes 30. The loop fills glasses while there's more than 10 left. Fill in the values",
          code: {
            lang: "go",
            src: `water := 100
glasses := 0
for water > 10 {
	water -= 30
	glasses++
}
fmt.Println(water, glasses)`,
          },
          watch: ["water", "glasses"],
          asks: [
            {
              line: 4,
              round: 1,
              value: "water",
              why: "`water -= 30` takes 30 away from what `water` is now, which is 100",
            },
            {
              line: 5,
              round: 2,
              value: "glasses",
              why: "`glasses++` adds 1 every round, and this is the second one",
            },
            {
              line: 4,
              round: 3,
              value: "water",
              why: "Before this round, `water` was 40. That's more than the limit, so the loop ran again and took 30 away",
            },
            {
              line: 7,
              value: "prints",
              why: "The loop stopped because `water > 10` was false. It checks before a round starts, so no glass was filled after that. `Println` puts a space between the two values",
            },
          ],
        },
        {
          kind: "write",
          title: "Save up for a bike",
          prompt:
            "A bike costs `price`. Every week you put `weekly` in the `jar`. Count in `weeks` how many weeks it takes until the jar has at least `price` in it. When there's enough from the start, that's 0 weeks",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {
	price := 120
	weekly := 25
	jar := 0
	weeks := 0`,
          after: '\tfmt.Println("Weeks:", weeks)\n}',
          solution: "\tfor jar < price {\n\t\tjar += weekly\n\t\tweeks++\n\t}",
          expected: "Weeks: 5",
          cases: [
            {
              when: "the last week makes it exactly enough",
              before: `${TOP}func main() {
	price := 100
	weekly := 25
	jar := 0
	weeks := 0`,
              expected: "Weeks: 4",
            },
            {
              when: "there's enough in the jar already",
              before: `${TOP}func main() {
	price := 80
	weekly := 10
	jar := 90
	weeks := 0`,
              expected: "Weeks: 0",
            },
          ],
          hints: [
            "Two variables change in every round: the money in the jar and the number of weeks. Which one decides when you're done?",
            "The loop goes on as long as there isn't enough. How do you write that with jar and price?",
            "Write for jar < price. Between the curly braces, add weekly to jar and 1 to weeks",
          ],
        },
        {
          kind: "write",
          title: "Fill a bus with groups",
          prompt:
            "A bus has 40 seats. The groups in `groups` get on one after the other, and a group only gets on when all its people fit. Count in `seated` how many people are on the bus. At the first group that doesn't fit, the bus leaves right away, even when a later group is small enough",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {
	groups := []int{12, 20, 15, 5}
	seated := 0`,
          after: '\tfmt.Println("On the bus:", seated)\n}',
          solution: `	for _, g := range groups {
		if seated+g > 40 {
			break
		}
		seated += g
	}`,
          expected: "On the bus: 32",
          cases: [
            {
              when: "the first group fills the bus",
              before: `${TOP}func main() {
	groups := []int{40, 1, 2}
	seated := 0`,
              expected: "On the bus: 40",
            },
            {
              when: "everyone fits",
              before: `${TOP}func main() {
	groups := []int{9, 9}
	seated := 0`,
              expected: "On the bus: 18",
            },
            {
              when: "there are four small groups",
              before: `${TOP}func main() {
	groups := []int{10, 10, 10, 5}
	seated := 0`,
              expected: "On the bus: 35",
            },
          ],
          hints: [
            "Before a group gets on, you have to know if all its people fit. So check first, and add them after that",
            "Work out how many people there would be with this group on the bus, and compare that with 40. Which word ends a loop early?",
            "Go through groups with range. When seated plus the group is more than 40, use break. Below that if, add the group to seated",
          ],
        },
      ],
    },
    {
      slug: "numbers",
      title: "Whole numbers and decimals",
      summary:
        "Calculate with int and float64, and get what's left over with %",
      blocks: [
        {
          kind: "read",
          title: "An int drops what's after the point",
          body: "In JavaScript, 7 and 2.5 have the same type. In Go they don't. `int` is for whole numbers, and `float64` is for numbers with a decimal point. Go picks one from how you write the value: `7` makes an `int`, and `2.5` makes a `float64`.\n\nWhen you divide an `int` by an `int`, the result is an `int` too, so everything after the point is dropped. In the code, 7 cookies for 2 people gives 3, and not 3.5.\n\nGo doesn't calculate with an `int` variable and a `float64` variable together. You have to convert one of them first. `float64(people)` gives you the same number as a `float64`, so `price * float64(people)` is 2.5 × 2 = 5.",
          code: {
            lang: "go",
            src: `cookies := 7
people := 2
fmt.Println(cookies / people) // 3

price := 2.5
fmt.Println(price * float64(people)) // 5
// price * people doesn't build`,
          },
        },
        {
          kind: "quiz",
          title: "Divide by 2, then multiply by 2",
          question: "What does this print?",
          code: { lang: "go", src: "n := 3\nfmt.Println(n / 2 * 2)" },
          options: ["3", "2", "4"],
          answer: 1,
          why: "Go works this out from left to right. `3 / 2` is 1, because both are whole numbers and the half is dropped. Then `1 * 2` is 2. Multiplying doesn't bring the half back",
        },
        {
          kind: "write",
          title: "The price of all cups",
          prompt:
            "Someone buys `cups` cups, and one cup costs `price`. Make the variable `total` with the price of all cups together",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tcups := 3\n\tprice := 2.5`,
          after: '\tfmt.Println("Total:", total)\n}',
          solution: "\ttotal := float64(cups) * price",
          expected: "Total: 7.5",
          cases: [
            {
              when: "there are 4 cups at 2.25 each",
              before: `${TOP}func main() {\n\tcups := 4\n\tprice := 2.25`,
              expected: "Total: 9",
            },
          ],
          hints: [
            "cups is an int and price is a float64, so Go refuses to multiply them like this",
            "You have to convert one of the two. Which one can change its type without losing anything after the point?",
            "Put cups between the parentheses of float64( ), and multiply the result by price",
          ],
        },
        {
          kind: "write",
          title: "An average with decimals",
          prompt:
            "Make the variable `average`: how much `total` is per day, over all `days`. Keep the part after the decimal point, so 17 in 2 days gives 8.5",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\ttotal := 17\n\tdays := 2`,
          after: '\tfmt.Println("Average:", average)\n}',
          solution: "\taverage := float64(total) / float64(days)",
          expected: "Average: 8.5",
          cases: [
            {
              when: "the total is 10 in 4 days",
              before: `${TOP}func main() {\n\ttotal := 10\n\tdays := 4`,
              expected: "Average: 2.5",
            },
          ],
          hints: [
            "Both variables are an int. Then 17 / 2 is 8, and the half is already gone",
            "Once the half is dropped, you can't get it back. So should you convert before you divide, or after?",
            "Convert total and days each with float64( ), and put the / between them",
          ],
        },
        {
          kind: "read",
          title: "Get the remainder with %",
          body: "When you divide whole numbers, there can be something left over. That's called the remainder, and `%` gives it to you. It works the same in JavaScript.\n\nIn the code, you have 20 eggs, and 6 fit in a box. `20 / 6` is 3, so you can fill 3 boxes. Those hold 3 × 6 = 18 eggs, so 2 are left over, and that's what `20 % 6` gives. With 18 eggs nothing is left over, so `18 % 6` is 0.\n\nSo `/` answers how many times it fits, and `%` answers how much is left. You often need both, for example to turn a number of days into weeks and days.",
          code: {
            lang: "go",
            src: `eggs := 20
fmt.Println(eggs / 6) // 3
fmt.Println(eggs % 6) // 2
fmt.Println(18 % 6)   // 0, it fits exactly`,
          },
        },
        {
          kind: "write",
          title: "Minutes to hours and minutes",
          prompt:
            "`minutes` is how long a movie is. Print it in hours and minutes, like `2 h 15 min`. When it's under an hour, print 0 hours",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tminutes := 135`,
          after: "}",
          solution: '\tfmt.Println(minutes/60, "h", minutes%60, "min")',
          expected: "2 h 15 min",
          cases: [
            {
              when: "the movie is 59 minutes",
              before: `${TOP}func main() {\n\tminutes := 59`,
              expected: "0 h 59 min",
            },
            {
              when: "the movie is exactly 2 hours",
              before: `${TOP}func main() {\n\tminutes := 120`,
              expected: "2 h 0 min",
            },
          ],
          hints: [
            "An hour is 60 minutes. You need to know how many full hours there are, and how many minutes are left after that",
            "It's the same question as with the eggs and the boxes. Which sign gives the full hours, and which one what's left?",
            'Print four values with commas between them: minutes/60, "h", minutes%60 and "min"',
          ],
        },
      ],
    },
    {
      slug: "printf",
      title: "Format text with Printf",
      summary: "Put values into a text, and choose how they look",
      blocks: [
        {
          kind: "read",
          title: "Printf puts values into a text",
          table: {
            caption: "Placeholders for Printf",
            head: ["Placeholder", "What goes there", "Example"],
            rows: [
              ["%s", "A text", "Ana"],
              ["%d", "A whole number", "3"],
              ["%.2f", "A float64, with 2 digits after the point", "2.50"],
            ],
          },
          body: "`Println` puts a space between all values, so a price comes out as `$ 2.5`. On a receipt you want `$2.50`. With `Printf` you decide exactly what the line looks like.\n\nFirst you give it a text with placeholders. A placeholder starts with `%`, and the letter says what kind of value goes there. After the text come the values, in the same order. In the first `Printf` of the code, `%s` becomes Ana and `%d` becomes 3.\n\n`Printf` doesn't end the line by itself. Write `\\n` in the text where the line should end.",
          code: {
            lang: "go",
            src: `name := "Ana"
cups := 3
price := 2.5
fmt.Printf("%s: %d cups\\n", name, cups) // Ana: 3 cups
fmt.Printf("$%.2f\\n", price)            // $2.50`,
          },
        },
        {
          kind: "write",
          title: "Print a line of a receipt",
          prompt:
            "Print one line of a receipt: the number of `cups`, the `item`, and what all cups cost together, like `3 x tea = $7.50`. `price` is the price of one, and the total always has 2 digits after the point",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {
	item := "tea"
	cups := 3
	price := 2.5`,
          after: "}",
          solution:
            '\tfmt.Printf("%d x %s = $%.2f\\n", cups, item, float64(cups)*price)',
          expected: "3 x tea = $7.50",
          cases: [
            {
              when: "someone buys one coffee",
              before: `${TOP}func main() {
	item := "coffee"
	cups := 1
	price := 4.25`,
              expected: "1 x coffee = $4.25",
            },
          ],
          hints: [
            "Start with the line as it should look. Then find the parts that change when someone buys something else",
            "Three parts change: a whole number, a text, and a price with 2 digits. Which placeholder does each one need? You still have to work out the price of all cups",
            'The text is "%d x %s = $%.2f\\n". After it come cups, item, and float64(cups) times price',
          ],
        },
        {
          kind: "quiz",
          title: "A text where a number should go",
          question:
            "`%d` is for a whole number, but this line gives it a text. What happens when you run it?",
          code: { lang: "go", src: 'fmt.Printf("%d apples\\n", "five")' },
          options: [
            "It doesn't build",
            "It prints five apples",
            "It prints %!d(string=five) apples",
          ],
          answer: 2,
          why: "The compiler doesn't check what's inside the text, so the program builds and runs. `Printf` then prints a note where the value should be: `%!d` is the placeholder that went wrong, and `string=five` is what it got. The tool `go vet`, which comes with Go, finds this mistake without running the program",
        },
        {
          kind: "read",
          title: "Sprintf returns the text",
          body: "`Printf` prints the text right away, so your code can't use it for anything else. Often you need the text itself, for example as the name of a file, or to return it from a function. For that there's `Sprintf`. It takes the same placeholders, but it prints nothing and returns the finished text. The S stands for string.\n\nIn the code, `%s-%d` gets B and 12, so `seat` holds the text `B-12`. The next line prints it with `Println`.\n\nThe number in `%.1f` says how many digits come after the point. Here it's 1, so 4.0 becomes `4.0` and not `4.00`.",
          code: {
            lang: "go",
            src: `seat := fmt.Sprintf("%s-%d", "B", 12)
fmt.Println(seat) // B-12

tank := fmt.Sprintf("%.1f liters", 4.0)
fmt.Println(tank) // 4.0 liters`,
          },
        },
        {
          kind: "write",
          title: "Make file names for photos",
          prompt:
            "Every photo needs a file name with the `place` and the number of the photo, like `beach-1.jpg`. In this loop, `i` is 1, then 2, then 3. Make the variable `name` with the file name for this round",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {
	place := "beach"
	for i := 1; i <= 3; i++ {`,
          after: "\t\tfmt.Println(name)\n\t}\n}",
          solution: '\t\tname := fmt.Sprintf("%s-%d.jpg", place, i)',
          expected: "beach-1.jpg\nbeach-2.jpg\nbeach-3.jpg",
          cases: [
            {
              when: "the place is a lake",
              before: `${TOP}func main() {
	place := "lake"
	for i := 1; i <= 3; i++ {`,
              expected: "lake-1.jpg\nlake-2.jpg\nlake-3.jpg",
            },
          ],
          hints: [
            "The line below already prints name. So here you only make the text and keep it in the variable",
            "Which function returns a text and doesn't print it? Two parts of the file name change: a text and a number",
            'Write name := and call fmt.Sprintf. It gets "%s-%d.jpg", then place, then i',
          ],
        },
      ],
    },
    {
      slug: "functions",
      title: "Functions",
      summary:
        "Write functions with a type for what goes in and what comes out",
      blocks: [
        {
          kind: "read",
          title: "Functions with types",
          body: 'In Go, a function says which types it takes and which type it returns. In the code, `func area(width, height int) int` has two parameters, `width` and `height`. The type comes after the name. When two parameters have the same type, you write it once, after the last one. The second `int`, behind the parentheses, is the type of the result.\n\n`greet` returns nothing, so there\'s nothing behind its parentheses.\n\nGo checks every call before the program runs. So `area("3", 4)` doesn\'t build, because `"3"` is a text.\n\nA function gets a copy of a number or a text. When it changes that copy, the variable outside keeps its value.',
          code: {
            lang: "go",
            src: `func area(width, height int) int {
	return width * height
}

func greet(name string) { // gives nothing back
	fmt.Println("Hi", name)
}

func main() {
	greet("Ana")            // Hi Ana
	fmt.Println(area(3, 4)) // 12
}`,
          },
        },
        {
          kind: "write",
          title: "Write a function that doubles",
          prompt:
            "Write the function `double`. It takes one whole number and returns 2 times that number. It also has to work for numbers below 0",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after: "\nfunc main() {\n\tfmt.Println(double(4), double(-3))\n}",
          solution: "\nfunc double(n int) int {\n\treturn n * 2\n}",
          expected: "8 -6",
          cases: [
            {
              when: "the result is doubled once more",
              after: "\nfunc main() {\n\tfmt.Println(double(double(5)))\n}",
              expected: "20",
            },
            {
              when: "the number is in a variable",
              after: "\nfunc main() {\n\tn := 5\n\tfmt.Println(double(n))\n}",
              expected: "10",
            },
          ],
          hints: [
            "Go needs to know two types here: the type of what goes in, and the type of what comes out",
            "The first line has func, the name, the parameter with its type between ( ), and then the type of the result. Remember that returning a value isn't the same as printing it",
            "The first line is func double(n int) int. Between the curly braces, return n times 2",
          ],
        },
        {
          kind: "write",
          title: "The price of a pool ticket",
          prompt:
            "Write the function `ticket`. It takes an age and returns the price of a ticket for the pool. Under 12 the price is 5, and from 12 on it's 9. Both the age and the price are whole numbers",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after: "\nfunc main() {\n\tfmt.Println(ticket(8), ticket(30))\n}",
          solution:
            "\nfunc ticket(age int) int {\n\tif age < 12 {\n\t\treturn 5\n\t}\n\treturn 9\n}",
          expected: "5 9",
          cases: [
            {
              when: "one person is 11 and the other is 12",
              after:
                "\nfunc main() {\n\tfmt.Println(ticket(11), ticket(12))\n}",
              expected: "5 9",
            },
            {
              when: "the prices of two people are added up",
              after:
                "\nfunc main() {\n\tfmt.Println(ticket(8) + ticket(30))\n}",
              expected: "14",
            },
          ],
          hints: [
            "There are two prices, so the function has to look at the age before it returns something",
            "A function ends at the first return it gets to. But whatever the age is, it has to get to one, or Go says missing return",
            "The first line is func ticket(age int) int. When age is under 12, return 5. Below that if, return 9",
          ],
        },
        {
          kind: "trace",
          title: "A function gets a copy",
          prompt:
            "`birthday` adds 1 to the age it gets. Run the program line by line, and fill in the values inside the function and outside it",
          code: {
            lang: "go",
            src: `func birthday(age int) {
	age++
}

func main() {
	ana := 30
	birthday(ana)
	ana = ana + 5
	fmt.Println(ana)
}`,
          },
          watch: ["age", "ana"],
          asks: [
            {
              line: 2,
              value: "age",
              why: "`age` started with the value of `ana`, which was 30. Then `age++` added 1 to it",
            },
            {
              line: 7,
              value: "ana",
              why: "The function got a copy of the number, and it only changed that copy. Now the function is done and the copy is gone. Nothing gave `ana` a new value",
            },
            {
              line: 8,
              value: "ana",
              why: "This line adds 5 to `ana` itself. The call before it didn't change `ana`, so it started from the same number as at the top",
            },
          ],
        },
        {
          kind: "read",
          title: "A function can change your list",
          body: "A list of whole numbers has the type `[]int`, a list of texts `[]string`, and a list of true or false values `[]bool`. In Go, such a list is called a slice. `names[0]` is the first item, and `len(names)` is the number of items. Counting starts at 0, so the last item is at `len(names)-1`. That's what `last` returns.\n\nA number is copied when it goes into a function, but the items of a slice aren't. The function works with the same items as the code that called it. So when it changes one, that shows outside too, like with an array in JavaScript.\n\nIn the code, `shut` sets the first door to `false`, and then `doors` in `main` has changed.",
          code: {
            lang: "go",
            src: `func last(names []string) string {
	return names[len(names)-1]
}

func shut(doors []bool) {
	doors[0] = false
}

func main() {
	fmt.Println(last([]string{"Ana", "Budi"})) // Budi

	doors := []bool{true, true}
	shut(doors)
	fmt.Println(doors) // [false true]
}`,
          },
        },
        {
          kind: "write",
          title: "Find the highest score",
          prompt:
            "Write the function `highest`. It takes a list of whole numbers and returns the highest one. The list always has at least one number, and all of them can be below 0",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after:
            "\nfunc main() {\n\tfmt.Println(highest([]int{4, 15, 8, 20}))\n\tfmt.Println(highest([]int{-7, -3}))\n}",
          solution:
            "\nfunc highest(nums []int) int {\n\ttop := nums[0]\n\tfor _, n := range nums {\n\t\tif n > top {\n\t\t\ttop = n\n\t\t}\n\t}\n\treturn top\n}",
          expected: "20\n-3",
          cases: [
            {
              when: "the first number is the highest",
              after:
                "\nfunc main() {\n\tfmt.Println(highest([]int{9, 2, 5}))\n}",
              expected: "9",
            },
            {
              when: "there's only one number",
              after: "\nfunc main() {\n\tfmt.Println(highest([]int{6}))\n}",
              expected: "6",
            },
          ],
          hints: [
            "Go through the list and keep the highest number you've seen so far in a variable",
            "What should that variable be at the start? With 0 it goes wrong for -7 and -3, because 0 isn't in the list. You do know that the list has a first number",
            "The first line is func highest(nums []int) int. Start with top := nums[0]. In the loop, when n is higher than top, put n in top. After the loop, return top",
          ],
        },
      ],
    },
    {
      slug: "two-results",
      title: "Return two values",
      summary: "Return a result, and also if it worked",
      blocks: [
        {
          kind: "read",
          title: "A second value says if it worked",
          body: "A function in Go can return more than one value. That helps when there may be no result. In the code, `find` looks for a name in a list. It returns the position, and a `bool` that's true when the name was found. Both types go between parentheses: `(int, bool)`.\n\nThe caller takes both with two names: `at, ok := find(...)`. Check `ok` first. When it's false, the number in `at` means nothing.\n\nIn the drawing, the pelican is the function. The number on the crate it brings back is the first value, and the flag is the second: green for true, red for false. In the code, Citra isn't in the list, so it prints `not there`. The `return` after that ends `main`.",
          figure: "two-hands",
          code: {
            lang: "go",
            src: `func find(names []string, want string) (int, bool) {
	for i, name := range names {
		if name == want {
			return i, true
		}
	}
	return 0, false
}

func main() {
	at, ok := find([]string{"Ana", "Budi"}, "Citra")
	if !ok {
		fmt.Println("not there") // this one
		return                   // main is done here
	}
	fmt.Println(at)
}`,
          },
        },
        {
          kind: "quiz",
          title: "Using the result without checking",
          question:
            "`find` is the function from the reading step. This code ignores its second value. What does it print?",
          code: {
            lang: "go",
            src: `names := []string{"Ana", "Budi"}
at, _ := find(names, "Citra")
fmt.Println(names[at])`,
          },
          options: [
            "An error, because Citra isn't in the list",
            "Ana",
            "An empty line",
          ],
          answer: 1,
          why: "Citra isn't in the list, so `find` returns 0 and false. The false is ignored, so `at` is 0, and `names[0]` is Ana. Nothing stops you from using a result that means nothing, so check the second value first",
        },
        {
          kind: "write",
          title: "Share a total between people",
          prompt:
            "Write the function `share`. It takes a `total` and a number of `people`, both whole numbers. It returns how much each person gets as a whole number, and `true`. When there are 0 people, it returns 0 and `false`",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after:
            "\nfunc main() {\n\tfmt.Println(share(12, 4))\n\tfmt.Println(share(12, 0))\n}",
          solution:
            "\nfunc share(total, people int) (int, bool) {\n\tif people == 0 {\n\t\treturn 0, false\n\t}\n\treturn total / people, true\n}",
          expected: "3 true\n0 false",
          cases: [
            {
              when: "the total is 0",
              after: "\nfunc main() {\n\tfmt.Println(share(0, 5))\n}",
              expected: "0 true",
            },
            {
              when: "one is left over",
              after: "\nfunc main() {\n\tfmt.Println(share(7, 2))\n}",
              expected: "3 true",
            },
          ],
          hints: [
            "A program that divides a whole number by 0 crashes. So deal with that number of people first",
            "Two values come out, so their two types go between ( ), with a comma. Every return needs two values as well",
            "The first line is func share(total, people int) (int, bool). When people is 0, return 0, false. After that, return total / people, true",
          ],
        },
        {
          kind: "read",
          title: "An error says what went wrong",
          body: "A `bool` only says that something failed, and not why. That's why many functions in Go return an `error` as their second value. An `error` holds the reason, and you can print it. When everything went well, it's `nil`, which means there's nothing in it.\n\n`strconv.Atoi` takes a text and returns the whole number in it, and an error. With `\"12\"` that works, so `crates` is 12 and `err` is `nil`. `Println` shows that as `<nil>`. With `\"a dozen\"` it fails, so `err` has the reason.\n\n`!=` means not equal to. So `if err != nil` asks if there is an error. You'll see that line everywhere in Go, right after a call that can fail.",
          code: {
            lang: "go",
            src: `crates, err := strconv.Atoi("12")
fmt.Println(crates, err) // 12 <nil>

crates, err = strconv.Atoi("a dozen")
if err != nil {
	fmt.Println(err)
	// strconv.Atoi: parsing "a dozen": invalid syntax
}`,
          },
        },
        {
          kind: "write",
          title: "Read an age that someone typed",
          prompt:
            "`typed` is what someone filled in as their age, and it's a text. Turn it into a whole number with `strconv.Atoi`. When that works, print `Next year:` and the age plus 1. When it isn't a number, print only `Not a number`",
          lang: "go",
          fold: WITH_STRCONV,
          before: `${WITH_STRCONV}func main() {\n\ttyped := "41"`,
          after: "}",
          solution: `	age, err := strconv.Atoi(typed)
	if err != nil {
		fmt.Println("Not a number")
		return
	}
	fmt.Println("Next year:", age+1)`,
          expected: "Next year: 42",
          cases: [
            {
              when: "someone types 4o, with the letter o",
              before: `${WITH_STRCONV}func main() {\n\ttyped := "4o"`,
              expected: "Not a number",
            },
            {
              when: "a baby of 0 years old",
              before: `${WITH_STRCONV}func main() {\n\ttyped := "0"`,
              expected: "Next year: 1",
            },
          ],
          hints: [
            "strconv.Atoi returns two values, so you need two names. In Go the second one is usually called err",
            "When it fails, the number is 0. But a baby is 0 too. So which of the two values tells you if it worked?",
            "Write age, err := strconv.Atoi(typed). When err isn't nil, print Not a number and return. Below that, print Next year: and age+1",
          ],
        },
        {
          kind: "sort",
          title: "Which functions need a second value",
          question:
            "A function can return just its result, or also a second value that says if it worked. What fits each of these functions?",
          groups: ["Just the result", "Also if it worked"],
          items: [
            {
              text: "Find a customer by the email address they give at the desk",
              group: 1,
              why: "Some addresses belong to nobody, and then there's no customer to return. The caller has to know that",
            },
            {
              text: "Add up the prices in a cart that may be empty",
              group: 0,
              why: "An empty cart costs 0, and that's a correct answer",
            },
            {
              text: "Turn a date somebody typed into a day of the week",
              group: 1,
              why: "Someone can type 31 February, and that date has no day of the week",
            },
            {
              text: "Count the vowels in a name",
              group: 0,
              why: "You can count the vowels in every name. A name without any gives 0, and that's correct",
            },
            {
              text: "The highest score in a list that can be empty",
              group: 1,
              why: "An empty list has no highest score. A 0 would look like a real score that somebody got",
            },
            {
              text: "Put a name in capitals",
              group: 0,
              why: "Every text can be written in capitals, also an empty one",
            },
          ],
          hint: "Ask about each function: can you give it something for which there's no correct answer?",
        },
        {
          kind: "essay",
          title: "Why some items cost 0",
          question:
            "A teammate wrote these lines for a cash register. `price` returns what an item costs, and whether it's on the menu. Sometimes a customer pays 0 for an item, and your teammate says that `price` must be broken. Explain what really happens, and what you would change.",
          code: {
            lang: "go",
            src: `cost, _ := price(item)
total += cost`,
          },
          points: [
            "When an item isn't on the menu, the function gives back 0 together with false, and the _ throws that false away",
            "Take the second result too, and only add the cost when it's true, or tell someone when it's false",
          ],
          sample:
            "price works fine. For an item that isn't on the menu it returns 0 and false. The _ throws the false away, so the code adds 0 to the total and nobody notices. I'd write cost, ok := price(item). When ok is true, I add the cost. When it's false, I add nothing and show that the item isn't on the menu.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The step counter",
      summary:
        "Turn the numbers of a step counter into a report people can read",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "A step counter that only stores numbers",
          body: "Ana has a cheap step counter on her wrist. It has no screen, and it only stores one number for each day: how many steps she took. When she connects it to her computer, she sees a row of numbers like 4000, 7500, 6200, and that tells her very little.\n\nYou write the Go program that turns those numbers into a report. First it prints every day on its own line. Then it works out the total and the days on which she reached her goal. At the end it makes a line with her average.",
        },
        {
          kind: "write",
          title: "Print the steps of each day",
          prompt:
            "Every number in `steps` is one day. Print one line for each: the word `Day`, the number of the day, and the steps. The first day is day 1",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tsteps := []int{4000, 7500, 6200}`,
          after: "}",
          solution:
            '\tfor i, n := range steps {\n\t\tfmt.Println("Day", i+1, n)\n\t}',
          expected: "Day 1 4000\nDay 2 7500\nDay 3 6200",
          cases: [
            {
              when: "there are two days",
              before: `${TOP}func main() {\n\tsteps := []int{900, 12000}`,
              expected: "Day 1 900\nDay 2 12000",
            },
          ],
          hints: [
            "You need the position of each number and the number itself. range gives you both",
            "The position starts at 0, but the first day is day 1. What do you have to do with the position before you print it?",
            'Loop with for i, n := range steps, and print "Day", i+1 and n',
          ],
        },
        {
          kind: "write",
          title: "The total and the days on goal",
          prompt:
            "Write the function `week`. It takes the list of steps and a goal, which is a number of steps for one day. It returns two whole numbers: the total of all steps, and the number of days with at least that many steps. A day with exactly the goal counts too",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after:
            "\nfunc main() {\n\tfmt.Println(week([]int{4000, 7500, 6200}, 6000))\n}",
          solution: `\n${WEEK.trimEnd()}`,
          expected: "17700 2",
          cases: [
            {
              when: "one day is exactly the goal",
              after:
                "\nfunc main() {\n\tfmt.Println(week([]int{6000, 5999}, 6000))\n}",
              expected: "11999 1",
            },
            {
              when: "the goal is higher",
              after:
                "\nfunc main() {\n\tfmt.Println(week([]int{4000, 7500, 6200}, 7000))\n}",
              expected: "17700 1",
            },
            {
              when: "she took no steps all week",
              after:
                "\nfunc main() {\n\tfmt.Println(week([]int{0, 0}, 6000))\n}",
              expected: "0 0",
            },
          ],
          hints: [
            "You keep two numbers while you go through the list. One grows every day, and the other only on days that reach the goal",
            "The types of the two results go between ( ), after the parameters. The type of a list of whole numbers is []int",
            "The first line is func week(steps []int, goal int) (int, int). Start two variables at 0. In the loop, add n to the total, and when n >= goal, add 1 to the days. Return both",
          ],
        },
        {
          kind: "write",
          title: "The average as a line of text",
          prompt:
            "Write the function `report`. It takes the total of all steps and the number of days, both whole numbers. It returns a text with the average, with 1 digit after the point, like `5900.0 steps a day`. When there are 0 days, it returns `No days yet`",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after:
            "\nfunc main() {\n\tfmt.Println(report(17700, 3))\n\tfmt.Println(report(0, 0))\n}",
          solution: `
func report(total, days int) string {
	if days == 0 {
		return "No days yet"
	}
	return fmt.Sprintf("%.1f steps a day", float64(total)/float64(days))
}`,
          expected: "5900.0 steps a day\nNo days yet",
          cases: [
            {
              when: "the average isn't a whole number",
              after:
                "\nfunc main() {\n\tfmt.Println(report(15, 2))\n\tfmt.Println(report(0, 4))\n}",
              expected: "7.5 steps a day\n0.0 steps a day",
            },
            {
              when: "the text is printed after another word",
              after:
                '\nfunc main() {\n\tfmt.Println("Screen:", report(45, 6))\n}',
              expected: "Screen: 7.5 steps a day",
            },
          ],
          hints: [
            "With 0 days you can't work out an average. So check for that before you divide",
            "When you divide two whole numbers, Go drops what's after the point. And you need a function that returns a text with a value in it, without printing it",
            'When days is 0, return "No days yet". After that, return fmt.Sprintf with "%.1f steps a day", and give it float64(total) divided by float64(days)',
          ],
        },
      ],
    },
  ],
})
