import { defineLevel } from "../types"

// Every output comes from running the code in real Go, so run it again when you change
// a number.

// The first lines of a program, which are folded away.
const top = (...imports: string[]) =>
  imports.length === 1
    ? `package main\n\nimport "${imports[0]}"`
    : `package main\n\nimport (\n${imports.map((path) => `\t"${path}"`).join("\n")}\n)`
const FMT = top("fmt")
const SLICES = top("fmt", "slices")

const BOAT = `type Boat struct {
	Name string
	Fuel int
}`

const SONG = `type Song struct {
	Title   string
	Artist  string
	Seconds int
}`

const PRICED = `type Priced interface {
	Price() int
}

type Tea struct{ Cups int }

func (t Tea) Price() int { return t.Cups * 3 }

func total(items []Priced) int {
	sum := 0
	for _, item := range items {
		sum += item.Price()
	}
	return sum
}`

// What the learner wrote in the steps of the checkpoint.
const BANK = `type Bank struct {
	balances map[string]int
}

func (b *Bank) Deposit(name string, amount int) {
	if b.balances == nil {
		b.balances = make(map[string]int)
	}
	b.balances[name] += amount
}`
const TRANSFER = `var (
	ErrNoAccount = errors.New("no such account")
	ErrNoMoney   = errors.New("not enough money")
)

func (b *Bank) Transfer(from, to string, amount int) error {
	for _, name := range []string{from, to} {
		if _, ok := b.balances[name]; !ok {
			return fmt.Errorf("%s: %w", name, ErrNoAccount)
		}
	}
	if b.balances[from] < amount {
		return fmt.Errorf("%s: %w", from, ErrNoMoney)
	}
	b.balances[from] -= amount
	b.balances[to] += amount
	return nil
}`
const ERRS = `var (
	ErrNoAccount = errors.New("no such account")
	ErrNoMoney   = errors.New("not enough money")
)`
const TWO = `	b := &Bank{}
	b.Deposit("ana", 50)
	b.Deposit("budi", 10)`

export const goIntermediate = defineLevel({
  id: "intermediate",
  goal: "model real data in Go, and say clearly what went wrong when it doesn't fit",
  needs: "Go Basic",
  lessons: [
    {
      slug: "slices",
      title: "A window on a row",
      summary: "See when two slices share the same values",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Two frames, one row",
          body: "Picture crates in a row on the quay. A slice doesn't hold the crates. It's a frame you look through: where it starts, and how many it shows. `crates[1:3]` puts a second frame in front of the same row. So paint a crate you see in one, and the other shows the new color. `slices.Clone` gives you crates of your own.",
          figure: "frames",
          code: {
            lang: "go",
            src: `crates := []string{"red", "blue", "green", "gray"}
two := crates[1:3]         // from slot 1, up to slot 3, without it
fmt.Println(two, len(two)) // [blue green] 2

two[0] = "gold"
fmt.Println(crates) // [red gold green gray]

mine := slices.Clone(crates)
mine[0] = "pink"
fmt.Println(crates[0])              // red
fmt.Println(crates[:2], crates[2:]) // [red gold] [green gray]`,
          },
        },
        {
          kind: "write",
          title: "First two, then the rest",
          prompt:
            "Two people can go in. Make `now` with the first two of `queue`, and `later` with everyone behind them",
          lang: "go",
          fold: FMT,
          before: `${FMT}

func main() {
	queue := []string{"Ana", "Budi", "Citra", "Dodi"}`,
          after: "\tfmt.Println(now, later)\n}",
          solution: "\tnow := queue[:2]\n\tlater := queue[2:]",
          expected: "[Ana Budi] [Citra Dodi]",
          cases: [
            {
              when: "there are only two people",
              before: `${FMT}

func main() {
	queue := []string{"Eka", "Fajar"}`,
              expected: "[Eka Fajar] []",
            },
          ],
          hints: [
            "You don't need a loop. Both are a frame on the same row",
            "One starts at the beginning and ends before slot 2. Where does the other one start?",
            "Leave out the number on the side where it goes all the way: queue[:2] and queue[2:]",
          ],
        },
        {
          kind: "quiz",
          title: "A discount inside a function",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `func free(prices []int) {
	prices[0] = 0
}

func main() {
	prices := []int{5, 8}
	free(prices)
	fmt.Println(prices)
}`,
          },
          options: [
            "[5 8], because functions get a copy",
            "[0 8]",
            "It doesn't build, because free gives nothing back",
          ],
          answer: 1,
          why: "The function did get a copy, but only of the frame. Both frames look at the same row, so its first value is 0 for everyone",
        },
        {
          kind: "write",
          title: "The cheapest ones",
          prompt:
            "Write `cheapest`. It gives back the `n` lowest prices, the lowest first. `slices.Sort(list)` puts a list in order, right where it is, and the list of whoever calls `cheapest` has to stay as it was",
          lang: "go",
          fold: SLICES,
          before: SLICES,
          after: `
func main() {
	prices := []int{30, 10, 20}
	fmt.Println(cheapest(prices, 2))
	fmt.Println(prices)
}`,
          solution: `
func cheapest(prices []int, n int) []int {
	own := slices.Clone(prices)
	slices.Sort(own)
	return own[:n]
}`,
          expected: "[10 20]\n[30 10 20]",
          cases: [
            {
              when: "someone wants just one",
              after: `
func main() {
	prices := []int{7, 9, 3, 5}
	fmt.Println(cheapest(prices, 1))
	fmt.Println(prices)
}`,
              expected: "[3]\n[7 9 3 5]",
            },
          ],
          hints: [
            "Sorting through your frame also sorts what the caller sees",
            "So get a row of your own first. Which function does that? After sorting, you only need the first n",
            "own := slices.Clone(prices), then slices.Sort(own), then return own[:n]",
          ],
        },
        {
          kind: "quiz",
          title: "Twice as much",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `prices := []int{5, 8}
for _, p := range prices {
	p = p * 2
}
fmt.Println(prices)`,
          },
          options: ["[10 16]", "[5 16]", "[5 8]"],
          answer: 2,
          why: "Every round, p is a copy of one value, and only the copy is doubled. To change the row itself, go through its slots: for i := range prices { prices[i] *= 2 }",
        },
      ],
    },
    {
      slug: "append",
      title: "When the quay is full",
      summary: "Know what append gives back, and keep it",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Room behind it, or not",
          body: "`append` adds at the end and gives you a new frame. Is there room behind your crates? Then the new one is put right there. Is the quay full? Then Go builds a longer one and copies everything over. Your old frame still looks at the old quay. `cap(list)` says how much fits before that. Always keep what comes back.",
          figure: "new-quay",
          code: {
            lang: "go",
            src: `list := []int{1, 2, 3}  // full
more := append(list, 4) // so this one is on a new quay
more[0] = 99
fmt.Println(list, more) // [1 2 3] [99 2 3 4]

var empty []int // no crates and no quay yet, and that's fine
empty = append(empty, 7, 8)
fmt.Println(empty, len(empty)) // [7 8] 2`,
          },
        },
        {
          kind: "write",
          title: "Only the grown-ups",
          prompt:
            "Write `adults`. It gets a list of ages and gives back a new list with the ones that are 18 or more, in the same order. The list of whoever calls it stays as it was",
          lang: "go",
          fold: FMT,
          before: FMT,
          after: `
func main() {
	ages := []int{12, 30, 18, 4}
	fmt.Println(adults(ages))
	fmt.Println(ages)
}`,
          solution: `
func adults(ages []int) []int {
	var out []int
	for _, age := range ages {
		if age >= 18 {
			out = append(out, age)
		}
	}
	return out
}`,
          expected: "[30 18]\n[12 30 18 4]",
          cases: [
            {
              when: "it's a children's party",
              after: `
func main() {
	fmt.Println(adults([]int{6, 7, 6}), len(adults(nil)))
}`,
              expected: "[] 0",
            },
          ],
          hints: [
            "Start with nothing, and add the ones that may come in",
            "var out []int is a good start. And append doesn't change out by itself, so where does its answer go?",
            "Walk ages with range. If age >= 18, out = append(out, age). Return out after the loop",
          ],
        },
        {
          kind: "quiz",
          title: "Who changed my row",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `row := []int{1, 2, 3, 4}
first := row[:2]
first = append(first, 99)
fmt.Println(row)`,
          },
          options: ["[1 2 99 4]", "[1 2 3 4]", "[1 2 3 4 99]"],
          answer: 0,
          why: "first shows 2 of the 4, so behind it there's still room. That room is slot 2 of row, and append writes right over it",
        },
        {
          kind: "write",
          title: "Add without a trace",
          prompt: "Put `extra` at the end of `first`, and leave `row` as it is",
          lang: "go",
          fold: SLICES,
          before: `${SLICES}

func main() {
	row := []int{1, 2, 3, 4}
	first := row[:2]
	extra := 99`,
          after: "\tfmt.Println(first, row)\n}",
          solution: "\tfirst = append(slices.Clone(first), extra)",
          expected: "[1 2 99] [1 2 3 4]",
          cases: [
            {
              when: "first is just one of them",
              before: `${SLICES}

func main() {
	row := []int{7, 8, 9}
	first := row[:1]
	extra := 5`,
              expected: "[7 5] [7 8 9]",
            },
          ],
          hints: [
            "The room behind first belongs to row. So first has to move out before anything is added",
            "The lesson before this one has a function that gives a slice values of its own",
            "Clone first, append extra to that, and store it in first again, all in one line",
          ],
        },
        {
          kind: "write",
          title: "One name off the list",
          prompt:
            "Write `without`. It gives back the list without slot `at`, and the list of whoever calls it stays as it was. `append(a, b...)` adds everything that's in `b`",
          lang: "go",
          fold: SLICES,
          before: SLICES,
          after: `
func main() {
	guests := []string{"Ana", "Budi", "Citra"}
	fmt.Println(without(guests, 1))
	fmt.Println(guests)
}`,
          solution: `
func without(list []string, at int) []string {
	out := slices.Clone(list[:at])
	return append(out, list[at+1:]...)
}`,
          expected: "[Ana Citra]\n[Ana Budi Citra]",
          cases: [
            {
              when: "it's the first or the last one",
              after: `
func main() {
	guests := []string{"Ana", "Budi", "Citra"}
	fmt.Println(without(guests, 0), without(guests, 2))
	fmt.Println(guests)
}`,
              expected: "[Budi Citra] [Ana Budi]\n[Ana Budi Citra]",
            },
            {
              when: "two people have the same name",
              after: `
func main() {
	fmt.Println(without([]string{"Ana", "Budi", "Ana"}, 0))
}`,
              expected: "[Budi Ana]",
            },
          ],
          hints: [
            "What's left is everything in front of the slot, and everything behind it",
            "list[:at] and list[at+1:] are those two. But append to the first one, and you write over the caller's list",
            "Clone list[:at], and return append(that, list[at+1:]...) with the three dots at the end",
          ],
        },
      ],
    },
    {
      slug: "maps",
      title: "Look it up by name",
      summary: "Count and find things with a map",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A zero is not a no",
          body: "A map finds a value by its key. Ask for a key that isn't there, and you get the zero of that type, not an error. So take two results: the second one says if the key was there. A map has no order: walk it twice, and it can be another one. And `b := a` gives the same map a second name.",
          code: {
            lang: "go",
            src: `stock := map[string]int{"tea": 4, "milk": 0}
stock["sugar"] = 9
fmt.Println(stock["cocoa"]) // 0, but nobody sells cocoa here

left, ok := stock["milk"]
fmt.Println(left, ok) // 0 true
delete(stock, "milk")
fmt.Println(len(stock)) // 2

counts := make(map[string]int) // an empty one
counts["a"]++                  // from 0 to 1
var none map[string]int        // not made yet, so only good for reading
fmt.Println(none["a"])         // 0`,
          },
        },
        {
          kind: "write",
          title: "Count the votes",
          prompt: "Make the map `counts`, with how many votes every drink got",
          lang: "go",
          fold: FMT,
          before: `${FMT}

func main() {
	votes := []string{"tea", "milk", "tea", "cocoa", "tea"}`,
          after:
            '\tfmt.Println(counts["tea"], counts["milk"], counts["cola"], len(counts))\n}',
          solution: `	counts := make(map[string]int)
	for _, v := range votes {
		counts[v]++
	}`,
          expected: "3 1 0 3",
          cases: [
            {
              when: "nobody voted",
              before: `${FMT}

func main() {
	var votes []string`,
              expected: "0 0 0 0",
            },
          ],
          hints: [
            "Every vote makes one number go up, and the drink says which one",
            "A drink you haven't seen gives 0, so you don't have to check if it's there. But the map itself has to be made first",
            "counts := make(map[string]int), then walk votes with range and write counts[v]++",
          ],
        },
        {
          kind: "write",
          title: "Water is free",
          prompt:
            "Print the price of `item`, or `not on the menu`. Water is on the menu, and costs 0",
          lang: "go",
          fold: FMT,
          before: `${FMT}

func main() {
	menu := map[string]int{"tea": 3, "water": 0}
	item := "water"`,
          after: "}",
          solution: `	price, ok := menu[item]
	if !ok {
		fmt.Println("not on the menu")
		return
	}
	fmt.Println(price)`,
          expected: "0",
          cases: [
            {
              when: "someone asks for cola",
              before: `${FMT}

func main() {
	menu := map[string]int{"tea": 3, "water": 0}
	item := "cola"`,
              expected: "not on the menu",
            },
            {
              when: "someone asks for tea",
              before: `${FMT}

func main() {
	menu := map[string]int{"tea": 3, "water": 0}
	item := "tea"`,
              expected: "3",
            },
          ],
          hints: [
            "Cola and water both give 0, so the price alone can't tell you which is which",
            "Take two results from the map. The second one is a yes or no",
            "price, ok := menu[item]. When !ok, print not on the menu, otherwise print price",
          ],
        },
        {
          kind: "quiz",
          title: "Ten times the same loop",
          question:
            "You run this program ten times. In which order do the names come?",
          code: {
            lang: "go",
            src: `ages := map[string]int{"Citra": 28, "Ana": 31, "Budi": 25}
for name := range ages {
	fmt.Println(name)
}`,
          },
          options: [
            "Always Citra, Ana, Budi",
            "Not always the same",
            "Always Ana, Budi, Citra",
          ],
          answer: 1,
          why: "Go starts at a random place on purpose, so nobody builds on an order that isn't promised. Printing the whole map at once does sort the keys, and that fools people",
        },
        {
          kind: "write",
          title: "An order you can count on",
          prompt:
            "Print every name with the age, sorted by name. `slices.Sorted(maps.Keys(m))` gives the keys of a map as a sorted list",
          lang: "go",
          fold: top("fmt", "maps", "slices"),
          before: `${top("fmt", "maps", "slices")}

func main() {
	ages := map[string]int{"Citra": 28, "Ana": 31, "Budi": 25}`,
          after: "}",
          solution: `	for _, name := range slices.Sorted(maps.Keys(ages)) {
		fmt.Println(name, ages[name])
	}`,
          expected: "Ana 31\nBudi 25\nCitra 28",
          cases: [
            {
              when: "there are other people",
              before: `${top("fmt", "maps", "slices")}

func main() {
	ages := map[string]int{"Zoe": 1, "Eka": 40, "Mira": 7, "Dodi": 3}`,
              expected: "Dodi 3\nEka 40\nMira 7\nZoe 1",
            },
          ],
          hints: [
            "Walk something that does have an order, and look up the rest on the way",
            "The sorted keys are a list, so range gives a position and a name. Which one do you need?",
            "for _, name := range slices.Sorted(maps.Keys(ages)), and print name and ages[name] in it",
          ],
        },
        {
          kind: "quiz",
          title: "Nobody made it",
          question: "What happens?",
          code: {
            lang: "go",
            src: `var seen map[string]bool
fmt.Println(seen["ana"])
seen["ana"] = true
fmt.Println(seen["ana"])`,
          },
          options: [
            "false, then true",
            "It doesn't build",
            "false, and then the program stops",
          ],
          answer: 2,
          why: "This map is nil: it was never made. Reading from it gives zeros, but there's nowhere to write, so the program stops. Go calls that a panic. A nil slice is different, because append builds a new quay when it needs one",
        },
      ],
    },
    {
      slug: "letters",
      title: "Letters and bytes",
      summary: "Count and cut text without breaking a letter",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "An é takes two",
          body: "A string in Go is a row of bytes, and `len` counts those. An `a` is one byte, an `é` two, and an emoji four or more. `range` gives runes, each with the place of its first byte. A rune is a whole letter, though some emoji need several. To pick or cut letters, make a `[]rune` first, and go back with `string`.",
          code: {
            lang: "go",
            src: `word := "café"
fmt.Println(len(word)) // 5

for i, r := range "né!" {
	fmt.Println(i, string(r)) // 0 n, then 1 é, then 3 !
}

letters := []rune(word)
fmt.Println(string(letters[3])) // é`,
          },
        },
        {
          kind: "quiz",
          title: "The first three",
          question: "What does this print?",
          code: {
            lang: "go",
            src: 'name := "Zoë"\nfmt.Println(name[:3])',
          },
          options: ["All of Zoë", "Zo and a broken letter", "Zo"],
          answer: 1,
          why: "name[:3] cuts after three bytes, and the ë is byte 3 and 4 together. Half a letter shows up as a question mark or an empty box",
        },
        {
          kind: "write",
          title: "The letter on the badge",
          prompt:
            "Write `initial`. It gives back the first letter of a name, also when that's an `É`. For an empty name it gives back an empty text",
          lang: "go",
          fold: FMT,
          before: FMT,
          after: `
func main() {
	fmt.Println(initial("Émile"), initial("Budi"))
}`,
          solution: `
func initial(name string) string {
	for _, r := range name {
		return string(r)
	}
	return ""
}`,
          expected: "É B",
          cases: [
            {
              when: "the name is empty",
              after: `
func main() {
	fmt.Printf("%q %q\\n", initial(""), initial("王"))
}`,
              expected: '"" "王"',
            },
          ],
          hints: [
            "name[0] is one byte, and an É has two. So ask for a letter, not for a byte",
            "[]rune(name) is a list of letters. What if it's empty?",
            'letters := []rune(name). When len(letters) == 0, return "". Otherwise return string(letters[0])',
          ],
        },
        {
          kind: "write",
          title: "A title that's too long",
          prompt:
            "Write `shorten`. A title with more than `most` letters is cut after `most`, and gets `...` behind it. Others stay as they are",
          lang: "go",
          fold: FMT,
          before: FMT,
          after: `
func main() {
	fmt.Println(shorten("crème brûlée", 5))
	fmt.Println(shorten("tea", 5))
}`,
          solution: `
func shorten(title string, most int) string {
	letters := []rune(title)
	if len(letters) <= most {
		return title
	}
	return string(letters[:most]) + "..."
}`,
          expected: "crème...\ntea",
          cases: [
            {
              when: "the title fits exactly",
              after: `
func main() {
	fmt.Println(shorten("déjà", 4), shorten("déjà", 3))
}`,
              expected: "déjà déj...",
            },
          ],
          hints: [
            "Counting and cutting both have to happen in letters",
            "Once it's a []rune, len counts letters and [:most] cuts between two of them",
            'letters := []rune(title). If len(letters) <= most, return title. Otherwise return string(letters[:most]) + "..."',
          ],
        },
      ],
    },
    {
      slug: "structs",
      title: "Things that belong together",
      summary: "Model a book with a struct",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "A crate with labeled places",
          body: "A title, a number of pages, and whether you've read it belong together. A `struct` is a crate with a labeled place for each. What you leave out gets its zero. A struct is a value, like a number: `b := a` packs a second crate. Only a slice or a map in it is still shared by both.",
          code: {
            lang: "go",
            src: `type Book struct {
	Title string
	Pages int
	Read  bool
}

func main() {
	dune := Book{Title: "Dune", Pages: 412}
	dune.Pages = 420
	fmt.Println(dune.Title, dune.Read) // Dune false
	fmt.Printf("%+v\\n", dune)          // {Title:Dune Pages:420 Read:false}

	// Without labels it goes in the order of the type.
	shelf := []Book{dune, {"Emma", 474, true}}
	fmt.Println(shelf[1].Title) // Emma
}`,
          },
        },
        {
          kind: "write",
          title: "A song",
          prompt:
            "Write the type `Song`, with the three places that `main` uses. The seconds are a whole number",
          lang: "go",
          fold: FMT,
          before: FMT,
          after: `
func main() {
	s := Song{Title: "Halo", Artist: "Ana", Seconds: 200}
	s.Seconds += 5
	fmt.Println(s.Title, "by", s.Artist, s.Seconds)
}`,
          solution: `\n${SONG}`,
          expected: "Halo by Ana 205",
          cases: [
            {
              when: "nobody knows the artist",
              after: `
func main() {
	s := Song{Title: "Rain"}
	fmt.Printf("%q %q %d\\n", s.Title, s.Artist, s.Seconds)
}`,
              expected: '"Rain" "" 0',
            },
          ],
          hints: [
            "main tells you the names of the places. You decide what type each one is",
            "It starts with type, the name and the word struct. Every place gets a line of its own, without commas",
            "type Song struct { }, with Title string, Artist string and Seconds int on three lines inside it",
          ],
        },
        {
          kind: "quiz",
          title: "A second name",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `type Book struct{ Title string }

func main() {
	a := Book{Title: "Dune"}
	b := a
	b.Title = "Emma"
	fmt.Println(a.Title)
}`,
          },
          options: ["Emma", "It doesn't build", "Dune"],
          answer: 2,
          why: "b := a copied the whole struct, so b has a title of its own. An object in JavaScript would have been the same one with two names",
        },
        {
          kind: "write",
          title: "The longest song",
          prompt:
            "Write `longest`. It gets a list of songs and gives back the longest one. For an empty list it gives back an empty `Song`",
          lang: "go",
          fold: `${FMT}\n\n${SONG}`,
          before: `${FMT}\n\n${SONG}`,
          after: `
func main() {
	songs := []Song{{"Halo", "Ana", 200}, {"Rain", "Budi", 340}, {"Sun", "Citra", 95}}
	fmt.Println(longest(songs).Title)
}`,
          solution: `
func longest(songs []Song) Song {
	var best Song
	for _, s := range songs {
		if s.Seconds > best.Seconds {
			best = s
		}
	}
	return best
}`,
          expected: "Rain",
          cases: [
            {
              when: "the list is empty",
              after: `
func main() {
	fmt.Printf("%+v\\n", longest(nil))
}`,
              expected: "{Title: Artist: Seconds:0}",
            },
            {
              when: "the first one is the longest",
              after: `
func main() {
	fmt.Println(longest([]Song{{"Long", "Eka", 500}, {"Short", "Eka", 20}}).Title)
}`,
              expected: "Long",
            },
          ],
          hints: [
            "Remember the best one so far, and compare every song with it",
            "var best Song starts with 0 seconds, so any song beats it. And an empty list gives you exactly that one back",
            "Walk songs with range. When s.Seconds > best.Seconds, best = s. Return best after the loop",
          ],
        },
        {
          kind: "write",
          title: "The thin ones are done",
          prompt:
            "Mark every book with fewer than 100 pages as read, in `books` itself",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Book struct {
	Title string
	Pages int
	Read  bool
}

func main() {
	books := []Book{{Title: "Dune", Pages: 412}, {Title: "Matilda", Pages: 90}}`,
          after: "\tfmt.Println(books)\n}",
          solution: `	for i := range books {
		if books[i].Pages < 100 {
			books[i].Read = true
		}
	}`,
          expected: "[{Dune 412 false} {Matilda 90 true}]",
          cases: [
            {
              when: "a book has exactly 100 pages",
              before: `${FMT}

type Book struct {
	Title string
	Pages int
	Read  bool
}

func main() {
	books := []Book{{Title: "Emma", Pages: 100}, {Title: "Elmer", Pages: 32}, {Title: "Miffy", Pages: 28}}`,
              expected: "[{Emma 100 false} {Elmer 32 true} {Miffy 28 true}]",
            },
          ],
          hints: [
            "With for _, b := range books, b is a copy. What happens to a mark you put on a copy?",
            "Go through the slots instead, like with the prices that had to be doubled",
            "for i := range books. If books[i].Pages < 100, set books[i].Read = true",
          ],
        },
      ],
    },
    {
      slug: "pointers",
      title: "Where it lives",
      summary: "Let a function change your struct",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Send a rope, not the boat",
          body: "A function gets a copy of your struct, so a new name or number in it is gone afterwards. Should it change yours? Then send a rope that's tied to it. `&boat` is such a rope, a pointer, and its type is `*Boat`. With a dot you're at the real boat. A rope that's tied to nothing is `nil`, and following it stops the program.",
          figure: "rope",
          code: {
            lang: "go",
            src: `type Boat struct {
	Name string
	Fuel int
}

func fill(b *Boat) {
	b.Fuel = 100
}

func main() {
	boat := Boat{Name: "Rosa"}
	fill(&boat)
	fmt.Println(boat.Fuel) // 100

	same := &boat
	same.Name = "Luna"
	fmt.Println(boat.Name) // Luna
}`,
          },
        },
        {
          kind: "write",
          title: "A new name on the side",
          prompt:
            "Write `rename`, which gives a boat a new name. `main` has to see it",
          lang: "go",
          fold: `${FMT}\n\n${BOAT}`,
          before: `${FMT}\n\n${BOAT}`,
          after: `
func main() {
	boat := Boat{Name: "Rosa", Fuel: 40}
	rename(&boat, "Luna")
	fmt.Println(boat)
}`,
          solution: "\nfunc rename(b *Boat, name string) {\n\tb.Name = name\n}",
          expected: "{Luna 40}",
          cases: [
            {
              when: "the boat comes from a list",
              after: `
func main() {
	boats := []Boat{{"Rosa", 40}, {"Mira", 10}}
	rename(&boats[1], "Sari")
	fmt.Println(boats)
}`,
              expected: "[{Rosa 40} {Sari 10}]",
            },
          ],
          hints: [
            "Look at the call: what does & hand over?",
            "The type of a pointer to a Boat has a star in front. With a dot you're at the real boat",
            "func rename(b *Boat, name string), and in it b.Name = name",
          ],
        },
        {
          kind: "write",
          title: "The boat itself, please",
          prompt:
            "Write `find`. It gives back a pointer to the boat with that name in the list, so whoever gets it can change the real one. When there's none, it gives back `nil`",
          lang: "go",
          fold: `${FMT}\n\n${BOAT}`,
          before: `${FMT}\n\n${BOAT}`,
          after: `
func main() {
	boats := []Boat{{"Rosa", 40}, {"Luna", 10}}
	if b := find(boats, "Luna"); b != nil {
		b.Fuel = 100
	}
	fmt.Println(boats, find(boats, "Mira") == nil)
}`,
          solution: `
func find(boats []Boat, name string) *Boat {
	for i := range boats {
		if boats[i].Name == name {
			return &boats[i]
		}
	}
	return nil
}`,
          expected: "[{Rosa 40} {Luna 100}] true",
          cases: [
            {
              when: "it's the first one",
              after: `
func main() {
	boats := []Boat{{"Rosa", 40}, {"Luna", 10}}
	find(boats, "Rosa").Fuel++
	fmt.Println(boats, find(nil, "Rosa") == nil)
}`,
              expected: "[{Rosa 41} {Luna 10}] true",
            },
          ],
          hints: [
            "The rope has to be tied to the boat in the list, not to a copy of it",
            "In for _, b := range boats, b is a copy, so &b leads to that copy. Go through the slots instead",
            "for i := range boats. When boats[i].Name == name, return &boats[i]. After the loop, return nil",
          ],
        },
        {
          kind: "quiz",
          title: "The rope and the new quay",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `type Boat struct{ Fuel int }

func main() {
	boats := []Boat{{Fuel: 5}}
	first := &boats[0]
	boats = append(boats, Boat{Fuel: 7})
	first.Fuel = 100
	fmt.Println(boats[0].Fuel)
}`,
          },
          options: ["5", "100", "7"],
          answer: 0,
          why: "The quay was full, so append built a longer one and copied the boats over. The rope is still tied to the boat at the old quay. So use a pointer into a slice right away, and ask for it again after an append",
        },
        {
          kind: "sort",
          title: "Copy or rope",
          question: "What should the function get?",
          groups: ["A copy", "A pointer"],
          items: [
            {
              text: "Print a receipt for an order",
              group: 0,
              why: "It only reads, and the order is the same afterwards",
            },
            {
              text: "Take one ticket out of what a counter has left",
              group: 1,
              why: "The next customer has to find one ticket less",
            },
            {
              text: "Say which of two dates is earlier",
              group: 0,
              why: "Two small values go in and a yes or no comes out",
            },
            {
              text: "Fill in the settings that the rest of the program uses",
              group: 1,
              why: "What gets filled in here is read somewhere else later",
            },
            {
              text: "Work out the area of a room",
              group: 0,
              why: "The room doesn't change by measuring it",
            },
          ],
          hint: "Does the caller have to see a change afterwards?",
        },
      ],
    },
    {
      slug: "methods",
      title: "What a thing can do",
      summary: "Give a type functions of its own",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "In front of the name",
          body: "A method is a function that belongs to a type. The type goes in front of the name, between `( )` of its own, with a short name for the thing itself, where JavaScript says `this`. Does the method change the thing? Then it needs the pointer. Most people then use the pointer for all methods of that type, so nobody has to wonder.",
          code: {
            lang: "go",
            src: `type Counter struct {
	clicks int
}

func (c *Counter) Click() {
	c.clicks++
}

func (c *Counter) Total() int {
	return c.clicks
}

func main() {
	var c Counter // ready to use, clicks is 0
	c.Click()
	c.Click()
	fmt.Println(c.Total()) // 2
}`,
          },
        },
        {
          kind: "quiz",
          title: "One star less",
          question: "Click lost its star. What does this print?",
          code: {
            lang: "go",
            src: `type Counter struct{ clicks int }

func (c Counter) Click() {
	c.clicks++
}

func main() {
	var c Counter
	c.Click()
	c.Click()
	fmt.Println(c.clicks)
}`,
          },
          options: ["0", "2", "1"],
          answer: 0,
          why: "The thing in front of the dot goes in like any other value, so Click gets a copy and counts on that. Twice",
        },
        {
          kind: "write",
          title: "It can't overflow",
          prompt:
            "Write the method `Fill` for `Tank`. It adds an amount of liters, but there are never more in it than `size`",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Tank struct {
	size, liters int
}`,
          after: `
func main() {
	t := Tank{size: 50}
	t.Fill(30)
	fmt.Println(t.liters)
	t.Fill(30)
	fmt.Println(t.liters)
}`,
          solution: `
func (t *Tank) Fill(liters int) {
	t.liters = min(t.liters+liters, t.size)
}`,
          expected: "30\n50",
          cases: [
            {
              when: "it fits exactly",
              after: `
func main() {
	t := Tank{size: 40, liters: 10}
	t.Fill(30)
	fmt.Println(t.liters, t.size)
}`,
              expected: "40 40",
            },
            {
              when: "it's a small tank",
              after: `
func main() {
	t := Tank{size: 8}
	t.Fill(20)
	fmt.Println(t.liters)
}`,
              expected: "8",
            },
          ],
          hints: [
            "The tank has to be fuller afterwards, so a copy won't do",
            "In front of the name goes (t *Tank). Then add, and look if it's too much",
            "func (t *Tank) Fill(liters int). Add liters to t.liters, and if that's more than t.size, set it to t.size",
          ],
        },
        {
          kind: "write",
          title: "Say how full it is",
          prompt:
            "`fmt.Println` looks if a value has a method `String() string`, and prints what that gives back. Here it gets a pointer to a `Tank`. Write the method, so it prints like `30 of 50 liters`",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Tank struct {
	size, liters int
}`,
          after: `
func main() {
	t := &Tank{size: 50, liters: 30}
	fmt.Println(t)
}`,
          solution: `
func (t *Tank) String() string {
	return fmt.Sprintf("%d of %d liters", t.liters, t.size)
}`,
          expected: "30 of 50 liters",
          cases: [
            {
              when: "it's empty",
              after: `
func main() {
	fmt.Println("Now:", &Tank{size: 8})
}`,
              expected: "Now: 0 of 8 liters",
            },
          ],
          hints: [
            "Nobody calls your method here. fmt looks for it by name, so the name has to be exact",
            "It gives a text back, and prints nothing itself. Which function from fmt hands you a text?",
            'func (t *Tank) String() string, with return fmt.Sprintf("%d of %d liters", t.liters, t.size)',
          ],
        },
        {
          kind: "write",
          title: "Take some out",
          prompt:
            "Write the method `Take`. It takes liters out and gives back `true`. When there isn't enough, it changes nothing and gives back `false`",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Tank struct {
	size, liters int
}`,
          after: `
func main() {
	t := &Tank{size: 50, liters: 30}
	fmt.Println(t.Take(20), t.liters)
	fmt.Println(t.Take(20), t.liters)
}`,
          solution: `
func (t *Tank) Take(liters int) bool {
	if liters > t.liters {
		return false
	}
	t.liters -= liters
	return true
}`,
          expected: "true 10\nfalse 10",
          cases: [
            {
              when: "someone takes the last drop",
              after: `
func main() {
	t := &Tank{size: 50, liters: 30}
	fmt.Println(t.Take(30), t.liters)
}`,
              expected: "true 0",
            },
          ],
          hints: [
            "First look if it can be done, and only then touch the tank",
            "Two things here are called liters: what's asked for, and what's in the tank. The second one is behind t.",
            "If liters > t.liters, return false. After that, take it off t.liters and return true",
          ],
        },
      ],
    },
    {
      slug: "nested",
      title: "A crate in a crate",
      summary: "Put structs in structs and in maps",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "It has one, it isn't one",
          body: "A struct can have another struct in it. Give it a name, like `Home Address`, and you go through that: `ana.Home.City`. Leave the name out, and Go embeds it: its places and methods work as if they're on the outside. It's not a parent, like a class can have. A ferry has a boat in it, but it isn't a `Boat`.",
          code: {
            lang: "go",
            src: `type Boat struct {
	Name string
	Fuel int
}

func (b *Boat) Fill() { b.Fuel = 100 }

type Ferry struct {
	Boat  // embedded, without a name of its own
	Seats int
}

func main() {
	f := Ferry{Boat: Boat{Name: "Rosa"}, Seats: 80}
	f.Fill()
	fmt.Println(f.Name, f.Fuel, f.Seats) // Rosa 100 80
}`,
          },
        },
        {
          kind: "quiz",
          title: "The ferry goes out",
          question: "What happens?",
          code: {
            lang: "go",
            src: `type Boat struct{ Name string }
type Ferry struct{ Boat }

func launch(b Boat) {
	fmt.Println(b.Name, "is out")
}

func main() {
	launch(Ferry{Boat{Name: "Rosa"}})
}`,
          },
          options: [
            "It prints Rosa is out",
            "It prints is out, without a name",
            "It doesn't build",
          ],
          answer: 2,
          why: "A Ferry has a Boat, and launch wants a Boat. Hand over the one inside: launch(f.Boat). To let several types in, Go has something else, and that's the next lesson",
        },
        {
          kind: "write",
          title: "A member of the club",
          prompt:
            "A `Member` is a person with points. Write the type, with `Person` embedded in it, so `main` can say hello right away",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Person struct{ Name string }

func (p Person) Hello() string { return "Hello, " + p.Name }`,
          after: `
func main() {
	m := Member{Person: Person{Name: "Ana"}, Points: 3}
	m.Points++
	fmt.Println(m.Hello(), m.Points)
}`,
          solution: "\ntype Member struct {\n\tPerson\n\tPoints int\n}",
          expected: "Hello, Ana 4",
          cases: [
            {
              when: "someone changes their name",
              after: `
func main() {
	m := Member{Person: Person{Name: "Ana"}}
	m.Name = "Anna"
	fmt.Println(m.Person.Name, m.Points)
}`,
              expected: "Anna 0",
            },
          ],
          hints: [
            "Two things go in it. One of them has a name and a type, and the other only a type",
            "m.Hello() has to work without m.Person in between. When does Go do that?",
            "type Member struct { }, with Person alone on a line, and Points int on the next",
          ],
        },
        {
          kind: "quiz",
          title: "A boat out of a map",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `type Boat struct{ Fuel int }

func main() {
	fleet := map[string]Boat{"Luna": {Fuel: 5}}
	b := fleet["Luna"]
	b.Fuel = 100
	fmt.Println(fleet["Luna"].Fuel)
}`,
          },
          options: ["100", "5", "0"],
          answer: 1,
          why: 'A map hands you a copy. Writing fleet["Luna"].Fuel = 100 doesn\'t build either, and Go says: cannot assign to struct field fleet["Luna"].Fuel in map. Change the copy and put it back, or keep pointers in the map',
        },
        {
          kind: "write",
          title: "One less on the shelf",
          prompt:
            "Write `sell`. It takes one off `Left` for the item with that name, in `stock` itself, and gives back `true`. When there's no such item, or none left, it changes nothing and gives back `false`",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Item struct {
	Price, Left int
}`,
          after: `
func main() {
	stock := map[string]Item{"tea": {Price: 3, Left: 1}}
	fmt.Println(sell(stock, "tea"), sell(stock, "tea"), sell(stock, "cola"))
	fmt.Println(stock)
}`,
          solution: `
func sell(stock map[string]Item, name string) bool {
	item, ok := stock[name]
	if !ok || item.Left == 0 {
		return false
	}
	item.Left--
	stock[name] = item
	return true
}`,
          expected: "true false false\nmap[tea:{3 0}]",
          cases: [
            {
              when: "there are more left",
              after: `
func main() {
	stock := map[string]Item{"tea": {Price: 3, Left: 9}, "milk": {Price: 2, Left: 4}}
	fmt.Println(sell(stock, "milk"))
	fmt.Println(stock)
}`,
              expected: "true\nmap[milk:{2 3} tea:{3 9}]",
            },
          ],
          hints: [
            "First see if it can be sold at all. An item that isn't there has 0 left too",
            "What you get out of the map is a copy. So where does the changed one have to go?",
            "item := stock[name]. When item.Left == 0, return false. Then item.Left--, stock[name] = item, and return true",
          ],
        },
      ],
    },
    {
      slug: "interfaces",
      title: "Anything that fits",
      summary: "Write one function for many types",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "The ring on the quay",
          body: "There's a ring on the quay, and any boat with a hook can tie up. Nobody asks a boat to sign up first. An interface is that ring: a short list of methods. Every type that has them fits, and it doesn't say so anywhere. `Price` only reads, so it's a method of `Tea` itself. If it was one of `*Tea`, only `&Tea{2}` would fit.",
          figure: "ring",
          code: {
            lang: "go",
            src: `type Priced interface {
	Price() int
}

type Tea struct{ Cups int }
type Book struct{ Title string }

func (t Tea) Price() int  { return t.Cups * 3 }
func (b Book) Price() int { return 12 }

func total(items []Priced) int {
	sum := 0
	for _, item := range items {
		sum += item.Price()
	}
	return sum
}

func main() {
	fmt.Println(total([]Priced{Tea{2}, Book{"Dune"}})) // 18
}`,
          },
        },
        {
          kind: "write",
          title: "Cake on the bill",
          prompt: "A slice of cake costs 4. Make a `Cake` fit on the bill too",
          lang: "go",
          fold: `${FMT}\n\n${PRICED}`,
          before: `${FMT}\n\n${PRICED}

type Cake struct{ Slices int }`,
          after: `
func main() {
	fmt.Println(total([]Priced{Tea{1}, Cake{2}}))
}`,
          solution: "\nfunc (c Cake) Price() int {\n\treturn c.Slices * 4\n}",
          expected: "11",
          cases: [
            {
              when: "it's only cake",
              after: `
func main() {
	fmt.Println(total([]Priced{Cake{5}}))
}`,
              expected: "20",
            },
          ],
          hints: [
            "Priced asks for one thing only. What does Cake not have yet?",
            "Nothing has to say that a Cake is Priced. The name of the method and what it gives back have to be right. It only reads, so it doesn't need a pointer",
            "func (c Cake) Price() int, and return c.Slices * 4",
          ],
        },
        {
          kind: "quiz",
          title: "Who said so",
          question:
            "Nowhere in this code does it say that Cake is Priced. When does Go find out if it fits?",
          options: [
            "While it builds, when a Cake is used as a Priced",
            "While it runs, at the first call of Price",
            "Never, because Cake has to say it first",
          ],
          answer: 0,
          why: "The compiler compares the methods at the place where you hand it over. If one is missing, the program doesn't build, and Go says which one. That's why people write a small interface where they need it, not next to the types",
        },
        {
          kind: "write",
          title: "Find the ring",
          prompt:
            "`announce` takes everything that can speak. Write the type `Speaker` for it",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Dog struct{}
type Robot struct{ ID int }

func (d Dog) Speak() string   { return "Woof" }
func (r Robot) Speak() string { return fmt.Sprintf("I am %d", r.ID) }`,
          after: `
func announce(s Speaker) {
	fmt.Println("Now:", s.Speak())
}

func main() {
	announce(Dog{})
	announce(Robot{7})
}`,
          solution: "\ntype Speaker interface {\n\tSpeak() string\n}",
          expected: "Now: Woof\nNow: I am 7",
          hints: [
            "What does announce do with s? It doesn't need more than that",
            "An interface is a type with a list of methods in it: their names, what goes in and what comes out, without the code",
            "type Speaker interface { }, with Speak() string on a line in it",
          ],
        },
        {
          kind: "write",
          title: "A clock that stands still",
          prompt:
            "To test `greet` you'd have to wait for the evening. Write `Fixed`, a clock that always says the hour it was given",
          lang: "go",
          fold: FMT,
          before: `${FMT}

type Clock interface {
	Hour() int
}

func greet(c Clock) string {
	if c.Hour() < 12 {
		return "Good morning"
	}
	return "Hello"
}`,
          after: `
func main() {
	fmt.Println(greet(Fixed{hour: 9}))
	fmt.Println(greet(Fixed{hour: 20}))
}`,
          solution: `
type Fixed struct {
	hour int
}

func (f Fixed) Hour() int {
	return f.hour
}`,
          expected: "Good morning\nHello",
          cases: [
            {
              when: "it's exactly noon",
              after: `
func main() {
	fmt.Println(greet(Fixed{hour: 11}), greet(Fixed{hour: 12}))
}`,
              expected: "Good morning Hello",
            },
          ],
          hints: [
            "You need two things: a type, and what makes it fit",
            "main shows which place the struct has. And greet only ever asks a clock for one thing",
            "type Fixed struct { hour int }, and func (f Fixed) Hour() int that returns f.hour",
          ],
        },
        {
          kind: "read",
          title: "What's behind it",
          body: "An interface can hide many types, and sometimes you need to know which one it is. `x.(Tea)` asks for it, and with two results it's a safe question. With several types, a `switch` on `x.(type)` is easier to read: in each case, `v` has that type. `any` is an interface without methods, so everything fits in it.",
          code: {
            lang: "go",
            src: `func describe(x any) string {
	switch v := x.(type) {
	case int:
		return fmt.Sprintf("number %d", v)
	case string:
		return "string " + v
	default:
		return "no idea"
	}
}

func main() {
	fmt.Println(describe(4))     // number 4
	fmt.Println(describe("tea")) // string tea
	fmt.Println(describe(2.5))   // no idea

	var x any = "tea"
	n, ok := x.(int)
	fmt.Println(n, ok) // 0 false
}`,
          },
        },
        {
          kind: "write",
          title: "Sizes from a form",
          prompt:
            "A form sends sizes as a number or as a text like `42`. Write `size`. It gives back the whole number for both, and `-1` for anything else",
          lang: "go",
          fold: top("fmt", "strconv"),
          before: top("fmt", "strconv"),
          after: `
func main() {
	for _, x := range []any{40, "42", true} {
		fmt.Println(size(x))
	}
}`,
          solution: `
func size(x any) int {
	switch v := x.(type) {
	case int:
		return v
	case string:
		if n, err := strconv.Atoi(v); err == nil {
			return n
		}
	}
	return -1
}`,
          expected: "40\n42\n-1",
          cases: [
            {
              when: "someone types large",
              after:
                '\nfunc main() {\n\tfmt.Println(size("large"), size(0), size("0"), size(2.5))\n}',
              expected: "-1 0 0 -1",
            },
          ],
          hints: [
            "Ask first which type is behind x, and then you know what to do with it",
            "In a switch v := x.(type), v is an int in one case and a string in the other. Which package makes a number of a text?",
            "case int: return v. case string: n, err := strconv.Atoi(v), and return n when err is nil. After the switch, return -1",
          ],
        },
      ],
    },
    {
      slug: "errors",
      title: "Errors are values",
      summary: "Give back an error, and deal with it",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Nothing is thrown",
          body: "In Go nothing flies through the air. A function that can fail gives back an `error` as its last result, an ordinary value you can look at. `nil` means all went well. So after the call you check it, and often you hand it on to whoever called you. It's more typing than `try`, but you can see every place where something can go wrong.",
          code: {
            lang: "go",
            src: `func withdraw(balance, amount int) (int, error) {
	if amount > balance {
		return balance, errors.New("balance too low")
	}
	return balance - amount, nil
}

func main() {
	left, err := withdraw(50, 80)
	if err != nil {
		fmt.Println("Sorry:", err) // Sorry: balance too low
		return
	}
	fmt.Println(left)
}`,
          },
        },
        {
          kind: "write",
          title: "An age that makes sense",
          prompt:
            "Write `parseAge`. It turns a text into an age. When that isn't a number, it gives back 0 and the error from `strconv.Atoi`. When it's below 0, it gives back 0 and an error that says `below zero`",
          lang: "go",
          fold: top("errors", "fmt", "strconv"),
          before: top("errors", "fmt", "strconv"),
          after: `
func main() {
	for _, text := range []string{"41", "-3", "4o"} {
		age, err := parseAge(text)
		fmt.Println(age, err)
	}
}`,
          solution: `
func parseAge(text string) (int, error) {
	age, err := strconv.Atoi(text)
	if err != nil {
		return 0, err
	}
	if age < 0 {
		return 0, errors.New("below zero")
	}
	return age, nil
}`,
          expected:
            '41 <nil>\n0 below zero\n0 strconv.Atoi: parsing "4o": invalid syntax',
          cases: [
            {
              when: "a baby is 0",
              after: `
func main() {
	age, err := parseAge("0")
	fmt.Println(age, err)
}`,
              expected: "0 <nil>",
            },
            {
              when: "the number is far too long",
              after: `
func main() {
	age, err := parseAge("99999999999999999999")
	fmt.Println(age, err)
}`,
              expected:
                '0 strconv.Atoi: parsing "99999999999999999999": value out of range',
            },
          ],
          hints: [
            "Two things can go wrong, and one of them already comes with an error",
            "Hand on the first error as it is. The second one you make yourself, with errors.New. And what goes in the place of the error when all is well?",
            'age, err := strconv.Atoi(text). If err != nil, return 0, err. If age < 0, return 0, errors.New("below zero"). At the end, return age, nil',
          ],
        },
        {
          kind: "quiz",
          title: "Nobody looked",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `func save() error {
	return errors.New("disk is full")
}

func main() {
	save()
	fmt.Println("Saved")
}`,
          },
          options: [
            "disk is full, and then it stops",
            "Nothing, it doesn't build",
            "Saved",
          ],
          answer: 2,
          why: "An error is only a value, and nobody picked this one up. So the program goes on and says something that isn't true. A tool like errcheck finds calls like this",
        },
        {
          kind: "write",
          title: "Stop at the first bad one",
          prompt:
            "Write `sum`. It adds up prices that come in as text. At the first one that isn't a number, it stops and gives back 0 and that error",
          lang: "go",
          fold: top("fmt", "strconv"),
          before: top("fmt", "strconv"),
          after: `
func main() {
	fmt.Println(sum([]string{"12", "5"}))
	fmt.Println(sum([]string{"12", "free", "x"}))
}`,
          solution: `
func sum(prices []string) (int, error) {
	total := 0
	for _, text := range prices {
		price, err := strconv.Atoi(text)
		if err != nil {
			return 0, err
		}
		total += price
	}
	return total, nil
}`,
          expected: '17 <nil>\n0 strconv.Atoi: parsing "free": invalid syntax',
          cases: [
            {
              when: "there's nothing to add",
              after: "\nfunc main() {\n\tfmt.Println(sum(nil))\n}",
              expected: "0 <nil>",
            },
            {
              when: "the first price is far too long",
              after:
                '\nfunc main() {\n\tfmt.Println(sum([]string{"99999999999999999999", "5"}))\n}',
              expected:
                '0 strconv.Atoi: parsing "99999999999999999999": value out of range',
            },
          ],
          hints: [
            "It's the loop you know, with a check in the middle",
            "A return inside a loop ends the whole function, and here that's just what you want",
            "In the loop: price, err := strconv.Atoi(text), and if err != nil, return 0, err. After the loop, return total, nil",
          ],
        },
        {
          kind: "sort",
          title: "Trouble or a bug",
          question:
            "Go has panic too. It's for mistakes in the code, and it stops the program unless something catches it. What is each of these?",
          groups: ["Give an error", "A bug, panic"],
          items: [
            {
              text: "The wifi drops while the menu is loading",
              group: 0,
              why: "This happens to good programs every day, and the caller can try again",
            },
            {
              text: "The code asks for slot 5 of a list with 3 in it",
              group: 1,
              why: "Somebody counted wrong while writing it, and going on would only hide that",
            },
            {
              text: "A customer types a birthday where the price goes",
              group: 0,
              why: "People do that, and they should get a friendly message",
            },
            {
              text: "The bank refuses a card",
              group: 0,
              why: "Nothing is broken here. It's one of the answers a bank can give",
            },
            {
              text: "Code writes into a map that nobody ever made",
              group: 1,
              why: "No customer can cause this or solve it, only whoever wrote the code",
            },
          ],
          hint: "Can this also happen to a program without a single mistake in it?",
        },
      ],
    },
    {
      slug: "wrap",
      title: "Say where it went wrong",
      summary: "Add to an error without losing it",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "One more label on the parcel",
          body: '`parsing "": invalid syntax`, says the log. Of what, and where? Every function on the way up can put words in front: `fmt.Errorf("open menu: %w", err)`. Think of a parcel that goes back: each desk adds a label. As long as every label uses `%w`, `errors.Is` still finds the first error inside. Only the desk that deals with it prints it.',
          code: {
            lang: "go",
            src: `var ErrSoldOut = errors.New("sold out")

func order(item string) error {
	return fmt.Errorf("order %s: %w", item, ErrSoldOut)
}

func main() {
	err := order("tea")
	fmt.Println(err)                        // order tea: sold out
	fmt.Println(err == ErrSoldOut)          // false, there's a label on it
	fmt.Println(errors.Is(err, ErrSoldOut)) // true
}`,
          },
        },
        {
          kind: "write",
          title: "Which price was it",
          prompt:
            "Write `price`. It turns a text into a number. When that fails, it gives back 0 and an error that starts with `price of`, the item and a colon. The first error stays inside",
          lang: "go",
          fold: top("errors", "fmt", "strconv"),
          before: top("errors", "fmt", "strconv"),
          after: `
func main() {
	fmt.Println(price("milk", "4"))
	_, err := price("tea", "free")
	fmt.Println(err)
	fmt.Println(errors.Is(err, strconv.ErrSyntax))
}`,
          solution: `
func price(item, text string) (int, error) {
	n, err := strconv.Atoi(text)
	if err != nil {
		return 0, fmt.Errorf("price of %s: %w", item, err)
	}
	return n, nil
}`,
          expected:
            '4 <nil>\nprice of tea: strconv.Atoi: parsing "free": invalid syntax\ntrue',
          cases: [
            {
              when: "it's about cocoa",
              after: `
func main() {
	_, err := price("cocoa", "")
	fmt.Println(err, errors.Is(err, strconv.ErrSyntax))
}`,
              expected:
                'price of cocoa: strconv.Atoi: parsing "": invalid syntax true',
            },
            {
              when: "the number is far too long",
              after: `
func main() {
	n, err := price("tea", "99999999999999999999")
	fmt.Println(n, errors.Is(err, strconv.ErrRange))
}`,
              expected: "0 true",
            },
          ],
          hints: [
            "Only the way back with an error changes. The rest is like parseAge",
            "One blank takes the item, and one takes the error. Which one keeps it inside, so errors.Is can find it?",
            'When err != nil, return 0, fmt.Errorf("price of %s: %w", item, err)',
          ],
        },
        {
          kind: "write",
          title: "Three ways to end",
          prompt:
            "`err` comes from an order. Print `Coming up` when there's none, `Try again tomorrow` when something is sold out, and `Call us` for any other error",
          lang: "go",
          fold: `${top("errors", "fmt")}

var ErrSoldOut = errors.New("sold out")`,
          before: `${top("errors", "fmt")}

var ErrSoldOut = errors.New("sold out")

func main() {
	err := fmt.Errorf("order tea: %w", ErrSoldOut)`,
          after: "}",
          solution: `	switch {
	case err == nil:
		fmt.Println("Coming up")
	case errors.Is(err, ErrSoldOut):
		fmt.Println("Try again tomorrow")
	default:
		fmt.Println("Call us")
	}`,
          expected: "Try again tomorrow",
          cases: [
            {
              when: "all went well",
              before: `${top("errors", "fmt")}

var ErrSoldOut = errors.New("sold out")

func main() {
	var err error`,
              expected: "Coming up",
            },
            {
              when: "the kitchen is on fire",
              before: `${top("errors", "fmt")}

var ErrSoldOut = errors.New("sold out")

func main() {
	err := errors.New("order tea: fire in the kitchen")`,
              expected: "Call us",
            },
          ],
          hints: [
            "Three endings, and only one may be printed. You know two ways to write that",
            "There's a label on this error, so == won't find what's inside",
            "Check err == nil first, then errors.Is(err, ErrSoldOut), and the rest is Call us",
          ],
        },
        {
          kind: "read",
          title: "An error that carries something",
          body: "An error can be a type of your own, with facts in it. Anything with the method `Error() string` fits in `error`, because that's an interface. To get the facts out again, use `errors.AsType`, with the type you're looking for between `[ ]`. It looks under all the labels and gives two results: the error, and whether it was there.",
          code: {
            lang: "go",
            src: `type TooLongError struct {
	Most int
}

func (e *TooLongError) Error() string {
	return fmt.Sprintf("more than %d letters", e.Most)
}

func main() {
	err := fmt.Errorf("save title: %w", &TooLongError{Most: 80})
	if long, ok := errors.AsType[*TooLongError](err); ok {
		fmt.Println("At most", long.Most) // At most 80
	}
}`,
          },
        },
        {
          kind: "write",
          title: "How much is missing",
          prompt:
            "Write the type `ShortByError`, an error with one place, `Amount`. Its message is like `13 short`",
          lang: "go",
          fold: top("errors", "fmt"),
          before: top("errors", "fmt"),
          after: `
func pay(price, cash int) error {
	if cash < price {
		return fmt.Errorf("pay: %w", &ShortByError{Amount: price - cash})
	}
	return nil
}

func main() {
	err := pay(18, 5)
	fmt.Println(err)
	if short, ok := errors.AsType[*ShortByError](err); ok {
		fmt.Println("Still to pay:", short.Amount)
	}
}`,
          solution: `
type ShortByError struct {
	Amount int
}

func (e *ShortByError) Error() string {
	return fmt.Sprintf("%d short", e.Amount)
}`,
          expected: "pay: 13 short\nStill to pay: 13",
          cases: [
            {
              when: "only 1 is missing",
              after: `
func main() {
	var err error = &ShortByError{Amount: 1}
	fmt.Println(err)
	_, ok := errors.AsType[*ShortByError](err)
	fmt.Println(ok)
}`,
              expected: "1 short\ntrue",
            },
          ],
          hints: [
            "Two parts: the struct with its one place, and what makes it fit in error",
            "pay hands over a pointer, with &. So the method belongs to *ShortByError, and it gives back a text",
            'type ShortByError struct { Amount int }, and func (e *ShortByError) Error() string that returns fmt.Sprintf("%d short", e.Amount)',
          ],
        },
        {
          kind: "essay",
          title: "A log full of nothing",
          question:
            'At night the log only says `strconv.Atoi: parsing "": invalid syntax`, a hundred times. A teammate wants to fix it by printing the error in every function before handing it on. What would you do instead, and why is that better?',
          points: [
            "Put words in front of the error with fmt.Errorf and %w on the way up, so one message says what was being done and with what",
            "Only the place that finally deals with the error prints it. Printing it in every function gives the same error many times",
            "With %w the first error stays inside, so code further up can still ask with errors.Is what it was",
          ],
          sample:
            'I\'d wrap it on the way up, like fmt.Errorf("price of %s: %w", item, err), so the message at the top tells the whole story: load menu: price of tea: strconv.Atoi: parsing "": invalid syntax. Only main or the request handler prints it, once. When everyone prints and hands it on, one problem shows up five times. And because of %w, the code at the top can still use errors.Is to see what it really was.',
        },
      ],
    },
    {
      slug: "func-values",
      title: "A function to hand over",
      summary: "Pass a function along, and clean up with defer",
      minutes: 9,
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
          fold: `${SLICES}\n\n${SONG}`,
          before: `${SLICES}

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
              before: `${SLICES}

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
          title: "Saved for the end",
          body: "`defer` keeps a call for the end of the function, whichever way it ends: at a `return`, after an error, even with a panic. So you write the closing right behind the opening, and nobody forgets it. What you put between its `( )` is worked out right away. When there are several, the last one goes first.",
          code: {
            lang: "go",
            src: `func visit(room string) {
	fmt.Println("open", room)
	defer fmt.Println("close", room)

	if room == "cellar" {
		fmt.Println("too dark")
		return
	}
	fmt.Println("look around")
}

func main() {
	visit("attic")  // open attic, look around, close attic
	visit("cellar") // open cellar, too dark, close cellar
}`,
          },
        },
        {
          kind: "quiz",
          title: "Three for later",
          question: "What does this print?",
          code: {
            lang: "go",
            src: `func main() {
	for i := range 3 { // 0, 1 and 2
		defer fmt.Print(i, " ")
	}
	fmt.Print("end ")
}`,
          },
          options: ["0 1 2 end", "end 0 1 2", "end 2 1 0"],
          answer: 2,
          why: "They wait until main ends, not until the round of the loop ends. Then the last one that was saved goes first, like a stack of plates",
        },
        {
          kind: "write",
          title: "Turn off the light",
          prompt:
            "Write `withLight`. It turns the light `on()`, calls `work`, and gives back what `work` gave. The light has to go `off()` after that, however `work` ends",
          lang: "go",
          fold: top("errors", "fmt"),
          before: `${top("errors", "fmt")}

func on()  { fmt.Println("light on") }
func off() { fmt.Println("light off") }`,
          after: `
func main() {
	err := withLight(func() error {
		fmt.Println("reading")
		return nil
	})
	fmt.Println(err)
}`,
          solution: `
func withLight(work func() error) error {
	on()
	defer off()
	return work()
}`,
          expected: "light on\nreading\nlight off\n<nil>",
          cases: [
            {
              when: "the book is gone",
              after: `
func main() {
	fmt.Println(withLight(func() error { return errors.New("no book") }))
}`,
              expected: "light on\nlight off\nno book",
            },
            {
              when: "the house is on fire",
              after: `
func main() {
	defer func() { fmt.Println("stopped:", recover()) }()
	withLight(func() error { panic("fire") })
}`,
              expected: "light on\nlight off\nstopped: fire",
            },
          ],
          hints: [
            "work is a function that takes nothing and gives back an error. So what's its type?",
            "After a return nothing runs anymore, unless you saved it for the end",
            "func withLight(work func() error) error. In it: on(), then defer off(), then return work()",
          ],
        },
      ],
    },
    {
      slug: "packages",
      title: "What others may see",
      summary: "Split a program into small packages",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "The counter and the back room",
          body: "Every folder is a package, and a package is like a shop: a counter in front, and a back room. A name with a capital letter lies on the counter, so other packages can use it. A small letter stays in the back. That's why it's `fmt.Println`. To import your own, write your project's name from the file `go.mod`, then the folder: `example.com/cart`.",
          code: {
            lang: "go",
            src: `// cart/cart.go
package cart

// Total adds up the prices, with the discount.
func Total(prices []int) int {
	sum := 0
	for _, p := range prices {
		sum += p
	}
	return sum - discount(sum)
}

// Only code in this folder can call this one.
func discount(sum int) int {
	return sum / 10
}`,
          },
        },
        {
          kind: "write",
          title: "At the counter",
          prompt:
            "Print the total of `prices`, worked out by the package `cart`",
          lang: "go",
          files: [
            {
              name: "cart/cart.go",
              src: `package cart

// Total adds up the prices, with the discount.
func Total(prices []int) int {
	sum := 0
	for _, p := range prices {
		sum += p
	}
	return sum - discount(sum)
}

func discount(sum int) int {
	return sum / 10
}
`,
            },
          ],
          before: `package main

import (
	"fmt"

	"example.com/cart"
)

func main() {
	prices := []int{30, 20}`,
          after: "}",
          solution: "\tfmt.Println(cart.Total(prices))",
          expected: "45",
          cases: [
            {
              when: "there's one thing in the cart",
              before: `package main

import (
	"fmt"

	"example.com/cart"
)

func main() {
	prices := []int{10}`,
              expected: "9",
            },
          ],
          hints: [
            "Look in cart.go: which of the two functions lies on the counter?",
            "The import is there already. You use it by the last word of its path, then a dot",
            "fmt.Println( ) with cart.Total(prices) in it",
          ],
        },
        {
          kind: "write",
          title: "Behind the counter",
          prompt:
            "`main.go` needs a lock with a secret code. Write the package `lock` for it: the type `Lock`, `New`, which makes one, and the method `Open`, which says if a code is right. Nobody outside the package may read the code",
          lang: "go",
          file: "lock/lock.go",
          files: [
            {
              name: "main.go",
              src: `package main

import (
	"fmt"

	"example.com/lock"
)

func main() {
	door := lock.New(4711)
	fmt.Println(door.Open(1234), door.Open(4711))
}
`,
            },
          ],
          before: "package lock",
          solution: `
// Lock opens with one code.
type Lock struct {
	code int
}

// New makes a lock that opens with this code.
func New(code int) *Lock {
	return &Lock{code: code}
}

// Open says if the code is right.
func (l *Lock) Open(code int) bool {
	return code == l.code
}`,
          expected: "false true",
          cases: [
            {
              when: "there are two locks",
              files: [
                {
                  name: "main.go",
                  src: `package main

import (
	"fmt"

	"example.com/lock"
)

func main() {
	front, back := lock.New(1), lock.New(2)
	fmt.Println(front.Open(1), back.Open(1), back.Open(2))
}
`,
                },
              ],
              expected: "true false true",
            },
          ],
          needs: {
            match: /^(?![\s\S]*\bstruct\s*\{(?:[^}]*[\n;])?\s*[A-Z])/,
            say: "It works, but main can read the code too. Start the name of its place with a small letter",
          },
          hints: [
            "Three names lie on the counter, and one stays in the back room",
            "It's a struct with one place, and that place starts with a small letter. New fills it in, because main can't",
            "type Lock struct { code int }. func New(code int) *Lock returns &Lock{code: code}. func (l *Lock) Open(code int) bool returns code == l.code",
          ],
        },
        {
          kind: "quiz",
          title: "Reaching into the back room",
          question:
            "The package cart has this type. main has c, one of them. What can main do?",
          code: {
            lang: "go",
            src: `type Cart struct {
	Owner string
	items []string
}

func (c *Cart) Add(item string) {
	c.items = append(c.items, item)
}`,
          },
          options: [
            "Everything, because Cart has a capital",
            "Use c.Owner and call c.Add, but not touch c.items",
            "Only call c.Add",
          ],
          answer: 1,
          why: "The rule counts for every name on its own, also for the places of a struct and for methods. So Add is the only way for main to get something in items",
        },
        {
          kind: "essay",
          title: "Capitals everywhere",
          question:
            "A teammate starts every name in a package with a capital, just to be safe. Then nobody ever has to ask for access. What do you tell them?",
          points: [
            "Once others can use a name, they will, and then you can't change or remove it without breaking their code",
            "With only a few names on the counter, it's clear how the package is meant to be used",
          ],
          sample:
            "Everything with a capital is a promise. As soon as other code uses it, I can't rename or change it without breaking that code. When only a few names are on the counter, people see right away how to use the package, and I can still rebuild the back room. Making a small name bigger later is easy. The other way around isn't.",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The village bank",
      summary: "Move money, or say exactly why not",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Money on paper",
          body: "A small village bank keeps everything on paper, and wants a program now. Money goes from one person to another. When something isn't right, nothing may move at all, and the clerk has to know why. In the evening there's a list on the door. Write the part that does all this.",
        },
        {
          kind: "write",
          title: "The first deposit",
          prompt:
            "Write the type `Bank`. It keeps a map `balances`, from a name to an amount. Its method `Deposit` gets a name and an amount, and adds that. It also has to work on a `Bank` that's just been made, with nothing in it",
          lang: "go",
          fold: FMT,
          before: FMT,
          after: `
func main() {
	b := &Bank{}
	b.Deposit("ana", 50)
	b.Deposit("budi", 10)
	b.Deposit("ana", 20)
	fmt.Println(b.balances)
}`,
          solution: `\n${BANK}`,
          expected: "map[ana:70 budi:10]",
          cases: [
            {
              when: "it isn't a pointer",
              after: `
func main() {
	var b Bank
	b.Deposit("eka", 5)
	fmt.Println(b.balances, len(b.balances))
}`,
              expected: "map[eka:5] 1",
            },
          ],
          hints: [
            "Bank{} has a map in it that nobody made yet. What happens when you write in that one?",
            "The method changes the bank, so it needs the pointer. And it can make the map itself, the first time",
            "type Bank struct { balances map[string]int }. In Deposit: if b.balances == nil, make it. Then b.balances[name] += amount",
          ],
        },
        {
          kind: "write",
          title: "From one to the other",
          prompt:
            "Write the method `Transfer`. It gets who gives, who receives, and an amount above 0, and gives back an error. Someone without an account gives `ErrNoAccount`, a giver with too little gives `ErrNoMoney`. In front of it comes that person's name and a colon, like `zoe: no such account`. Nothing moves then",
          lang: "go",
          fold: `${top("errors", "fmt")}\n\n${BANK}`,
          before: `${top("errors", "fmt")}\n\n${BANK}\n\n${ERRS}`,
          after: `
func main() {
${TWO}
	fmt.Println(b.Transfer("ana", "budi", 30))
	fmt.Println(b.Transfer("ana", "budi", 30))
	err := b.Transfer("ana", "zoe", 5)
	fmt.Println(err, errors.Is(err, ErrNoAccount))
	fmt.Println(b.balances)
}`,
          solution: TRANSFER.slice(TRANSFER.indexOf("\nfunc")),
          expected:
            "<nil>\nana: not enough money\nzoe: no such account true\nmap[ana:20 budi:40]",
          cases: [
            {
              when: "the giver has no account, or gives everything",
              after: `
func main() {
${TWO}
	err := b.Transfer("zoe", "ana", 5)
	fmt.Println(err, errors.Is(err, ErrNoAccount))
	fmt.Println(b.Transfer("ana", "budi", 50))
	err = b.Transfer("ana", "budi", 1)
	fmt.Println(err, errors.Is(err, ErrNoMoney))
	fmt.Println(b.balances)
}`,
              expected:
                "zoe: no such account true\n<nil>\nana: not enough money true\nmap[ana:0 budi:60]",
            },
            {
              when: "someone sends money to themselves",
              after: `
func main() {
${TWO}
	fmt.Println(b.Transfer("ana", "ana", 20))
	fmt.Println(b.balances)
}`,
              expected: "<nil>\nmap[ana:50 budi:10]",
            },
          ],
          hints: [
            "Check everything first. Only when all of it is fine, touch the money",
            "Someone with 0 on their account does have one, so take two results from the map. And %w keeps the error inside",
            'For from and for to: _, ok := b.balances[name], and if !ok, return fmt.Errorf("%s: %w", name, ErrNoAccount). Then check the amount the same way. At the end take it off one, add it to the other, and return nil',
          ],
        },
        {
          kind: "write",
          title: "The list on the door",
          prompt:
            "Write the method `Report`. It gives back a list of texts like `ana: 20`, one for each person, sorted by name",
          lang: "go",
          fold: `${top("fmt", "maps", "slices")}\n\n${BANK}`,
          before: `${top("fmt", "maps", "slices")}\n\n${BANK}`,
          after: `
func main() {
	b := &Bank{}
	b.Deposit("citra", 7)
	b.Deposit("ana", 20)
	b.Deposit("budi", 40)
	for _, line := range b.Report() {
		fmt.Println(line)
	}
}`,
          solution: `
func (b *Bank) Report() []string {
	var lines []string
	for _, name := range slices.Sorted(maps.Keys(b.balances)) {
		lines = append(lines, fmt.Sprintf("%s: %d", name, b.balances[name]))
	}
	return lines
}`,
          expected: "ana: 20\nbudi: 40\ncitra: 7",
          cases: [
            {
              when: "there are more people, or none",
              after: `
func main() {
	b := &Bank{}
	fmt.Println(len(b.Report()))
	for _, name := range []string{"f", "b", "e", "a", "d", "c"} {
		b.Deposit(name, 1)
	}
	fmt.Println(b.Report())
}`,
              expected: "0\n[a: 1 b: 1 c: 1 d: 1 e: 1 f: 1]",
            },
            {
              when: "one name starts like another",
              after: `
func main() {
	b := &Bank{}
	b.Deposit("ana maria", 2)
	b.Deposit("ana", 1)
	fmt.Println(b.Report())
}`,
              expected: "[ana: 1 ana maria: 2]",
            },
          ],
          hints: [
            "Walking the map itself gives another order every time",
            "Sort the names first, and look up each amount on the way. What does append give back?",
            'for _, name := range slices.Sorted(maps.Keys(b.balances)), and lines = append(lines, fmt.Sprintf("%s: %d", name, b.balances[name]))',
          ],
        },
        {
          kind: "write",
          title: "Collect for the party",
          prompt:
            "Everybody pays 10 into the account called `pot`. Write `collect`. It gets something that can move money and a list of names. At the first error it stops and gives that back, and who has paid by then has paid. Its first value is a `Mover`. Write that interface too, so a `Bank` and a `Practice` both fit",
          lang: "go",
          fold: `${top("errors", "fmt")}\n\n${BANK}\n\n${TRANSFER}`,
          before: `${top("errors", "fmt")}\n\n${BANK}\n\n${TRANSFER}

// Practice only says what it would do.
type Practice struct{}

func (p Practice) Transfer(from, to string, amount int) error {
	fmt.Println(from, "->", to, amount)
	return nil
}`,
          after: `
func main() {
${TWO}
	b.Deposit("pot", 0)
	fmt.Println(collect(b, []string{"ana", "budi", "budi", "ana"}))
	fmt.Println(b.balances)
	fmt.Println(collect(Practice{}, []string{"eka", "dodi"}))
}`,
          solution: `
type Mover interface {
	Transfer(from, to string, amount int) error
}

func collect(m Mover, people []string) error {
	for _, name := range people {
		if err := m.Transfer(name, "pot", 10); err != nil {
			return err
		}
	}
	return nil
}`,
          expected:
            "budi: not enough money\nmap[ana:40 budi:0 pot:20]\neka -> pot 10\ndodi -> pot 10\n<nil>",
          cases: [
            {
              when: "nobody comes to the party",
              after:
                "\nfunc main() {\n\tfmt.Println(collect(Practice{}, nil))\n}",
              expected: "<nil>",
            },
          ],
          hints: [
            "What does collect need from its first value? Only one thing, and both types have it already",
            "The interface has one line: the method without its code. In the loop, look at the error before you go on",
            'type Mover interface { Transfer(from, to string, amount int) error }. In the loop: if err := m.Transfer(name, "pot", 10); err != nil, return err',
          ],
        },
      ],
    },
  ],
})
