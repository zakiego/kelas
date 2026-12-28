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
  goal: "write Go that does many things at once, stops when it should, and proves it with tests",
  needs: "Go Intermediate",
  lessons: [
    {
      slug: "generics",
      title: "One function, any type",
      summary: "Hand over a function, and write one for any type",
      blocks: [
        {
          kind: "read",
          title: "The question comes along",
          body: "A function is a value too. You can store it, hand it over or give it back. Its type is what its `func` line says: `func(int) bool` takes a number and answers yes or no. You can write one on the spot, without a name. It uses the variables around it, the real ones and not a copy.",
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

	limit = 15                                // big sees this too
	fmt.Println(count([]int{5, 20, 13}, big)) // 1
}`,
          },
        },
        {
          kind: "write",
          title: "Shortest song first",
          prompt:
            "Sort `songs`, the shortest one first. `slices.SortFunc(list, compare)` does it with a function of yours. That one gets two songs. It gives back a number below 0 when the first one goes first, above 0 when the second one does, and 0 when they're equal",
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
            "SortFunc knows how to sort. It only doesn't know which of two songs goes first, so that's your part",
            "It's a function without a name: func(a, b Song) int. Which subtraction is below 0 when a is the shorter one?",
            "slices.SortFunc(songs, func(a, b Song) int { }), and between the braces return a.Seconds - b.Seconds",
          ],
        },
        {
          kind: "read",
          title: "A blank for the type",
          body: "You have `first` for ages, and now you need it for names. The code is the same, only the type isn't. So leave a blank: `[T any]` says there's a type T, and you use it like any other. Go fills it in from what you pass. In the place of `any` goes what T has to be able to do, like `cmp.Ordered` for `<`.",
          code: {
            lang: "go",
            src: `func first[T any](list []T) (T, bool) {
	if len(list) == 0 {
		var zero T // the zero of whatever T is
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
          title: "Keep what fits",
          prompt:
            "Write `keep`. It gets a list of any type and a function that says yes or no to one value. It gives back a new list with the ones that got a yes, and leaves the first list alone",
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
              when: "it's a type of your own, or nothing fits",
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
            "It's the loop from adults, with two things left open: the type, and the question",
            "The blank goes between the name and the ( ). A function that takes a T and says yes or no has the type func(T) bool",
            "func keep[T any](list []T, fits func(T) bool) []T, and in the loop: if fits(v), append it",
          ],
        },
        {
          kind: "quiz",
          title: "Which one is bigger",
          question: "This doesn't build. Why?",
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
            "It has to say int somewhere, because > is for numbers",
            "any promises nothing, and not every type knows >",
          ],
          answer: 2,
          why: "T could be a struct, and those have no bigger or smaller. With [T cmp.Ordered] only types that know < and > fit, so also text. Go checks that before the program runs",
        },
        {
          kind: "sort",
          title: "A blank, an interface or neither",
          question: "What fits best?",
          groups: ["Generic", "Interface", "Neither"],
          items: [
            {
              text: "Turn a list around, whatever is in it",
              group: 0,
              why: "The code never looks at the values, and what comes out has the same type as what went in",
            },
            {
              text: "Send a message by mail, text or letter, and each one works in its own way",
              group: 1,
              why: "Every kind has code of its own, and the caller only knows that it can send",
            },
            {
              text: "Work out the tax on an invoice",
              group: 2,
              why: "There's one kind of thing here, so a normal function says it best",
            },
            {
              text: "A stack that can hold numbers in one program and boats in another",
              group: 0,
              why: "What you take out has to be the type you put in, and the rest of the code is the same",
            },
            {
              text: "Save something to a file today and to a database tomorrow",
              group: 1,
              why: "Two things that do the same job, with nothing the same inside",
            },
          ],
          hint: "Is the code the same for every type, or does every type do the job in its own way?",
        },
      ],
    },
    {
      slug: "nil",
      title: "A nil that isn't nil",
      summary: "Tell apart the empty things that look the same",
      blocks: [
        {
          kind: "read",
          title: "An envelope with a name on it",
          body: "`nil` isn't one thing. A nil slice is ready for `append`. A nil map can be read, but not written to. A nil pointer leads nowhere. And an interface is an envelope with a type and a value in it. It's only `nil` when both are missing. Put a nil pointer in, and there's a type on the envelope, so it isn't nil anymore.",
          code: {
            lang: "go",
            src: `type TooLongError struct{ Most int }

func (e *TooLongError) Error() string { return "too long" }

func main() {
	var p *TooLongError   // leads nowhere
	fmt.Println(p == nil) // true

	var err error = p       // in the envelope it goes
	fmt.Println(err == nil) // false
}`,
          },
        },
        {
          kind: "quiz",
          title: "All is well, or is it",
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
          options: ["refused", "fine", "It stops with a panic"],
          answer: 0,
          why: "check always gives back an envelope with *TooLongError on it, also when the pointer in it is nil. So err != nil is true, for every title there is",
        },
        {
          kind: "write",
          title: "Repair the check",
          prompt:
            "Write `check` so it gives back a real `nil` when the title is fine, and a `*TooLongError` when it has more than 10 letters. `TooLongError` remembers how many there may be",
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
              when: "it has exactly 10 letters, one of them an é",
              after: `
func main() {
	fmt.Println(check("Le café 12") == nil, check("Les cafés 1") == nil)
}`,
              expected: "true false",
            },
          ],
          hints: [
            "Where does the envelope get its name? At the moment a pointer is handed back as an error",
            "So don't carry a pointer around. Give back the error where you find it, and write the word nil where all is well",
            "If len([]rune(title)) > 10, return &TooLongError{Most: 10}. After the if, return nil",
          ],
        },
        {
          kind: "sort",
          title: "What can you do with this nil",
          question: "Each of these is nil. What happens?",
          groups: ["Works fine", "Panics"],
          items: [
            {
              text: "Take the len of a nil slice",
              group: 0,
              why: "A frame that shows nothing has a length of 0",
            },
            {
              text: "Put a first name in a nil map",
              group: 1,
              why: "There's nowhere to write, because nobody made it yet",
            },
            {
              text: "Look up a name in a nil map",
              group: 0,
              why: "Nothing is in there, so you get the zero, like for any key that's missing",
            },
            {
              text: "Read the name of a nil *Boat",
              group: 1,
              why: "The rope is tied to nothing, so there's no boat with a name",
            },
            {
              text: "Walk over a nil slice with range",
              group: 0,
              why: "There are no slots, so the loop does zero rounds",
            },
            {
              text: "Append to a nil slice",
              group: 0,
              why: "There's no room, and then a new row gets built anyway",
            },
          ],
          hint: "Does it need something that's really there, or is empty good enough?",
        },
      ],
    },
    {
      slug: "goroutines",
      title: "More hands",
      summary: "Do things at the same time, and wait for all of them",
      blocks: [
        {
          kind: "read",
          title: "Put go in front",
          body: "One helper packs one box after another. Write `go` in front of a call, and a new helper does it while you walk on. That's a goroutine. It isn't a thread: Go spreads thousands of them over a few. When `main` ends, everybody goes home, done or not. So start them with the `Go` of a `sync.WaitGroup`, and `Wait` stays until the last is done.",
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
          title: "Who's still here",
          question: "What do you see, most of the time?",
          code: {
            lang: "go",
            src: `func main() {
	go fmt.Println("packed")
	fmt.Println("closing")
}`,
          },
          options: ["packed, then closing", "closing", "closing, then packed"],
          answer: 1,
          why: "main doesn't wait for anyone. It prints its line and ends, and the helper hardly had time to start. Now and then it makes it, and that's worse, because then you think it works",
        },
        {
          kind: "write",
          title: "All photos at once",
          prompt:
            "Fill `small` with what `shrink` makes of each of the `photos`, in the same order. All photos have to be done at the same time, so it takes one second and not three",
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
            say: "The photos are right, but only because goroutines take turns in this browser. Let each one write in its own slot, and wait for all of them with wg.Wait()",
          },
          hints: [
            "Every photo gets a helper of its own, and you wait for the last one",
            "wg.Go wants a function. In it, the helper writes in a slot that nobody else touches. And where does wg.Wait go, in the loop or after it?",
            "var wg sync.WaitGroup. For i, p := range photos: wg.Go(func() { small[i] = shrink(p) }). After the loop, wg.Wait()",
          ],
        },
        {
          kind: "quiz",
          title: "In which order",
          question:
            "Three goroutines each print their own name, and main waits for all of them. In which order do the names come?",
          options: [
            "In the order you started them",
            "The last one you started goes first",
            "Go doesn't promise any order",
          ],
          answer: 2,
          why: "Who gets a turn when is up to Go and the computer. If the order matters, let each one put its answer in its own slot, and print the slots afterwards, in a normal loop",
        },
      ],
    },
    {
      slug: "races",
      title: "Two at one blackboard",
      summary: "Find a data race, and lock it out",
      blocks: [
        {
          kind: "read",
          title: "Read, add, write",
          body: "Two clerks count visitors on one blackboard. Both read 7. Both add one. Both write 8, and one visitor is gone. That's a data race: two goroutines use the same variable, at least one changes it, and nothing says who goes first. In this browser goroutines take turns, so it often stays hidden. A normal computer printed this for 1,000 visitors, three times.",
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
          title: "One piece of chalk",
          body: "Give them one piece of chalk, and only who holds it may use the board. That's a `sync.Mutex`: `Lock` takes the chalk and `Unlock` puts it back. With `defer` it goes back however the function ends. To find a race, use `go run -race` or `go test -race`. It tells you the line, but only for code that really ran.",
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

// Without the lock, go run -race says, in short:
// WARNING: DATA RACE
//   goroutine 10, main.go:13
//   goroutine 7, main.go:13`,
          },
        },
        {
          kind: "write",
          title: "The till that loses money",
          prompt:
            "Customers pay at the same time, and money gets lost. Write the method `Pay`, so nothing gets lost. The till has a lock, `mu`. It adds the amount to `sum`, and calls `beep()` between reading `sum` and writing it, because the till does that too",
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
              when: "everyone pays twice",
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
              when: "the beep looks if someone holds the lock",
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
            say: "Nothing gets lost here, but you look at sum before you have the lock. On a server someone else can be changing it right then, and that's a race too. Take the lock first",
          },
          hints: [
            "From reading until writing, nobody else may be at the till. So it's one lock around both",
            "The chalk is there already: t.mu. Take it before you read. Which word puts it back at the end, however the function ends?",
            "t.mu.Lock(), defer t.mu.Unlock(), then sum := t.sum, beep(), and t.sum = sum + amount",
          ],
        },
        {
          kind: "sort",
          title: "Is it a race",
          question:
            "Many goroutines do this at the same time. Is there a race?",
          groups: ["A race", "Fine"],
          items: [
            {
              text: "They all read the same price list, and nobody changes it",
              group: 1,
              why: "Reading together hurts nobody. It takes at least one who writes",
            },
            {
              text: "Each one puts a different name in the same map",
              group: 0,
              why: "The names differ, but the map itself moves things around when something comes in",
            },
            {
              text: "Each one writes in a slot of its own in a slice",
              group: 1,
              why: "Different slots are different variables, as long as nobody appends",
            },
            {
              text: "One writes with the lock, and the others read without it",
              group: 0,
              why: "A lock only helps when everybody uses it, also those who only look",
            },
            {
              text: "They append their results to the same slice",
              group: 0,
              why: "append reads and changes the length, and that's one number they all share",
            },
          ],
          hint: "Do two of them touch the same variable, does one of them change it, and does nothing keep them apart?",
        },
        {
          kind: "essay",
          title: "It's always right on my laptop",
          question:
            "A teammate's counter goes up from many goroutines, without a lock. `It's right every time I run it`, they say, `so there's no race`. What do you answer, and how do you show it?",
          points: [
            "A race doesn't have to go wrong every time. It depends on who gets a turn when, so it can work here and lose counts on a busy server",
            "Run it with -race, which reports two goroutines that use the same variable without anything between them, even when the result was right",
          ],
          sample:
            "That it comes out right only means that two goroutines didn't get in each other's way this time. On a server with more cores and more visitors they will, and then a few counts are gone and nobody sees an error. Let's run it with go test -race. That watches which goroutine reads and writes what, and it tells us the line, even when the number at the end is right. Then we put a mutex around it.",
        },
      ],
    },
    {
      slug: "channels",
      title: "From hand to hand",
      summary: "Pass values from one goroutine to another",
      blocks: [
        {
          kind: "read",
          title: "Both have to be there",
          body: "A crate goes over the gap between ship and quay. Someone holds it out, and someone takes it. If one of them isn't there yet, the other waits. That's a channel: `ch <- crate` holds it out, and `<-ch` takes one. So a channel passes a value, and it also makes two goroutines meet. That's why you often don't need a lock.",
          figure: "gap",
          code: {
            lang: "go",
            src: `func main() {
	ch := make(chan string)
	go func() {
		time.Sleep(2 * time.Second)
		ch <- "rice" // held out until someone takes it
	}() // the ( ) calls it
	fmt.Println("waiting")
	crate := <-ch             // stands here for 2 seconds
	fmt.Println("got", crate) // got rice
}`,
          },
        },
        {
          kind: "quiz",
          title: "Alone on the quay",
          question: "What happens?",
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
            "It prints 0, because nobody took it",
            "Go stops it: all goroutines are asleep - deadlock!",
          ],
          answer: 2,
          why: "main holds out the 7 and waits for someone to take it. The one who would take it is main itself, one line further. Go sees that nobody can ever go on. It only notices when all goroutines are stuck. In a server that's busy, one that's stuck just stays there",
        },
        {
          kind: "write",
          title: "Two halves",
          prompt:
            "Let a goroutine add up the first half of `nums` while `main` adds up the second. `sum` is there already. Print both sums added together",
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
              when: "there's an odd number of them",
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
              when: "adding up half of them takes a second",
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
            say: "The sum is right. Now let a goroutine do the first half, and hand its sum over with a channel. Sleeping or looking again and again is no way to wait: on a server, two goroutines in one variable are a race",
          },
          hints: [
            "The goroutine has to get its answer to main somehow",
            "Make a channel for one number. The goroutine sends its sum in, and main takes it out when its own half is done",
            "ch := make(chan int), then go func() { ch <- sum(nums[:half]) }(). Then second := sum(nums[half:]), and at the end print <-ch + second",
          ],
        },
        {
          kind: "write",
          title: "Ask every shop",
          prompt:
            "Ask all `shops` for their price at the same time with `ask`, and print the lowest one. All together may take as long as the slowest shop, so 6 seconds",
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
              when: "there's one shop",
              before: `${top("fmt", "time")}\n\n${SHOPS}

func main() {
	shops := []string{"harbor"}
	start := time.Now()`,
              expected: "28\n6s",
            },
          ],
          needs: {
            match: /<-|^(?=[\s\S]*(?:\.Lock\(\)|make\(\[\]))[\s\S]*\.Wait\(\)/,
            say: "The price is right here, because goroutines take turns in this browser. On a server they change one variable at the same time, and that's a race. Send every price over a channel, and never guess how long they take",
          },
          hints: [
            "Start all of them first, and only then begin to take answers",
            "As many answers come as there are shops, in any order. You don't need to know who sent which",
            "In one loop: go func() { ch <- ask(shop) }(). In a second loop, just as long, take <-ch and remember the lowest",
          ],
        },
        {
          kind: "quiz",
          title: "The list I just sent",
          question:
            "A goroutine sends a slice over a channel, and then changes slot 0 of it. The other one reads slot 0 at that moment. Is that safe?",
          options: [
            "No, both look at the same row now",
            "Yes, a channel makes everything that goes through it safe",
            "Yes, the other one got a copy of all the values",
          ],
          answer: 0,
          why: "What went over is the frame, and both frames show the same row. So hand it over and then leave it alone: whoever sent something doesn't touch it anymore",
        },
      ],
    },
    {
      slug: "close",
      title: "Nothing more is coming",
      summary: "Close a channel, and share the work in it",
      blocks: [
        {
          kind: "read",
          title: "The last crate",
          body: "How does the quay know that the ship is empty? The ship calls it out: `close(ch)`. A `range` over a channel takes crates until that call, and then the loop ends. Only the side that sends may close, because sending after it is a panic. With several senders, wait for all of them first. And only close when the other side has to know.",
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
          title: "Count down",
          prompt:
            "Write `countdown`. It gives back a channel with the numbers from `n` down to 1, one after another, and then nothing more",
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
            say: "The numbers come out in order here, because goroutines take turns in this browser. With a goroutine for every number, nobody says who's first. Let one goroutine send them all",
          },
          hints: [
            "Whoever fills the channel can't be the same one who gives it back, or it waits forever",
            "Make the channel, start a goroutine that sends, and return the channel right away. How does the loop in main know it's over?",
            "In the goroutine: defer close(ch), then a loop that sends n while it's above 0. Outside it: return ch",
          ],
        },
        {
          kind: "quiz",
          title: "A shelf in between",
          question:
            "make(chan int, 2) has a shelf with 2 places. What does this print?",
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
            "put away, and then it's a deadlock",
            "Nothing, the first send waits already",
          ],
          answer: 1,
          why: "With a shelf you can put something down without anyone there, until it's full. For the 3 there's no place, so main waits for somebody to take one, and nobody is there",
        },
        {
          kind: "quiz",
          title: "Taking from a closed one",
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
            "5, and then it's a deadlock",
          ],
          answer: 0,
          why: "What's still in there comes out first. After that, a closed channel gives zeros right away, and the second result says it's a zero that nobody sent",
        },
        {
          kind: "read",
          title: "Three at the conveyor belt",
          body: "Goroutines are cheap, but what they use may not be. A thousand downloads at once, and the other side throws you out. So hire three helpers, and put the jobs on a belt. That's a channel with three goroutines that walk it with `range`: every job goes to just one of them. When the belt is closed and empty, they go home.",
          code: {
            lang: "go",
            src: `jobs := make(chan int)
var wg sync.WaitGroup
for range 3 { // three helpers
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
          title: "Two at a time",
          prompt:
            "Shrink all `photos`, but never more than two at the same time. Put each answer in its own slot of `small`. Six photos take three seconds then",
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
            say: "The answer is right here, because goroutines take turns in this browser. On a server, two helpers can read the same number at once and shrink the same photo. Hand the slots out over a channel, or lock the counter",
          },
          hints: [
            "What goes on the belt? A helper has to know which photo it is, and which slot to fill",
            "The number of the slot is enough for both. Start the helpers first, then put the numbers on the belt",
            "Two times wg.Go with for i := range slots { small[i] = shrink(photos[i]) }. Then send every i, close(slots), and wg.Wait()",
          ],
        },
        {
          kind: "essay",
          title: "Just add a buffer",
          question:
            "A program hangs now and then. A teammate changes `make(chan Job)` to `make(chan Job, 1000)`, and the problem seems gone. What do you think of that?",
          points: [
            "The buffer only puts off the moment. When more than 1,000 jobs pile up, or whoever receives is gone, it hangs again",
            "Find out why nobody takes the jobs: a worker that stopped, a channel that isn't closed, or work that comes in faster than it's done",
          ],
          sample:
            "It hides the problem. Somewhere a goroutine sends and nobody takes it anymore, maybe because the workers stopped after an error. With room for 1,000 jobs it takes longer before the sender gets stuck, so it'll happen on a busy day and not on our laptops. I'd find out who should receive and why it doesn't. A buffer is fine for a short rush, when we can say why that size is enough.",
        },
      ],
    },
    {
      slug: "select",
      title: "Whoever comes first",
      summary: "Wait for more than one thing at the same time",
      blocks: [
        {
          kind: "read",
          title: "One eye on each ship",
          body: "You expect two ships. Waiting for the first means missing the second. `select` waits for all its cases, and goes with the one that can go first. If two can, it picks one by chance. A clock is a channel too: `time.After` gives you one that sends something after a while. So a limit is just one more case.",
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
          title: "Two seconds and no more",
          prompt:
            "Print the answer that comes out of `ch`. When there's none after 2 seconds, print `too slow`",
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
              when: "the answer comes after 1 second",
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
              when: "the answer comes after 3 seconds",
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
            "You're waiting for two things: an answer, and the end of your patience",
            "time.After gives a channel. Each of the two gets a case of its own",
            'select with case weather := <-ch: that prints it, and case <-time.After(2 * time.Second): that prints "too slow"',
          ],
        },
        {
          kind: "quiz",
          title: "With a default",
          question: "Nobody has sent anything yet. What does select do here?",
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
          why: "A default means: when nothing can go right now, don't wait. In a loop without anything else to do that keeps the computer busy for nothing, so most selects don't have one",
        },
        {
          kind: "write",
          title: "The faster mirror",
          prompt:
            "Two mirrors have the same file. Write `fastest`, which asks both at the same time with `get` and gives back the first answer. The slower one must be able to finish too, and not hang forever",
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
              when: "the first one is faster",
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
            say: "It works here, but two goroutines that share a variable are a race. Let them hand over their answer with a channel",
          },
          hints: [
            "Both send, and you only take one. Where does the other one leave its answer?",
            "Give the channel a shelf that's big enough for everyone. Then nobody has to wait for a hand that never comes",
            "ch := make(chan string, 2). Start two goroutines that send get(a) and get(b) into it, and return <-ch",
          ],
        },
      ],
    },
    {
      slug: "context",
      title: "Stop, all of you",
      summary: "Cancel work that nobody waits for anymore",
      blocks: [
        {
          kind: "read",
          title: "The horn over the harbor",
          body: "A visitor closes the page. The server still asks three shops for a price nobody will read. A `context.Context` is the horn that tells everyone to stop. You pass it on, as the first value. `ctx.Done()` is a channel that closes when the horn sounds, and `ctx.Err()` says why. Nobody is stopped by force: whoever works has to listen.",
          figure: "horn",
          code: {
            lang: "go",
            src: `func fish(ctx context.Context) error {
	select {
	case <-time.After(time.Hour): // the work
		return nil
	case <-ctx.Done(): // the horn
		return ctx.Err()
	}
}

func main() {
	// With a number in n it's time.Duration(n) * time.Second.
	// Background never sounds. This one does after 2 seconds, or when you
	// call cancel. Always defer that, or its clock keeps running.
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	fmt.Println(fish(ctx)) // context deadline exceeded
}`,
          },
        },
        {
          kind: "write",
          title: "Listen for the horn",
          prompt:
            "Write `cook`. It takes `minutes` to cook something and gives back `nil`. When `ctx` is done earlier, it stops right away and gives back why",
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
              when: "someone calls it off",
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
              when: "someone counts who's still cooking",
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
            "Two things can end this: the food is ready, or the horn sounds",
            "Both are channels. And a number of minutes becomes time with time.Duration(minutes) * time.Minute",
            "A select with case <-time.After(...) that returns nil, and case <-ctx.Done() that returns ctx.Err()",
          ],
        },
        {
          kind: "write",
          title: "Not longer than a second",
          prompt:
            "`load` can take very long. Write `quick`, which gives it one second at most, and also stops earlier when its own `ctx` is done. It gives back what `load` gives back",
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
              when: "the visitor is gone already",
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
              when: "someone looks if the clock was given back",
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
            say: "It works, but its clock keeps running after the answer is there. Take cancel as the second result, and write defer cancel() behind it",
          },
          hints: [
            "load listens already. It only needs a horn that sounds after a second",
            "Make the new context from the one you got, not from Background. Then both of them can stop it",
            "ctx, cancel := context.WithTimeout(ctx, time.Second), then defer cancel(), and return load(ctx, page)",
          ],
        },
        {
          kind: "sort",
          title: "Does it stop",
          question:
            "The horn sounds. Which of these goroutines stop soon after?",
          groups: ["Stops", "Goes on"],
          items: [
            {
              text: "It has ctx, and works through a million rows without ever looking at it",
              group: 1,
              why: "Having the horn isn't the same as listening to it. It has to ask ctx.Err() now and then",
            },
            {
              text: "It waits in a select with a case for ctx.Done()",
              group: 0,
              why: "That channel closes at the horn, and then its case can go",
            },
            {
              text: "It sends its answer to a channel without a shelf, and nobody reads it anymore",
              group: 1,
              why: "It stands there with full hands until the program ends, and that's a leak",
            },
            {
              text: "It asks a website, with a request that was made with this ctx",
              group: 0,
              why: "net/http listens for you, and breaks off the request",
            },
            {
              text: "It got context.Background() from whoever started it",
              group: 1,
              why: "That one never ends. It isn't connected to the horn of this visitor",
            },
          ],
          hint: "Does it have this ctx, and is it looking at it?",
        },
      ],
    },
    {
      slug: "tests",
      title: "Let Go check it",
      summary: "Write tests that find the mistake",
      blocks: [
        {
          kind: "read",
          title: "A table of examples",
          body: "Tests are part of Go. Put them in a file that ends in `_test.go`, name them `TestSomething`, and `go test` runs them. There's no `expect`: you write an `if`, and `t.Errorf` says what you got and what you wanted. Many examples go in a table, each with a name for `t.Run`. Then a failure tells you which one.",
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
          title: "Five off",
          prompt:
            "A cup costs 3, and from 10 cups on you get 5 off. Write tests for `Total` that find a mistake in it, also right at the edge",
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
              say: "10 cups get nothing off yet",
              bad: true,
              files: [
                {
                  name: "price.go",
                  src: PRICE_OK.replace("cups >= 10", "cups > 10"),
                },
              ],
            },
            {
              say: "9 cups get 5 off already",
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
              say: "Nobody ever gets anything off",
              bad: true,
              files: [
                {
                  name: "price.go",
                  src: PRICE("\treturn cups * 3"),
                },
              ],
            },
            {
              say: "It's written another way",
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
            "Work out what a few numbers of cups should cost, by hand",
            "Mistakes sit at the edge. Which two numbers of cups are right next to it?",
            "In func TestTotal(t *testing.T), check 1 cup and the two right next to the edge. When got isn't what you worked out, call t.Errorf with both",
          ],
        },
        {
          kind: "quiz",
          title: "Error or Fatal",
          question:
            "t.Errorf and t.Fatalf both make a test fail. What's the difference?",
          options: [
            "Errorf only warns, and the test still passes",
            "Errorf goes on with the rest of the test, and Fatalf stops it there",
            "Fatalf stops all the other tests too",
          ],
          answer: 1,
          why: "Use Errorf when the next check still means something, so you see everything that's wrong at once. Use Fatalf when going on makes no sense, like after an error where you wanted a value. It only works in the test itself, not in a goroutine you start there",
        },
        {
          kind: "write",
          title: "Nobody pays",
          prompt:
            "`Split` says what each person pays, rounded up. With fewer than 1 person it gives an error, and otherwise none. Write tests that find a mistake in any of that",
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
              say: "10 split by 3 is 3, so the shop gets 1 too little",
              bad: true,
              files: [
                {
                  name: "bill.go",
                  src: SPLIT_OK.replace("(total + people - 1)", "total"),
                },
              ],
            },
            {
              say: "30 split by 3 is 11, so everyone pays too much",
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
              say: "With 0 people it says 0 and no error",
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
              say: "Someone who's alone can't pay",
              bad: true,
              files: [
                {
                  name: "bill.go",
                  src: SPLIT_OK.replace("people < 1", "people <= 1"),
                },
              ],
            },
            {
              say: "It's written another way",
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
            "There are three promises in that text. Each one needs an example that would break it",
            "Rounding up only shows when it doesn't come out even. And with nobody there, the error is what you check, not the number",
            "Check 30 by 3 (10), 10 by 3 (4) and 7 by 1 (7), each without an error. Then check that 0 people do give one: if err == nil, call t.Errorf",
          ],
        },
      ],
    },
    {
      slug: "handlers",
      title: "Answer the web",
      summary: "Write a small HTTP handler, and try it",
      blocks: [
        {
          kind: "read",
          title: "A request in, an answer out",
          body: "A web server needs nothing but Go's own library. A handler is a function that gets two things: `w`, to write the answer to, and `r`, what the visitor asked. A mux picks the handler by method and path, and `r.PathValue` gives what's in the `{ }`. `httptest` tries it without a network: it makes up a request and catches the answer.",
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
          title: "On the menu or not",
          prompt:
            "Write the handler `price`. The path ends in the name of an item. Answer with its price from `menu`. When it isn't there, use `http.Error` with `not on the menu` and `http.StatusNotFound`",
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
            "What's in the { } of the path tells you what to look up",
            "Water costs 0 and is on the menu. And after http.Error the function has to end, or it writes on",
            'p, ok := menu[r.PathValue("item")]. When !ok: http.Error(w, "not on the menu", http.StatusNotFound) and return. After it, fmt.Fprint(w, p)',
          ],
        },
        {
          kind: "quiz",
          title: "The code comes too late",
          question: "Which status does the visitor get?",
          code: {
            lang: "go",
            src: `func save(w http.ResponseWriter, r *http.Request) {
	fmt.Fprintln(w, "saved")
	w.WriteHeader(http.StatusCreated) // 201
}`,
          },
          options: [
            "201, it's in the code",
            "Both, first 200 and then 201",
            "200",
          ],
          answer: 2,
          why: "The status is the first thing in an answer. With the first bit of text it goes out as 200, and after that it can't change anymore. So first headers, then the status, then the text",
        },
        {
          kind: "read",
          title: "Everyone at the same time",
          body: "Requests come in at the same time, each in a goroutine of its own. So what they share needs a lock. `r.Context()` is the horn of this one visitor: it sounds when they leave, so pass it on to slow work. A type with a method `ServeHTTP` is a handler too, and it can keep things between two visits.",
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
          title: "Two visitors at once",
          prompt:
            "Write the method `ServeHTTP` for `Visits`, so it can be a handler itself. It counts one more, and answers `visitor` and the number. `look()` has to come between reading and writing `n`, and many requests come at once. The lock is there already, `mu`",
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
              when: "look() sees if someone holds the lock",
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
            say: "It works here, but you read n after giving the lock back. On a server somebody else may have changed it by then. Keep the number in a variable of your own",
          },
          hints: [
            "It's the till again, with a visitor instead of an amount",
            "Take the lock before you read n, and give it back after you wrote it. Keep the new number in a variable of your own, so you don't read v.n without the lock",
            'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request). Lock, n := v.n + 1, look(), v.n = n, Unlock, and fmt.Fprintf(w, "visitor %d", n)',
          ],
        },
      ],
    },
    {
      slug: "json",
      title: "Speak JSON",
      summary: "Send JSON, and check what comes in",
      blocks: [
        {
          kind: "read",
          title: "Out in JSON",
          body: "Apps talk to a server in JSON, and `encoding/json` turns a struct into it. It only sees names with a capital, because the others are private to your package. The tag behind a place says what it's called in JSON. Set the headers first: with the first bit of text they're on their way, and it's too late.",
          code: {
            lang: "go",
            src: `type Boat struct {
	Name string \`json:"name"\`
	Fuel int    \`json:"fuel"\`
	code int    // stays in here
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
          title: "What the app gets",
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
          why: "pages has a small letter, so the package json can't see it. It leaves it out without a word. Without a tag, Title keeps its own name",
        },
        {
          kind: "write",
          title: "An answer in JSON",
          prompt:
            "Write the handler `list`. It answers with all `books` as JSON. Set the header `Content-Type` to `application/json` first",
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
            "It's the reading step with a list instead of one boat. The order matters",
            "The headers are behind w.Header(), which is a kind of map with a Set. They have to be there before the first text goes out",
            'w.Header().Set("Content-Type", "application/json"), and then json.NewEncoder(w).Encode(books). When that gives an error, log it',
          ],
        },
        {
          kind: "read",
          title: "And back in",
          body: "What a visitor sends is in `r.Body`. `Decode(&ask)` puts it in your struct, with a `&` because it has to change yours. You get an error when it doesn't start with JSON, or when a text stands where a number should be. But a place that's missing just stays zero, so look at that yourself. For a bad question, the answer is a 400.",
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
          title: "A new book",
          prompt:
            "Write the handler `add`. It reads a `Book` from the body, puts it in `books`, and answers with the status `http.StatusCreated`. When it isn't JSON, or the title is empty, it answers with `http.StatusBadRequest` and adds nothing. `mu` guards `books`",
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
              when: "the pages are a text",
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
            say: "It works, but two visitors can add a book at the same moment, and then one gets lost. Take the lock before you touch books, and give it back after that",
          },
          hints: [
            "Three ways to end: it isn't JSON, there's no title, or all is well. After the first two the function has to stop",
            "Decode into a var b Book, with &b. Only then can you look at b.Title. Where does the lock go, around everything or only around books?",
            "After both checks: mu.Lock(), books = append(books, b), mu.Unlock(), and w.WriteHeader(http.StatusCreated)",
          ],
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The price watcher",
      summary: "Ask every shop at once, and never wait too long",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Before the ferry leaves",
          body: "Travelers want to know which shop is cheapest before the ferry leaves. So your program asks all shops at the same time. Some are slow, one never answers, and one closed last year. The answer still has to be there in a few seconds, with what's known by then. Then it goes on the web, for everyone in the waiting room.",
        },
        {
          kind: "write",
          title: "One shop, three seconds",
          prompt:
            "Write `ask`. It gets a `ctx` and the name of a shop, and gives back the price from `fetch`. It waits 3 seconds at most, or shorter when `ctx` is done. An error gets the name of the shop and a colon in front, and `errors.Is` still has to find the first one",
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
              when: "the traveler walks away",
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
              when: "someone looks if the clock was given back",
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
            say: "It works, but its clock keeps running after the answer is there. Take cancel as the second result, and write defer cancel() behind it",
          },
          hints: [
            "fetch listens to a context already. It needs one that ends after 3 seconds",
            "Make it from the ctx you got, and don't forget to let go of it. Which sign in fmt.Errorf keeps the first error inside?",
            'ctx, cancel := context.WithTimeout(ctx, 3*time.Second), defer cancel(), and price, err := fetch(ctx, shop). When err != nil, return 0, fmt.Errorf("%s: %w", shop, err)',
          ],
        },
        {
          kind: "write",
          title: "All of them at once",
          prompt:
            "Write `askAll`. It asks all shops at the same time with `ask`, and gives back a map from the shop to its price. A shop that gives an error is left out",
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
              when: "the travelers are gone already",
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
            say: "The answer is right here, because goroutines take turns in this browser. On a server, many that write in one map without the same lock can stop the program with: concurrent map writes. Share one lock, or send the prices over a channel",
          },
          hints: [
            "Every shop gets a goroutine, and you wait for all of them. What do they share?",
            "Two goroutines in one map is a race, also with different names. Lock it, or let each one send its answer over a channel",
            "For each shop: wg.Go(func() { ... }) with price, err := ask(ctx, shop). When err != nil, return. Then mu.Lock(), defer mu.Unlock(), prices[shop] = price. After the loop wg.Wait()",
          ],
        },
        {
          kind: "write",
          title: "On the web",
          prompt:
            "Write the handler `cheapest`. The shops are in the query: `r.URL.Query()[\"shop\"]` is a list. Answer with the name of the cheapest shop and its price, like `south 25`. When there's no price at all, answer `no prices` with `http.StatusBadGateway`. When the visitor leaves, the asking has to stop. A real one also limits how many shops one request may name, but that's left out here",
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
              when: "one shop never answers, or nobody is asked",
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
            "Three parts: get the prices, find the lowest, and write the answer",
            "The request brings its own horn: r.Context(). And start without a best shop, so an empty map is easy to tell",
            'Walk askAll(r.Context(), r.URL.Query()["shop"]) and remember the lowest. Nothing found: http.Error(w, "no prices", http.StatusBadGateway) and return. Otherwise fmt.Fprintf(w, "%s %d", best, lowest)',
          ],
        },
        {
          kind: "essay",
          title: "The server that fills up",
          question:
            "Another team wrote this for the same job. It works, but after a week their server is out of memory, always after days when shops were slow. What goes wrong, and how would you repair it?",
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
            "When a shop takes longer than 3 seconds, price returns, and nobody will ever take from ch. The goroutine finishes its fetch, holds out the answer and waits forever. That's one leaked goroutine for every slow shop, and in a week that fills the memory. With make(chan int, 1) it can put its answer down and go home. Better still is to give slowFetch a ctx with a timeout, so the request itself is broken off and we don't need the extra goroutine.",
        },
      ],
    },
  ],
})
