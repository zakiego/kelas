import type { Path } from "../types"

export const go: Path = {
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
          kind: "fill",
          title: "Your turn",
          prompt: "Fill the blank so the program prints Hi",
          lang: "go",
          before: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.',
          after: '("Hi")\n}',
          answers: ["Println", "Print"],
          hint: "The same function as above",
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
          body: "`var` declares a variable with a type. Inside a function, `:=` declares it and infers the type in one step. Plain `=` only assigns.",
          analogy:
            "A variable is a labeled box. `:=` makes a new box, `=` swaps what's inside.",
          figure: "box",
          code: {
            lang: "go",
            src: 'var age int = 30\nname := "Gopher" // string\nage = 31          // assign, not declare',
          },
        },
        {
          kind: "fill",
          title: "Declare a name",
          prompt: "Declare name and set it in one step",
          lang: "go",
          before: "func main() {\n\tname ",
          after: ' "Gopher"\n\tfmt.Println(name)\n}',
          answers: [":="],
          hint: "Two characters: a colon and an equals sign",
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
          kind: "fill",
          title: "Walk a slice",
          prompt: "Fill the blank to loop over nums",
          lang: "go",
          before: "nums := []int{1, 2, 3}\nfor _, n := ",
          after: " nums {\n\tfmt.Println(n)\n}",
          answers: ["range"],
          hint: "The keyword from the last example",
        },
      ],
    },
  ],
}
