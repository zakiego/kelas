import { definePath } from "../types"

export const go = definePath({
  slug: "go",
  title: "Learn Go",
  summary: "From your first program to loops, one small step at a time",
  lang: "Go",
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
          body: "A variable is a labeled box. `var` makes a box with a type. Inside a function, `:=` makes a new box and guesses its type in one step. Plain `=` only swaps what's inside a box you already have.",
          figure: "box",
          code: {
            lang: "go",
            src: 'var age int = 30\nname := "Gopher" // string\nage = 31          // assign, not declare',
          },
        },
        {
          kind: "write",
          title: "Make two variables",
          prompt:
            "The last line needs two variables. Make them: the city is Jakarta and the year is 2026",
          lang: "go",
          before: "func main() {",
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
          question: "What is n here?",
          code: { lang: "go", src: "var n int\nfmt.Println(n)" },
          options: ["0", "nil", "undefined"],
          answer: 0,
          why: "Every type has a zero value. For int it's 0",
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
          options: ["012", "123", "0123"],
          answer: 0,
          why: "It starts at 0 and stops before 3. Print adds no newline",
        },
        {
          kind: "write",
          title: "Add up a slice",
          prompt:
            "Add every number in `nums` to `total`, however many there are",
          lang: "go",
          before: "func main() {\n\tnums := []int{4, 8, 15}\n\ttotal := 0",
          after: "\tfmt.Println(total)\n}",
          solution: "\tfor _, n := range nums {\n\t\ttotal += n\n\t}",
          expected: "27",
          cases: [
            {
              when: "nums holds 10 and 1",
              before: "func main() {\n\tnums := []int{10, 1}\n\ttotal := 0",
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
  ],
})
