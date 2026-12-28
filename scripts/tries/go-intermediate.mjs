// Other answers to the steps of Go Intermediate. Every right one has to pass and every
// wrong one has to be refused. The wrong ones are what people coming from JavaScript write.
const answers = {
  "slices step 2": {
    right: [
      "now, later := queue[:2], queue[2:]",
      "now := queue[0:2]\nlater := queue[2:len(queue)]",
      "var now, later []string\nfor i, name := range queue {\n\tif i < 2 {\n\t\tnow = append(now, name)\n\t} else {\n\t\tlater = append(later, name)\n\t}\n}",
      "now := []string{queue[0], queue[1]}\nlater := slices.Clone(queue[2:])",
    ],
    wrong: [
      "now := queue[:1]\nlater := queue[2:]",
      "now := queue[:2]\nlater := queue[3:]",
      "now := queue.slice(0, 2)\nlater := queue.slice(2)",
      "now := queue[0, 2]\nlater := queue[2]",
      "now := queue[:2]\nlater := queue[2:4]",
      "now := queue[:-2]\nlater := queue[2:]",
    ],
  },
  "slices step 4": {
    right: [
      "func cheapest(prices []int, n int) []int {\n\treturn slices.Sorted(slices.Values(prices))[:n]\n}",
      "func cheapest(prices []int, n int) []int {\n\town := make([]int, len(prices))\n\tcopy(own, prices)\n\tslices.Sort(own)\n\treturn own[:n]\n}",
      "func cheapest(prices []int, n int) []int {\n\town := append([]int(nil), prices...)\n\tslices.Sort(own)\n\treturn own[0:n]\n}",
      "func cheapest(prices []int, n int) []int {\n\town := append([]int{}, prices...)\n\tsort.Ints(own)\n\treturn own[:n]\n}",
    ],
    wrong: [
      "func cheapest(prices []int, n int) []int {\n\tslices.Sort(prices)\n\treturn prices[:n]\n}",
      "func cheapest(prices []int, n int) []int {\n\town := prices\n\tslices.Sort(own)\n\treturn own[:n]\n}",
      "func cheapest(prices []int, n int) []int {\n\town := slices.Clone(prices)\n\treturn slices.Sort(own)[:n]\n}",
      "func cheapest(prices []int, n int) []int {\n\town := slices.Clone(prices[:n])\n\tslices.Sort(own)\n\treturn own\n}",
      "func cheapest(prices []int, n int) []int {\n\town := prices[:]\n\tslices.Sort(own)\n\treturn own[:n]\n}",
    ],
  },
  "append step 2": {
    right: [
      "func adults(ages []int) []int {\n\tout := []int{}\n\tfor i := range ages {\n\t\tif ages[i] < 18 {\n\t\t\tcontinue\n\t\t}\n\t\tout = append(out, ages[i])\n\t}\n\treturn out\n}",
      "func adults(ages []int) (out []int) {\n\tfor _, a := range ages {\n\t\tif a > 17 {\n\t\t\tout = append(out, a)\n\t\t}\n\t}\n\treturn\n}",
      "func adults(ages []int) []int {\n\treturn slices.DeleteFunc(slices.Clone(ages), func(a int) bool { return a < 18 })\n}",
    ],
    wrong: [
      "func adults(ages []int) []int {\n\tout := ages[:0]\n\tfor _, age := range ages {\n\t\tif age >= 18 {\n\t\t\tout = append(out, age)\n\t\t}\n\t}\n\treturn out\n}",
      "func adults(ages []int) []int {\n\tvar out []int\n\tfor _, age := range ages {\n\t\tif age >= 18 {\n\t\t\tappend(out, age)\n\t\t}\n\t}\n\treturn out\n}",
      "func adults(ages []int) []int {\n\tvar out []int\n\tfor _, age := range ages {\n\t\tif age > 18 {\n\t\t\tout = append(out, age)\n\t\t}\n\t}\n\treturn out\n}",
      "func adults(ages []int) []int {\n\tvar out []int\n\tfor age := range ages {\n\t\tif age >= 18 {\n\t\t\tout = append(out, age)\n\t\t}\n\t}\n\treturn out\n}",
      "func adults(ages []int) []int {\n\tvar out []int\n\tfor i, age := range ages {\n\t\tif age >= 18 {\n\t\t\tout[i] = age\n\t\t}\n\t}\n\treturn out\n}",
      "func adults(ages []int) []int {\n\treturn ages.filter(age => age >= 18)\n}",
      "func adults(ages []int) []int {\n\tout := make([]int, len(ages))\n\tfor _, age := range ages {\n\t\tif age >= 18 {\n\t\t\tout = append(out, age)\n\t\t}\n\t}\n\treturn out\n}",
    ],
  },
  "append step 4": {
    right: [
      "first = append(first[:len(first):len(first)], extra)",
      "own := slices.Clone(first)\nown = append(own, extra)\nfirst = own",
      "own := make([]int, len(first))\ncopy(own, first)\nfirst = append(own, extra)",
      "first = append(append([]int{}, first...), extra)",
      "first = slices.Concat(first, []int{extra})",
    ],
    wrong: [
      "first = append(first, extra)",
      "own := first\nfirst = append(own, extra)",
      "append(slices.Clone(first), extra)",
      "first[2] = extra",
      "first = append(slices.Clone(row), extra)",
      "first.push(extra)",
    ],
  },
  "append step 5": {
    right: [
      "func without(list []string, at int) []string {\n\treturn slices.Delete(slices.Clone(list), at, at+1)\n}",
      "func without(list []string, at int) []string {\n\tvar out []string\n\tfor i, s := range list {\n\t\tif i != at {\n\t\t\tout = append(out, s)\n\t\t}\n\t}\n\treturn out\n}",
      "func without(list []string, at int) []string {\n\treturn slices.Concat(list[:at], list[at+1:])\n}",
      "func without(list []string, at int) []string {\n\tout := append([]string{}, list[:at]...)\n\treturn append(out, list[at+1:]...)\n}",
    ],
    wrong: [
      "func without(list []string, at int) []string {\n\tvar out []string\n\tfor _, name := range list {\n\t\tif name != list[at] {\n\t\t\tout = append(out, name)\n\t\t}\n\t}\n\treturn out\n}",
      "func without(list []string, at int) []string {\n\treturn append(list[:at], list[at+1:]...)\n}",
      "func without(list []string, at int) []string {\n\treturn append(slices.Clone(list[:at]), list[at+1:])\n}",
      "func without(list []string, at int) []string {\n\treturn append(slices.Clone(list[:at]), list[at:]...)\n}",
      "func without(list []string, at int) []string {\n\treturn slices.Delete(list, at, at+1)\n}",
      "func without(list []string, at int) []string {\n\tout := slices.Clone(list)\n\tdelete(out, at)\n\treturn out\n}",
    ],
  },
  "maps step 2": {
    right: [
      "counts := map[string]int{}\nfor _, v := range votes {\n\tcounts[v] += 1\n}",
      "counts := make(map[string]int, len(votes))\nfor i := range votes {\n\tcounts[votes[i]] = counts[votes[i]] + 1\n}",
      "var counts = make(map[string]int)\nfor _, v := range votes {\n\tif _, ok := counts[v]; !ok {\n\t\tcounts[v] = 0\n\t}\n\tcounts[v]++\n}",
    ],
    wrong: [
      "var counts map[string]int\nfor _, v := range votes {\n\tcounts[v]++\n}",
      "counts := make(map[string]int)\nfor v := range votes {\n\tcounts[v]++\n}",
      "counts := make(map[string]int)\nfor _, v := range votes {\n\tcounts[v] = 1\n}",
      "counts := {}\nfor _, v := range votes {\n\tcounts[v]++\n}",
      "counts := make(map[string]bool)\nfor _, v := range votes {\n\tcounts[v] = true\n}",
      'counts := map[string]int{"tea": 3, "milk": 1, "cocoa": 1}\n_ = votes',
    ],
  },
  "maps step 3": {
    right: [
      'if price, ok := menu[item]; ok {\n\tfmt.Println(price)\n} else {\n\tfmt.Println("not on the menu")\n}',
      '_, there := menu[item]\nif there {\n\tfmt.Println(menu[item])\n} else {\n\tfmt.Println("not on the menu")\n}',
      'price, ok := menu[item]\nif ok == false {\n\tfmt.Println("not on the menu")\n\treturn\n}\nfmt.Println(price)',
    ],
    wrong: [
      'if menu[item] == 0 {\n\tfmt.Println("not on the menu")\n} else {\n\tfmt.Println(menu[item])\n}',
      "fmt.Println(menu[item])",
      'price := menu[item]\nif price == nil {\n\tfmt.Println("not on the menu")\n\treturn\n}\nfmt.Println(price)',
      'if menu[item] {\n\tfmt.Println(menu[item])\n} else {\n\tfmt.Println("not on the menu")\n}',
      'price, err := menu[item]\nif err != nil {\n\tfmt.Println("not on the menu")\n\treturn\n}\nfmt.Println(price)',
      "if menu.has(item) {\n\tfmt.Println(menu[item])\n}",
    ],
  },
  "maps step 5": {
    right: [
      "names := slices.Collect(maps.Keys(ages))\nslices.Sort(names)\nfor _, n := range names {\n\tfmt.Println(n, ages[n])\n}",
      "names := make([]string, 0, len(ages))\nfor n := range ages {\n\tnames = append(names, n)\n}\nslices.Sort(names)\nfor i := range names {\n\tfmt.Println(names[i], ages[names[i]])\n}\n_ = maps.Keys(ages)",
      'for _, name := range slices.Sorted(maps.Keys(ages)) {\n\tfmt.Printf("%s %d\\n", name, ages[name])\n}',
    ],
    wrong: [
      "for name, age := range ages {\n\tfmt.Println(name, age)\n}",
      "for name := range slices.Sorted(maps.Keys(ages)) {\n\tfmt.Println(name, ages[name])\n}",
      "for _, name := range slices.Sorted(maps.Keys(ages)) {\n\tfmt.Println(name)\n}",
      "slices.Sort(ages)\nfor name, age := range ages {\n\tfmt.Println(name, age)\n}",
      "for _, age := range slices.Sorted(maps.Values(ages)) {\n\tfmt.Println(age)\n}",
    ],
  },
  "letters step 3": {
    right: [
      'func initial(name string) string {\n\tletters := []rune(name)\n\tif len(letters) == 0 {\n\t\treturn ""\n\t}\n\treturn string(letters[0])\n}',
      'func initial(name string) string {\n\tif name == "" {\n\t\treturn ""\n\t}\n\treturn string([]rune(name)[:1])\n}',
      "func initial(name string) string {\n\tr, size := utf8.DecodeRuneInString(name)\n\t_ = r\n\treturn name[:size]\n}",
    ],
    wrong: [
      "func initial(name string) string {\n\treturn string(name[0])\n}",
      "func initial(name string) string {\n\treturn name[:1]\n}",
      "func initial(name string) string {\n\treturn string([]rune(name)[0])\n}",
      "func initial(name string) string {\n\treturn []rune(name)[0]\n}",
      'func initial(name string) string {\n\tif len(name) == 0 {\n\t\treturn ""\n\t}\n\treturn name[0:2]\n}',
      "func initial(name string) string {\n\treturn name.charAt(0)\n}",
    ],
  },
  "letters step 4": {
    right: [
      'func shorten(title string, most int) string {\n\tr := []rune(title)\n\tif len(r) > most {\n\t\treturn string(r[:most]) + "..."\n\t}\n\treturn title\n}',
      'func shorten(title string, most int) string {\n\tif utf8.RuneCountInString(title) <= most {\n\t\treturn title\n\t}\n\treturn fmt.Sprintf("%s...", string([]rune(title)[:most]))\n}',
      'func shorten(title string, most int) string {\n\tn := 0\n\tfor i := range title {\n\t\tif n == most {\n\t\t\treturn title[:i] + "..."\n\t\t}\n\t\tn++\n\t}\n\treturn title\n}',
    ],
    wrong: [
      'func shorten(title string, most int) string {\n\tif len(title) <= most {\n\t\treturn title\n\t}\n\treturn title[:most] + "..."\n}',
      'func shorten(title string, most int) string {\n\tr := []rune(title)\n\tif len(title) <= most {\n\t\treturn title\n\t}\n\treturn string(r[:min(most, len(r))]) + "..."\n}',
      'func shorten(title string, most int) string {\n\tr := []rune(title)\n\tif len(r) < most {\n\t\treturn title\n\t}\n\treturn string(r[:most]) + "..."\n}',
      'func shorten(title string, most int) string {\n\treturn string([]rune(title)[:most]) + "..."\n}',
      'func shorten(title string, most int) string {\n\tr := []rune(title)\n\tif len(r) <= most {\n\t\treturn title\n\t}\n\treturn r[:most] + "..."\n}',
    ],
  },
  "structs step 2": {
    right: [
      "type Song struct {\n\tTitle, Artist string\n\tSeconds int\n}",
      "type Song struct{ Title string; Artist string; Seconds int }",
      "type Song struct {\n\tSeconds int\n\tTitle string\n\tArtist string\n\tLoved bool\n}",
    ],
    wrong: [
      "type Song struct {\n\tTitle string,\n\tArtist string,\n\tSeconds int,\n}",
      "type Song struct {\n\ttitle string\n\tartist string\n\tseconds int\n}",
      "type Song {\n\tTitle string\n\tArtist string\n\tSeconds int\n}",
      "struct Song {\n\tTitle string\n\tArtist string\n\tSeconds int\n}",
      "type Song struct {\n\tTitle: string\n\tArtist: string\n\tSeconds: int\n}",
      "type Song struct {\n\tTitle string\n\tArtist string\n\tSeconds string\n}",
      "class Song {}",
    ],
  },
  "structs step 4": {
    right: [
      "func longest(songs []Song) Song {\n\tif len(songs) == 0 {\n\t\treturn Song{}\n\t}\n\tat := 0\n\tfor i := range songs {\n\t\tif songs[i].Seconds > songs[at].Seconds {\n\t\t\tat = i\n\t\t}\n\t}\n\treturn songs[at]\n}",
      "func longest(songs []Song) (best Song) {\n\tfor _, s := range songs {\n\t\tif best.Seconds < s.Seconds {\n\t\t\tbest = s\n\t\t}\n\t}\n\treturn\n}",
    ],
    wrong: [
      "func longest(songs []Song) Song {\n\tbest := songs[0]\n\tfor _, s := range songs {\n\t\tif s.Seconds > best.Seconds {\n\t\t\tbest = s\n\t\t}\n\t}\n\treturn best\n}",
      "func longest(songs []Song) Song {\n\tvar best Song\n\tfor _, s := range songs {\n\t\tif s.Seconds > best.Seconds {\n\t\t\tbest := s\n\t\t\t_ = best\n\t\t}\n\t}\n\treturn best\n}",
      "func longest(songs []Song) int {\n\tbest := 0\n\tfor _, s := range songs {\n\t\tbest = max(best, s.Seconds)\n\t}\n\treturn best\n}",
      "func longest(songs []Song) Song {\n\tvar best Song\n\tfor _, s := range songs {\n\t\tif s > best {\n\t\t\tbest = s\n\t\t}\n\t}\n\treturn best\n}",
      "func longest(songs []Song) Song {\n\treturn songs[len(songs)-1]\n}",
      "func longest(songs []Song) Song {\n\treturn nil\n}",
    ],
  },
  "structs step 5": {
    right: [
      "for i := 0; i < len(books); i++ {\n\tif books[i].Pages < 100 {\n\t\tbooks[i].Read = true\n\t}\n}",
      "for i, b := range books {\n\tif b.Pages < 100 {\n\t\tbooks[i].Read = true\n\t}\n}",
      "for i, b := range books {\n\tb.Read = b.Pages < 100\n\tbooks[i] = b\n}",
      "for i := range books {\n\tb := &books[i]\n\tif b.Pages < 100 {\n\t\tb.Read = true\n\t}\n}",
    ],
    wrong: [
      "for _, b := range books {\n\tif b.Pages < 100 {\n\t\tb.Read = true\n\t}\n}",
      "for i := range books {\n\tif books[i].Pages <= 100 {\n\t\tbooks[i].Read = true\n\t}\n}",
      "for i := range books {\n\tbooks[i].Read = true\n}",
      "for b := range books {\n\tif b.Pages < 100 {\n\t\tb.Read = true\n\t}\n}",
      "for i := range books {\n\tif books[i].Pages < 100 {\n\t\tbooks[i].read = true\n\t}\n}",
      "books[1].Read = true",
    ],
  },
  "pointers step 2": {
    right: [
      "func rename(boat *Boat, to string) {\n\tboat.Name = to\n}",
      "func rename(b *Boat, name string) {\n\t(*b).Name = name\n}",
      "func rename(b *Boat, name string) {\n\t*b = Boat{Name: name, Fuel: b.Fuel}\n}",
    ],
    wrong: [
      "func rename(b Boat, name string) {\n\tb.Name = name\n}",
      "func rename(b &Boat, name string) {\n\tb.Name = name\n}",
      "func rename(b *Boat, name string) {\n\t*b.Name = name\n}",
      "func rename(b *Boat, name string) {\n\tb = &Boat{Name: name, Fuel: b.Fuel}\n}",
      "func rename(b *Boat, name string) Boat {\n\tcopied := *b\n\tcopied.Name = name\n\treturn copied\n}",
      "func rename(b *Boat, name string) {\n\t*b = Boat{Name: name}\n}",
    ],
  },
  "pointers step 3": {
    right: [
      "func find(boats []Boat, name string) *Boat {\n\tfor i, b := range boats {\n\t\tif b.Name == name {\n\t\t\treturn &boats[i]\n\t\t}\n\t}\n\treturn nil\n}",
      "func find(boats []Boat, name string) *Boat {\n\tfor i := range boats {\n\t\tb := &boats[i]\n\t\tif b.Name == name {\n\t\t\treturn b\n\t\t}\n\t}\n\treturn nil\n}",
      "func find(boats []Boat, name string) *Boat {\n\ti := slices.IndexFunc(boats, func(b Boat) bool { return b.Name == name })\n\tif i < 0 {\n\t\treturn nil\n\t}\n\treturn &boats[i]\n}",
    ],
    wrong: [
      "func find(boats []Boat, name string) *Boat {\n\tfor _, b := range boats {\n\t\tif b.Name == name {\n\t\t\treturn &b\n\t\t}\n\t}\n\treturn nil\n}",
      "func find(boats []Boat, name string) *Boat {\n\tfor i := range boats {\n\t\tif boats[i].Name == name {\n\t\t\treturn boats[i]\n\t\t}\n\t}\n\treturn nil\n}",
      "func find(boats []Boat, name string) *Boat {\n\tfor i := range boats {\n\t\tif boats[i].Name == name {\n\t\t\treturn &boats[i]\n\t\t}\n\t}\n\treturn &Boat{}\n}",
      "func find(boats []Boat, name string) *Boat {\n\tfor i := range boats {\n\t\tif boats[i].Name == name {\n\t\t\treturn &boats[i]\n\t\t}\n\t}\n}",
      "func find(boats []Boat, name string) Boat {\n\tfor _, b := range boats {\n\t\tif b.Name == name {\n\t\t\treturn b\n\t\t}\n\t}\n\treturn nil\n}",
      "func find(boats []Boat, name string) *Boat {\n\tfor i := range boats {\n\t\tif boats[i].Name == name {\n\t\t\tfound := boats[i]\n\t\t\treturn &found\n\t\t}\n\t}\n\treturn nil\n}",
    ],
  },
  "methods step 3": {
    right: [
      "func (t *Tank) Fill(liters int) {\n\tt.liters += liters\n\tif t.liters > t.size {\n\t\tt.liters = t.size\n\t}\n}",
      "func (tank *Tank) Fill(more int) {\n\troom := tank.size - tank.liters\n\tif more > room {\n\t\tmore = room\n\t}\n\ttank.liters += more\n}",
    ],
    wrong: [
      "func (t *Tank) Fill(liters int) {\n\tt.liters = min(t.liters+liters, 50)\n}",
      "func (t Tank) Fill(liters int) {\n\tt.liters = min(t.liters+liters, t.size)\n}",
      "func (t *Tank) Fill(liters int) {\n\tt.liters += liters\n}",
      "func (t *Tank) Fill(liters int) {\n\tif t.liters+liters <= t.size {\n\t\tt.liters += liters\n\t}\n}",
      "func Fill(t *Tank, liters int) {\n\tt.liters = min(t.liters+liters, t.size)\n}",
      "func (t *Tank) Fill(liters int) {\n\tthis.liters += liters\n}",
      "func (t *Tank) Fill(liters int) {\n\tliters = min(t.liters+liters, t.size)\n}",
      "func (t *Tank) Fill(liters int) {\n\tt.liters = min(liters, t.size)\n}",
    ],
  },
  "methods step 4": {
    right: [
      'func (t Tank) String() string {\n\treturn fmt.Sprintf("%d of %d liters", t.liters, t.size)\n}',
      'func (t *Tank) String() string {\n\treturn strconv.Itoa(t.liters) + " of " + strconv.Itoa(t.size) + " liters"\n}',
      'func (t *Tank) String() string {\n\treturn fmt.Sprint(t.liters, " of ", t.size, " liters")\n}',
    ],
    wrong: [
      'func (t *Tank) string() string {\n\treturn fmt.Sprintf("%d of %d liters", t.liters, t.size)\n}',
      'func (t *Tank) String() {\n\tfmt.Printf("%d of %d liters\\n", t.liters, t.size)\n}',
      'func (t *Tank) ToString() string {\n\treturn fmt.Sprintf("%d of %d liters", t.liters, t.size)\n}',
      'func (t *Tank) String() string {\n\treturn fmt.Sprintf("%d of %d liters", t.size, t.liters)\n}',
      "func (t *Tank) String() string {\n\treturn fmt.Sprint(t)\n}",
      'func (t *Tank) String() string {\n\treturn "30 of 50 liters"\n}',
    ],
  },
  "methods step 5": {
    right: [
      "func (t *Tank) Take(liters int) bool {\n\tif t.liters >= liters {\n\t\tt.liters -= liters\n\t\treturn true\n\t}\n\treturn false\n}",
      "func (t *Tank) Take(want int) (ok bool) {\n\tif ok = want <= t.liters; ok {\n\t\tt.liters -= want\n\t}\n\treturn ok\n}",
    ],
    wrong: [
      "func (t *Tank) Take(liters int) bool {\n\tt.liters -= liters\n\treturn t.liters >= 0\n}",
      "func (t *Tank) Take(liters int) bool {\n\tif liters >= t.liters {\n\t\treturn false\n\t}\n\tt.liters -= liters\n\treturn true\n}",
      "func (t Tank) Take(liters int) bool {\n\tif liters > t.liters {\n\t\treturn false\n\t}\n\tt.liters -= liters\n\treturn true\n}",
      "func (t *Tank) Take(liters int) bool {\n\tif liters > t.liters {\n\t\tt.liters = 0\n\t\treturn false\n\t}\n\tt.liters -= liters\n\treturn true\n}",
      "func (t *Tank) Take(liters int) bool {\n\tif liters > t.liters {\n\t\treturn false\n\t}\n\tliters -= t.liters\n\treturn true\n}",
    ],
  },
  "interfaces step 2": {
    right: [
      "func (c *Cake) price() int { return 0 }\n\nfunc (c Cake) Price() int { return 4 * c.Slices }",
      "const slice = 4\n\nfunc (cake Cake) Price() int {\n\treturn cake.Slices * slice\n}",
      "func (c Cake) Price() (sum int) {\n\tfor range c.Slices {\n\t\tsum += 4\n\t}\n\treturn\n}",
    ],
    wrong: [
      "func (c *Cake) Price() int {\n\treturn c.Slices * 4\n}",
      "func (c Cake) price() int {\n\treturn c.Slices * 4\n}",
      "func (c Cake) Price() float64 {\n\treturn float64(c.Slices) * 4\n}",
      "func (c Cake) Price() int {\n\treturn 4\n}",
      "type Cake implements Priced {\n}",
      "func Price(c Cake) int {\n\treturn c.Slices * 4\n}",
      "func (c Cake) Price() {\n\tfmt.Println(c.Slices * 4)\n}",
    ],
  },
  "interfaces step 4": {
    right: [
      "type Speaker interface{ Speak() string }",
      "type Speaker = interface {\n\tSpeak() string\n}",
      "type talker interface {\n\tSpeak() string\n}\n\ntype Speaker interface {\n\ttalker\n}",
    ],
    wrong: [
      "type Speaker interface {\n\tSpeak()\n}",
      "type Speaker interface {\n\tfunc Speak() string\n}",
      "type Speaker struct {\n\tSpeak string\n}",
      "interface Speaker {\n\tSpeak() string\n}",
      "type Speaker interface {\n\tspeak() string\n}",
      "type Speaker interface {\n\tSpeak() string\n\tID() int\n}",
      "type Speaker Dog | Robot",
    ],
  },
  "interfaces step 5": {
    right: [
      "type Fixed struct{ hour int }\n\nfunc (f *Fixed) set(h int) { f.hour = h }\n\nfunc (f Fixed) Hour() int { return f.hour }",
      "type Fixed struct {\n\thour int\n}\n\nfunc (clock Fixed) Hour() int {\n\th := clock.hour\n\treturn h\n}",
    ],
    wrong: [
      "type Fixed struct {\n\thour int\n}\n\nfunc (f *Fixed) Hour() int {\n\treturn f.hour\n}",
      "type Fixed struct {\n\thour int\n}",
      "type Fixed struct {\n\thour int\n}\n\nfunc (f Fixed) Hour() int {\n\treturn 9\n}",
      "type Fixed struct {\n\tHour int\n}\n\nfunc (f Fixed) Hour() int {\n\treturn f.Hour\n}",
      "type Fixed int\n\nfunc (f Fixed) Hour() int {\n\treturn int(f)\n}",
      "type Fixed implements Clock struct {\n\thour int\n}",
    ],
  },
  "errors step 2": {
    right: [
      'func parseAge(text string) (int, error) {\n\tage, err := strconv.Atoi(text)\n\tswitch {\n\tcase err != nil:\n\t\treturn 0, err\n\tcase age < 0:\n\t\treturn 0, fmt.Errorf("below zero")\n\t}\n\treturn age, nil\n}',
      'var ErrBelow = errors.New("below zero")\n\nfunc parseAge(text string) (int, error) {\n\tage, err := strconv.Atoi(text)\n\tif err == nil && age < 0 {\n\t\terr = ErrBelow\n\t}\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\treturn age, nil\n}',
      'func parseAge(text string) (age int, err error) {\n\tif age, err = strconv.Atoi(text); err != nil {\n\t\treturn 0, err\n\t} else if age < 0 {\n\t\treturn 0, errors.New("below zero")\n\t}\n\treturn age, err\n}',
    ],
    wrong: [
      'func parseAge(text string) (int, error) {\n\tage, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn age, err\n\t}\n\tif age < 0 {\n\t\treturn 0, errors.New("below zero")\n\t}\n\treturn age, nil\n}',
      'func parseAge(text string) (int, error) {\n\tage, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tif age < 0 {\n\t\treturn age, errors.New("below zero")\n\t}\n\treturn age, nil\n}',
      'func parseAge(text string) (int, error) {\n\tage, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tif age <= 0 {\n\t\treturn 0, errors.New("below zero")\n\t}\n\treturn age, nil\n}',
      'func parseAge(text string) (int, error) {\n\tage, _ := strconv.Atoi(text)\n\tif age < 0 {\n\t\treturn 0, errors.New("below zero")\n\t}\n\treturn age, nil\n}',
      'func parseAge(text string) (int, error) {\n\tage, err := strconv.Atoi(text)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tif age < 0 {\n\t\tpanic("below zero")\n\t}\n\treturn age, nil\n}',
      'func parseAge(text string) (int, error) {\n\tage, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tif age < 0 {\n\t\treturn 0, "below zero"\n\t}\n\treturn age, nil\n}',
      'func parseAge(text string) (int, error) {\n\tage := strconv.Atoi(text)\n\tif age < 0 {\n\t\tthrow errors.New("below zero")\n\t}\n\treturn age\n}',
    ],
  },
  "errors step 4": {
    right: [
      "func sum(prices []string) (total int, err error) {\n\tfor _, p := range prices {\n\t\tn, err := strconv.Atoi(p)\n\t\tif err != nil {\n\t\t\treturn 0, err\n\t\t}\n\t\ttotal += n\n\t}\n\treturn total, nil\n}",
      "func sum(prices []string) (int, error) {\n\tt := 0\n\tfor i := range prices {\n\t\tif n, err := strconv.Atoi(prices[i]); err == nil {\n\t\t\tt += n\n\t\t} else {\n\t\t\treturn 0, err\n\t\t}\n\t}\n\treturn t, nil\n}",
    ],
    wrong: [
      "func sum(prices []string) (int, error) {\n\ttotal := 0\n\tfor _, text := range prices {\n\t\tprice, err := strconv.Atoi(text)\n\t\tif err != nil {\n\t\t\treturn price, err\n\t\t}\n\t\ttotal += price\n\t}\n\treturn total, nil\n}",
      "func sum(prices []string) (int, error) {\n\ttotal := 0\n\tfor _, p := range prices {\n\t\tn, _ := strconv.Atoi(p)\n\t\ttotal += n\n\t}\n\treturn total, nil\n}",
      "func sum(prices []string) (int, error) {\n\ttotal := 0\n\tfor _, p := range prices {\n\t\tn, err := strconv.Atoi(p)\n\t\tif err != nil {\n\t\t\treturn total, err\n\t\t}\n\t\ttotal += n\n\t}\n\treturn total, nil\n}",
      "func sum(prices []string) (int, error) {\n\ttotal := 0\n\tvar last error\n\tfor _, p := range prices {\n\t\tn, err := strconv.Atoi(p)\n\t\tif err != nil {\n\t\t\tlast = err\n\t\t}\n\t\ttotal += n\n\t}\n\treturn total, last\n}",
      "func sum(prices []string) (int, error) {\n\ttotal := 0\n\tfor _, p := range prices {\n\t\tn, err := strconv.Atoi(p)\n\t\tif err != nil {\n\t\t\tcontinue\n\t\t}\n\t\ttotal += n\n\t}\n\treturn total, nil\n}",
      "func sum(prices []string) (int, error) {\n\ttotal := 0\n\tfor _, p := range prices {\n\t\ttotal += strconv.Atoi(p)\n\t}\n\treturn total, nil\n}",
    ],
  },
  "wrap step 2": {
    right: [
      'func price(item string, text string) (int, error) {\n\tn, err := strconv.Atoi(text)\n\tif err == nil {\n\t\treturn n, nil\n\t}\n\treturn 0, fmt.Errorf("price of "+item+": %w", err)\n}',
      'func price(item, text string) (n int, err error) {\n\tif n, err = strconv.Atoi(text); err != nil {\n\t\treturn 0, fmt.Errorf("price of %v: %w", item, err)\n\t}\n\treturn n, err\n}',
    ],
    wrong: [
      'func price(item, text string) (int, error) {\n\tn, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn n, fmt.Errorf("price of %s: %w", item, err)\n\t}\n\treturn n, nil\n}',
      'func price(item, text string) (int, error) {\n\tn, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("price of %s: %v", item, err)\n\t}\n\treturn n, nil\n}',
      'func price(item, text string) (int, error) {\n\tn, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn 0, errors.New("price of " + item + ": " + err.Error())\n\t}\n\treturn n, nil\n}',
      'func price(item, text string) (int, error) {\n\tn, err := strconv.Atoi(text)\n\treturn n, fmt.Errorf("price of %s: %w", item, err)\n}',
      "func price(item, text string) (int, error) {\n\treturn strconv.Atoi(text)\n}",
      'func price(item, text string) (int, error) {\n\tn, err := strconv.Atoi(text)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("price of %w: %s", item, err)\n\t}\n\treturn n, nil\n}',
    ],
  },
  "wrap step 3": {
    right: [
      'if err == nil {\n\tfmt.Println("Coming up")\n} else if errors.Is(err, ErrSoldOut) {\n\tfmt.Println("Try again tomorrow")\n} else {\n\tfmt.Println("Call us")\n}',
      'if errors.Is(err, ErrSoldOut) {\n\tfmt.Println("Try again tomorrow")\n\treturn\n}\nif err != nil {\n\tfmt.Println("Call us")\n\treturn\n}\nfmt.Println("Coming up")',
    ],
    wrong: [
      'if err == nil {\n\tfmt.Println("Coming up")\n} else if err == ErrSoldOut {\n\tfmt.Println("Try again tomorrow")\n} else {\n\tfmt.Println("Call us")\n}',
      'switch err {\ncase nil:\n\tfmt.Println("Coming up")\ncase ErrSoldOut:\n\tfmt.Println("Try again tomorrow")\ndefault:\n\tfmt.Println("Call us")\n}',
      'if err != nil {\n\tfmt.Println("Call us")\n} else if errors.Is(err, ErrSoldOut) {\n\tfmt.Println("Try again tomorrow")\n} else {\n\tfmt.Println("Coming up")\n}',
      'if errors.Is(ErrSoldOut, err) {\n\tfmt.Println("Try again tomorrow")\n} else if err != nil {\n\tfmt.Println("Call us")\n} else {\n\tfmt.Println("Coming up")\n}',
      'if errors.Is(err, ErrSoldOut) {\n\tfmt.Println("Try again tomorrow")\n}\nif err != nil {\n\tfmt.Println("Call us")\n}',
    ],
  },
  "wrap step 5": {
    right: [
      'type ShortByError struct{ Amount int }\n\nfunc (s *ShortByError) Error() string { return strconv.Itoa(s.Amount) + " short" }',
      'type ShortByError struct {\n\tAmount int\n}\n\nfunc (e ShortByError) Error() string {\n\treturn fmt.Sprint(e.Amount, " short")\n}',
    ],
    wrong: [
      "type ShortByError struct {\n\tAmount int\n}",
      'type ShortByError struct {\n\tAmount int\n}\n\nfunc (e *ShortByError) Error() error {\n\treturn fmt.Errorf("%d short", e.Amount)\n}',
      'type ShortByError struct {\n\tAmount int\n}\n\nfunc (e *ShortByError) String() string {\n\treturn fmt.Sprintf("%d short", e.Amount)\n}',
      'type ShortByError struct {\n\tAmount int\n}\n\nfunc (e *ShortByError) Error() string {\n\treturn "13 short"\n}',
      'type ShortByError struct {\n\tamount int\n}\n\nfunc (e *ShortByError) Error() string {\n\treturn fmt.Sprintf("%d short", e.amount)\n}',
      "type ShortByError struct {\n\tAmount int\n}\n\nfunc (e *ShortByError) Error() string {\n\treturn e.Error()\n}",
    ],
  },
  "func-values step 2": {
    right: [
      "slices.SortFunc(songs, func(a, b Song) int {\n\treturn cmp.Compare(a.Seconds, b.Seconds)\n})",
      "slices.SortFunc(songs, func(a, b Song) int {\n\tif a.Seconds < b.Seconds {\n\t\treturn -1\n\t}\n\tif a.Seconds > b.Seconds {\n\t\treturn 1\n\t}\n\treturn 0\n})",
      "shorter := func(a, b Song) int { return a.Seconds - b.Seconds }\nslices.SortFunc(songs, shorter)",
      "sort.Slice(songs, func(i, j int) bool { return songs[i].Seconds < songs[j].Seconds })",
    ],
    wrong: [
      "slices.SortFunc(songs, func(a, b Song) int {\n\treturn b.Seconds - a.Seconds\n})",
      "slices.SortFunc(songs, func(a, b Song) bool {\n\treturn a.Seconds < b.Seconds\n})",
      "slices.SortFunc(songs, (a, b) => a.Seconds - b.Seconds)",
      "slices.Sort(songs)",
      "slices.SortFunc(songs, func(a, b) int {\n\treturn a.Seconds - b.Seconds\n})",
      "songs.sort()",
    ],
  },
  "func-values step 5": {
    right: [
      "func withLight(work func() error) (err error) {\n\ton()\n\tdefer func() { off() }()\n\treturn work()\n}",
      "func withLight(work func() error) (err error) {\n\tdefer off()\n\ton()\n\terr = work()\n\treturn\n}",
    ],
    wrong: [
      "func withLight(work func() error) error {\n\ton()\n\tdefer off()\n\treturn work\n}",
      "func withLight(work func() error) error {\n\ton()\n\tdefer off\n\treturn work()\n}",
      "func withLight(work func() error) error {\n\ton()\n\terr := work()\n\toff()\n\treturn err\n}",
      "func withLight(work func() error) error {\n\ton()\n\treturn work()\n\toff()\n}",
      "func withLight(work func() error) error {\n\ton()\n\tdefer off()\n\twork()\n\treturn nil\n}",
      "func withLight(work func() error) error {\n\ton()\n\tif err := work(); err != nil {\n\t\treturn err\n\t}\n\toff()\n\treturn nil\n}",
      "func withLight(work func()) error {\n\ton()\n\tdefer off()\n\treturn work()\n}",
      "func withLight(work func() error) error {\n\tdefer off()\n\treturn work()\n}",
      "func withLight(work func() error) error {\n\ton()\n\toff()\n\treturn work()\n}",
    ],
  },
  "packages step 2": {
    right: [
      "total := cart.Total(prices)\nfmt.Println(total)",
      'fmt.Printf("%d\\n", cart.Total(prices))',
      "fmt.Println(cart.Total(prices[:]))",
    ],
    wrong: [
      "fmt.Println(Total(prices))",
      "fmt.Println(cart.total(prices))",
      "fmt.Println(cart.Total(prices) - cart.discount(cart.Total(prices)))",
      "sum := 0\nfor _, p := range prices {\n\tsum += p\n}\nfmt.Println(sum)",
      "fmt.Println(cart.Total(30, 20))",
      "fmt.Println(cart(prices))",
    ],
  },
  "packages step 3": {
    right: [
      "type Lock struct {\n\tsecret int\n}\n\nfunc New(secret int) Lock {\n\treturn Lock{secret}\n}\n\nfunc (l Lock) Open(try int) bool {\n\treturn try == l.secret\n}",
      "type Lock struct{ code int }\n\nfunc New(code int) *Lock {\n\tvar l Lock\n\tl.code = code\n\treturn &l\n}\n\nfunc (l *Lock) Open(code int) bool {\n\tif l.code == code {\n\t\treturn true\n\t}\n\treturn false\n}",
    ],
    wrong: [
      "type Lock struct {\n\tCode int\n}\n\nfunc New(code int) *Lock {\n\treturn &Lock{Code: code}\n}\n\nfunc (l *Lock) Open(code int) bool {\n\treturn code == l.Code\n}",
      "type Lock struct {\n\tcode int\n}\n\nfunc new(code int) *Lock {\n\treturn &Lock{code: code}\n}\n\nfunc (l *Lock) Open(code int) bool {\n\treturn code == l.code\n}",
      "type Lock struct {\n\tcode int\n}\n\nfunc New(code int) *Lock {\n\treturn &Lock{code: code}\n}\n\nfunc (l *Lock) open(code int) bool {\n\treturn code == l.code\n}",
      "var secret int\n\ntype Lock struct{}\n\nfunc New(code int) *Lock {\n\tsecret = code\n\treturn &Lock{}\n}\n\nfunc (l *Lock) Open(code int) bool {\n\treturn code == secret\n}",
      "type Lock struct {\n\tcode int\n}\n\nfunc New(code int) *Lock {\n\treturn &Lock{}\n}\n\nfunc (l *Lock) Open(code int) bool {\n\treturn code == l.code\n}",
      "class Lock {\n\tconstructor(code) { this.code = code }\n}",
      "type Lock struct {\n\tcode int\n}\n\nfunc New(code int) *Lock {\n\treturn &Lock{code: code}\n}\n\nfunc Open(l *Lock, code int) bool {\n\treturn code == l.code\n}",
    ],
  },
  "nested step 3": {
    right: [
      "type Member struct {\n\tPerson\n\tPoints int\n}",
      "type Member struct {\n\tPoints int\n\tPerson\n}",
    ],
    wrong: [
      "type Member struct {\n\tPerson Person\n\tPoints int\n}",
      "type Member struct {\n\tName string\n\tPoints int\n}",
      "type Member struct {\n\t*Person\n\tPoints int\n}",
      "type Member extends Person {\n\tPoints int\n}",
      "type Member struct {\n\tPerson\n\tpoints int\n}",
    ],
  },
  "nested step 5": {
    right: [
      "func sell(stock map[string]Item, name string) bool {\n\titem := stock[name]\n\tif item.Left < 1 {\n\t\treturn false\n\t}\n\tstock[name] = Item{Price: item.Price, Left: item.Left - 1}\n\treturn true\n}",
      "func sell(stock map[string]Item, name string) bool {\n\tif item, ok := stock[name]; ok && item.Left > 0 {\n\t\titem.Left -= 1\n\t\tstock[name] = item\n\t\treturn true\n\t}\n\treturn false\n}",
    ],
    wrong: [
      "func sell(stock map[string]Item, name string) bool {\n\tif stock[name].Left == 0 {\n\t\treturn false\n\t}\n\tstock[name].Left--\n\treturn true\n}",
      "func sell(stock map[string]Item, name string) bool {\n\titem, ok := stock[name]\n\tif !ok || item.Left == 0 {\n\t\treturn false\n\t}\n\titem.Left--\n\treturn true\n}",
      "func sell(stock map[string]Item, name string) bool {\n\titem, ok := stock[name]\n\tif !ok {\n\t\treturn false\n\t}\n\titem.Left--\n\tstock[name] = item\n\treturn true\n}",
      "func sell(stock map[string]Item, name string) bool {\n\titem := stock[name]\n\tif item.Left == 0 {\n\t\treturn false\n\t}\n\tstock[name] = Item{Left: item.Left - 1}\n\treturn true\n}",
      "func sell(stock map[string]Item, name string) bool {\n\titem := stock[name]\n\tstock[name] = item\n\tif item.Left == 0 {\n\t\treturn false\n\t}\n\titem.Left--\n\tstock[name] = item\n\treturn true\n}",
    ],
  },
  "interfaces step 7": {
    right: [
      "func size(x any) int {\n\tif n, ok := x.(int); ok {\n\t\treturn n\n\t}\n\tif s, ok := x.(string); ok {\n\t\tn, err := strconv.Atoi(s)\n\t\tif err != nil {\n\t\t\treturn -1\n\t\t}\n\t\treturn n\n\t}\n\treturn -1\n}",
      "func size(x any) int {\n\tswitch v := x.(type) {\n\tcase int:\n\t\treturn v\n\tcase string:\n\t\tn, err := strconv.Atoi(v)\n\t\tif err != nil {\n\t\t\treturn -1\n\t\t}\n\t\treturn n\n\tdefault:\n\t\treturn -1\n\t}\n}",
      "func size(x any) int {\n\tn, err := strconv.Atoi(fmt.Sprint(x))\n\tif err != nil {\n\t\treturn -1\n\t}\n\treturn n\n}",
    ],
    wrong: [
      "func size(x any) int {\n\tswitch v := x.(type) {\n\tcase int:\n\t\treturn x\n\tcase string:\n\t\tn, _ := strconv.Atoi(v)\n\t\treturn n\n\t}\n\treturn -1\n}",
      "func size(x any) int {\n\tswitch v := x.(type) {\n\tcase int:\n\t\treturn v\n\tcase float64:\n\t\treturn int(v)\n\tcase string:\n\t\tif n, err := strconv.Atoi(v); err == nil {\n\t\t\treturn n\n\t\t}\n\t}\n\treturn -1\n}",
      "func size(x any) int {\n\treturn x\n}",
      "func size(x any) int {\n\treturn x.(int)\n}",
      "func size(x any) int {\n\tswitch v := x.(type) {\n\tcase int:\n\t\treturn v\n\tcase string:\n\t\tn, _ := strconv.Atoi(v)\n\t\treturn n\n\t}\n\treturn -1\n}",
      'func size(x any) int {\n\tif typeof x == "number" {\n\t\treturn x\n\t}\n\treturn -1\n}',
      "func size(x any) int {\n\tn, ok := x.(int)\n\tif !ok {\n\t\treturn -1\n\t}\n\treturn n\n}",
      "func size(x any) int {\n\tswitch v := x.(type) {\n\tcase int, string:\n\t\treturn v\n\t}\n\treturn -1\n}",
    ],
  },
  "checkpoint-intermediate step 2": {
    right: [
      "type Bank struct{ balances map[string]int }\n\nfunc (bank *Bank) Deposit(name string, amount int) {\n\tif len(bank.balances) == 0 {\n\t\tbank.balances = map[string]int{}\n\t}\n\tbank.balances[name] = bank.balances[name] + amount\n}",
      "type Bank struct {\n\tbalances map[string]int\n\tonce     bool\n}\n\nfunc (b *Bank) Deposit(name string, amount int) {\n\tif !b.once {\n\t\tb.balances, b.once = make(map[string]int), true\n\t}\n\tb.balances[name] += amount\n}",
    ],
    wrong: [
      "type Bank struct {\n\tbalances map[string]int\n}\n\nfunc (b *Bank) Deposit(name string, amount int) {\n\tb.balances[name] += amount\n}",
      "type Bank struct {\n\tbalances map[string]int\n}\n\nfunc (b Bank) Deposit(name string, amount int) {\n\tif b.balances == nil {\n\t\tb.balances = make(map[string]int)\n\t}\n\tb.balances[name] += amount\n}",
      "type Bank struct {\n\tbalances map[string]int\n}\n\nfunc (b *Bank) Deposit(name string, amount int) {\n\tb.balances = make(map[string]int)\n\tb.balances[name] += amount\n}",
      "type Bank struct {\n\tbalances map[string]int\n}\n\nfunc (b *Bank) Deposit(name string, amount int) {\n\tif b.balances == nil {\n\t\tb.balances = make(map[string]int)\n\t}\n\tb.balances[name] = amount\n}",
      "type Bank struct {\n\tbalances map[string]int = {}\n}\n\nfunc (b *Bank) Deposit(name string, amount int) {\n\tb.balances[name] += amount\n}",
    ],
  },
  "checkpoint-intermediate step 3": {
    right: [
      'func (b *Bank) Transfer(from, to string, amount int) error {\n\thave, ok := b.balances[from]\n\tif !ok {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoAccount)\n\t}\n\tif _, ok := b.balances[to]; !ok {\n\t\treturn fmt.Errorf("%s: %w", to, ErrNoAccount)\n\t}\n\tif have < amount {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoMoney)\n\t}\n\tb.balances[from] -= amount\n\tb.balances[to] += amount\n\treturn nil\n}',
      'func (b *Bank) has(name string) error {\n\tif _, ok := b.balances[name]; ok {\n\t\treturn nil\n\t}\n\treturn fmt.Errorf("%s: %w", name, ErrNoAccount)\n}\n\nfunc (b *Bank) Transfer(from, to string, amount int) error {\n\tif err := b.has(from); err != nil {\n\t\treturn err\n\t}\n\tif err := b.has(to); err != nil {\n\t\treturn err\n\t}\n\tif b.balances[from]-amount < 0 {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoMoney)\n\t}\n\tb.Deposit(from, -amount)\n\tb.Deposit(to, amount)\n\treturn nil\n}',
    ],
    wrong: [
      'func (b *Bank) Transfer(from, to string, amount int) error {\n\tgiver, ok := b.balances[from]\n\tif !ok {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoAccount)\n\t}\n\tgetter, ok := b.balances[to]\n\tif !ok {\n\t\treturn fmt.Errorf("%s: %w", to, ErrNoAccount)\n\t}\n\tif giver < amount {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoMoney)\n\t}\n\tb.balances[from] = giver - amount\n\tb.balances[to] = getter + amount\n\treturn nil\n}',
      'func (b *Bank) Transfer(from, to string, amount int) error {\n\tif b.balances[from] < amount {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoMoney)\n\t}\n\tb.balances[from] -= amount\n\tif _, ok := b.balances[to]; !ok {\n\t\treturn fmt.Errorf("%s: %w", to, ErrNoAccount)\n\t}\n\tb.balances[to] += amount\n\treturn nil\n}',
      'func (b *Bank) Transfer(from, to string, amount int) error {\n\tfor _, name := range []string{from, to} {\n\t\tif b.balances[name] == 0 {\n\t\t\treturn fmt.Errorf("%s: %w", name, ErrNoAccount)\n\t\t}\n\t}\n\tif b.balances[from] < amount {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoMoney)\n\t}\n\tb.balances[from] -= amount\n\tb.balances[to] += amount\n\treturn nil\n}',
      'func (b *Bank) Transfer(from, to string, amount int) error {\n\tfor _, name := range []string{from, to} {\n\t\tif _, ok := b.balances[name]; !ok {\n\t\t\treturn fmt.Errorf("%s: %v", name, ErrNoAccount)\n\t\t}\n\t}\n\tif b.balances[from] < amount {\n\t\treturn fmt.Errorf("%s: %v", from, ErrNoMoney)\n\t}\n\tb.balances[from] -= amount\n\tb.balances[to] += amount\n\treturn nil\n}',
      'func (b *Bank) Transfer(from, to string, amount int) error {\n\tfor _, name := range []string{from, to} {\n\t\tif _, ok := b.balances[name]; !ok {\n\t\t\treturn fmt.Errorf("%s: %w", name, ErrNoAccount)\n\t\t}\n\t}\n\tif b.balances[from] <= amount {\n\t\treturn fmt.Errorf("%s: %w", from, ErrNoMoney)\n\t}\n\tb.balances[from] -= amount\n\tb.balances[to] += amount\n\treturn nil\n}',
      "func (b *Bank) Transfer(from, to string, amount int) error {\n\tif b.balances[from] < amount {\n\t\treturn ErrNoMoney\n\t}\n\tb.balances[from] -= amount\n\tb.balances[to] += amount\n\treturn nil\n}",
    ],
  },
  "checkpoint-intermediate step 4": {
    right: [
      'func (b *Bank) Report() []string {\n\tvar names, lines []string\n\tfor name := range b.balances {\n\t\tnames = append(names, name)\n\t}\n\tslices.Sort(names)\n\tfor _, name := range names {\n\t\tlines = append(lines, name+": "+strconv.Itoa(b.balances[name]))\n\t}\n\treturn lines\n}',
      'func (b *Bank) Report() []string {\n\tnames := slices.Collect(maps.Keys(b.balances))\n\tslices.Sort(names)\n\tlines := make([]string, len(names))\n\tfor i, n := range names {\n\t\tlines[i] = fmt.Sprint(n, ": ", b.balances[n])\n\t}\n\treturn lines\n}',
    ],
    wrong: [
      'func (b *Bank) Report() []string {\n\tvar lines []string\n\tfor name, amount := range b.balances {\n\t\tlines = append(lines, fmt.Sprintf("%s: %d", name, amount))\n\t}\n\tslices.Sort(lines)\n\treturn lines\n}',
      'func (b *Bank) Report() []string {\n\tvar lines []string\n\tfor name, amount := range b.balances {\n\t\tlines = append(lines, fmt.Sprintf("%s: %d", name, amount))\n\t}\n\treturn lines\n}',
      'func (b *Bank) Report() []string {\n\tnames := slices.Sorted(maps.Keys(b.balances))\n\tlines := make([]string, len(names))\n\tfor _, n := range names {\n\t\tlines = append(lines, fmt.Sprintf("%s: %d", n, b.balances[n]))\n\t}\n\treturn lines\n}',
      'func (b *Bank) Report() []string {\n\tvar lines []string\n\tfor _, n := range slices.Sorted(maps.Keys(b.balances)) {\n\t\tappend(lines, fmt.Sprintf("%s: %d", n, b.balances[n]))\n\t}\n\treturn lines\n}',
      'func (b *Bank) Report() []string {\n\tvar lines []string\n\tfor n := range slices.Sorted(maps.Keys(b.balances)) {\n\t\tlines = append(lines, fmt.Sprintf("%v: %d", n, b.balances[n]))\n\t}\n\treturn lines\n}',
    ],
  },
  "checkpoint-intermediate step 5": {
    right: [
      'type Mover interface{ Transfer(string, string, int) error }\n\nfunc collect(from Mover, people []string) error {\n\tfor i := range people {\n\t\terr := from.Transfer(people[i], "pot", 10)\n\t\tif err != nil {\n\t\t\treturn err\n\t\t}\n\t}\n\treturn nil\n}',
      'func collect(m Mover, names []string) error {\n\tif len(names) == 0 {\n\t\treturn nil\n\t}\n\tif err := m.Transfer(names[0], "pot", 10); err != nil {\n\t\treturn err\n\t}\n\treturn collect(m, names[1:])\n}\n\ntype Mover interface {\n\tTransfer(from, to string, amount int) error\n}',
    ],
    wrong: [
      'func collect(m *Bank, people []string) error {\n\tfor _, name := range people {\n\t\tif err := m.Transfer(name, "pot", 10); err != nil {\n\t\t\treturn err\n\t\t}\n\t}\n\treturn nil\n}',
      'type Mover interface {\n\tTransfer(from, to string, amount int) error\n}\n\nfunc collect(m Mover, people []string) error {\n\tfor _, name := range people {\n\t\tm.Transfer(name, "pot", 10)\n\t}\n\treturn nil\n}',
      'type Mover interface {\n\tTransfer(from, to string, amount int) error\n}\n\nfunc collect(m Mover, people []string) error {\n\tvar last error\n\tfor _, name := range people {\n\t\tif err := m.Transfer(name, "pot", 10); err != nil {\n\t\t\tlast = err\n\t\t}\n\t}\n\treturn last\n}',
      'type Mover interface {\n\tTransfer(from, to string, amount int) error\n\tDeposit(name string, amount int)\n}\n\nfunc collect(m Mover, people []string) error {\n\tfor _, name := range people {\n\t\tif err := m.Transfer(name, "pot", 10); err != nil {\n\t\t\treturn err\n\t\t}\n\t}\n\treturn nil\n}',
      'type Mover interface {\n\tTransfer(from, to string, amount int)\n}\n\nfunc collect(m Mover, people []string) error {\n\tfor _, name := range people {\n\t\tm.Transfer(name, "pot", 10)\n\t}\n\treturn nil\n}',
    ],
  },
}

export default Object.fromEntries(
  Object.entries(answers).map(([step, tries]) => [`go/${step}`, tries])
)
