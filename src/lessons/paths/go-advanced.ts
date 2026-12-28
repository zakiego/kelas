import { defineLevel } from "../types"

// Every output comes from running the code in real Go, so run it again when you change
// a number. In the browser goroutines share one thread, so two of them only get in each
// other's way where one of them waits. The steps about that have a wait in the right
// place, and the output of the race detector comes from a normal Go.

// The first lines of a program, which are folded away.
const top = (...imports: string[]) =>
  imports.length === 1
    ? `package main\n\nimport "${imports[0]}"`
    : `package main\n\nimport (\n${imports.map((path) => `\t"${path}"`).join("\n")}\n)`

const SONG = `type Song struct {
	Title   string
	Artist  string
	Seconds int
}`

const SHOPS = `// ask takes a while, like a real shop.
func ask(shop string) int {
	prices := map[string]int{"north": 30, "south": 25, "harbor": 28}
	time.Sleep(time.Duration(len(shop)) * time.Second)
	return prices[shop]
}`

const PHOTO = `// shrink makes one photo smaller. That takes a second.
func shrink(photo int) int {
	time.Sleep(time.Second)
	return photo / 10
}`

const TILL = `type Till struct {
	mu  sync.Mutex
	sum int
}

// beep takes a moment, and other goroutines go on meanwhile.
func beep() { time.Sleep(time.Millisecond) }`

// What the learner wrote in the steps of the checkpoint.
const FETCH = `// fetch asks a shop for its price. It gives up when ctx is done.
func fetch(ctx context.Context, shop string) (int, error) {
	shops := map[string]struct {
		price int
		takes time.Duration
	}{
		"north":  {30, 1 * time.Second},
		"south":  {25, 2 * time.Second},
		"harbor": {28, 1 * time.Second},
		"island": {10, time.Hour},
	}
	s, ok := shops[shop]
	if !ok {
		return 0, errors.New("no such shop")
	}
	select {
	case <-time.After(s.takes):
		return s.price, nil
	case <-ctx.Done():
		return 0, ctx.Err()
	}
}`
const ASK = `func ask(ctx context.Context, shop string) (int, error) {
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	price, err := fetch(ctx, shop)
	if err != nil {
		return 0, fmt.Errorf("%s: %w", shop, err)
	}
	return price, nil
}`
const ALL = `func askAll(ctx context.Context, shops []string) map[string]int {
	prices := make(map[string]int)
	var mu sync.Mutex
	var wg sync.WaitGroup
	for _, shop := range shops {
		wg.Go(func() {
			price, err := ask(ctx, shop)
			if err != nil {
				return
			}
			mu.Lock()
			defer mu.Unlock()
			prices[shop] = price
		})
	}
	wg.Wait()
	return prices
}`
const WATCH = top("context", "errors", "fmt", "time")
const WATCH_ALL = top("context", "errors", "fmt", "sync", "time")

const PRICE = (body: string) =>
  `package price\n\n// Total is what cups cost. From 10 cups on, you get 5 off.\nfunc Total(cups int) int {\n${body}\n}\n`
const PRICE_OK = PRICE(
  "\ttotal := cups * 3\n\tif cups >= 10 {\n\t\ttotal -= 5\n\t}\n\treturn total"
)

const SPLIT = (body: string) =>
  `package bill\n\nimport "errors"\n\n// Split says what each person pays, rounded up. With nobody there, it gives an error.\nfunc Split(total, people int) (int, error) {\n${body}\n}\n`
const SPLIT_OK = SPLIT(
  '\tif people < 1 {\n\t\treturn 0, errors.New("nobody pays")\n\t}\n\treturn (total + people - 1) / people, nil'
)

export const goAdvanced = defineLevel({
  id: "advanced",
  goal: "write Go programs that do several things at once, stop work nobody needs anymore, and have tests",
  needs: "Go Intermediate",
  lessons: [
    {
      slug: "generics",
      title: "Functions for any type",
      summary:
        "Pass a function to another one, and write one that works for every type",
      blocks: [
        {
          kind: "read",
          title: "A function is a value too",
          body: "In Go, a function is a value, like in JavaScript. You can keep it in a variable, give it to another function, or return it. Its type says what goes in and what comes out. So `func(int) bool` takes a whole number and returns true or false.\n\nIn the code, `count` calls `ok` for each number in the list, and counts how often the answer is true. The caller decides what `ok` checks. Here that's `big`, which is true for numbers above `limit`.\n\n`big` is written inside `main`, so it can use the variables there. That's called a closure. It uses `limit` itself, and not a copy. When `limit` becomes 15, `big` uses 15 too, and only 20 is above that.",
          code: {
            lang: "go",
            src: `func count(list []int, ok func(int) bool) int {
	found := 0
	for _, n := range list {
		if ok(n) {
			found++
		}
	}
	return found
}

func main() {
	limit := 10
	big := func(n int) bool { return n > limit }
	fmt.Println(count([]int{5, 20, 13}, big)) // 2

	limit = 15                                // big uses the new limit
	fmt.Println(count([]int{5, 20, 13}, big)) // 1
}`,
          },
        },
        {
          kind: "write",
          title: "Sort songs by length",
          prompt:
            "Sort `songs` by `Seconds`, the shortest song first. `slices.SortFunc(list, compare)` sorts a list with a function that you write. That function takes two songs and returns a whole number: below 0 when the first song comes first, above 0 when the second one does, and 0 when they're equally long",
          lang: "go",
          fold: `${top("fmt", "slices")}\n\n${SONG}`,
          before: `${top("fmt", "slices")}

${SONG}

func main() {
	songs := []Song{{"Halo", "Ana", 200}, {"Rain", "Budi", 340}, {"Sun", "Citra", 95}}`,
          after: `	for _, s := range songs {
		fmt.Println(s.Title, s.Seconds)
	}
}`,
          solution: `	slices.SortFunc(songs, func(a, b Song) int {
		return a.Seconds - b.Seconds
	})`,
          expected: "Sun 95\nHalo 200\nRain 340",
          cases: [
            {
              when: "there are other songs",
              before: `${top("fmt", "slices")}

${SONG}

func main() {
	songs := []Song{{"Long", "Eka", 500}, {"Mid", "Eka", 60}, {"Tiny", "Eka", 9}, {"Odd", "Eka", 61}}`,
              expected: "Tiny 9\nMid 60\nOdd 61\nLong 500",
            },
          ],
          hints: [
            "SortFunc does the sorting. You only write the function that says which of two songs comes first",
            "You can write it right there, without a name: func(a, b Song) int. Which subtraction gives a number below 0 when a is shorter than b?",
            "Call slices.SortFunc with songs and func(a, b Song) int. Inside that function, return a.Seconds - b.Seconds",
          ],
        },
        {
          kind: "read",
          title: "A generic function leaves the type open",
          body: "A function that takes a `[]int` can't take a `[]string`, even when the code inside would be the same. With a type parameter you write it only once. In `func first[T any](list []T)`, `T` stands for a type that isn't chosen yet. When you call `first` with a `[]string`, Go sees that `T` is `string` this time. This is called a generic function.\n\nAfter `T` you write what the type has to be able to do. `any` allows every type. `cmp.Ordered` only allows types that work with `<`, like numbers and texts.\n\nIn the code, `var zero T` is the zero value of that type. For a list of texts it's the empty text, and `%q` prints that with quotes.",
          code: {
            lang: "go",
            src: `func first[T any](list []T) (T, bool) {
	if len(list) == 0 {
		var zero T // the zero value of T
		return zero, false
	}
	return list[0], true
}

func main() {
	fmt.Println(first([]int{4, 8}))     // 4 true
	fmt.Println(first([]string{"Ana"})) // Ana true
	name, ok := first([]string{})
	fmt.Printf("%q %v\\n", name, ok) // "" false
}`,
          },
        },
        {
          kind: "write",
          title: "Filter a list of any type",
          prompt:
            "Write the function `keep`. It takes a list of any type, and a function that returns true or false for one value of that type. It returns a new list with only the values for which that function returns true, in the same order. The first list has to stay as it was",
          lang: "go",
          fold: top("fmt"),
          before: top("fmt"),
          after: `
func main() {
	ages := []int{5, 20, 13}
	fmt.Println(keep(ages, func(n int) bool { return n > 10 }), ages)
	fmt.Println(keep([]string{"Ana", "Budi"}, func(s string) bool { return len(s) == 3 }))
}`,
          solution: `
func keep[T any](list []T, fits func(T) bool) []T {
	var out []T
	for _, v := range list {
		if fits(v) {
			out = append(out, v)
		}
	}
	return out
}`,
          expected: "[20 13] [5 20 13]\n[Ana]",
          cases: [
            {
              when: "the list has structs, or nothing is kept",
              after: `
type Boat struct{ Fuel int }

func main() {
	boats := []Boat{{5}, {80}}
	fmt.Println(keep(boats, func(b Boat) bool { return b.Fuel > 50 }), len(keep(boats, func(Boat) bool { return false })))
}`,
              expected: "[{80}] 0",
            },
          ],
          hints: [
            "You wrote this loop before in adults, for ages. Now both the type and the check come from the caller",
            "The type parameter goes between the name and the parentheses. The second parameter is a function that takes a T and returns a bool. How do you write its type?",
            "The first line is func keep[T any](list []T, fits func(T) bool) []T. In the loop, when fits(v) is true, append v to a new list",
          ],
        },
        {
          kind: "quiz",
          title: "Compare two values of any type",
          question: "This function doesn't build. Why not?",
          code: {
            lang: "go",
            src: `func biggest[T any](a, b T) T {
	if a > b {
		return a
	}
	return b
}`,
          },
          options: [
            "a and b could be two different types",
            "It has to use int somewhere, because > only works for numbers",
            "any allows every type, and not every type works with >",
          ],
          answer: 2,
          why: "With `any`, `T` can also be a struct, and Go doesn't know when one struct is bigger than another. With `[T cmp.Ordered]` you only allow types that work with `<` and `>`, and then it builds. Text is one of those too, so `>` isn't only for numbers. And `a` and `b` always have the same type, because both are a `T`",
        },
        {
          kind: "sort",
          title: "Generic, interface or neither",
          question:
            "You can write something generic, use an interface, or do neither. What fits each of these best?",
          groups: ["Generic", "Interface", "Neither"],
          items: [
            {
              text: "Reverse the order of a list, with any kind of values in it",
              group: 0,
              why: "The code is the same for every type, and the list that comes out has the same type as the one that went in",
            },
            {
              text: "Send a message by email, text message or letter, where each one works differently",
              group: 1,
              why: "Each way of sending has its own code. The caller only needs to know that it has a method to send",
            },
            {
              text: "Work out the tax on an invoice",
              group: 2,
              why: "There's only one type here, the invoice. A normal function is enough",
            },
            {
              text: "A stack that holds numbers in one program and boats in another",
              group: 0,
              why: "The code is the same for numbers and boats, and what you take out has the type of what you put in",
            },
            {
              text: "Save an order to a file today, and to a database later",
              group: 1,
              why: "Both can save, but the code for a file and for a database is completely different",
            },
          ],
          hint: "Is the code the same for every type, does each type need its own code, or is there only one type?",
        },
      ],
    },
    {
      slug: "nil",
      title: "Different kinds of nil",
      summary:
        "Know what you can do with nil, and why an error can look like one when it isn't",
      blocks: [
        {
          kind: "read",
          title: "An interface with a nil pointer isn't nil",
          body: "`nil` means that something is empty, but what you can do with it depends on the type. You can append to a nil slice. You can read a nil map, but writing to it gives a panic. A nil pointer points to nothing, so it has no fields to read.\n\nWith an interface it's harder to see. An interface value has two parts: the type of what's in it, and the value. It's only equal to `nil` when both parts are empty.\n\nIn the code, `p` is a nil pointer with the type `*TooLongError`. After `var err error = p`, the value in `err` is nil, but its type is filled in. So `err == nil` is false, although there's no real error in it.",
          code: {
            lang: "go",
            src: `type TooLongError struct{ Most int }

func (e *TooLongError) Error() string { return "too long" }

func main() {
	var p *TooLongError   // points to nothing
	fmt.Println(p == nil) // true

	var err error = p       // now err has a type in it
	fmt.Println(err == nil) // false
}`,
          },
        },
        {
          kind: "quiz",
          title: "A check for a title that's fine",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `type TooLongError struct{}

func (e *TooLongError) Error() string { return "too long" }

func check(title string) error {
	var problem *TooLongError
	if len([]rune(title)) > 80 {
		problem = &TooLongError{}
	}
	return problem
}

func main() {
	if err := check("Dune"); err != nil {
		fmt.Println("refused")
	} else {
		fmt.Println("fine")
	}
}`,
          },
          options: ["refused", "fine", "The program stops with a panic"],
          answer: 0,
          why: "`check` returns `problem`, which is a nil pointer here. It gets the type `error`, which is an interface. So the value inside is nil, but the type `*TooLongError` is filled in, and `err != nil` is true. This happens for every title, also for short ones",
        },
        {
          kind: "write",
          title: "Return a real nil",
          prompt:
            "Write the function `check`. It takes a title and returns an `error`. When the title has more than 10 letters, it returns a `*TooLongError` whose field `Most` is 10. Otherwise it returns an error that's really equal to `nil`. Letters like é count as one",
          lang: "go",
          fold: `${top("errors", "fmt")}

type TooLongError struct{ Most int }

func (e *TooLongError) Error() string { return fmt.Sprintf("more than %d letters", e.Most) }`,
          before: `${top("errors", "fmt")}

type TooLongError struct{ Most int }

func (e *TooLongError) Error() string { return fmt.Sprintf("more than %d letters", e.Most) }`,
          after: `
func main() {
	var err error = check("Dune")
	fmt.Println(err == nil)
	err = check("A Wizard of Earthsea")
	long, ok := errors.AsType[*TooLongError](err)
	fmt.Println(err, ok, long.Most)
}`,
          solution: `
func check(title string) error {
	if len([]rune(title)) > 10 {
		return &TooLongError{Most: 10}
	}
	return nil
}`,
          expected: "true\nmore than 10 letters true 10",
          cases: [
            {
              when: "the title has exactly 10 letters, and one of them is an é",
              after: `
func main() {
	fmt.Println(check("Le café 12") == nil, check("Les cafés 1") == nil)
}`,
              expected: "true false",
            },
          ],
          hints: [
            "The mistake in the last exercise was a pointer variable that was returned as an error, also when it was empty",
            "So don't make a variable for the problem. Return the error right where you find it. What do you return when the title is fine?",
            "When len([]rune(title)) is more than 10, return &TooLongError{Most: 10}. Below that if, return nil",
          ],
        },
        {
          kind: "sort",
          title: "What you can do with nil",
          question:
            "Each of these does something with a value that's nil. What happens?",
          groups: ["Works fine", "Panics"],
          items: [
            {
              text: "Take the `len` of a nil slice",
              group: 0,
              why: "A nil slice shows no values, so its length is 0",
            },
            {
              text: "Store a name in a nil map",
              group: 1,
              why: "Nobody made the map with `make`, so there's no place to store the name",
            },
            {
              text: "Look up a name in a nil map",
              group: 0,
              why: "There are no keys in it, so you get the zero value, like for any key that's missing",
            },
            {
              text: "Read the field `Name` of a nil `*Boat`",
              group: 1,
              why: "The pointer points to nothing, so there's no boat to read a name from",
            },
            {
              text: "Loop over a nil slice with `range`",
              group: 0,
              why: "There are no values in it, so the loop runs zero times",
            },
            {
              text: "Append to a nil slice",
              group: 0,
              why: "`append` makes a new array when there's no room, and a nil slice never has room",
            },
          ],
          hint: "Does this need a place in memory that has to be there already, or is empty good enough?",
        },
      ],
    },
    {
      slug: "goroutines",
      title: "Goroutines",
      summary:
        "Run functions at the same time, and wait until all of them are done",
      blocks: [
        {
          kind: "read",
          title: "go runs a call at the same time",
          body: "Normally, a call has to finish before the next line runs. With `go` in front of it, like `go pack(\"tea\")`, the call runs at the same time as the rest of your code. This is a goroutine. It's much lighter than a thread of the computer: Go runs thousands of goroutines on only a few threads.\n\nWhen `main` ends, the whole program stops, also goroutines that aren't done. So you have to wait for them. A `sync.WaitGroup` helps with that. `wg.Go` starts a function as a goroutine, and `wg.Wait()` waits until all of them are done.\n\nIn the code, each box takes one second. All three are packed at the same time, so together that's 1 second and not 3.",
          code: {
            lang: "go",
            src: `func pack(box string) {
	time.Sleep(time.Second) // a second of work
	fmt.Println("packed", box)
}

func main() {
	start := time.Now()
	var wg sync.WaitGroup
	for _, box := range []string{"tea", "rice", "salt"} {
		wg.Go(func() { pack(box) })
	}
	wg.Wait()
	fmt.Println(time.Since(start).Round(time.Second)) // 1s, not 3s
}`,
          },
        },
        {
          kind: "quiz",
          title: "A goroutine nobody waits for",
          question:
            "You run this program many times. What do you see most of the time?",
          code: {
            lang: "go",
            src: `func main() {
	go fmt.Println("packed")
	fmt.Println("closing")
}`,
          },
          options: ["packed, then closing", "closing", "closing, then packed"],
          answer: 1,
          why: "`main` doesn't wait for the goroutine. It prints closing and ends, and then the program stops, usually before the goroutine could print anything. Now and then the goroutine is just fast enough. That makes this mistake hard to find, because the program seems to work",
        },
        {
          kind: "write",
          title: "Shrink all photos at the same time",
          prompt:
            "`shrink` makes one photo smaller, and that takes a second. Call it for every photo in `photos`, all at the same time, so everything together takes one second. Put each result in `small`, in the same position as its photo",
          lang: "go",
          fold: `${top("fmt", "sync", "time")}\n\n${PHOTO}`,
          before: `${top("fmt", "sync", "time")}\n\n${PHOTO}

func main() {
	photos := []int{300, 520, 90}
	small := make([]int, len(photos))
	start := time.Now()`,
          after:
            "\tfmt.Println(small, time.Since(start).Round(time.Second))\n}",
          solution: `	var wg sync.WaitGroup
	for i, p := range photos {
		wg.Go(func() {
			small[i] = shrink(p)
		})
	}
	wg.Wait()`,
          expected: "[30 52 9] 1s",
          cases: [
            {
              when: "there are ten photos",
              before: `${top("fmt", "sync", "time")}\n\n${PHOTO}

func main() {
	photos := []int{10, 20, 30, 40, 50, 60, 70, 80, 90, 100}
	small := make([]int, len(photos))
	start := time.Now()`,
              expected: "[1 2 3 4 5 6 7 8 9 10] 1s",
            },
          ],
          needs: {
            // Not with append, and not with a long sleep.
            match: /^(?![\s\S]*\bappend\()[\s\S]*(?:\.Wait\(\)|<-)/,
            say: "The photos are right, but only because goroutines take turns in this browser. Let each goroutine write to its own position in small, and wait for all of them with wg.Wait()",
          },
          hints: [
            "Start one goroutine for each photo, and wait until all of them are done",
            "wg.Go takes a function. Inside it, shrink one photo and write the result to the position of that photo. Does wg.Wait() go in the loop, or after it?",
            "Write var wg sync.WaitGroup. Loop with for i, p := range photos, and call wg.Go with func() { small[i] = shrink(p) }. After the loop, call wg.Wait()",
          ],
        },
        {
          kind: "quiz",
          title: "The order of three goroutines",
          question:
            "You start three goroutines one after the other. Each prints its own name, and `main` waits for all of them. In which order are the names printed?",
          options: [
            "In the order you started them",
            "The last one you started goes first",
            "Go doesn't promise any order",
          ],
          answer: 2,
          why: "Go and the computer decide which goroutine runs when, and that can be different every time. When you need a certain order, let each goroutine write its result to its own position in a slice. After `wg.Wait()`, print the slice in a normal loop",
        },
      ],
    },
    {
      slug: "races",
      title: "Data races",
      summary:
        "See how two goroutines can lose a count, and stop that with a lock",
      blocks: [
        {
          kind: "read",
          title: "Two goroutines, one variable",
          body: "`visitors++` looks like one step, but it's three: read the number, add 1, and write it back. When two goroutines do that at the same moment, both can read 7, and both write 8. Then one visitor isn't counted. This is a data race. It happens when goroutines use the same variable without waiting for each other, and at least one of them changes it.\n\nIn the drawing, the pelicans are goroutines and the number on the blackboard is the variable.\n\nThe code counts 1,000 visitors. A normal computer printed 1000 twice, and then 963. In this browser goroutines take turns, so you often don't see a race here, even when there is one.",
          figure: "chalk",
          code: {
            lang: "go",
            src: `visitors := 0
var wg sync.WaitGroup
for range 1000 { // 1,000 times
	wg.Go(func() { visitors++ }) // read, add, write
}
wg.Wait()
fmt.Println(visitors)
// first run:  1000
// second run: 1000
// third run:  963`,
          },
        },
        {
          kind: "read",
          title: "A mutex lets one goroutine in at a time",
          body: "A lock makes sure that only one goroutine at a time uses a variable. In Go that's a `sync.Mutex`. `Lock` takes the lock, and when another goroutine has it, `Lock` waits until it's free. `Unlock` gives it back. With `defer`, that happens however the function ends. In the drawing you just saw, the lock is the piece of chalk.\n\nIn the code, `Add` takes the lock before it changes `n`. No other goroutine can read or write `n` through `Add` until it's done, so no count gets lost.\n\nGo can also find races for you, with `go run -race` or `go test -race`. It names the lines that are in each other's way, but only for code that really ran.",
          code: {
            lang: "go",
            src: `type Counter struct {
	mu sync.Mutex // guards n
	n  int
}

func (c *Counter) Add() {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.n++
}

// Without the lock, go run -race prints, in short:
// WARNING: DATA RACE
//   goroutine 10, main.go:13
//   goroutine 7, main.go:13`,
          },
        },
        {
          kind: "write",
          title: "A till that loses no money",
          prompt:
            "Many customers pay at the same time. Write the method `Pay` for `Till`. It takes an amount and adds it to `sum`. This till beeps with every payment, so call `beep()` after you read `sum` and before you write the new value. No payment may get lost, so use the lock `mu`",
          lang: "go",
          fold: top("fmt", "sync", "time"),
          before: `${top("fmt", "sync", "time")}\n\n${TILL}`,
          after: `
func main() {
	var t Till
	var wg sync.WaitGroup
	for range 50 {
		wg.Go(func() { t.Pay(2) })
	}
	wg.Wait()
	fmt.Println(t.sum)
}`,
          solution: `
func (t *Till) Pay(amount int) {
	t.mu.Lock()
	defer t.mu.Unlock()
	sum := t.sum
	beep()
	t.sum = sum + amount
}`,
          expected: "100",
          cases: [
            {
              when: "everyone pays two times",
              after: `
func main() {
	var t Till
	var wg sync.WaitGroup
	for i := range 20 {
		wg.Go(func() {
			t.Pay(i)
			t.Pay(1)
		})
	}
	wg.Wait()
	fmt.Println(t.sum)
}`,
              expected: "210",
            },
            {
              when: "beep checks if someone has the lock",
              before: `${top("fmt", "sync", "time")}

type Till struct {
	mu  sync.Mutex
	sum int
}

var shared Till
var beeps int

func beep() {
	beeps++
	if shared.mu.TryLock() {
		shared.mu.Unlock()
		fmt.Println("nobody holds the lock")
	}
	time.Sleep(time.Millisecond)
}`,
              after: `
func main() {
	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() { shared.Pay(2) })
	}
	wg.Wait()
	fmt.Println(shared.sum, "after", beeps, "beeps")
}`,
              expected: "6 after 3 beeps",
            },
          ],
          needs: {
            match: /^(?:(?!\.sum\b)[\s\S])*\.Lock\(\)/,
            say: "No money gets lost here, but you read sum before you have the lock. On a server, another goroutine can be changing it at that moment, and that's a race too. Take the lock first",
          },
          hints: [
            "While one goroutine reads the sum, beeps and writes the new sum, no other goroutine may do the same",
            "Take the lock t.mu before you read the sum. Which word makes sure you give it back when the function ends?",
            "Write t.mu.Lock() and defer t.mu.Unlock(). Then sum := t.sum, beep(), and t.sum = sum + amount",
          ],
        },
        {
          kind: "sort",
          title: "Find the data races",
          question:
            "Many goroutines do this at the same time. Is it a data race?",
          groups: ["A race", "Fine"],
          items: [
            {
              text: "They all read the same price list, and nobody changes it",
              group: 1,
              why: "Nobody changes the list, so everyone always reads the right prices. It needs at least one goroutine that writes",
            },
            {
              text: "Each one stores a different name in the same map",
              group: 0,
              why: "The names are different, but they all change the same map. Storing a name can move other things in it",
            },
            {
              text: "Each one writes to its own position in a slice",
              group: 1,
              why: "Every position is a variable of its own, so no two goroutines use the same one",
            },
            {
              text: "One writes a number with the lock, and the others read it without the lock",
              group: 0,
              why: "A lock only helps when everyone takes it, also those who only read",
            },
            {
              text: "They all append their result to the same slice variable",
              group: 0,
              why: "Every `append` reads and changes the length of the slice, and all of them share that",
            },
          ],
          hint: "Do two goroutines use the same variable, does at least one change it, and does nothing make them wait?",
        },
        {
          kind: "essay",
          title: "The result is always right on my laptop",
          question:
            "A teammate has a counter that many goroutines add to, without a lock. They say: it's right every time I run it, so there's no race. What do you answer, and how can you show it?",
          points: [
            "A race doesn't have to go wrong every time. It depends on who gets a turn when, so it can work here and lose counts on a busy server",
            "Run it with -race, which reports two goroutines that use the same variable without anything between them, even when the result was right",
          ],
          sample:
            "A right result only means that no two goroutines were in each other's way this time. On a server with more visitors they will be, and then some counts are lost without any error. Let's run it with go test -race. That watches which goroutine reads and writes which variable, and it reports the lines of a race even when the final number is right. After that, we put a mutex around the counter.",
        },
      ],
    },
    {
      slug: "channels",
      title: "Channels",
      summary: "Pass values from one goroutine to another",
      blocks: [
        {
          kind: "read",
          title: "A channel hands over a value",
          body: "A channel passes values from one goroutine to another. `make(chan string)` makes one for texts. `ch <- \"rice\"` sends a value into it, and `<-ch` receives one.\n\nThe two sides wait for each other. Whoever sends waits until someone receives, and whoever receives waits until someone sends. So the value goes over at a moment when both are there. That's why you often don't need a lock.\n\nIn the drawing, the crate is the value, and the gap between ship and quay is the channel. In the code, `main` waits 2 seconds at `<-ch`, until the goroutine sends. After `go` you need a call, and the `()` behind the last `}` makes it one.",
          figure: "gap",
          code: {
            lang: "go",
            src: `func main() {
	ch := make(chan string)
	go func() {
		time.Sleep(2 * time.Second)
		ch <- "rice" // waits until someone receives it
	}() // the ( ) calls it
	fmt.Println("waiting")
	crate := <-ch             // waits here for 2 seconds
	fmt.Println("got", crate) // got rice
}`,
          },
        },
        {
          kind: "quiz",
          title: "Send and receive in the same goroutine",
          question: "What happens when you run this program?",
          code: {
            lang: "go",
            src: `func main() {
	ch := make(chan int)
	ch <- 7
	fmt.Println(<-ch)
}`,
          },
          options: [
            "It prints 7",
            "It prints 0, because nobody received the 7",
            "Go stops it with: all goroutines are asleep - deadlock!",
          ],
          answer: 2,
          why: "`ch <- 7` waits until someone receives the 7. The only one who could is `main` itself, on the next line, but it never gets there. That's a deadlock: everyone waits, and nobody can go on. Go only reports it when all goroutines are waiting. In a busy server, one goroutine that waits forever isn't reported",
        },
        {
          kind: "write",
          title: "Split a sum between two goroutines",
          prompt:
            "Add up all `nums`, with the work split in two. A new goroutine adds up the part before position `half`, and at the same time `main` adds up the part from `half` on. The function `sum` adds up a list. Print the two results added together",
          lang: "go",
          fold: `${top("fmt")}

func sum(nums []int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}`,
          before: `${top("fmt")}

func sum(nums []int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func main() {
	nums := []int{4, 8, 15, 16, 23, 42}
	half := len(nums) / 2`,
          after: "}",
          solution: `	ch := make(chan int)
	go func() { ch <- sum(nums[:half]) }()
	second := sum(nums[half:])
	fmt.Println(<-ch + second)`,
          expected: "108",
          cases: [
            {
              when: "there's an odd number of values",
              before: `${top("fmt")}

func sum(nums []int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func main() {
	nums := []int{1, 2, 3}
	half := len(nums) / 2`,
              expected: "6",
            },
            {
              when: "adding up one half takes a second",
              before: `${top("fmt", "time")}

func sum(nums []int) int {
	time.Sleep(time.Second)
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func main() {
	start := time.Now()
	nums := []int{4, 8, 15, 16, 23, 42}
	half := len(nums) / 2`,
              after: "\tfmt.Println(time.Since(start).Round(time.Second))\n}",
              expected: "108\n1s",
            },
          ],
          needs: {
            match: /^(?=[\s\S]*(?:\bgo\b|\.Go\())[\s\S]*(?:<-|\.Wait\(\))/,
            say: "The total is right. Now let a goroutine add up the first half, and send its result to main over a channel. Don't wait with Sleep, or by checking a variable again and again. On a server, two goroutines that use the same variable are a race",
          },
          hints: [
            "The goroutine works out a number that main needs. How can it pass that number on?",
            "Make a channel for whole numbers. The goroutine sends its result into it. main first adds up its own half, and then receives the other result",
            "Write ch := make(chan int), and then go func() { ch <- sum(nums[:half]) }(). Put sum(nums[half:]) in second, and print <-ch + second",
          ],
        },
        {
          kind: "write",
          title: "Find the lowest price of all shops",
          prompt:
            "`ask` returns the price of one shop, and that can take a few seconds. Ask all `shops` at the same time, and print the lowest price. Together it may only take as long as the slowest shop, and that's 6 seconds here. There's always at least one shop",
          lang: "go",
          fold: `${top("fmt", "time")}\n\n${SHOPS}`,
          before: `${top("fmt", "time")}\n\n${SHOPS}

func main() {
	shops := []string{"north", "south", "harbor"}
	start := time.Now()`,
          after: "\tfmt.Println(time.Since(start).Round(time.Second))\n}",
          solution: `	ch := make(chan int)
	for _, shop := range shops {
		go func() { ch <- ask(shop) }()
	}
	lowest := <-ch
	for range len(shops) - 1 {
		lowest = min(lowest, <-ch)
	}
	fmt.Println(lowest)`,
          expected: "25\n6s",
          cases: [
            {
              when: "there's only one shop",
              before: `${top("fmt", "time")}\n\n${SHOPS}

func main() {
	shops := []string{"harbor"}
	start := time.Now()`,
              expected: "28\n6s",
            },
          ],
          needs: {
            match: /<-|^(?=[\s\S]*(?:\.Lock\(\)|make\(\[\]))[\s\S]*\.Wait\(\)/,
            say: "The price is right, but only because goroutines take turns in this browser. On a server they'd change one variable at the same time, and that's a race. Send every price over a channel, and don't guess how long the shops need",
          },
          hints: [
            "Start a goroutine for every shop first. Only after that, start receiving answers",
            "Every goroutine sends one price into the same channel. How many times do you have to receive then? It doesn't matter which shop a price came from",
            "In one loop over shops, write go func() { ch <- ask(shop) }(). Then receive len(shops) prices from ch, and keep the lowest in a variable",
          ],
        },
        {
          kind: "quiz",
          title: "Send a slice and then change it",
          question:
            "A goroutine sends a slice over a channel. Right after that, it changes the first value in the slice, while the receiver reads that value. Is this safe?",
          options: [
            "No, because both use the same array now",
            "Yes, because a channel protects everything you send through it",
            "Yes, because the receiver got a copy of all the values",
          ],
          answer: 0,
          why: "Only the slice itself is copied when you send it, and not its values. So the sender and the receiver show the same array, and this is a data race. After you've sent a slice, don't change it anymore, or send a clone",
        },
      ],
    },
    {
      slug: "close",
      title: "Close a channel",
      summary:
        "Say that nothing more is coming, and share work between a few goroutines",
      blocks: [
        {
          kind: "read",
          title: "close ends a loop over a channel",
          body: "With `range` over a channel, you receive one value after another. But the loop can't know which value is the last. The sender says so with `close(ch)`. The loop then takes the values that are left, and ends. Without `close`, it would wait forever.\n\nOnly the sender should close a channel, because sending on a closed channel gives a panic. When several goroutines send, wait for all of them first. And you only need `close` when the receiver has to know that it's over.\n\nIn the code, `unload` starts a goroutine that sends the crates, and returns the channel right away. The type `<-chan string` means that the caller can only receive from it.",
          code: {
            lang: "go",
            src: `func unload(crates []string) <-chan string { // only to receive from
	ch := make(chan string)
	go func() {
		defer close(ch)
		for _, c := range crates {
			ch <- c
		}
	}()
	return ch
}

func main() {
	for c := range unload([]string{"tea", "rice"}) {
		fmt.Println(c) // tea, then rice
	}
	fmt.Println("empty")
}`,
          },
        },
        {
          kind: "write",
          title: "Send a countdown over a channel",
          prompt:
            "Write the function `countdown`. It takes a whole number `n` and returns a channel. Over that channel come the numbers from `n` down to 1, in that order. After that, a `range` loop over the channel has to end. When `n` is 0, no number comes at all",
          lang: "go",
          fold: top("fmt"),
          before: top("fmt"),
          after: `
func main() {
	for n := range countdown(3) {
		fmt.Println(n)
	}
	fmt.Println("go")
}`,
          solution: `
func countdown(n int) <-chan int {
	ch := make(chan int)
	go func() {
		defer close(ch)
		for ; n > 0; n-- {
			ch <- n
		}
	}()
	return ch
}`,
          expected: "3\n2\n1\ngo",
          cases: [
            {
              when: "it starts at 0",
              after: `
func main() {
	for n := range countdown(0) {
		fmt.Println(n)
	}
	fmt.Println("go")
}`,
              expected: "go",
            },
          ],
          needs: {
            // A goroutine that starts inside a loop.
            match:
              /^(?![\s\S]*\bfor\b[^{\n]*\{(?:\s*[\w, ]+:?=[^\n]*)*\s*(?:go\b|\w+\.Go\())/,
            say: "The numbers are in the right order, but only because goroutines take turns in this browser. With one goroutine for each number, any of them can be first. Let one goroutine send all the numbers",
          },
          hints: [
            "Sending waits until someone receives. So if countdown sends the numbers itself, it never gets to its return",
            "Make the channel, start a goroutine that sends the numbers, and return the channel right away. What tells the loop in main that it's over?",
            "In the goroutine, write defer close(ch), and then a loop that sends n and lowers it by 1, as long as n is above 0. Below the goroutine, return ch",
          ],
        },
        {
          kind: "quiz",
          title: "A channel with a buffer",
          question:
            "`make(chan int, 2)` makes a channel with a buffer: room for 2 values that nobody has received yet. What does this program print?",
          code: {
            lang: "go",
            src: `ch := make(chan int, 2)
ch <- 1
ch <- 2
fmt.Println("put away")
ch <- 3
fmt.Println("done")`,
          },
          options: [
            "put away, then done",
            "put away, and then Go reports a deadlock",
            "Nothing, because the first send already waits",
          ],
          answer: 1,
          why: "With a buffer, sending only waits when the buffer is full. The 1 and the 2 fit, so put away is printed. For the 3 there's no room, so `main` waits until someone receives a value. There's no other goroutine that could do that, so it's a deadlock",
        },
        {
          kind: "quiz",
          title: "Receive from a closed channel",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `ch := make(chan int, 1)
ch <- 5
close(ch)
fmt.Println(<-ch)
v, ok := <-ch
fmt.Println(v, ok)`,
          },
          options: [
            "5, and then 0 false",
            "0 false, and then 0 false",
            "5, and then Go reports a deadlock",
          ],
          answer: 0,
          why: "Values that were sent before `close` can still be received, so first you get the 5. After that, the channel is empty and closed. Then `<-ch` doesn't wait, but gives the zero value right away. The second result is false, so you know that nobody sent that 0",
        },
        {
          kind: "read",
          title: "A few workers share the jobs",
          body: "Goroutines are cheap, but what they use often isn't. When you start 1,000 downloads at once, the other server may refuse you. So you start a small number of goroutines, called workers, and give them the jobs through a channel. This is a worker pool.\n\nIn the code, three workers loop over `jobs` with `range`. Every job goes to only one of them, and a worker that's done takes the next one. After `close(jobs)`, the workers finish the last jobs, and then their loops end. `wg.Wait()` waits for that.\n\nThere are 9 jobs of 1 second each. Three are done at the same time, so it takes 9 ÷ 3 = 3 seconds.",
          code: {
            lang: "go",
            src: `jobs := make(chan int)
var wg sync.WaitGroup
for range 3 { // three workers
	wg.Go(func() {
		for j := range jobs {
			time.Sleep(time.Second)
			fmt.Println("done", j)
		}
	})
}
for j := range 9 {
	jobs <- j
}
close(jobs)
wg.Wait() // 9 jobs of a second, done in 3 seconds`,
          },
        },
        {
          kind: "write",
          title: "Shrink two photos at a time",
          prompt:
            "Call `shrink` for all `photos`, but never for more than two at the same time. Put each result in `small`, in the same position as its photo. One photo takes a second, so six photos take three seconds",
          lang: "go",
          fold: `${top("fmt", "sync", "time")}\n\n${PHOTO}`,
          before: `${top("fmt", "sync", "time")}\n\n${PHOTO}

func main() {
	photos := []int{10, 20, 30, 40, 50, 60}
	small := make([]int, len(photos))
	start := time.Now()`,
          after:
            "\tfmt.Println(small, time.Since(start).Round(time.Second))\n}",
          solution: `	slots := make(chan int)
	var wg sync.WaitGroup
	for range 2 {
		wg.Go(func() {
			for i := range slots {
				small[i] = shrink(photos[i])
			}
		})
	}
	for i := range photos {
		slots <- i
	}
	close(slots)
	wg.Wait()`,
          expected: "[1 2 3 4 5 6] 3s",
          cases: [
            {
              when: "there are five photos",
              before: `${top("fmt", "sync", "time")}\n\n${PHOTO}

func main() {
	photos := []int{50, 40, 30, 20, 10}
	small := make([]int, len(photos))
	start := time.Now()`,
              expected: "[5 4 3 2 1] 3s",
            },
            {
              when: "every photo takes two seconds",
              before: `${top("fmt", "sync", "time")}\n\n${PHOTO.replace("That takes a second", "That takes two").replace("time.Second", "2 * time.Second")}

func main() {
	photos := []int{10, 20, 30, 40, 50, 60}
	small := make([]int, len(photos))
	start := time.Now()`,
              expected: "[1 2 3 4 5 6] 6s",
            },
          ],
          needs: {
            // Goroutines take turns in this browser, so a race on a counter never shows. It's
            // one made before the goroutines and changed inside one, without a lock, an
            // atomic or a channel anywhere. The variable of a loop is never shared.
            match:
              /<-|\.Lock\(\)|\batomic\.|^(?![\s\S]*(?<!\bfor\s+)\b(\w+)(?:\s*:=|\s+int\b)[^\n]*\n[\s\S]*(?:\bgo\s+func|\.Go\()(?:(?!\b\1\s*:=)[\s\S])*\b\1\b\s*(?:\+\+|\+=|=(?!=)))/,
            say: "The answer is right, but only because goroutines take turns in this browser. On a server, two workers could read the same number at the same time and shrink the same photo. Give out the positions over a channel, or put a lock around the counter",
          },
          hints: [
            "Two workers can do this, with a channel that gives them the jobs. What does a worker need to know to find the photo and to store the result?",
            "The position is enough for both. Start the two workers first, and then send all the positions into the channel. What has to happen after the last one?",
            "Start two workers with wg.Go. Each one loops with for i := range slots and writes small[i] = shrink(photos[i]). After that, send every position into slots, close it, and call wg.Wait()",
          ],
        },
        {
          kind: "essay",
          title: "Does a bigger buffer fix it",
          question:
            "A program sometimes hangs. A teammate changes `make(chan Job)` to `make(chan Job, 1000)`, and it seems to work again. Is the problem solved? Explain what the change does, and what you'd do.",
          points: [
            "The buffer only puts off the moment. When more than 1,000 jobs pile up, or whoever receives is gone, it hangs again",
            "Find out why nobody takes the jobs: a worker that stopped, a channel that isn't closed, or work that comes in faster than it's done",
          ],
          sample:
            "No, the change only hides the problem. Somewhere a goroutine sends jobs and nobody receives them anymore, maybe because the workers stopped after an error. With room for 1,000 jobs it takes longer until the sender has to wait, so the program will hang on a busy day. I'd find out who should receive the jobs, and why that doesn't happen. A buffer is fine for a short peak, when we know why its size is enough.",
        },
      ],
    },
    {
      slug: "select",
      title: "Wait for several channels with select",
      summary: "Go on with whatever comes first, or stop waiting after a while",
      blocks: [
        {
          kind: "read",
          title: "select takes the first one that's ready",
          body: "With `<-ch` you wait for one channel. A `select` waits for several at once. Each `case` is one thing to wait for. As soon as one of them can go on, its code runs, and the `select` is done. When more than one is ready, Go picks one at random.\n\nYou can set a time limit with it too. `time.After(5 * time.Second)` gives you a channel that sends a value after 5 seconds. In the `select`, that's just one more `case`.\n\nIn the code, `north` sends after 3 seconds and `south` after 1. So the `case` for `south` runs, and it prints `south brings salt`.",
          code: {
            lang: "go",
            src: `func main() {
	north, south := make(chan string), make(chan string)
	go func() { time.Sleep(3 * time.Second); north <- "fish" }()
	go func() { time.Sleep(1 * time.Second); south <- "salt" }()

	select {
	case c := <-north:
		fmt.Println("north brings", c)
	case c := <-south:
		fmt.Println("south brings", c) // this one
	case <-time.After(5 * time.Second):
		fmt.Println("nobody came")
	}
}`,
          },
        },
        {
          kind: "write",
          title: "Stop waiting after 2 seconds",
          prompt:
            "A weather report comes out of the channel `ch`, but it can take long. Print the report when it comes within 2 seconds. Otherwise, print `too slow`, right when the 2 seconds are over",
          lang: "go",
          fold: top("fmt", "time"),
          before: `${top("fmt", "time")}

func main() {
	ch := make(chan string)
	go func() {
		time.Sleep(5 * time.Second)
		ch <- "sunny"
	}()`,
          after: "}",
          solution: `	select {
	case weather := <-ch:
		fmt.Println(weather)
	case <-time.After(2 * time.Second):
		fmt.Println("too slow")
	}`,
          expected: "too slow",
          cases: [
            {
              when: "the report comes after 1 second",
              before: `${top("fmt", "time")}

func main() {
	ch := make(chan string)
	go func() {
		time.Sleep(1 * time.Second)
		ch <- "cloudy"
	}()
	start := time.Now()`,
              after: "\tfmt.Println(time.Since(start).Round(time.Second))\n}",
              expected: "cloudy\n1s",
            },
            {
              when: "the report comes after 3 seconds",
              before: `${top("fmt", "time")}

func main() {
	ch := make(chan string)
	go func() {
		time.Sleep(3 * time.Second)
		ch <- "windy"
	}()`,
              expected: "too slow",
            },
          ],
          hints: [
            "You wait for two things at once: the report, and the end of the 2 seconds",
            "time.After gives you a channel that sends something when the time is over. In a select, each of the two channels gets its own case",
            "Write a select with two cases. case weather := <-ch: prints weather. case <-time.After(2 * time.Second): prints too slow",
          ],
        },
        {
          kind: "quiz",
          title: "A select with a default",
          question:
            "Nobody has sent anything into `messages` yet. What does this `select` do?",
          code: {
            lang: "go",
            src: `select {
case m := <-messages:
	fmt.Println(m)
default:
	fmt.Println("no mail")
}`,
          },
          options: [
            "It waits, and prints the first message",
            "It prints no mail, and goes on right away",
            "It prints no mail after a while",
          ],
          answer: 1,
          why: "With a `default`, a `select` never waits. When no channel is ready at that moment, `default` runs right away. Be careful with it in a loop: when there's nothing else to do, the loop checks again and again, and keeps the computer busy for nothing",
        },
        {
          kind: "write",
          title: "Take the fastest of two answers",
          prompt:
            "Two servers have the same file. Such copies are called mirrors. Write the function `fastest`. It takes the names of two mirrors, asks both at the same time with `get`, and returns the answer that comes first. The goroutine of the slower mirror has to end too, and must not keep waiting forever",
          lang: "go",
          fold: `${top("fmt", "runtime", "time")}

func get(mirror string) string {
	wait := map[string]time.Duration{"tokyo": 3, "jakarta": 1, "oslo": 5}
	time.Sleep(wait[mirror] * time.Second)
	return "from " + mirror
}`,
          before: `${top("fmt", "runtime", "time")}

func get(mirror string) string {
	wait := map[string]time.Duration{"tokyo": 3, "jakarta": 1, "oslo": 5}
	time.Sleep(wait[mirror] * time.Second)
	return "from " + mirror
}`,
          after: `
func main() {
	before := runtime.NumGoroutine()
	start := time.Now()
	fmt.Println(fastest("tokyo", "jakarta"), time.Since(start).Round(time.Second))
	time.Sleep(time.Minute)
	fmt.Println("still hanging:", runtime.NumGoroutine()-before)
}`,
          solution: `
func fastest(a, b string) string {
	ch := make(chan string, 2)
	go func() { ch <- get(a) }()
	go func() { ch <- get(b) }()
	return <-ch
}`,
          expected: "from jakarta 1s\nstill hanging: 0",
          cases: [
            {
              when: "the first mirror is faster",
              after: `
func main() {
	before := runtime.NumGoroutine()
	start := time.Now()
	fmt.Println(fastest("tokyo", "oslo"), time.Since(start).Round(time.Second))
	time.Sleep(time.Minute)
	fmt.Println("still hanging:", runtime.NumGoroutine()-before)
}`,
              expected: "from tokyo 3s\nstill hanging: 0",
            },
          ],
          needs: {
            match: /<-/,
            say: "It works here, but two goroutines that use the same variable are a race. Let each one send its answer over a channel",
          },
          hints: [
            "Both goroutines send an answer, but you only receive one. What happens to the goroutine that sends the second answer?",
            "Without someone who receives, sending waits forever. Unless there's room in the channel. How many answers does it need room for?",
            "Write ch := make(chan string, 2). Start two goroutines, one that sends get(a) and one that sends get(b). Then return <-ch",
          ],
        },
      ],
    },
    {
      slug: "context",
      title: "Stop work with context",
      summary: "Cancel work that nobody waits for anymore",
      blocks: [
        {
          kind: "read",
          title: "A context says when to stop",
          body: "Someone closes a page while your server still asks three shops for a price. Nobody needs the answer anymore, so that work should stop. For this, you pass a `context.Context` to every function that does slow work. It's the first parameter, usually called `ctx`.\n\n`ctx.Done()` is a channel that's closed when the work has to stop. `ctx.Err()` then says why. A context can't stop a goroutine by force. The goroutine has to watch `ctx.Done()` itself, for example in a `select`.\n\nIn the drawing, the horn is the context. The pelican with headphones doesn't watch it, so it goes on. In the code, `WithTimeout` makes a context that ends after 2 seconds, so `fish` stops long before its hour is over.",
          figure: "horn",
          code: {
            lang: "go",
            src: `func fish(ctx context.Context) error {
	select {
	case <-time.After(time.Hour): // the work
		return nil
	case <-ctx.Done(): // the context has ended
		return ctx.Err()
	}
}

func main() {
	// For a number n, write time.Duration(n) * time.Second.
	// Background never ends. This context ends after 2 seconds, or when you
	// call cancel. Always defer cancel, or its timer keeps running.
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	fmt.Println(fish(ctx)) // context deadline exceeded
}`,
          },
        },
        {
          kind: "write",
          title: "Cook until it's done or canceled",
          prompt:
            "Write the function `cook`. It takes a context `ctx` and a whole number of `minutes`. It waits that long, as if it cooks something, and then returns `nil`. When `ctx` ends before that, it stops right away and returns the reason that the context gives",
          lang: "go",
          fold: top("context", "fmt", "time"),
          before: top("context", "fmt", "time"),
          after: `
func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Minute)
	defer cancel()
	start := time.Now()
	fmt.Println(cook(ctx, 3))
	fmt.Println(cook(ctx, 60))
	fmt.Println(time.Since(start).Round(time.Minute))
}`,
          solution: `
func cook(ctx context.Context, minutes int) error {
	select {
	case <-time.After(time.Duration(minutes) * time.Minute):
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}`,
          expected: "<nil>\ncontext deadline exceeded\n10m0s",
          cases: [
            {
              when: "it's canceled after 5 and a half minutes",
              after: `
func main() {
	ctx, cancel := context.WithCancel(context.Background())
	go func() {
		time.Sleep(330 * time.Second)
		cancel()
	}()
	start := time.Now()
	fmt.Println(cook(ctx, 60), time.Since(start).Round(time.Second))
}`,
              expected: "context canceled 5m30s",
            },
            {
              when: "goroutines that are still busy are counted",
              before: top("context", "fmt", "runtime", "time"),
              after: `
func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Minute)
	defer cancel()
	before := runtime.NumGoroutine()
	fmt.Println(cook(ctx, 60))
	time.Sleep(time.Second)
	fmt.Println("still cooking:", runtime.NumGoroutine()-before)
}`,
              expected: "context deadline exceeded\nstill cooking: 0",
            },
          ],
          hints: [
            "Two things can end the waiting: the minutes are over, or the context has ended",
            "You can watch both of them as a channel, so a select fits. To turn the number into a time, write time.Duration(minutes) * time.Minute",
            "Write a select with two cases. The one with <-time.After(...) returns nil, and the one with <-ctx.Done() returns ctx.Err()",
          ],
        },
        {
          kind: "write",
          title: "Give a slow page one second",
          prompt:
            "`load` loads a page, and that can take very long. It watches the context you give it. Write the function `quick`. It takes a `ctx` and the name of a page, and returns what `load` returns. `load` gets one second at most, and it also has to stop when the `ctx` that `quick` got ends earlier",
          lang: "go",
          fold: top("context", "fmt", "time"),
          before: `${top("context", "fmt", "time")}

func load(ctx context.Context, page string) (string, error) {
	takes := time.Duration(len(page)) * 200 * time.Millisecond
	select {
	case <-time.After(takes):
		return "page " + page, nil
	case <-ctx.Done():
		return "", ctx.Err()
	}
}`,
          after: `
func main() {
	ctx := context.Background()
	start := time.Now()
	fmt.Println(quick(ctx, "home"))
	fmt.Println(quick(ctx, "a-very-long-page"))
	fmt.Println(time.Since(start).Round(100 * time.Millisecond))
}`,
          solution: `
func quick(ctx context.Context, page string) (string, error) {
	ctx, cancel := context.WithTimeout(ctx, time.Second)
	defer cancel()
	return load(ctx, page)
}`,
          expected: "page home <nil>\n context deadline exceeded\n1.8s",
          cases: [
            {
              when: "the visitor left before it started",
              after: `
func main() {
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	start := time.Now()
	fmt.Println(quick(ctx, "home"))
	fmt.Println(time.Since(start).Round(100 * time.Millisecond))
}`,
              expected: " context canceled\n0s",
            },
            {
              when: "the new context has to be canceled at the end",
              before: `${top("context", "fmt", "time")}

var seen context.Context

func load(ctx context.Context, page string) (string, error) {
	seen = ctx
	return "page " + page, nil
}`,
              after: `
func main() {
	fmt.Println(quick(context.Background(), "home"))
	fmt.Println(seen.Err())
}`,
              expected: "page home <nil>\ncontext canceled",
            },
          ],
          needs: {
            match: /^(?![\s\S]*,\s*_\s*:?=\s*context\.With)/,
            say: "It works, but the timer of your context keeps running after load is done. WithTimeout returns a second value, cancel. Write defer cancel() right below it",
          },
          hints: [
            "load stops when its context ends. So give it a context that ends after one second",
            "When you make the new context from the ctx you got, it ends together with that one too. With context.Background(), it wouldn't",
            "Write ctx, cancel := context.WithTimeout(ctx, time.Second), and then defer cancel(). After that, return load(ctx, page)",
          ],
        },
        {
          kind: "sort",
          title: "Which goroutines end with the context",
          question:
            "A context is canceled. What does each of these goroutines do right after that?",
          groups: ["Stops", "Goes on"],
          items: [
            {
              text: "It has `ctx`, and works through a million rows without ever checking it",
              group: 1,
              why: "Having a context changes nothing by itself. The goroutine would have to check `ctx.Err()` now and then",
            },
            {
              text: "It waits in a `select` with a `case` for `ctx.Done()`",
              group: 0,
              why: "The channel from `ctx.Done()` is closed now, so that `case` is ready and its code runs",
            },
            {
              text: "It sends into a channel without a buffer, and nobody receives from it anymore",
              group: 1,
              why: "It waits at the send until the program ends. A goroutine that waits forever is a leak",
            },
            {
              text: "It waits for a website, with a request that was made with this `ctx`",
              group: 0,
              why: "The package `net/http` watches the context for you, and breaks off the request",
            },
            {
              text: "It got `context.Background()` from whoever started it",
              group: 1,
              why: "That context never ends, and it has nothing to do with the one that was canceled",
            },
          ],
          hint: "Does this goroutine have the context that was canceled, and does something in it watch that context?",
        },
      ],
    },
    {
      slug: "tests",
      title: "Write tests in Go",
      summary:
        "Check your code with a table of examples, and find mistakes at the edges",
      blocks: [
        {
          kind: "read",
          title: "Test a function with a table",
          body: "Go has tests built in. You write them in a file whose name ends in `_test.go`. A test is a function whose name starts with `Test`, and it gets a `t *testing.T`. The command `go test` runs them all. There's no `expect`: you compare with an `if`, and `t.Errorf` makes the test fail with your message.\n\nTo check several examples, you put them in a table. That's a slice of structs, with one example per line. The loop goes through them, and `t.Run` runs each one as a test with its own name. When one fails, you see which one.\n\nIn the code, the test checks that `double(0)` is 0 and `double(-3)` is -6. `got` is what the function returned, and `want` is what it should be.",
          code: {
            lang: "go",
            src: `func TestDouble(t *testing.T) {
	tests := []struct {
		name    string
		n, want int
	}{
		{"zero", 0, 0},
		{"below zero", -3, -6},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			if got := double(tc.n); got != tc.want {
				t.Errorf("double(%d) = %d, want %d", tc.n, got, tc.want)
			}
		})
	}
}`,
          },
        },
        {
          kind: "write",
          title: "Test a discount from 10 cups on",
          prompt:
            "`Total` returns the price of a number of cups. A cup costs 3, and from 10 cups on, 5 goes off the total. Write a test for it. Your test has to pass for the right code, and fail for every version with a mistake, also when the discount starts at the wrong number of cups",
          lang: "go",
          tests: "mine",
          file: "price_test.go",
          files: [{ name: "price.go", src: PRICE_OK }],
          fold: 'package price\n\nimport "testing"',
          before: 'package price\n\nimport "testing"',
          solution: `
func TestTotal(t *testing.T) {
	tests := []struct{ cups, want int }{
		{1, 3},
		{9, 27},
		{10, 25},
		{20, 55},
	}
	for _, tc := range tests {
		if got := Total(tc.cups); got != tc.want {
			t.Errorf("Total(%d) = %d, want %d", tc.cups, got, tc.want)
		}
	}
}`,
          expected: "",
          copies: [
            {
              say: "With 10 cups there's no discount yet",
              bad: true,
              files: [
                {
                  name: "price.go",
                  src: PRICE_OK.replace("cups >= 10", "cups > 10"),
                },
              ],
            },
            {
              say: "With 9 cups 5 goes off already",
              bad: true,
              files: [
                {
                  name: "price.go",
                  src: PRICE_OK.replace("cups >= 10", "cups >= 9"),
                },
              ],
            },
            {
              say: "Every cup costs 2",
              bad: true,
              files: [
                { name: "price.go", src: PRICE_OK.replace("* 3", "* 2") },
              ],
            },
            {
              say: "There's never a discount",
              bad: true,
              files: [
                {
                  name: "price.go",
                  src: PRICE("\treturn cups * 3"),
                },
              ],
            },
            {
              say: "The code is right, but written in another way",
              files: [
                {
                  name: "price.go",
                  src: PRICE(
                    "\tif cups < 10 {\n\t\treturn 3 * cups\n\t}\n\treturn 3*cups - 5"
                  ),
                },
              ],
            },
          ],
          hints: [
            "First work out by hand what a few numbers of cups should cost",
            "A discount often starts one cup too early or too late. Which two numbers of cups show that?",
            "Write func TestTotal(t *testing.T). Check the price of 1 cup, and of the last number without a discount and the first number with one. When a price isn't what you worked out, call t.Errorf",
          ],
        },
        {
          kind: "quiz",
          title: "The difference between Errorf and Fatalf",
          question:
            "`t.Errorf` and `t.Fatalf` both make a test fail. What's the difference?",
          options: [
            "Errorf only warns, and the test still passes",
            "Errorf goes on with the rest of this test, and Fatalf ends this test right there",
            "Fatalf also stops all the other tests",
          ],
          answer: 1,
          why: "After `Errorf` the test goes on, so you see everything that's wrong in one run. Use `Fatalf` when the rest makes no sense anymore, for example when you get an error and have no result to check. `Fatalf` only works in the goroutine of the test itself, and not in one that you started in it",
        },
        {
          kind: "write",
          title: "Test a function that can fail",
          prompt:
            "`Split` divides a `total` over a number of `people`, and returns what each person pays and an error. The amount is rounded up, so 10 for 3 people is 4 each. With fewer than 1 person it returns an error, and otherwise the error is `nil`. Write tests that pass for the right code, and fail for every version that breaks one of these rules",
          lang: "go",
          tests: "mine",
          file: "bill_test.go",
          files: [{ name: "bill.go", src: SPLIT_OK }],
          fold: 'package bill\n\nimport "testing"',
          before: 'package bill\n\nimport "testing"',
          solution: `
func TestSplit(t *testing.T) {
	tests := []struct {
		name                string
		total, people, want int
	}{
		{"even", 30, 3, 10},
		{"rounded up", 10, 3, 4},
		{"alone", 7, 1, 7},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := Split(tc.total, tc.people)
			if err != nil {
				t.Fatalf("Split(%d, %d) gives an error: %v", tc.total, tc.people, err)
			}
			if got != tc.want {
				t.Errorf("Split(%d, %d) = %d, want %d", tc.total, tc.people, got, tc.want)
			}
		})
	}
}

func TestSplitNobody(t *testing.T) {
	for _, people := range []int{0, -2} {
		if _, err := Split(30, people); err == nil {
			t.Errorf("Split(30, %d) gives no error", people)
		}
	}
}`,
          expected: "",
          copies: [
            {
              say: "10 for 3 people is 3 each, so the shop gets 1 too little",
              bad: true,
              files: [
                {
                  name: "bill.go",
                  src: SPLIT_OK.replace("(total + people - 1)", "total"),
                },
              ],
            },
            {
              say: "30 for 3 people is 11 each, so everyone pays too much",
              bad: true,
              files: [
                {
                  name: "bill.go",
                  src: SPLIT_OK.replace(
                    "(total + people - 1) / people",
                    "total/people + 1"
                  ),
                },
              ],
            },
            {
              say: "With 0 people it returns 0 and no error",
              bad: true,
              files: [
                {
                  name: "bill.go",
                  src: SPLIT_OK.replace(
                    'return 0, errors.New("nobody pays")',
                    "return 0, nil"
                  ).replace('import "errors"\n\n', ""),
                },
              ],
            },
            {
              say: "With 1 person it returns an error",
              bad: true,
              files: [
                {
                  name: "bill.go",
                  src: SPLIT_OK.replace("people < 1", "people <= 1"),
                },
              ],
            },
            {
              say: "The code is right, but written in another way",
              files: [
                {
                  name: "bill.go",
                  src: SPLIT(
                    '\tif people <= 0 {\n\t\treturn 0, errors.New("no people")\n\t}\n\teach := total / people\n\tif total%people > 0 {\n\t\teach++\n\t}\n\treturn each, nil'
                  ),
                },
              ],
            },
          ],
          hints: [
            "There are three rules in the text: rounding up, an error with fewer than 1 person, and no error otherwise. Find an example for each one",
            "You only see the rounding when the total can't be shared evenly. With 0 people, check the error and not the amount. And what should happen with exactly 1 person?",
            "Check 30 for 3 people (10), 10 for 3 people (4) and 7 for 1 person (7), and that the error is nil each time. Then call Split with 0 people, and call t.Errorf when err is nil",
          ],
        },
      ],
    },
    {
      slug: "handlers",
      title: "Answer requests with a handler",
      summary: "Write small HTTP handlers, and try them without a real server",
      blocks: [
        {
          kind: "read",
          title: "A handler answers a request",
          body: 'For a web server you only need Go\'s own library. A handler is a function that answers a request. It gets two values: `r` is the request, and you write the answer to `w`. `fmt.Fprintf` works like `Printf`, but it writes to the first value you give it, so here to `w`.\n\nA mux chooses the handler for each request, by its method and path. `"GET /hello/{name}"` fits the path `/hello/ana`, and then `r.PathValue("name")` is ana.\n\nTo try a handler, you don\'t need a real server. The package `httptest` can make a request and keep the answer, here in `rec`. The last line prints 200, the status that means OK, and the text `Hi ana`.',
          code: {
            lang: "go",
            src: `func hello(w http.ResponseWriter, r *http.Request) {
	name := r.PathValue("name")
	fmt.Fprintf(w, "Hi %s", name) // writes into the answer
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /hello/{name}", hello)
	// A real server, with ReadHeaderTimeout in an http.Server against slow visitors:
	// log.Fatal(http.ListenAndServe(":8080", mux))

	rec := httptest.NewRecorder()
	mux.ServeHTTP(rec, httptest.NewRequest("GET", "/hello/ana", nil))
	fmt.Println(rec.Code, rec.Body) // 200 Hi ana
}`,
          },
        },
        {
          kind: "write",
          title: "Answer with a price from the menu",
          prompt:
            'Write the handler `price`. The name of an item is in the path, at `{item}`. Answer with its price from `menu`. When the item isn\'t in `menu`, answer with `http.Error(w, "not on the menu", http.StatusNotFound)`. An item that costs 0 is on the menu',
          lang: "go",
          fold: top("fmt", "net/http", "net/http/httptest", "strings"),
          before: `${top("fmt", "net/http", "net/http/httptest", "strings")}

var menu = map[string]int{"tea": 3, "water": 0}`,
          after: `
func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /price/{item}", price)
	for _, path := range []string{"/price/tea", "/price/cola", "/price/water"} {
		rec := httptest.NewRecorder()
		mux.ServeHTTP(rec, httptest.NewRequest("GET", path, nil))
		fmt.Println(rec.Code, strings.TrimSpace(rec.Body.String()))
	}
}`,
          solution: `
func price(w http.ResponseWriter, r *http.Request) {
	p, ok := menu[r.PathValue("item")]
	if !ok {
		http.Error(w, "not on the menu", http.StatusNotFound)
		return
	}
	fmt.Fprint(w, p)
}`,
          expected: "200 3\n404 not on the menu\n200 0",
          hints: [
            "Get the name of the item from the path first. The reading step did the same with a name",
            "Water costs 0, so the price alone doesn't tell you if an item is on the menu. After http.Error the function goes on, unless you end it. How do you do that?",
            'Write p, ok := menu[r.PathValue("item")]. When ok is false, call http.Error and return. Below that, write fmt.Fprint(w, p)',
          ],
        },
        {
          kind: "quiz",
          title: "Set the status after the text",
          question: "Which status does the visitor of this handler get?",
          code: {
            lang: "go",
            src: `func save(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "saved")
	w.WriteHeader(http.StatusCreated) // 201
}`,
          },
          options: [
            "201, because that's in the code",
            "Both, first 200 and then 201",
            "200",
          ],
          answer: 2,
          why: "In an HTTP answer, the status comes before the text. When a handler writes text and hasn't set a status yet, Go sends 200. After that, the status is on its way to the visitor and `WriteHeader` can't change it anymore. So the order is: headers first, then the status, then the text",
        },
        {
          kind: "read",
          title: "Requests run at the same time",
          body: "A Go server handles every request in its own goroutine, so many of them run at the same time. When handlers change the same variable, you need a lock.\n\nEvery request has its own context, `r.Context()`. It ends when the visitor leaves. Pass it on to slow work, like `measure` in the code, so that work can stop too.\n\nA handler can also be a type of your own, with a method `ServeHTTP`. Its fields then stay there between requests. In the code, `Tide` keeps the name of a place. Nobody changes that name, so it needs no lock. When measuring fails, the handler answers with `StatusBadGateway`. That's status 502: the server didn't get a good answer from somewhere else.",
          code: {
            lang: "go",
            src: `type Tide struct {
	place string // everyone reads it and nobody changes it, so no lock
}

func (t *Tide) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	level, err := measure(r.Context(), t.place) // stops when the visitor leaves
	if err != nil {
		http.Error(w, "no level", http.StatusBadGateway)
		return
	}
	fmt.Fprintf(w, "%d cm", level)
}

// mux.Handle("GET /tide", &Tide{place: "harbor"})`,
          },
        },
        {
          kind: "write",
          title: "Count visitors without losing one",
          prompt:
            "Write the method `ServeHTTP` for `Visits`, so a pointer to `Visits` is a handler. For every request, it adds 1 to `n` and answers with the new number, like `visitor 3`. Call `look()` after you read `n` and before you write it. Many requests come at the same time, and every visitor has to get a different number. There's a lock for that, `mu`",
          lang: "go",
          fold: top(
            "fmt",
            "io",
            "net/http",
            "net/http/httptest",
            "slices",
            "strings",
            "sync",
            "time"
          ),
          before: `${top(
            "fmt",
            "io",
            "net/http",
            "net/http/httptest",
            "slices",
            "strings",
            "sync",
            "time"
          )}

type Visits struct {
	mu sync.Mutex
	n  int
}

// look takes a moment, and other requests go on meanwhile.
func look() { time.Sleep(time.Millisecond) }`,
          after: `
func main() {
	srv := httptest.NewServer(&Visits{})
	defer srv.Close()
	answers := make([]string, 5)
	var wg sync.WaitGroup
	for i := range answers {
		wg.Go(func() {
			res, err := http.Get(srv.URL)
			if err != nil {
				fmt.Println(err)
				return
			}
			defer res.Body.Close()
			body, err := io.ReadAll(res.Body)
			if err != nil {
				fmt.Println(err)
			}
			answers[i] = strings.TrimSpace(string(body))
		})
	}
	wg.Wait()
	slices.Sort(answers)
	fmt.Printf("%q\\n", answers)
}`,
          solution: `
func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	v.mu.Lock()
	n := v.n + 1
	look()
	v.n = n
	v.mu.Unlock()
	fmt.Fprintf(w, "visitor %d", n)
}`,
          expected:
            '["visitor 1" "visitor 2" "visitor 3" "visitor 4" "visitor 5"]',
          cases: [
            {
              when: "look checks if someone has the lock",
              before: `${top("fmt", "net/http", "net/http/httptest", "strings", "sync", "time")}

type Visits struct {
	mu sync.Mutex
	n  int
}

var shared Visits
var looks int

func look() {
	looks++
	if shared.mu.TryLock() {
		shared.mu.Unlock()
		fmt.Println("nobody holds the lock")
	}
	time.Sleep(time.Millisecond)
}`,
              after: `
func main() {
	var wg sync.WaitGroup
	for range 3 {
		wg.Go(func() { shared.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest("GET", "/", nil)) })
	}
	wg.Wait()
	rec := httptest.NewRecorder()
	shared.ServeHTTP(rec, httptest.NewRequest("GET", "/", nil))
	fmt.Println(strings.TrimSpace(rec.Body.String()), "after", looks, "looks")
}`,
              expected: "visitor 4 after 4 looks",
            },
          ],
          needs: {
            match: /^(?![\s\S]*\n\s*\w+\.mu\.Unlock\(\)[\s\S]*\.n\b)/,
            say: "It works here, but you read n after you gave the lock back. On a server, another request can have changed it by then. Keep the new number in a variable of your own, and answer with that",
          },
          hints: [
            "It's the same problem as with the till: read, wait, write. Only the answer to the visitor is new",
            "Take the lock before you read n, and give it back after you wrote it. Keep the new number in a variable, so you don't have to read v.n again without the lock",
            'The first line is func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request). Lock, then n := v.n + 1, look(), v.n = n, and unlock. At the end, call fmt.Fprintf(w, "visitor %d", n)',
          ],
        },
      ],
    },
    {
      slug: "json",
      title: "Send and read JSON",
      summary: "Answer with JSON, and check the JSON that comes in",
      blocks: [
        {
          kind: "read",
          title: "Turn a struct into JSON",
          body: "Apps and servers often send data as JSON, a text format that looks like a JavaScript object. The package `encoding/json` can turn a struct into JSON. It only sees fields that start with a capital letter, because the others are private to your package. The tag behind a field says what it's called in the JSON, so `Name` becomes `name`.\n\n`json.NewEncoder(w).Encode(...)` writes the JSON right into the answer. Set the headers before that. As soon as the first text is written, the headers are sent, and it's too late to change them.\n\nIn the code, `code` starts with a small letter, so 4711 isn't in the answer.",
          code: {
            lang: "go",
            src: `type Boat struct {
	Name string \`json:"name"\`
	Fuel int    \`json:"fuel"\`
	code int    // isn't in the JSON
}

func boat(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	err := json.NewEncoder(w).Encode(Boat{"Rosa", 40, 4711})
	if err != nil {
		log.Println("boat:", err)
	}
}

// The visitor gets: {"name":"Rosa","fuel":40}`,
          },
        },
        {
          kind: "quiz",
          title: "A struct without tags",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `type Book struct {
	Title string
	pages int
}

func main() {
	text, err := json.Marshal(Book{"Dune", 412})
	if err != nil {
		fmt.Println(err)
	}
	fmt.Println(string(text))
}`,
          },
          options: [
            '{"Title":"Dune","pages":412}',
            '{"Title":"Dune"}',
            "An error, because there are no tags",
          ],
          answer: 1,
          why: "`pages` starts with a small letter, so the package `json` can't see it and leaves it out. You get no error or warning for that. A tag isn't needed: without one, the field keeps its own name in the JSON, so `Title` stays `Title`",
        },
        {
          kind: "write",
          title: "Answer with a list of books",
          prompt:
            "Write the handler `list`. It answers with all `books` as JSON. The header `Content-Type` of the answer has to be `application/json`",
          lang: "go",
          fold: top(
            "encoding/json",
            "fmt",
            "log",
            "net/http",
            "net/http/httptest",
            "strings"
          ),
          before: `${top("encoding/json", "fmt", "log", "net/http", "net/http/httptest", "strings")}

type Book struct {
	Title string \`json:"title"\` // its name in JSON
	Pages int    \`json:"pages"\`
}

var books = []Book{{"Dune", 412}, {"Emma", 474}}`,
          after: `
func main() {
	rec := httptest.NewRecorder()
	list(rec, httptest.NewRequest("GET", "/books", nil))
	fmt.Println(rec.Code, rec.Result().Header.Get("Content-Type"))
	fmt.Println(strings.TrimSpace(rec.Body.String()))
}`,
          solution: `
func list(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(books); err != nil {
		log.Println("list:", err)
	}
}`,
          expected:
            '200 application/json\n[{"title":"Dune","pages":412},{"title":"Emma","pages":474}]',
          cases: [
            {
              when: "there's only one book",
              after: `
func main() {
	books = []Book{{"Matilda", 90}}
	rec := httptest.NewRecorder()
	list(rec, httptest.NewRequest("GET", "/books", nil))
	fmt.Println(rec.Code, rec.Result().Header.Get("Content-Type"))
	fmt.Println(strings.TrimSpace(rec.Body.String()))
}`,
              expected:
                '200 application/json\n[{"title":"Matilda","pages":90}]',
            },
          ],
          hints: [
            "The reading step answered with one struct. A slice of structs works in the same way",
            "You can set a header with w.Header().Set. Should that come before you write the JSON, or after?",
            'Write w.Header().Set("Content-Type", "application/json"). After that, call json.NewEncoder(w).Encode(books), and log the error when there is one',
          ],
        },
        {
          kind: "read",
          title: "Read JSON from a request",
          body: "What a visitor sends is in `r.Body`. `Decode(&ask)` reads the JSON there and puts the values in your struct. It needs the `&`, because it has to change your struct and not a copy. In the code, the type of `ask` is a struct that's written right there, without a name.\n\n`Decode` returns an error when the body doesn't start with JSON, or when a field has the wrong type, like a text instead of a number. A field that's missing gives no error. It just keeps its zero value, so you have to check that yourself.\n\nFor a request that isn't right, answer with `http.StatusBadRequest`, which is status 400. Then `return`, or the function goes on.",
          code: {
            lang: "go",
            src: `func refuel(w http.ResponseWriter, r *http.Request) {
	var ask struct {
		Liters int \`json:"liters"\`
	}
	if err := json.NewDecoder(r.Body).Decode(&ask); err != nil {
		http.Error(w, "send me JSON", http.StatusBadRequest)
		return
	}
	if ask.Liters < 1 {
		http.Error(w, "how many liters?", http.StatusBadRequest)
		return
	}
	fmt.Fprintf(w, "%d liters, coming up", ask.Liters)
}`,
          },
        },
        {
          kind: "write",
          title: "Add a book that a visitor sends",
          prompt:
            "Write the handler `add`. It reads a `Book` as JSON from the request and adds it to `books`. Then it answers with the status `http.StatusCreated`. When the body isn't right, or the title is missing or empty, it answers with `http.StatusBadRequest` and adds nothing. Many requests can come at the same time, and `mu` is the lock for `books`",
          lang: "go",
          fold: top(
            "encoding/json",
            "fmt",
            "net/http",
            "net/http/httptest",
            "strings",
            "sync"
          ),
          before: `${top("encoding/json", "fmt", "net/http", "net/http/httptest", "strings", "sync")}

type Book struct {
	Title string \`json:"title"\`
	Pages int    \`json:"pages"\`
}

var (
	mu    sync.Mutex // guards books
	books []Book
)`,
          after: `
func main() {
	for _, body := range []string{
		\`{"title":"Dune","pages":412}\`,
		\`{"pages":90}\`,
		"Dune, please",
	} {
		rec := httptest.NewRecorder()
		add(rec, httptest.NewRequest("POST", "/books", strings.NewReader(body)))
		fmt.Println(rec.Code, len(books))
	}
}`,
          solution: `
func add(w http.ResponseWriter, r *http.Request) {
	var b Book
	if err := json.NewDecoder(r.Body).Decode(&b); err != nil {
		http.Error(w, "send a book as JSON", http.StatusBadRequest)
		return
	}
	if b.Title == "" {
		http.Error(w, "a book needs a title", http.StatusBadRequest)
		return
	}
	mu.Lock()
	books = append(books, b)
	mu.Unlock()
	w.WriteHeader(http.StatusCreated)
}`,
          expected: "201 1\n400 1\n400 1",
          cases: [
            {
              when: "the pages are a text, or they're missing",
              after: `
func main() {
	for _, body := range []string{
		\`{"title":"Emma","pages":"many"}\`,
		\`{"title":"Emma","pages":474}\`,
		\`{"title":"Matilda"}\`,
	} {
		rec := httptest.NewRecorder()
		add(rec, httptest.NewRequest("POST", "/books", strings.NewReader(body)))
		fmt.Println(rec.Code, len(books))
	}
	fmt.Println(books)
}`,
              expected: "400 0\n201 1\n201 2\n[{Emma 474} {Matilda 0}]",
            },
          ],
          needs: {
            // The lock is taken before books changes, and isn't given back in between. Giving
            // it back on the way out of the function is fine.
            match:
              /\.Lock\(\)(?:(?!(?<!defer\s+\w+)\.Unlock\(\)(?![^{}]*\breturn\b))[\s\S])*\bappend\(\s*books\b/,
            say: "It works, but two visitors can add a book at the same moment, and then one book gets lost. Take the lock before you use books, and give it back after that",
          },
          hints: [
            "This can end in three ways: the JSON can't be read, there's no title, or the book is added. In the first two, the function has to stop there",
            "Make var b Book, and decode into &b. After that you can check b.Title. You only need the lock while you use books",
            "After both checks, call mu.Lock(), write books = append(books, b), and call mu.Unlock(). Then call w.WriteHeader(http.StatusCreated)",
          ],
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The price watcher",
      summary:
        "Ask many shops at once, and answer in time, also when some don't reply",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The cheapest shop before the ferry leaves",
          body: "People in the waiting room of a ferry want to know which shop has the lowest price. Now they have to call the shops one by one, and that takes too long. Some shops are slow, one never answers, and one closed last year.\n\nYou write a program that asks all shops at the same time. It has to answer within a few seconds, with the prices it has by then.\n\nFirst you ask one shop, and give up in time. Then you ask all of them. After that you put it on the web, so everyone in the waiting room can use it. At the end you look at the code of another team, whose server runs out of memory.",
        },
        {
          kind: "write",
          title: "Ask one shop, for 3 seconds at most",
          prompt:
            "`fetch` asks a shop for its price, and stops when its context ends. Write the function `ask`. It takes a `ctx` and the name of a shop, and returns the price and an error. It waits 3 seconds at most, and stops earlier when `ctx` ends. When there's an error, return 0 and an error that starts with the name of the shop and a colon, like `castle: no such shop`. `errors.Is` still has to find the first error",
          lang: "go",
          fold: WATCH,
          before: `${WATCH}\n\n${FETCH}`,
          after: `
func main() {
	ctx := context.Background()
	start := time.Now()
	fmt.Println(ask(ctx, "south"))
	_, err := ask(ctx, "island")
	fmt.Println(err, errors.Is(err, context.DeadlineExceeded))
	fmt.Println(ask(ctx, "castle"))
	fmt.Println(time.Since(start).Round(time.Second))
}`,
          solution: `\n${ASK}`,
          expected:
            "25 <nil>\nisland: context deadline exceeded true\n0 castle: no such shop\n5s",
          cases: [
            {
              when: "the context was canceled before the start",
              after: `
func main() {
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	start := time.Now()
	_, err := ask(ctx, "north")
	fmt.Println(err, errors.Is(err, context.Canceled))
	fmt.Println(time.Since(start).Round(time.Second))
}`,
              expected: "north: context canceled true\n0s",
            },
            {
              when: "the new context has to be canceled at the end",
              before: `${WATCH}

var seen context.Context

func fetch(ctx context.Context, shop string) (int, error) {
	seen = ctx
	return 7, nil
}`,
              after: `
func main() {
	fmt.Println(ask(context.Background(), "north"))
	fmt.Println(seen.Err())
}`,
              expected: "7 <nil>\ncontext canceled",
            },
          ],
          needs: {
            match: /^(?![\s\S]*,\s*_\s*:?=\s*context\.With)/,
            say: "It works, but the timer of your context keeps running after the answer is there. WithTimeout returns a second value, cancel. Write defer cancel() right below it",
          },
          hints: [
            "fetch stops when its context ends. So give it a context that ends after 3 seconds",
            "Make the new context from the ctx you got, and cancel it at the end. For the error, which placeholder in fmt.Errorf keeps the first error inside?",
            'Write ctx, cancel := context.WithTimeout(ctx, 3*time.Second) and defer cancel(). Then price, err := fetch(ctx, shop). When err isn\'t nil, return 0, fmt.Errorf("%s: %w", shop, err)',
          ],
        },
        {
          kind: "write",
          title: "Ask all shops at the same time",
          prompt:
            "Write the function `askAll`. It takes a `ctx` and a list of shops, and asks all of them at the same time with `ask`. It returns a map with the name of each shop as the key and its price as the value. A shop that gives an error isn't in the map. Without shops, the map is empty",
          lang: "go",
          fold: `${WATCH_ALL}\n\n${FETCH}\n\n${ASK}`,
          before: `${WATCH_ALL}\n\n${FETCH}\n\n${ASK}`,
          after: `
func main() {
	start := time.Now()
	prices := askAll(context.Background(), []string{"north", "south", "island", "castle", "harbor"})
	fmt.Println(prices)
	fmt.Println(time.Since(start).Round(time.Second))
}`,
          solution: `\n${ALL}`,
          expected: "map[harbor:28 north:30 south:25]\n3s",
          cases: [
            {
              when: "there are no shops, or only fast ones",
              after: `
func main() {
	start := time.Now()
	fmt.Println(len(askAll(context.Background(), nil)))
	fmt.Println(askAll(context.Background(), []string{"north", "harbor"}))
	fmt.Println(time.Since(start).Round(time.Second))
}`,
              expected: "0\nmap[harbor:28 north:30]\n1s",
            },
            {
              when: "the context was canceled before the start",
              after: `
func main() {
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	start := time.Now()
	fmt.Println(askAll(ctx, []string{"north", "south"}))
	fmt.Println(time.Since(start).Round(time.Second))
}`,
              expected: "map[]\n0s",
            },
          ],
          needs: {
            // A lock that every goroutine makes for itself keeps nobody out.
            match:
              /^(?![\s\S]*\.Lock\(\)\s*\w+\.Unlock\(\))(?![\s\S]*func\(\)\s*\{\s*(?:var\s+\w+\s+sync\.Mutex|\w+\s*:=\s*sync\.Mutex))[\s\S]*(?:\.Lock\(\)|<-|make\(\[\])/,
            say: "The answer is right, but only because goroutines take turns in this browser. On a server, goroutines that write to one map without the same lock can stop the program with: concurrent map writes. Use one lock for all of them, or send the prices over a channel",
          },
          hints: [
            "Start one goroutine for each shop, and wait until all of them are done. Which variable do they all use?",
            "Goroutines that write to the same map are a race, even when the names are different. Use a lock around the map, or let each goroutine send its answer over a channel",
            "For each shop, call wg.Go with a function that calls ask(ctx, shop). When err isn't nil, return. Otherwise take the lock mu, store the price in prices[shop], and give the lock back. After the loop, call wg.Wait() and return the map",
          ],
        },
        {
          kind: "write",
          title: "Put the cheapest shop on the web",
          prompt:
            'Write the handler `cheapest`. The shops to ask are in the query of the request, and `r.URL.Query()["shop"]` gives them as a list.\n\nAnswer with the name of the cheapest shop and its price, like `south 25`. When no shop gave a price, answer with the text `no prices` and the status `http.StatusBadGateway`. When the visitor leaves, the asking has to stop. A real server would also limit the number of shops in one request, but you can leave that out here',
          lang: "go",
          fold: `${top(
            "context",
            "errors",
            "fmt",
            "net/http",
            "net/http/httptest",
            "strings",
            "sync",
            "time"
          )}\n\n${FETCH}\n\n${ASK}\n\n${ALL}`,
          before: `${top(
            "context",
            "errors",
            "fmt",
            "net/http",
            "net/http/httptest",
            "strings",
            "sync",
            "time"
          )}\n\n${FETCH}\n\n${ASK}\n\n${ALL}`,
          after: `
func try(ctx context.Context, query string) {
	start := time.Now()
	rec := httptest.NewRecorder()
	cheapest(rec, httptest.NewRequestWithContext(ctx, "GET", "/cheapest?"+query, nil))
	fmt.Println(rec.Code, strings.TrimSpace(rec.Body.String()), time.Since(start).Round(100*time.Millisecond))
}

func main() {
	ctx := context.Background()
	try(ctx, "shop=north&shop=south&shop=harbor")
	try(ctx, "shop=castle")
	gone, cancel := context.WithTimeout(ctx, time.Second/2)
	defer cancel()
	try(gone, "shop=south")
}`,
          solution: `
func cheapest(w http.ResponseWriter, r *http.Request) {
	best, lowest := "", 0
	for shop, price := range askAll(r.Context(), r.URL.Query()["shop"]) {
		if best == "" || price < lowest {
			best, lowest = shop, price
		}
	}
	if best == "" {
		http.Error(w, "no prices", http.StatusBadGateway)
		return
	}
	fmt.Fprintf(w, "%s %d", best, lowest)
}`,
          expected: "200 south 25 2s\n502 no prices 0s\n502 no prices 500ms",
          cases: [
            {
              when: "one shop never answers, or the list is empty",
              after: `
func try(ctx context.Context, query string) {
	start := time.Now()
	rec := httptest.NewRecorder()
	cheapest(rec, httptest.NewRequestWithContext(ctx, "GET", "/cheapest?"+query, nil))
	fmt.Println(rec.Code, strings.TrimSpace(rec.Body.String()), time.Since(start).Round(100*time.Millisecond))
}

func main() {
	try(context.Background(), "shop=island&shop=harbor&shop=north")
	try(context.Background(), "")
}`,
              expected: "200 harbor 28 3s\n502 no prices 0s",
            },
          ],
          hints: [
            "The handler does three things: it gets the prices, finds the lowest one, and writes the answer",
            "Which context ends when the visitor leaves? The request has it. And if you start without a cheapest shop, you can see at the end if there was any price",
            'Loop over askAll(r.Context(), r.URL.Query()["shop"]), and keep the name and price of the cheapest shop. When there\'s no name, call http.Error(w, "no prices", http.StatusBadGateway) and return. Otherwise, call fmt.Fprintf(w, "%s %d", best, lowest)',
          ],
        },
        {
          kind: "essay",
          title: "A server that runs out of memory",
          question:
            "Another team wrote this function for the same job. It gives the right prices, but after about a week their server runs out of memory. It's always after days when the shops were slow. Explain what goes wrong, and how you'd fix it.",
          code: {
            lang: "go",
            src: `func price(shop string) (int, error) {
	ch := make(chan int)
	go func() {
		ch <- slowFetch(shop)
	}()
	select {
	case p := <-ch:
		return p, nil
	case <-time.After(3 * time.Second):
		return 0, errors.New("too slow")
	}
}`,
          },
          points: [
            "After 3 seconds nobody receives from ch anymore, so the goroutine waits with its answer forever. Every slow shop leaves one behind, with its memory",
            "Give the channel room for one answer, so the goroutine can put it down and end",
            "Pass a context to the fetch, so the work itself stops instead of going on for nobody",
          ],
          sample:
            "When a shop needs more than 3 seconds, price returns, and after that nobody receives from ch anymore. The goroutine still finishes its fetch, and then it waits forever to send the answer. So every slow shop leaves one goroutine behind, with its memory, and in a week that's a lot of them. With make(chan int, 1) the goroutine can put its answer in the buffer and end. It's even better to give slowFetch a ctx with a timeout. Then the request itself stops, and we don't need the extra goroutine.",
        },
      ],
    },
  ],
})
