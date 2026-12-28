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
      title: "Hello, Go",
      summary: "Write and read your first Go program",
      blocks: [
        {
          kind: "read",
          title: "Every program starts in main",
          body: "A Go program runs from `func main` inside `package main`. `import` names the packages you use, and the editor here adds them for you. `fmt.Println` prints a line. Before it runs, Go checks the whole program and turns it into one file the computer understands. When the code doesn't fit together, it says so then, with the line it's on.",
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
          title: "Predict the output",
          question: "What does this print?",
          code: { lang: "go", src: 'fmt.Println("Go", 1, true)' },
          options: ["Go 1 true", "Go1true", '"Go" 1 true'],
          answer: 0,
          why: "Println puts a space between values and ends the line",
        },
        {
          kind: "write",
          title: "Print two values",
          prompt: "Print the word Score and the number 7, on one line",
          lang: "go",
          before: `${TOP}func main() {`,
          after: "}",
          solution: '\tfmt.Println("Score", 7)',
          expected: "Score 7",
          hints: [
            "Go prints with a function from the fmt package",
            "The same function can print more than one value. Put a comma between them",
            "Call fmt.Println with the word in double quotes, a comma, and the number",
          ],
        },
      ],
    },
    {
      slug: "variables",
      title: "Variables",
      summary: "Declare values with var and :=",
      blocks: [
        {
          kind: "read",
          title: "Two ways to declare",
          body: "A variable is a labeled box. `var` makes one, and inside a function `:=` is the short way. Leave out the type, and Go takes it from the value: text is a `string`, a whole number an `int`. Without a value, an `int` starts at 0. Plain `=` only swaps what's inside the box. `const` is for what never changes.",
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
            "The last line needs two variables. Make them: the city is Jakarta, and the year is 2026 for now",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {`,
          after: "\tfmt.Println(city, year)\n}",
          solution: '\tcity := "Jakarta"\n\tyear := 2026',
          expected: "Jakarta 2026",
          cases: [
            {
              when: "a year goes by",
              after: "\tyear = year + 1\n\tfmt.Println(city, year)\n}",
              expected: "Jakarta 2027",
            },
          ],
          hints: [
            "Neither variable exists yet, so plain = isn't enough",
            "The reading step makes a new box in two ways. Either one works here",
            "Write each name, then :=, then its value. Only the city is text",
          ],
        },
        {
          kind: "quiz",
          title: "Zero values",
          question: "Nobody has scored yet. What does this print?",
          code: {
            lang: "go",
            src: "var goals int\ngoals = goals + 1\nfmt.Println(goals)",
          },
          options: ["An error, goals is empty", "1", "0"],
          answer: 1,
          why: "An int starts at 0, so you can add to it right away",
        },
        {
          kind: "quiz",
          title: "Outside a function",
          question: "Which line fails at package level?",
          options: ["var x = 1", "x := 1", "const x = 1"],
          answer: 1,
          why: ":= only works inside a function",
        },
      ],
    },
    {
      slug: "loops",
      title: "Loops",
      summary: "Count, walk a list, and leave out what you don't need",
      blocks: [
        {
          kind: "read",
          title: "Go only has for",
          body: "`for` is Go's only loop. `i := 0` runs once, `i < 3` is checked before every round, and `i++` adds 1 after it. To walk a list, `range` gives two things each round: the position and the value. With one name you only get the position. Go refuses a variable you never use, so write `_` for the one you don't need.",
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
          title: "Predict the output",
          question: "What does this print?",
          code: {
            lang: "go",
            src: "for i := 0; i < 3; i++ {\n\tfmt.Print(i)\n}",
          },
          options: ["0123", "123", "012"],
          answer: 2,
          why: "It starts at 0 and stops before 3. Print adds no newline",
        },
        {
          kind: "write",
          title: "Add up a list",
          prompt:
            "Add every number in `nums` to `total`, however many there are",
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
            "You need to visit each number once and let total grow",
            "range gives you two things each time: the position and the value. Which one do you want to add?",
            "Loop with for _, n := range nums, and add n to total inside the braces",
          ],
        },
      ],
    },
    {
      slug: "decisions",
      title: "Decisions",
      summary: "Use an if where only true or false counts",
      blocks: [
        {
          kind: "read",
          title: "A real yes or no",
          body: "In JavaScript, 0 and an empty text count as false. Go wants a real yes or no, so you write the comparison. There are no `( )` around it, and the `{ }` are always there. `&&`, `||` and `!` work like in JavaScript, but only on a true or false.",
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
          title: "An empty cart",
          question: "What happens?",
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
          why: "cart is a number, not a yes or no, and Go never turns one into the other. It says: non-boolean condition in if statement. Write cart > 0",
        },
        {
          kind: "write",
          title: "A word for a score",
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
            "Three words, and only one of them may be printed",
            "Start with the highest limit. Whoever gets past it is lower, so the next check can be short",
            "It's an if with >= 80, an else if with >= 50 and an else. Each else is on the line of the } before it",
          ],
        },
        {
          kind: "read",
          title: "Gone after the if",
          body: "Sometimes you need a number only to decide something, and after that it's in the way. An `if` can make a variable of its own first. Then comes a `;`, and then the condition. That variable lives in the `if` and its `else`, and is gone after them.",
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
          title: "Change or missing",
          prompt:
            "When `paid` is at least `price`, print `Change` and what goes back. Otherwise print `Missing` and how much. The line below makes a `change` of its own, so yours has to be gone by then",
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
            "One subtraction tells you which of the two it is, and how much",
            "An if can make a variable for itself, before the condition. What's between the two?",
            "Start with if change := paid - price; change >= 0. In the else, change is below 0, and -change turns it around",
          ],
        },
      ],
    },
    {
      slug: "switch",
      title: "One out of many",
      summary: "Pick one of many with a switch",
      blocks: [
        {
          kind: "read",
          title: "It stops by itself",
          body: "A `switch` compares one value with many. The first case that fits runs, and after that the whole `switch` is done. One case can have a few values, with commas between them. When nothing fits, `default` runs. And a `switch` with nothing behind it takes the first case that's true, like a row of `if`s.",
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
          title: "What the cup costs",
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
          why: "A case ends where the next one starts. In some languages it rolls on into the next one, but not in Go. The default is only for when nothing fits",
        },
        {
          kind: "write",
          title: "The parking garage",
          prompt:
            "Set `price` for what drives in. A `car` and a `van` pay 5, a `motorbike` pays 2, and a `bike` pays 0. Anything else pays 10",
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
            "One value decides, and there are only a few it can be",
            "Two of them pay the same, so they fit in one case. And price is there already, so which sign changes it?",
            'switch kind, then case "car", "van": with price = 5 under it, and one more case for each of the other two',
          ],
        },
        {
          kind: "quiz",
          title: "Two of them are true",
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
          options: ["silver, it fits better", "bronze, then silver", "bronze"],
          answer: 2,
          why: "It takes the first case that's true and doesn't look further. So nobody ever gets silver here, until it's moved to the top",
        },
      ],
    },
    {
      slug: "until",
      title: "A loop without a count",
      summary: "Repeat for as long as it takes, and stop halfway",
      blocks: [
        {
          kind: "read",
          title: "As long as it takes",
          body: "Sometimes you don't know how many rounds you need. You put money in a jar until there's enough for a bike. Other languages say `while` here, and Go says `for` again: with only a condition, it goes on as long as that's true. With nothing behind it, it goes on forever, until `break` takes you out.",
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
          title: "Enough for the bike",
          prompt:
            "Every week, `weekly` goes into the `jar`. Count in `weeks` how long it takes until there's at least `price` in it",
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
              when: "the last coin makes it exactly",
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
            "Two things grow every round, and one of them decides when it's over",
            "The loop goes on while there's too little. How do you say that with jar and price?",
            "It's for jar < price, and inside the braces weekly goes into jar and weeks goes up by one",
          ],
        },
        {
          kind: "write",
          title: "The bus is full",
          prompt:
            "Groups get on in the order of `groups`, and the bus has 40 seats. Add them to `seated`. When a group doesn't fit, the bus leaves, also when a smaller one is behind it",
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
              when: "the first group fills it",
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
            "Before a group gets on, you have to know if there's room. After it's too late",
            "Compare what it would be with this group, seated + the group, with 40. And what ends a loop halfway?",
            "Walk groups with range. If seated+g > 40, break. After that if, add g to seated",
          ],
        },
      ],
    },
    {
      slug: "numbers",
      title: "Two kinds of numbers",
      summary: "Work with whole numbers and with halves",
      blocks: [
        {
          kind: "read",
          title: "Room for the half",
          body: "JavaScript has the same kind of number for everything here. Go has `int` for whole ones and `float64` for ones with a point, and two variables of different kinds never mix by themselves. A whole number has no room for a half: share 7 cookies between 2 people, and everyone gets 3. `float64(n)` gives you the same number as the other kind.",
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
          title: "There and back",
          question: "What does this print?",
          code: { lang: "go", src: "n := 3\nfmt.Println(n / 2 * 2)" },
          options: ["3", "2", "4"],
          answer: 1,
          why: "3 / 2 is 1 already, and 1 * 2 is 2. What was dropped on the way doesn't come back",
        },
        {
          kind: "write",
          title: "Three cups",
          prompt: "Make `total`: what all the cups cost together",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tcups := 3\n\tprice := 2.5`,
          after: '\tfmt.Println("Total:", total)\n}',
          solution: "\ttotal := float64(cups) * price",
          expected: "Total: 7.5",
          cases: [
            {
              when: "there are 4 cups",
              before: `${TOP}func main() {\n\tcups := 4\n\tprice := 2.25`,
              expected: "Total: 9",
            },
          ],
          hints: [
            "One of these is a whole number and the other has a point, so Go won't multiply them like this",
            "Which of the two can become the other kind without losing anything?",
            "Put cups inside float64( ), and then multiply it by price",
          ],
        },
        {
          kind: "write",
          title: "The real average",
          prompt:
            "Make `average` from `total` and `days`, with what's behind the point",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\ttotal := 17\n\tdays := 2`,
          after: '\tfmt.Println("Average:", average)\n}',
          solution: "\taverage := float64(total) / float64(days)",
          expected: "Average: 8.5",
          cases: [
            {
              when: "it's 10 in 4 days",
              before: `${TOP}func main() {\n\ttotal := 10\n\tdays := 4`,
              expected: "Average: 2.5",
            },
          ],
          hints: [
            "As whole numbers, 17 / 2 is 8. By then the half is gone",
            "So they have to change before you divide, not after",
            "Put float64( ) around total and around days, with the / between them",
          ],
        },
        {
          kind: "read",
          title: "What's left over",
          body: "With whole numbers, `/` says how many times it fits, and `%` says what's left over then. The two belong together. A box holds 6 eggs, and you have 20: you fill 3 boxes, and 2 eggs stay behind.",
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
          title: "How long is the movie",
          prompt:
            "Print the movie's length in hours and minutes, like `2 h 15 min`",
          lang: "go",
          fold: TOP,
          before: `${TOP}func main() {\n\tminutes := 135`,
          after: "}",
          solution: '\tfmt.Println(minutes/60, "h", minutes%60, "min")',
          expected: "2 h 15 min",
          cases: [
            {
              when: "it's 59 minutes",
              before: `${TOP}func main() {\n\tminutes := 59`,
              expected: "0 h 59 min",
            },
            {
              when: "it's exactly 2 hours",
              before: `${TOP}func main() {\n\tminutes := 120`,
              expected: "2 h 0 min",
            },
          ],
          hints: [
            "Now it's handy that a whole number drops the rest",
            "How many times does 60 fit in it, and which sign gives what's left over?",
            'Print minutes/60, "h", minutes%60 and "min", with commas between them',
          ],
        },
      ],
    },
    {
      slug: "printf",
      title: "Fill in the blanks",
      summary: "Put values in the middle of a text",
      blocks: [
        {
          kind: "read",
          title: "A text with blanks",
          body: "`Println` puts a space between everything, and `$ 2.5` looks odd on a receipt. `Printf` takes a text with blanks, and then what goes in them, in order: `%s` for text, `%d` for a whole number, `%.2f` for a number with 2 digits behind the point. `Printf` doesn't end the line, so write `\\n` where it ends.",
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
          title: "One line of a receipt",
          prompt:
            "Print how many, what, and what it costs together, like `3 x tea = $7.50`",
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
            "Write the whole line as a text first, and then make a blank of everything that can change",
            "Three blanks: a whole number, a text, and a number with two digits. The last one still has to be worked out",
            'The text is "%d x %s = $%.2f\\n". Behind it come cups, item, and float64(cups) times price',
          ],
        },
        {
          kind: "quiz",
          title: "The wrong blank",
          question:
            "%d is for a whole number, and this gives it a text. What happens?",
          code: { lang: "go", src: 'fmt.Printf("%d apples\\n", "five")' },
          options: [
            "It doesn't build",
            "It prints five apples",
            "It prints %!d(string=five) apples",
          ],
          answer: 2,
          why: "The compiler doesn't look inside the text, so it builds. Then Go prints the mistake right where the blank was. The tool go vet, which comes with Go, finds it before you run it",
        },
        {
          kind: "read",
          title: "A text to keep",
          body: "`Printf` shows the text, and then it's gone. Often you want to keep it, as a name for a file or as something a function gives back. `Sprintf` fills in the same blanks, prints nothing, and hands you the text.",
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
          title: "Names for the photos",
          prompt:
            "Three photos need a name for their file. Make `name` for each one, like `beach-1.jpg`",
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
              when: "they were at the lake",
              before: `${TOP}func main() {
	place := "lake"
	for i := 1; i <= 3; i++ {`,
              expected: "lake-1.jpg\nlake-2.jpg\nlake-3.jpg",
            },
          ],
          hints: [
            "The line below prints it, so here you only need the text",
            "Which one of the two hands you the text instead of printing it? And two parts of the name change",
            'It\'s name := fmt.Sprintf( ), with "%s-%d.jpg", then place and i',
          ],
        },
      ],
    },
    {
      slug: "functions",
      title: "What goes in, what comes out",
      summary: "Write functions that say their types",
      blocks: [
        {
          kind: "read",
          title: "The label on the machine",
          body: "A function in Go says what it takes and what it gives back, like the label on a machine. The type comes after the name, and two of the same type can share it. Behind the `( )` is the type of what comes out. The machine gets a copy: change a number in there, and yours stays as it was.",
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
          title: "Twice as much",
          prompt:
            "Write the function `double`. It gets a whole number and gives back twice as much",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after: "\nfunc main() {\n\tfmt.Println(double(4), double(-3))\n}",
          solution: "\nfunc double(n int) int {\n\treturn n * 2\n}",
          expected: "8 -6",
          cases: [
            {
              when: "it doubles twice",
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
            "Go wants to know two types here: of what goes in, and of what comes out",
            "The first line has the word func, the name, what goes in between ( ), and the type of the result. Printing it isn't giving it back",
            "It's func double(n int) int, and between the braces return n * 2",
          ],
        },
        {
          kind: "write",
          title: "At the pool",
          prompt:
            "Write the function `ticket`. It gets an age and gives back the price, a whole number: 5 under 12, and 9 from 12 on",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after: "\nfunc main() {\n\tfmt.Println(ticket(8), ticket(30))\n}",
          solution:
            "\nfunc ticket(age int) int {\n\tif age < 12 {\n\t\treturn 5\n\t}\n\treturn 9\n}",
          expected: "5 9",
          cases: [
            {
              when: "someone is 11 and someone 12",
              after:
                "\nfunc main() {\n\tfmt.Println(ticket(11), ticket(12))\n}",
              expected: "5 9",
            },
            {
              when: "they pay together",
              after:
                "\nfunc main() {\n\tfmt.Println(ticket(8) + ticket(30))\n}",
              expected: "14",
            },
          ],
          hints: [
            "A function stops at its first return, so you can leave early",
            "Every way through the function has to end with a return, or Go says missing return",
            "It's func ticket(age int) int. Inside: if age < 12, return 5. After the if, return 9",
          ],
        },
        {
          kind: "trace",
          title: "A function gets a copy",
          prompt:
            "`birthday` adds a year to the age it gets. Fill in what happens inside the function and outside it",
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
              why: "`age` started with the value of `ana`, 30. `age++` adds 1 to it",
            },
            {
              line: 7,
              value: "ana",
              why: "Only a copy of the number went into the function. The copy grew, and it's gone now that the function is done",
            },
            {
              line: 8,
              value: "ana",
              why: "This line adds 5 to `ana` itself. The call before it didn't change `ana`",
            },
          ],
        },
        {
          kind: "read",
          title: "A list goes in too",
          body: "A list of whole numbers has the type `[]int`, and a list of texts `[]string`. `names[0]` is the first one in it, and `len(names)` says how many there are. One thing is different from a number: a list isn't copied whole. Change something in it, and whoever handed it over sees that too.",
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
          title: "The highest score",
          prompt:
            "Write the function `highest`. It gets a list of whole numbers with at least one in it, and gives back the highest",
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
              when: "the first one is the highest",
              after:
                "\nfunc main() {\n\tfmt.Println(highest([]int{9, 2, 5}))\n}",
              expected: "9",
            },
            {
              when: "there's only one",
              after: "\nfunc main() {\n\tfmt.Println(highest([]int{6}))\n}",
              expected: "6",
            },
          ],
          hints: [
            "Walk the list and remember the highest one so far",
            "What do you start with? With 0, a list with only numbers below 0 goes wrong. There's always a first one",
            "It's func highest(nums []int) int. Start with top := nums[0]. When n > top, top becomes n. Return top after the loop",
          ],
        },
      ],
    },
    {
      slug: "two-results",
      title: "Two answers at once",
      summary: "Give back a result, and whether it worked",
      blocks: [
        {
          kind: "read",
          title: "Here it is, or there is none",
          body: "Send someone to the harbor for your crate. They come back with the crate, or with empty hands and a red flag. A function in Go does the same: behind its `( )` are two types, the result and a `bool`, which is true when it worked. Take both, with two names, and look at the second one before you trust the first.",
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
          title: "Nobody looked at the flag",
          question:
            "find is the function from the reading step. What does this print?",
          code: {
            lang: "go",
            src: `names := []string{"Ana", "Budi"}
at, _ := find(names, "Citra")
fmt.Println(names[at])`,
          },
          options: ["An error, Citra isn't there", "Ana", "An empty line"],
          answer: 1,
          why: "0 came back together with false, and 0 is Ana's place. Go doesn't stop you from using a result that means nothing, so check the second one",
        },
        {
          kind: "write",
          title: "Share it",
          prompt:
            "Write the function `share`. It gets a `total` and a number of `people`, and gives back what each one gets as a whole number, and `true`. With 0 people it gives back 0 and `false`",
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
              when: "there's nothing to share",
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
            "There's one number of people you can't divide by. Deal with that one first",
            "Two types come out, so they go between ( ) with a comma. And every return needs both",
            "It's func share(total, people int) (int, bool). If people == 0, return 0, false. After that, return total / people, true",
          ],
        },
        {
          kind: "read",
          title: "When it says why",
          body: "Sometimes you want to know what went wrong. Then the second result is an `error` with the reason in it. When all went well it's `nil`, and that means there's nothing there. `strconv.Atoi` makes a whole number out of a text, and tells you when it can't. `!=` is Go's way to ask if something is not the same.",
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
          title: "What someone typed",
          prompt:
            "Someone typed their age. Make a whole number out of `typed` with `strconv.Atoi`. Print `Next year:` and the age plus 1, or `Not a number`",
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
              when: "someone types 4o",
              before: `${WITH_STRCONV}func main() {\n\ttyped := "4o"`,
              expected: "Not a number",
            },
            {
              when: "a baby is 0",
              before: `${WITH_STRCONV}func main() {\n\ttyped := "0"`,
              expected: "Next year: 1",
            },
          ],
          hints: [
            "Two things come back, so you need two names. People call the second one err",
            "The 0 that comes with an error looks like a baby's age. So which of the two do you look at?",
            "age, err := strconv.Atoi(typed). If err != nil, print Not a number and return. After that, print age+1",
          ],
        },
        {
          kind: "sort",
          title: "One result or two",
          question: "What should each function give back?",
          groups: ["Just the result", "Also if it worked"],
          items: [
            {
              text: "Find a customer by the email address they give at the desk",
              group: 1,
              why: "Some addresses belong to nobody, and an empty customer looks a lot like a real one",
            },
            {
              text: "Add up the prices in a cart that may be empty",
              group: 0,
              why: "An empty cart costs 0, and that's a true answer",
            },
            {
              text: "Turn a date somebody typed into a day of the week",
              group: 1,
              why: "People type 31 February, and there's no day for that",
            },
            {
              text: "Count the vowels in a name",
              group: 0,
              why: "Every name has an answer, also when that's 0",
            },
            {
              text: "The highest score in a list that can be empty",
              group: 1,
              why: "Without any score there's no highest one, and 0 would be made up",
            },
            {
              text: "Put a name in capitals",
              group: 0,
              why: "There's no text for which this goes wrong",
            },
          ],
          hint: "Is there something you can put in for which no honest answer exists?",
        },
        {
          kind: "essay",
          title: "The free coffee",
          question:
            "A teammate's till has these lines. `price` gives back what an item costs, and whether it's on the menu. Sometimes a customer pays 0 for something, and the teammate says that `price` must be broken. What really happens, and what would you change?",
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
            "price works fine. For an item that isn't on the menu it gives back 0 and false. The _ throws the false away, so the till adds 0 and nobody notices. I'd write cost, ok := price(item), and when ok is false, say that the item isn't on the menu instead of adding anything.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The step counter",
      summary: "Turn a week of numbers into something people can read",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "A watch without a screen",
          body: "A cheap step counter only stores numbers, one for each day. Its owner wants to read them on a computer. Write the Go program that turns the numbers into something a person can use. On your own computer it would be a file called `main.go`, and `go run main.go` runs it.",
        },
        {
          kind: "write",
          title: "Day by day",
          prompt:
            "Print one line for each number in `steps`: the word Day, which day it is, and the steps. People count days from 1",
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
            "You need both things range gives you: where you are and what's there",
            "range starts counting at 0. What do you print so the first day is 1?",
            'Loop with for i, n := range steps, and print "Day", i+1 and n',
          ],
        },
        {
          kind: "write",
          title: "The whole week",
          prompt:
            "Write the function `week`. It gets the list of steps and a goal, and gives back two whole numbers: all the steps together, and on how many days there were at least as many as the goal",
          lang: "go",
          fold: HEAD,
          before: HEAD,
          after:
            "\nfunc main() {\n\tfmt.Println(week([]int{4000, 7500, 6200}, 6000))\n}",
          solution: `\n${WEEK.trimEnd()}`,
          expected: "17700 2",
          cases: [
            {
              when: "a day is exactly the goal",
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
              when: "the watch was off all week",
              after:
                "\nfunc main() {\n\tfmt.Println(week([]int{0, 0}, 6000))\n}",
              expected: "0 0",
            },
          ],
          hints: [
            "Two numbers grow in the same loop, and one of them only sometimes",
            "What comes out is written between ( ) behind what goes in. A list of whole numbers has the type []int",
            "It's func week(steps []int, goal int) (int, int). Start two variables at 0, add n to one, and count the other up when n >= goal. Return both",
          ],
        },
        {
          kind: "write",
          title: "The line on the screen",
          prompt:
            "Write the function `report`. It gets all the steps together and the number of days, and gives back a text with the average, like `5900.0 steps a day`. With 0 days it gives back `No days yet`",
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
              when: "it doesn't come out even",
              after:
                "\nfunc main() {\n\tfmt.Println(report(15, 2))\n\tfmt.Println(report(0, 4))\n}",
              expected: "7.5 steps a day\n0.0 steps a day",
            },
            {
              when: "something stands in front of it",
              after:
                '\nfunc main() {\n\tfmt.Println("Screen:", report(45, 6))\n}',
              expected: "Screen: 7.5 steps a day",
            },
          ],
          hints: [
            "One number of days has no average, so that one leaves first",
            "Two whole numbers drop the rest when you divide them. And which function hands you a text with a blank filled in?",
            'After the check for 0 days, return fmt.Sprintf("%.1f steps a day", ...) with float64( ) around both numbers and a / between them',
          ],
        },
      ],
    },
  ],
})
