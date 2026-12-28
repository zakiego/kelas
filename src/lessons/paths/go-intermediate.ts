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
  goal: "model real data with your own types in Go, and return errors that say what went wrong",
  needs: "Go Basic",
  lessons: [
    {
      slug: "slices",
      title: "Slices that share values",
      summary:
        "Take part of a slice, and know when two slices show the same values",
      blocks: [
        {
          kind: "read",
          title: "A slice shows a part of an array",
          body: 'The values of a slice are stored in an array, a row of places in memory. The slice itself only knows where in that array it starts, and how many values it shows.\n\n`crates[1:3]` makes a new slice that starts at position 1 and stops before position 3. The values aren\'t copied. Both slices show the same array, so when you change a value in one, the other shows it too. `crates[:2]` starts at the beginning, and `crates[2:]` goes on to the end.\n\n`slices.Clone` copies the values into a new array. After that, the two no longer share anything.\n\nIn the drawing, the row of crates is the array, and each frame is a slice. Painting a crate is what `two[0] = "gold"` does in the code.',
          figure: "frames",
          code: {
            lang: "go",
            src: `crates := []string{"red", "blue", "green", "gray"}
two := crates[1:3]         // from position 1, stops before 3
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
          title: "Split a queue in two",
          prompt:
            "The first two people in `queue` can go in. Make the slice `now` with those two, and the slice `later` with everyone after them. The queue has at least two people",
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
              when: "there are only two people in the queue",
              before: `${FMT}

func main() {
	queue := []string{"Eka", "Fajar"}`,
              expected: "[Eka Fajar] []",
            },
          ],
          hints: [
            "You don't need a loop. Both new slices are a part of queue",
            "One part starts at the beginning and stops before position 2. At which position does the other part start?",
            "Write queue[:2] for the first part and queue[2:] for the second. When you leave out a number, it goes all the way to that end",
          ],
        },
        {
          kind: "quiz",
          title: "Change a slice inside a function",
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
          why: "The function does get a copy, but only of the slice itself: where it starts and how long it is. The copy shows the same array, so `prices[0] = 0` changes the value for both. A number on its own would have been copied",
        },
        {
          kind: "write",
          title: "Return the lowest prices",
          prompt:
            "Write the function `cheapest`. It takes a list of `prices` and a number `n`, and returns the `n` lowest prices, the lowest first. The list has at least `n` prices. `slices.Sort(list)` sorts a list, but it changes that list itself. The caller's list has to stay as it was",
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
              when: "only the lowest price is asked for",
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
            "Your function and the caller show the same array. So if you sort that one, the caller's list is sorted too",
            "Make a copy with its own array first. Which function from the reading step does that? After sorting the copy, you need its first n values",
            "Write own := slices.Clone(prices), then slices.Sort(own), and then return own[:n]",
          ],
        },
        {
          kind: "trace",
          title: "Which loop changes the slice",
          prompt:
            "Two loops try to double every price. Run them line by line and fill in the values, to see which loop changes `prices`",
          code: {
            lang: "go",
            src: `prices := []int{5, 8}
for _, p := range prices {
	p = p * 2
}
for i := range prices {
	prices[i] = prices[i] * 2
}
fmt.Println(prices)`,
          },
          watch: ["p", "prices[0]", "prices[1]"],
          asks: [
            {
              line: 3,
              round: 1,
              value: "p",
              why: "In every round, `p` gets a copy of a price. In the first round that was 5, and this line doubled the copy",
            },
            {
              line: 3,
              round: 2,
              value: "prices[1]",
              why: "`p` is a copy again, this time of the second price. The line gave `p` a new value, and the slice stayed as it was",
            },
            {
              line: 6,
              round: 1,
              value: "prices[0]",
              why: "`prices[i]` is the place in the slice itself, and not a copy. Here `i` is 0. The first loop never changed this price, so this is the first time it's doubled",
            },
            {
              line: 6,
              round: 2,
              value: "prices[1]",
              why: "`i` is 1 now, so this doubles the second price in the slice. The first loop only doubled a copy of it, so this is the first time it changes",
            },
          ],
        },
      ],
    },
    {
      slug: "append",
      title: "Add to a slice with append",
      summary:
        "Know what append returns, and when it changes someone else's slice",
      blocks: [
        {
          kind: "read",
          title: "append may need a bigger array",
          body: "`append(list, 4)` returns a slice with 4 added at the end. What it does depends on the room in the array. How many values fit is called the capacity, and `cap(list)` tells you.\n\nIs there room after the last value? Then `append` writes the new one there, in the same array. If the array is full, Go makes a longer one and copies everything into it. The old slice still shows the old array, so `more[0] = 99` doesn't change `list`.\n\nIn both cases, keep what comes back: `list = append(list, 4)`. You can also start from an empty slice, like `var empty []int`.\n\nIn the drawing, the quay is the array, and the frame is the slice.",
          figure: "new-quay",
          code: {
            lang: "go",
            src: `list := []int{1, 2, 3}  // the array is full
more := append(list, 4) // so this one gets a new array
more[0] = 99
fmt.Println(list, more) // [1 2 3] [99 2 3 4]

var empty []int // empty, without an array
empty = append(empty, 7, 8)
fmt.Println(empty, len(empty)) // [7 8] 2`,
          },
        },
        {
          kind: "write",
          title: "Keep only the adults",
          prompt:
            "Write the function `adults`. It takes a list of ages and returns a new list with only those that are 18 or more, in the same order. The caller's list has to stay as it was",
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
              when: "nobody is 18, or the list is empty",
              after: `
func main() {
	fmt.Println(adults([]int{6, 7, 6}), len(adults(nil)))
}`,
              expected: "[] 0",
            },
          ],
          hints: [
            "Start with an empty list, and add an age to it when it's 18 or more",
            "var out []int gives you an empty list. append returns the longer list and doesn't change out by itself, so what do you do with the result?",
            "Loop over ages with range. When age >= 18, write out = append(out, age). After the loop, return out",
          ],
        },
        {
          kind: "trace",
          title: "When append writes into another slice",
          prompt:
            "`first` is the start of `row`. Fill in the values to see when `append` changes `row` too",
          code: {
            lang: "go",
            src: `row := []int{1, 2, 3, 4}
first := row[:2]
first = append(first, 99)
row[0] = 7
long := append(row, 5)
long[0] = 8`,
          },
          watch: ["row[0]", "row[2]", "first[0]", "len(first)"],
          asks: [
            {
              line: 3,
              value: "row[2]",
              why: "`first` shows the first two places of `row`, and behind those there's still room. So `append` writes the new value in the next place, and that place belongs to `row` too",
            },
            {
              line: 4,
              value: "first[0]",
              why: "`first` and `row` show the same array. A change through one shows in the other",
            },
            {
              line: 6,
              value: "row[0]",
              why: "`row` was full when line 5 ran, so `append` copied everything to a new array for `long`. This line only changes that copy",
            },
          ],
        },
        {
          kind: "write",
          title: "Append without changing the other slice",
          prompt:
            "`first` is a part of `row`. Add `extra` at the end of `first`, but `row` has to stay as it is",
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
              when: "first has only one value",
              before: `${SLICES}

func main() {
	row := []int{7, 8, 9}
	first := row[:1]
	extra := 5`,
              expected: "[7 5] [7 8 9]",
            },
          ],
          hints: [
            "The place right after first belongs to row too. So first needs an array of its own before you add something",
            "In the lesson about slices that share values, one function copied the values into a new array",
            "Append extra to slices.Clone(first), and store the result in first again",
          ],
        },
        {
          kind: "write",
          title: "Remove one name from a list",
          prompt:
            "Write the function `without`. It takes a list of names and a position `at`, and returns the list without the name at that position. The caller's list has to stay as it was. `append(a, b...)` adds all values of `b` to `a`",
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
              when: "the first or the last name is removed",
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
            "The result has two parts: the names before the position, and the names after it",
            "Those parts are list[:at] and list[at+1:]. But if you append to list[:at], you write into the caller's array. What do you have to do first?",
            "Put slices.Clone(list[:at]) in out. Then return append(out, list[at+1:]...), with the three dots at the end",
          ],
        },
      ],
    },
    {
      slug: "maps",
      title: "Maps",
      summary: "Store values under a key, and count things with them",
      blocks: [
        {
          kind: "read",
          title: "A map stores values under a key",
          body: 'A map stores each value under a key. In `map[string]int`, the keys are texts and the values are whole numbers. `make` makes an empty map, and `delete` removes a key. In JavaScript you\'d use an object or a `Map`.\n\nWhen you ask for a key that isn\'t there, you get no error. You get the zero value of the type, so 0 for an `int`. In the code, `milk` is also 0, because it\'s sold out. To see the difference, take two results: `left, ok := stock["milk"]`. `ok` is true when the key is there.\n\nMissing keys being 0 is handy too: `counts["a"]++` works right away.\n\nA map has no fixed order. And after `b := a`, both names stand for the same map, so nothing is copied.',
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
var none map[string]int        // not made yet, so you can only read it
fmt.Println(none["a"])         // 0`,
          },
        },
        {
          kind: "write",
          title: "Count the votes for each drink",
          prompt:
            "Every item in `votes` is one vote for a drink. Make the map `counts`, with the name of each drink as the key and its number of votes as the value",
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
            "Go through the votes one by one. Each vote adds 1 to the number of one drink",
            "A drink that isn't in the map yet counts as 0, so you don't have to check for that. But the map has to exist before you can write in it",
            "Make the map with counts := make(map[string]int). Then loop over votes with range, and write counts[v]++",
          ],
        },
        {
          kind: "write",
          title: "Free, or not on the menu",
          prompt:
            "`menu` has the price of every drink. Print the price of `item`, or `not on the menu` when it isn't there. Water is on the menu and costs 0",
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
            "For cola and for water, menu[item] is 0. So the price alone doesn't tell you if the drink is on the menu",
            "You can take two results from a map. What does the second one tell you?",
            "Write price, ok := menu[item]. When ok is false, print not on the menu. Otherwise, print price",
          ],
        },
        {
          kind: "quiz",
          title: "The order of a map",
          question:
            "You run this program ten times. In which order does it print the names?",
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
          why: "A loop over a map starts at a random place. Go does that on purpose, so nobody writes code that needs a certain order. Don't be fooled by `fmt.Println(ages)`: when you print the whole map at once, Go does sort the keys",
        },
        {
          kind: "write",
          title: "Print a map sorted by name",
          prompt:
            "Print every name in `ages` with its age, one per line, sorted by name. `slices.Sorted(maps.Keys(m))` returns the keys of a map `m` as a sorted list",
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
              when: "there are four other people",
              before: `${top("fmt", "maps", "slices")}

func main() {
	ages := map[string]int{"Zoe": 1, "Eka": 40, "Mira": 7, "Dodi": 3}`,
              expected: "Dodi 3\nEka 40\nMira 7\nZoe 1",
            },
          ],
          hints: [
            "The map has no order, but a sorted list of its keys does. So loop over that list",
            "The list has only the names. How do you get the age for a name from the map?",
            "Loop with for _, name := range slices.Sorted(maps.Keys(ages)), and print name and ages[name]",
          ],
        },
        {
          kind: "quiz",
          title: "A map made with only var",
          question: "What happens when you run this code?",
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
          why: "`var seen map[string]bool` doesn't make a map yet, so `seen` is nil. Reading from a nil map gives the zero value, here false. Writing to it stops the program, and Go calls that a panic. Make the map with `make` first. A nil slice is different, because `append` makes an array when it needs one",
        },
      ],
    },
    {
      slug: "letters",
      title: "Letters, bytes and runes",
      summary: "Count and cut text without breaking a letter",
      blocks: [
        {
          kind: "read",
          title: "One letter can take several bytes",
          body: 'Go stores a string as bytes. A byte is a number from 0 to 255. An `a` fits in one byte, but an `é` needs two, and an emoji three or more. `len` counts bytes, so `len("café")` is 5.\n\nOne whole character is called a rune. With `range` on a string, each round gives you a rune and the position of its first byte. In `né!`, the `é` starts at position 1 and takes two bytes, so the `!` is at 3. `string(r)` turns a rune into text.\n\nWhen you want to count, pick or cut letters, turn the string into a `[]rune` first. Then every position is one rune, so `letters[3]` is the `é`. Careful: some emoji, and some letters with an accent, are made of several runes.',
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
          title: "Cut a name after 3",
          question: "What does this print?",
          code: {
            lang: "go",
            src: 'name := "Zoë"\nfmt.Println(name[:3])',
          },
          options: ["Zoë, the whole name", "Zo and a broken letter", "Zo"],
          answer: 1,
          why: "`name[:3]` cuts after 3 bytes. Z and o take one byte each, and ë takes two, so the cut goes through the middle of the ë. Half a letter isn't a valid character, and it shows up as a question mark or an empty box",
        },
        {
          kind: "write",
          title: "The first letter of a name",
          prompt:
            "Write the function `initial`. It takes a name and returns its first letter as a text, also when that letter takes more than one byte, like `É`. For an empty name it returns an empty text",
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
            "name[0] gives you one byte, but É takes two. So you need the first rune",
            "[]rune(name) gives you a list with the letters. With an empty name that list is empty too, and then there's no first one to take",
            'Write letters := []rune(name). When len(letters) is 0, return "". Otherwise, return string(letters[0])',
          ],
        },
        {
          kind: "write",
          title: "Shorten a long title",
          prompt:
            "Write the function `shorten`. It takes a `title` and a number `most`. When the title has more than `most` letters, it returns the first `most` letters with `...` after them. Otherwise it returns the title as it is. Letters like è and û count as one",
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
              when: "the title has exactly the most letters allowed",
              after: `
func main() {
	fmt.Println(shorten("déjà", 4), shorten("déjà", 3))
}`,
              expected: "déjà déj...",
            },
          ],
          hints: [
            "len(title) counts bytes, and title[:most] cuts between bytes. You need both of them to work with letters",
            "Turn the title into a []rune first. Then len counts letters, and [:most] takes whole letters",
            'Write letters := []rune(title). When len(letters) <= most, return title. Otherwise, return string(letters[:most]) + "..."',
          ],
        },
      ],
    },
    {
      slug: "structs",
      title: "Structs",
      summary: "Make a type with fields, for data that belongs together",
      blocks: [
        {
          kind: "read",
          title: "A struct keeps fields together",
          body: 'A struct is a value with several fields, like an object in JavaScript. In Go you describe it first: `type Book struct` makes a new type, and each field has a name and a type.\n\n`Book{Title: "Dune", Pages: 412}` makes a book. A field you leave out gets its zero value, so `Read` is `false`. With a dot you read or change a field, like `dune.Pages = 420`. In `Printf`, `%+v` prints a struct with the names of its fields.\n\nA struct is copied like a number. After `b := a`, `b` has its own fields. But when a field is a slice or a map, both copies share what\'s in it.\n\nIn the last lines, `[]Book` is a list of books. You may leave out the field names there.',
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

	// Without names, the values go in the order of the fields.
	shelf := []Book{dune, {"Emma", 474, true}}
	fmt.Println(shelf[1].Title) // Emma
}`,
          },
        },
        {
          kind: "write",
          title: "Make a type for songs",
          prompt:
            "Write the type `Song`. It needs the three fields that `main` uses, each with the type that fits. `Seconds` is a whole number",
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
              when: "only the title is filled in",
              after: `
func main() {
	s := Song{Title: "Rain"}
	fmt.Printf("%q %q %d\\n", s.Title, s.Artist, s.Seconds)
}`,
              expected: '"Rain" "" 0',
            },
          ],
          hints: [
            "The names of the fields are in main. For each one, look at what's filled in to choose its type",
            "The first line has the word type, the name, the word struct and a {. Each field gets its own line, without commas",
            "Between the curly braces of type Song struct, write Title string, Artist string and Seconds int, each on its own line",
          ],
        },
        {
          kind: "quiz",
          title: "Assign a struct to another variable",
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
          why: "`b := a` copies the whole struct, so `b` has a title of its own. Changing it leaves `a` as it was. In JavaScript, `a` and `b` would stand for the same object, and this would print Emma",
        },
        {
          kind: "write",
          title: "Find the longest song",
          prompt:
            "Write the function `longest`. It takes a list of songs and returns the one with the most `Seconds`. For an empty list, it returns a `Song` with only zero values",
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
              when: "the first song is the longest",
              after: `
func main() {
	fmt.Println(longest([]Song{{"Long", "Eka", 500}, {"Short", "Eka", 20}}).Title)
}`,
              expected: "Long",
            },
          ],
          hints: [
            "Go through the songs, and keep the longest one so far in a variable",
            "var best Song makes a song with 0 seconds, so every real song is longer. What does the function return then, when the list is empty?",
            "Loop over songs with range. When s.Seconds > best.Seconds, put s in best. After the loop, return best",
          ],
        },
        {
          kind: "write",
          title: "Change structs in a slice",
          prompt:
            "Set `Read` to `true` for every book in `books` with fewer than 100 pages. The last line prints `books`, so the change has to be in that slice",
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
            "In for _, b := range books, b is a copy of a book. Changing the copy doesn't change the slice",
            "You had the same problem when you doubled the prices in a slice. There the second loop used the position",
            "Loop with for i := range books. When books[i].Pages is under 100, set books[i].Read to true",
          ],
        },
        {
          kind: "quiz",
          title: "Change a struct from a map",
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
          why: '`fleet["Luna"]` gives you a copy, so `b.Fuel = 100` only changes that copy. Writing `fleet["Luna"].Fuel = 100` doesn\'t work either. The program doesn\'t build, and Go says: cannot assign to struct field fleet["Luna"].Fuel in map. So change the copy and put it back in the map: `fleet["Luna"] = b`',
        },
        {
          kind: "write",
          title: "Sell an item from the stock",
          prompt:
            "Write the function `sell`. It takes a map `stock` and the name of an item. `Left` is how many of an item there still are. When there's at least one, it lowers `Left` by 1 in the map and returns `true`. When there are none left, or the item isn't in the map, it changes nothing and returns `false`",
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
              when: "there are still several left",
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
            "First find out if you can sell the item. What does the map give you for an item that isn't there, and what's its Left?",
            "What you take out of the map is a copy. After you change it, how does the change get into the map?",
            "Write item := stock[name]. When item.Left is 0, return false. Then lower item.Left by 1, write stock[name] = item, and return true",
          ],
        },
      ],
    },
    {
      slug: "pointers",
      title: "Pointers",
      summary: "Let a function change the real value, and not a copy",
      blocks: [
        {
          kind: "read",
          title: "A pointer leads to the real value",
          body: "When you give a struct to a function, the function gets a copy. Its changes are gone when the function is done. To let it change your struct, give it a pointer. That's a value that says where another value is in memory.\n\n`&boat` makes a pointer to `boat`. The type of that pointer is `*Boat`. In `fill`, `b.Fuel = 100` follows the pointer and changes the real boat. A pointer that points to nothing is `nil`. Asking a nil pointer for a field stops the program with a panic.\n\nIn the drawing, `fill(boat)` first gets a copy of the boat. Then `fill(&boat)` gets a rope that's tied to the real one, and that rope is the pointer. In the code, `same` points to `boat` too.",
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
          title: "Rename a boat",
          prompt:
            "Write the function `rename`. It takes a pointer to a boat and a new name, and gives the boat that name. It returns nothing. `main` prints the boat afterwards, so the real boat has to change",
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
              when: "the boat is in a slice",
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
            "Look at how main calls rename. What does the & in front of boat make?",
            "The type of a pointer to a Boat is written with a * in front of Boat. After that you use a dot, just like with the boat itself",
            "The first line is func rename(b *Boat, name string). Inside, put name in b.Name",
          ],
        },
        {
          kind: "write",
          title: "Return a pointer into a list",
          prompt:
            "Write the function `find`. It takes a list of boats and a name, and returns a pointer to the boat with that name in the list. The caller can then change the real boat. When there's no boat with that name, it returns `nil`",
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
              when: "it's the first boat, or the list is empty",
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
            "The pointer has to lead to the boat in the list. A pointer to a copy of that boat would be useless to the caller",
            "In for _, b := range boats, b is a copy, so &b leads to the copy. With the position you can get to the boat in the list",
            "Loop with for i := range boats. When boats[i].Name is the name, return &boats[i]. After the loop, return nil",
          ],
        },
        {
          kind: "quiz",
          title: "A pointer, and then an append",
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
          why: "The array of `boats` was full, so `append` made a longer one and copied the boats into it. `first` still points to the boat in the old array, so `first.Fuel = 100` doesn't change `boats`. Don't keep a pointer into a slice when you still want to append. Get a new one after that",
        },
        {
          kind: "sort",
          title: "A copy or a pointer",
          question:
            "Each of these is the job of a function that gets a struct. What should you give it?",
          groups: ["A copy", "A pointer"],
          items: [
            {
              text: "Print a receipt for an order",
              group: 0,
              why: "The function only reads the order. Nothing about it has to change",
            },
            {
              text: "Take one ticket off the number a counter has left",
              group: 1,
              why: "The number has to be lower for the next customer, so the function changes the real value",
            },
            {
              text: "Say which of two dates is earlier",
              group: 0,
              why: "It only reads two small values and returns an answer",
            },
            {
              text: "Fill in the settings that the rest of the program uses",
              group: 1,
              why: "The rest of the program reads these settings later, so they have to be in the real struct",
            },
            {
              text: "Work out the area of a room",
              group: 0,
              why: "Working out the area doesn't change anything about the room",
            },
          ],
          hint: "After the call, does the caller have to see that something changed?",
        },
      ],
    },
    {
      slug: "methods",
      title: "Methods",
      summary: "Write functions that belong to a type",
      blocks: [
        {
          kind: "read",
          title: "A method is a function of a type",
          body: "A method is a function that belongs to a type. You write that type in front of the name, in parentheses of its own: `func (c *Counter) Click()`. You call it with a dot: `c.Click()`. Inside the method, `c` is the counter it was called on. That's called the receiver, and in JavaScript it's `this`.\n\n`Click` changes the counter, so its receiver is a pointer, `*Counter`. You don't have to write `&c` in the call, because Go does that for you.\n\n`Total` only reads, so it doesn't need a pointer. Still, when one method of a type has a pointer, most people use it for all of them. Then you never have to look up which is which.\n\nIn the code, `Click` runs twice, so `Total` returns 2.",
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
          title: "Click without the star",
          question:
            "In this code, the receiver of `Click` is `Counter`, without the `*`. What does it print?",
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
          why: "Without the `*`, the receiver is a copy, like any other struct you give to a function. Each `Click` adds 1 to its own copy, and that copy is gone afterwards. So `c` in `main` never changes",
        },
        {
          kind: "write",
          title: "Fill a tank up to its size",
          prompt:
            "Write the method `Fill` for `Tank`. It takes a whole number of liters and adds them to `liters`. The tank can never hold more than `size`, so what doesn't fit is lost. `Fill` returns nothing",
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
              when: "the liters fit exactly",
              after: `
func main() {
	t := Tank{size: 40, liters: 10}
	t.Fill(30)
	fmt.Println(t.liters, t.size)
}`,
              expected: "40 40",
            },
            {
              when: "one fill is more than the whole tank",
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
            "After Fill, the tank itself has to be fuller. So should the receiver be a copy or a pointer?",
            "In front of the name you write (t *Tank). Then add the liters, and check if it's more than the size now",
            "The first line is func (t *Tank) Fill(liters int). Add liters to t.liters. When that's more than t.size, set t.liters to t.size",
          ],
        },
        {
          kind: "write",
          title: "Choose how a tank is printed",
          prompt:
            "When a value has a method `String() string`, `fmt.Println` calls it and prints the text it returns. Write that method for `Tank`, so a tank is printed like `30 of 50 liters`. `main` gives `Println` a pointer to a tank",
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
              when: "the tank is empty",
              after: `
func main() {
	fmt.Println("Now:", &Tank{size: 8})
}`,
              expected: "Now: 0 of 8 liters",
            },
          ],
          hints: [
            "Your own code never calls this method. fmt looks for it by its name, so the name and the types have to be exactly right",
            "The method returns the text and prints nothing itself. Which function from fmt returns a text with values in it?",
            'The first line is func (t *Tank) String() string. Inside, return fmt.Sprintf("%d of %d liters", t.liters, t.size)',
          ],
        },
        {
          kind: "read",
          title: "Embed one struct in another",
          body: "A struct can have another struct as a field. When that field has a name, like `Home Address`, you go through the name: `ana.Home.City`.\n\nYou can also write only the type, without a name. That's called embedding. Then the fields and methods of the inner struct can be used on the outer one. In the code, `Ferry` embeds `Boat`. So `f.Fill()` works and is short for `f.Boat.Fill()`, and `f.Name` is short for `f.Boat.Name`.\n\nIt looks like a class in JavaScript that extends another one, but there's a difference. A `Ferry` has a `Boat` inside it, and it isn't a `Boat` itself. For Go they're two separate types.",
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
          title: "A Ferry where a Boat is asked for",
          question: "What happens when you run this code?",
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
            "It prints is out, with no name in front",
            "It doesn't build",
          ],
          answer: 2,
          why: "`launch` asks for a `Boat`. A `Ferry` has a `Boat` inside it, but its own type is `Ferry`, so the program doesn't build. With a ferry `f` you can give it the boat inside: `launch(f.Boat)`. For a function that takes several types, Go has interfaces, and that's the next lesson",
        },
        {
          kind: "write",
          title: "A member is a person with points",
          prompt:
            "Write the type `Member`. It embeds `Person` and has a field `Points`, a whole number. After that, `main` can call `m.Hello()` right on the member",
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
              when: "the name is changed on the member",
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
            "The struct has two parts: a person and a number. Only the number gets a field name of its own",
            "main calls m.Hello(), without m.Person in between. How did Ferry in the reading step make that possible?",
            "In type Member struct, write Person alone on the first line, and Points int on the second",
          ],
        },
      ],
    },
    {
      slug: "interfaces",
      title: "Interfaces",
      summary: "Write one function that works for many types",
      blocks: [
        {
          kind: "read",
          title: "An interface asks for methods",
          body: "An interface is a type that lists methods. `Priced` has one: `Price() int`. Every type with that method fits, and you don't write that down anywhere. So `total` can take a list with a `Tea` and a `Book` in it. It only uses `Price`, and both have that. The tea is 2 × 3 = 6 and the book is 12, together 18.\n\nIn the drawing, the ring is the interface, and the hook is the method `Price()`. Every boat with that hook can tie up.\n\nWatch the receiver. Here `Price` has `Tea` as its receiver, so a `Tea` fits. If it was `*Tea`, only a pointer like `&Tea{2}` would fit.",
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
          title: "Make Cake fit the interface",
          prompt:
            "`total` takes a list of `Priced` values. Make sure a `Cake` fits in that list too. One slice of cake costs 4, and `Slices` is the number of slices",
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
              when: "there's only cake",
              after: `
func main() {
	fmt.Println(total([]Priced{Cake{5}}))
}`,
              expected: "20",
            },
          ],
          hints: [
            "Look at what the interface Priced asks for. Tea has it, and Cake doesn't have it yet",
            "You don't have to write anywhere that Cake is Priced. It only needs a method with the right name and result. In this list there's a Cake and not a pointer, so what should the receiver be?",
            "The first line is func (c Cake) Price() int. Inside, return c.Slices * 4",
          ],
        },
        {
          kind: "quiz",
          title: "When Go checks if a type fits",
          question:
            "You never write anywhere that `Cake` fits `Priced`. When does Go check if it does?",
          options: [
            "While it builds, when a Cake is used as a Priced",
            "While it runs, at the first call of Price",
            "Never, because Cake has to say that it's Priced first",
          ],
          answer: 0,
          why: "The compiler compares the methods at the place where you use a `Cake` as a `Priced`. When a method is missing, the program doesn't build, and the error says which one. So you find the mistake before anyone uses the program",
        },
        {
          kind: "write",
          title: "Write an interface for things that speak",
          prompt:
            "`announce` has to take a `Dog`, a `Robot`, and any other type that can speak. Write the interface `Speaker` that it uses. Ask for no more than `announce` needs",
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
            "Look at what announce does with s. The interface only has to list that",
            "In an interface you write a method without func and without its code: the name, what goes in, and the type of the result. What does Speak return in Dog and Robot?",
            "In type Speaker interface { }, write one line: Speak() string",
          ],
        },
        {
          kind: "write",
          title: "A clock for testing",
          prompt:
            "`greet` takes a `Clock` and says something else in the morning than later in the day. To test it, you don't want to wait for the right hour. Write the type `Fixed`, a clock whose `Hour` always returns the hour it was made with. `main` shows how it's made",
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
            "You need two things: a type that keeps an hour, and the method that makes it fit Clock",
            "The name of the field is in main, between the curly braces. The method you need is in the interface Clock",
            "Write type Fixed struct with the field hour int. Then write func (f Fixed) Hour() int, which returns f.hour",
          ],
        },
        {
          kind: "read",
          title: "Find out which type is inside",
          body: "A variable with an interface type can hold values of many types. `any` is an interface without methods, so every value fits in it. Before you can calculate with such a value, you have to find out its type.\n\n`n, ok := x.(int)` asks if there's an `int` in `x`. This is a type assertion. If there isn't, `ok` is false and `n` is 0. Take both results, because with only one, the wrong type gives a panic.\n\nTo check several types, use a type switch: `switch v := x.(type)`. Each `case` names a type, and in that case `v` has that type. So for `describe(4)`, `v` is an `int`. 2.5 is a `float64`, which has no case here, so `default` runs.",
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
          title: "Read a size of any type",
          prompt:
            'A form sends a size as a number like 40, or as a text like `"42"`. Write the function `size`. It takes a value of type `any` and returns the size as a whole number. For a text that isn\'t a number, and for any other type, it returns `-1`',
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
              when: "the text is large, or the size is 0 or 2.5",
              after:
                '\nfunc main() {\n\tfmt.Println(size("large"), size(0), size("0"), size(2.5))\n}',
              expected: "-1 0 0 -1",
            },
          ],
          hints: [
            "What you do depends on the type inside x. So find that out first",
            "Use a type switch with v := x.(type). In case int, v is a number already. In case string, you still have to turn the text into a number, and that can fail",
            "In case int, return v. In case string, write n, err := strconv.Atoi(v) and return n when err is nil. After the switch, return -1",
          ],
        },
      ],
    },
    {
      slug: "errors",
      title: "Return errors",
      summary:
        "Return an error when something fails, and check it after the call",
      blocks: [
        {
          kind: "read",
          title: "An error is a value you return",
          body: "In JavaScript, a function throws an error and `catch` gets it somewhere else. In Go, an error is a normal value. A function that can fail returns an `error` as its last result, and that's `nil` when all went well. `errors.New` makes an error with the text you give it.\n\nRight after the call, you check if `err` isn't `nil`. Then you deal with it there, or you return it to the function that called yours. That's more lines than `try` and `catch`, but you can see every place where something can fail.\n\nIn the code, 80 is more than the balance of 50. So `withdraw` returns the balance unchanged, together with an error. `main` prints that error and stops.",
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
          title: "Turn a text into an age",
          prompt:
            "Write the function `parseAge`. It takes a text and returns the age as a whole number, and an error. When all is well, the error is `nil`. When the text isn't a number, return 0 and the error that `strconv.Atoi` gives. When the number is below 0, return 0 and a new error with the text `below zero`",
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
              when: "a baby of 0 years old",
              after: `
func main() {
	age, err := parseAge("0")
	fmt.Println(age, err)
}`,
              expected: "0 <nil>",
            },
            {
              when: "the number is too big for an int",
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
            "Two things can go wrong here: the text isn't a number, or the number is below 0. Check them one after the other",
            "For the first one you already have an error, so return that. For the second one you make it with errors.New. What's the second value when nothing went wrong?",
            'Write age, err := strconv.Atoi(text). When err isn\'t nil, return 0, err. When age < 0, return 0, errors.New("below zero"). At the end, return age, nil',
          ],
        },
        {
          kind: "quiz",
          title: "An error that isn't checked",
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
            "disk is full, and then the program stops",
            "Nothing, because it doesn't build",
            "Saved",
          ],
          answer: 2,
          why: "`save` returns an error, but `main` doesn't look at it. An error doesn't stop the program by itself, so the next line runs and prints Saved, although nothing was saved. Go also lets you build this. A tool like errcheck finds calls where the error is ignored",
        },
        {
          kind: "write",
          title: "Add up prices until one is wrong",
          prompt:
            "Write the function `sum`. It takes a list of prices as texts, and returns their total as a whole number, and an error. When all prices are numbers, the error is `nil`. At the first price that isn't a number, it stops and returns 0 and the error from `strconv.Atoi`",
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
              when: "the list is empty",
              after: "\nfunc main() {\n\tfmt.Println(sum(nil))\n}",
              expected: "0 <nil>",
            },
            {
              when: "the first price is too big for an int",
              after:
                '\nfunc main() {\n\tfmt.Println(sum([]string{"99999999999999999999", "5"}))\n}',
              expected:
                '0 strconv.Atoi: parsing "99999999999999999999": value out of range',
            },
          ],
          hints: [
            "Go through the prices like in any sum, but turn each text into a number first. That can fail, so check it in every round",
            "A return inside the loop ends the whole function, so the prices after it are skipped. What do you return there?",
            "In the loop, write price, err := strconv.Atoi(text). When err isn't nil, return 0, err. Otherwise, add price to total. After the loop, return total, nil",
          ],
        },
        {
          kind: "sort",
          title: "An error or a panic",
          question:
            "Besides errors, Go has `panic`. It stops the program, unless something catches it, and it's meant for mistakes in the code itself. Which of the two fits here?",
          groups: ["Return an error", "Use panic"],
          items: [
            {
              text: "The wifi drops while the menu is loading",
              group: 0,
              why: "Wifi can always drop, even when the code is fine. The caller can try again",
            },
            {
              text: "The code asks for position 5 of a list with 3 values",
              group: 1,
              why: "Whoever wrote this counted wrong. If the program goes on, nobody notices the mistake",
            },
            {
              text: "A customer types a birthday where the price goes",
              group: 0,
              why: "People make typing mistakes. The program should tell them, and let them try again",
            },
            {
              text: "The bank refuses a card",
              group: 0,
              why: "Nothing in the code is broken. A refused card is one of the normal answers of a bank",
            },
            {
              text: "Code writes into a map that nobody ever made",
              group: 1,
              why: "No customer can cause this or fix it. Whoever wrote the code forgot to make the map",
            },
          ],
          hint: "Can this also happen when there isn't a single mistake in the code?",
        },
        {
          kind: "read",
          title: "Run something at the end with defer",
          body: 'Some things have to be closed again, like a file. `defer` in front of a call saves that call until the function ends. It runs at every `return`, after the last line, and even after a panic. So you write the closing right below the opening, and it can\'t be forgotten.\n\nIn the code, `visit("cellar")` prints `too dark` and returns early. `close cellar` is still printed after that, because of the `defer`.\n\nThe values between the parentheses are worked out on the line with `defer`, and not at the end. When a function has more than one `defer`, the last one runs first. That way things close in the opposite order of how they were opened.',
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
          kind: "write",
          title: "Always close the room again",
          prompt:
            "Write the function `visit`. It takes the name of a room and returns an error. First it opens the room with `open`. When that fails, it returns that error, and doesn't search or shut anything. Otherwise it returns what `search` returns, and the room is always closed with `shut`, even when `search` panics",
          lang: "go",
          fold: top("errors", "fmt"),
          before: `${top("errors", "fmt")}

func open(room string) error {
	if room == "vault" {
		return errors.New("no key")
	}
	fmt.Println("open", room)
	return nil
}

func search(room string) error {
	if room == "cellar" {
		return errors.New("too dark")
	}
	fmt.Println("found a lamp")
	return nil
}

func shut(room string) { fmt.Println("shut", room) }`,
          after: `
func main() {
	fmt.Println(visit("attic"))
	fmt.Println(visit("vault"))
}`,
          solution: `
func visit(room string) error {
	if err := open(room); err != nil {
		return err
	}
	defer shut(room)
	return search(room)
}`,
          expected: "open attic\nfound a lamp\nshut attic\n<nil>\nno key",
          cases: [
            {
              when: "the search returns an error",
              after: '\nfunc main() {\n\tfmt.Println(visit("cellar"))\n}',
              expected: "open cellar\nshut cellar\ntoo dark",
            },
            {
              when: "the search panics, and main catches it",
              before: `${top("errors", "fmt")}

func open(room string) error {
	if room == "vault" {
		return errors.New("no key")
	}
	fmt.Println("open", room)
	return nil
}

func search(room string) error { panic("the floor gave way") }

func shut(room string) { fmt.Println("shut", room) }`,
              after: `
func main() {
	defer func() { fmt.Println("saved,", recover()) }()
	fmt.Println(visit("attic"))
}`,
              expected: "open attic\nshut attic\nsaved, the floor gave way",
            },
          ],
          hints: [
            "There are three calls: open, search and shut. The first one decides if the other two happen at all",
            "You return what search gives, and after a return no line runs anymore. So how do you save the call of shut for the end, and where do you write that?",
            "Write if err := open(room); err != nil, and return err in it. Then write defer shut(room), and below that return search(room)",
          ],
        },
      ],
    },
    {
      slug: "wrap",
      title: "Add context to an error",
      summary: "Say what went wrong and where, and keep the first error inside",
      blocks: [
        {
          kind: "read",
          title: "Wrap an error to say where it happened",
          body: "The error `parsing \"\": invalid syntax` doesn't tell you which price or which file it's about. So before you return an error, you can add what you were doing: `fmt.Errorf(\"open menu: %w\", err)`. That's called wrapping. It makes a new error with that text in front, and `%w` keeps the old error inside.\n\nBecause the old error is still inside, `errors.Is(err, ErrSoldOut)` finds it, however many times it was wrapped. With `==` that doesn't work, because the wrapped error is a new value.\n\nIn the code, `order` wraps `ErrSoldOut`, so the message is `order tea: sold out`. Print an error only in the place that deals with it in the end. Otherwise the same problem shows up in the log several times.",
          code: {
            lang: "go",
            src: `var ErrSoldOut = errors.New("sold out")

func order(item string) error {
	return fmt.Errorf("order %s: %w", item, ErrSoldOut)
}

func main() {
	err := order("tea")
	fmt.Println(err)                        // order tea: sold out
	fmt.Println(err == ErrSoldOut)          // false, it's wrapped
	fmt.Println(errors.Is(err, ErrSoldOut)) // true
}`,
          },
        },
        {
          kind: "write",
          title: "Say which price was wrong",
          prompt:
            "Write the function `price`. It takes the name of an item and its price as a text, and returns the price as a whole number, and an error. When the text isn't a number, it returns 0 and an error. That error starts with the words price of, the item and a colon, like `price of tea:`, and then comes the error from `strconv.Atoi`. `errors.Is` still has to find that first error",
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
              when: "cocoa has an empty text as its price",
              after: `
func main() {
	_, err := price("cocoa", "")
	fmt.Println(err, errors.Is(err, strconv.ErrSyntax))
}`,
              expected:
                'price of cocoa: strconv.Atoi: parsing "": invalid syntax true',
            },
            {
              when: "the number is too big for an int",
              after: `
func main() {
	n, err := price("tea", "99999999999999999999")
	fmt.Println(n, errors.Is(err, strconv.ErrRange))
}`,
              expected: "0 true",
            },
          ],
          hints: [
            "It's almost the same as parseAge. Only the error you return when the text isn't a number is different",
            "The text of the new error has two placeholders: one for the item, and one for the old error. Which one keeps the old error inside?",
            'When err isn\'t nil, return 0 and fmt.Errorf("price of %s: %w", item, err)',
          ],
        },
        {
          kind: "write",
          title: "Choose a message for each error",
          prompt:
            "`err` is what came back from an order. Print `Coming up` when there's no error. Print `Try again tomorrow` when it's `ErrSoldOut`, also when that was wrapped. For every other error, print `Call us`",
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
              when: "there's no error",
              before: `${top("errors", "fmt")}

var ErrSoldOut = errors.New("sold out")

func main() {
	var err error`,
              expected: "Coming up",
            },
            {
              when: "it's a very different error",
              before: `${top("errors", "fmt")}

var ErrSoldOut = errors.New("sold out")

func main() {
	err := errors.New("order tea: fire in the kitchen")`,
              expected: "Call us",
            },
            {
              when: "it's another error that happens to have the same words in it",
              before: `${top("errors", "fmt")}

var ErrSoldOut = errors.New("sold out")

func main() {
	err := errors.New("order tea: no paper left to print sold out signs")`,
              expected: "Call us",
            },
          ],
          hints: [
            "There are three messages, and only one may be printed. You can use if and else if, or a switch",
            "The error can be wrapped, so == doesn't find the one inside. Which function does?",
            "Check err == nil first, and then errors.Is(err, ErrSoldOut). Everything else gets Call us",
          ],
        },
        {
          kind: "read",
          title: "Make your own type of error",
          body: "`error` is an interface with one method: `Error() string`. So every type with that method can be an error, also a struct of your own. That's handy when the caller needs more than a text. In the code, `TooLongError` has a field `Most`, the number of letters that are allowed.\n\nTo get your error back out, use `errors.AsType`. Between the `[ ]` you write the type you're looking for. It looks through all the wrapped errors, and returns two results: the error, and whether it was found.\n\nHere the error was wrapped in `save title:`, and `AsType` still finds the `*TooLongError` inside. After that, `long.Most` gives you the 80.",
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
	// Since Go 1.26. In older code you'll see errors.As
	if long, ok := errors.AsType[*TooLongError](err); ok {
		fmt.Println("At most", long.Most) // At most 80
	}
}`,
          },
        },
        {
          kind: "write",
          title: "An error that knows the amount",
          prompt:
            "Write the type `ShortByError`, an error with one field: `Amount`, the money that's missing, a whole number. Its message is the amount and the word short, like `13 short`. `pay` returns a pointer to it",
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
              when: "the amount is 1, and nothing is wrapped",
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
            "You need two things: a struct with the field, and the method that every error has",
            "pay returns &ShortByError, which is a pointer, so the receiver is *ShortByError. What does the method have to be called, and what does it return?",
            'Write type ShortByError struct with Amount int. Then write func (e *ShortByError) Error() string, which returns fmt.Sprintf("%d short", e.Amount)',
          ],
        },
        {
          kind: "essay",
          title: "A log that doesn't say enough",
          question:
            'One night, the log of your program has the same line a hundred times: `strconv.Atoi: parsing "": invalid syntax`. Nobody can tell which price it\'s about. A teammate wants to print the error in every function before returning it. What would you do instead, and why is that better?',
          points: [
            "Put words in front of the error with fmt.Errorf and %w on the way up, so one message says what was being done and with what",
            "Only the place that finally deals with the error prints it. Printing it in every function gives the same error many times",
            "With %w the first error stays inside, so code further up can still ask with errors.Is what it was",
          ],
          sample:
            'I\'d wrap the error in every function that returns it, like fmt.Errorf("price of %s: %w", item, err). Then one line in the log says everything: load menu: price of tea: strconv.Atoi: parsing "": invalid syntax. Only the place that deals with the error in the end prints it, for example main. If every function prints it, one problem is in the log five times. And because of %w, the first error stays inside, so the code can still check with errors.Is what it was.',
        },
      ],
    },
    {
      slug: "packages",
      title: "Split code into packages",
      summary: "Decide what other code can use, and what stays inside",
      blocks: [
        {
          kind: "read",
          title: "A capital letter makes a name public",
          body: "A bigger Go program is split into packages, and each folder is one package. A name that starts with a capital letter is exported, so other packages can use it. A name with a small letter only works inside its own package. That's why it's `fmt.Println`, with a capital P. In JavaScript you write `export` for this.\n\nIn the code, `Total` is exported and `discount` isn't. Other code can call `cart.Total`, but with `cart.discount` it doesn't build. So you can change `discount` later without breaking other people's code.\n\nTo use your own package, import it with the name of your project, which is in the file `go.mod`, and then the folder: `example.com/cart`.",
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
          title: "Use a function from another package",
          prompt:
            "The package `cart` can add up prices and take the discount off. Print the total of `prices` with it. The import is there already",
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
              when: "there's only one price",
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
            "Look at the two functions in cart.go. Which one can you use from another package?",
            "In your code you write the name of the package, a dot, and then the name of the function, like with fmt",
            "Call cart.Total(prices), and print the result with fmt.Println",
          ],
        },
        {
          kind: "write",
          title: "A lock that keeps its code secret",
          prompt:
            "Write the package `lock`, the way `main.go` uses it. It has a type `Lock`, which keeps a secret code, a whole number. The function `New` takes a code and returns a pointer to a lock with that code. The method `Open` takes a code and returns `true` when it's the right one. Other packages must not be able to read the secret code",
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
            // A field with a capital, or a method with one that hands the number out.
            match:
              /^(?![\s\S]*\bstruct\s*\{(?:[^}]*[\n;])?\s*[A-Z])(?![\s\S]*\bfunc\s*\([^)]*\)\s*[A-Z]\w*\(\s*\)\s*int\b)/,
            say: "It works, but main can read the secret code too. A name that starts with a capital letter can be used from outside. So start the field with a small letter, and don't write a method that returns the code",
          },
          hints: [
            "main uses three names, so those are exported. The secret code has to stay inside the package",
            "Lock is a struct with one field, and that field starts with a small letter. main can't fill it in then, so which function does that?",
            "Write type Lock struct with code int. New(code int) *Lock returns &Lock{code: code}. The method Open(code int) bool, with receiver (l *Lock), returns code == l.code",
          ],
        },
        {
          kind: "quiz",
          title: "What main can do with a Cart",
          question:
            "The package `cart` has this code. In `main`, the variable `c` is a pointer to a `Cart`. What can `main` do with it?",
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
            "Everything, because Cart starts with a capital letter",
            "Use c.Owner and call c.Add, but not use c.items",
            "Only call c.Add",
          ],
          answer: 1,
          why: "Go looks at every name separately, also at fields and methods. `Owner` and `Add` start with a capital letter, so `main` can use them. `items` starts with a small one, so `main` can only put something in it by calling `Add`",
        },
        {
          kind: "essay",
          title: "Every name with a capital letter",
          question:
            "A teammate starts every name in a package with a capital letter, to be safe. That way, other code can always use whatever it needs. What problems does that cause, and what would you tell them?",
          points: [
            "Once others can use a name, they will, and then you can't change or remove it without breaking their code",
            "With only a few names on the counter, it's clear how the package is meant to be used",
          ],
          sample:
            "When a name starts with a capital letter, other code can use it, and then somebody will. After that I can't rename or change it without breaking their code. With only a few exported names, it's also clear how the package is meant to be used, and I can change everything else inside. So I'd start with small letters. Exporting a name later is easy, but taking it back isn't.",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The village bank",
      summary: "Write the program that moves money for a small bank",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "A bank that still works on paper",
          body: "A small village bank writes everything down on paper. That takes a lot of time, and sometimes money is taken from one person without being added to the other. The bank wants a program for it.\n\nYou write the part that keeps the accounts. People can deposit money and send it to each other. When something isn't right, like an account that doesn't exist, no money may move, and the clerk has to see what's wrong. Every evening the bank also needs a list of all accounts. And for the village party, the program collects 10 from everyone who comes.",
        },
        {
          kind: "write",
          title: "Deposit money into an account",
          prompt:
            "Write the type `Bank`. It has a field `balances`, a map with the name of a person as the key and their money as a whole number. Then write its method `Deposit`, which takes a name and an amount, and adds the amount to what that person has. It also has to work on a new `Bank` with nothing filled in",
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
              when: "the bank is made with var, and isn't a pointer",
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
            "In a new Bank, the map is nil, because nobody made it yet. What happens when you write to a nil map?",
            "The method changes the bank, so its receiver is a pointer. When the map is still nil, the method can make it first",
            "Write type Bank struct with balances map[string]int. In Deposit, when b.balances is nil, put make(map[string]int) in it. After that, add amount to b.balances[name]",
          ],
        },
        {
          kind: "write",
          title: "Send money to someone else",
          prompt:
            "Write the method `Transfer`. It takes the name of the giver, the name of the receiver and an amount above 0, and returns an error, or `nil` when the money was moved. When one of the two has no account, the error is `ErrNoAccount`. When the giver has too little, it's `ErrNoMoney`. Put the name of that person in front, like `zoe: no such account`, so that `errors.Is` still finds the error. With an error, no money may move",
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
              when: "the giver has no account, or gives away everything",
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
            "Do all the checks first. Only change the balances when nothing can go wrong anymore",
            "Someone with 0 in their account does have an account. So take two results from the map to check that. And which placeholder in fmt.Errorf keeps the error inside?",
            'For both names, write _, ok := b.balances[name]. When ok is false, return fmt.Errorf("%s: %w", name, ErrNoAccount). When the giver has less than amount, do the same with ErrNoMoney. Then change both balances and return nil',
          ],
        },
        {
          kind: "write",
          title: "List all accounts by name",
          prompt:
            "Write the method `Report`. It returns a list of texts, one for every account, sorted by name. Each text has the name and the balance, like `ana: 20`. For a bank without accounts, the list is empty",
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
              when: "there are no accounts, and then six",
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
              when: "one name is the start of another",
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
            "A loop right over the map gives the names in a different order every time",
            "Get the names from the map as a sorted list first. Then loop over that list, and make one text for each name",
            'Loop with for _, name := range slices.Sorted(maps.Keys(b.balances)). In it, append fmt.Sprintf("%s: %d", name, b.balances[name]) to a list, and return that list at the end',
          ],
        },
        {
          kind: "write",
          title: "Collect money for the party",
          prompt:
            "Everyone who comes to the party pays 10 into the account `pot`. Write the function `collect`. It takes a `Mover` and a list of names, and moves 10 from each person to `pot`, in the order of the list. At the first error it stops and returns that error. Whoever paid before that doesn't get the money back. When all went well, it returns `nil`.\n\nAlso write the interface `Mover`, so that both a `*Bank` and a `Practice` fit in it",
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
              when: "the list of names is empty",
              after:
                "\nfunc main() {\n\tfmt.Println(collect(Practice{}, nil))\n}",
              expected: "<nil>",
            },
          ],
          hints: [
            "Look for the method that Bank and Practice both have. That's the only thing collect needs, so it's the only thing in the interface",
            "In the interface you write the first line of that method, without func, receiver and code. In the loop, check the error of each call before you go on",
            'Mover has one line: Transfer(from, to string, amount int) error. In the loop, write if err := m.Transfer(name, "pot", 10); err != nil, and return err in it. After the loop, return nil',
          ],
        },
      ],
    },
  ],
})
