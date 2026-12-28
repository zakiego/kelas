import { definePath } from "../types"

// Every program starts with this. After the first lesson it's folded away.
const TOP = 'package main\n\nimport "fmt"\n\n'

export const go = definePath({
  slug: "go",
  title: "Learn Go",
  summary: "From your first program to loops, one small step at a time",
  levels: [
    {
      id: "basic",
      goal: "write a small Go program with variables and loops",
      lessons: [
        {
          slug: "hello",
          title: "Hello, Go",
          summary: "Write and read your first Go program",
          minutes: 4,
          blocks: [
            {
              kind: "read",
              title: "Every program starts in main",
              body: "A Go program runs from `func main` inside `package main`. `fmt.Println` prints a line.",
              code: {
                lang: "go",
                src: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Hello, Go")\n}',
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
              before: 'package main\n\nimport "fmt"\n\nfunc main() {',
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
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "Two ways to declare",
              body: "A variable is a labeled box. `var` makes a box with a type. Inside a function, `:=` makes a new box and guesses its type in one step. Plain `=` only swaps what's inside a box you already have. A `var` without a value starts at its type's zero, like 0 or an empty text.",
              figure: "box",
              code: {
                lang: "go",
                src: 'var limit = 100 // fine outside a function too\n\nfunc main() {\n\tvar age int = 30\n\tname := "Gopher" // only inside a function\n\tage = 31\n}',
              },
            },
            {
              kind: "write",
              title: "Make two variables",
              prompt:
                "The last line needs two variables. Make them: the city is Jakarta and the year is 2026",
              lang: "go",
              fold: TOP,
              before: TOP + "func main() {",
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
          summary: "One keyword, three kinds of loop",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "Go only has for",
              body: "`for` covers the classic three-part loop, a while loop and walking a slice with `range`.",
              code: {
                lang: "go",
                src: 'for i := 0; i < 3; i++ {\n\tfmt.Println(i)\n}\n\nn := 1\nfor n < 100 { // a while loop\n\tn *= 2\n}\n\nfor i, v := range []string{"a", "b"} {\n\tfmt.Println(i, v)\n}',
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
              title: "Add up a slice",
              prompt:
                "Add every number in `nums` to `total`, however many there are",
              lang: "go",
              fold: TOP,
              before:
                TOP + "func main() {\n\tnums := []int{4, 8, 15}\n\ttotal := 0",
              after: "\tfmt.Println(total)\n}",
              solution: "\tfor _, n := range nums {\n\t\ttotal += n\n\t}",
              expected: "27",
              cases: [
                {
                  when: "nums holds 10 and 1",
                  before:
                    TOP + "func main() {\n\tnums := []int{10, 1}\n\ttotal := 0",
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
          slug: "checkpoint-basic",
          title: "The step counter",
          summary: "Add up a week and print it day by day",
          minutes: 7,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A watch without a screen",
              body: "A cheap step counter only stores numbers, one for each day. Its owner wants to read them on a computer. Write the Go program that turns the numbers into something a person can use.",
            },
            {
              kind: "write",
              title: "Day by day",
              prompt:
                "Print one line for each number in `steps`: the word Day, which day it is, and the steps. People count days from 1",
              lang: "go",
              fold: TOP,
              before: TOP + "func main() {\n\tsteps := []int{4000, 7500, 6200}",
              after: "}",
              solution:
                '\tfor i, n := range steps {\n\t\tfmt.Println("Day", i+1, n)\n\t}',
              expected: "Day 1 4000\nDay 2 7500\nDay 3 6200",
              cases: [
                {
                  when: "there are two days",
                  before: TOP + "func main() {\n\tsteps := []int{900, 12000}",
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
                "Print the word Total and the sum of all the steps, on one line. This time nothing is made for you except `steps`",
              lang: "go",
              fold: TOP,
              before: TOP + "func main() {\n\tsteps := []int{4000, 7500, 6200}",
              after: "}",
              solution:
                '\ttotal := 0\n\tfor _, n := range steps {\n\t\ttotal += n\n\t}\n\tfmt.Println("Total", total)',
              expected: "Total 17700",
              cases: [
                {
                  when: "the watch was off all week",
                  before: TOP + "func main() {\n\tsteps := []int{0, 0}",
                  expected: "Total 0",
                },
                {
                  when: "there's one day",
                  before: TOP + "func main() {\n\tsteps := []int{5100}",
                  expected: "Total 5100",
                },
              ],
              hints: [
                "Something has to start at 0, grow in the loop, and be printed once",
                "A new variable needs :=. Changing it later doesn't. And where does the print go, inside the braces or after them?",
                'Make total := 0, loop with for _, n := range steps and add n to total, then print "Total" and total after the loop',
              ],
            },
            {
              kind: "quiz",
              title: "One sign off",
              question:
                "A friend writes total = 0 on the first line of main, instead of total := 0. What does Go say?",
              options: [
                "Nothing, it works the same",
                "undefined: total",
                "total becomes text",
              ],
              answer: 1,
              why: "= only changes a box that's already there. := makes one",
            },
          ],
        },
      ],
    },
  ],
})
