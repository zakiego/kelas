// Other answers to the steps of Go Advanced. Every right one has to pass and every wrong
// one has to be refused.
const lockAll = (body) => `func (t *Till) Pay(amount int) {\n${body}\n}`
const answers = {
  "generics step 2": {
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
  "generics step 4": {
    right: [
      "func keep[V any](list []V, ok func(V) bool) (out []V) {\n\tfor i := range list {\n\t\tif ok(list[i]) {\n\t\t\tout = append(out, list[i])\n\t\t}\n\t}\n\treturn\n}",
      "func keep[S []E, E any](list S, ok func(E) bool) S {\n\tout := S{}\n\tfor _, v := range list {\n\t\tif !ok(v) {\n\t\t\tcontinue\n\t\t}\n\t\tout = append(out, v)\n\t}\n\treturn out\n}",
    ],
    wrong: [
      "func keep[T any](list []T, fits func(T) bool) []T {\n\tout := list[:0]\n\tfor _, v := range list {\n\t\tif fits(v) {\n\t\t\tout = append(out, v)\n\t\t}\n\t}\n\treturn out\n}",
      "func keep(list []any, ok func(any) bool) []any {\n\tvar out []any\n\tfor _, v := range list {\n\t\tif ok(v) {\n\t\t\tout = append(out, v)\n\t\t}\n\t}\n\treturn out\n}",
      "func keep(list []T, ok func(T) bool) []T {\n\tvar out []T\n\tfor _, v := range list {\n\t\tif ok(v) {\n\t\t\tout = append(out, v)\n\t\t}\n\t}\n\treturn out\n}",
      "func keep<T>(list []T, ok func(T) bool) []T {\n\treturn list\n}",
      "func keep[T any](list []T, ok func(T) bool) []T {\n\treturn list\n}",
      "func keep[T any](list []T, ok func(T) bool) []T {\n\tvar out []T\n\tfor _, v := range list {\n\t\tif !ok(v) {\n\t\t\tout = append(out, v)\n\t\t}\n\t}\n\treturn out\n}",
      "func keep[T int | string](list []T, ok func(T) bool) []T {\n\tvar out []T\n\tfor _, v := range list {\n\t\tif ok(v) {\n\t\t\tout = append(out, v)\n\t\t}\n\t}\n\treturn out\n}",
    ],
  },
  "nil step 3": {
    right: [
      "func check(title string) error {\n\tn := 0\n\tfor range title {\n\t\tn++\n\t}\n\tif n <= 10 {\n\t\treturn nil\n\t}\n\treturn &TooLongError{10}\n}",
      "func check(title string) error {\n\tvar problem *TooLongError\n\tif utf8.RuneCountInString(title) > 10 {\n\t\tproblem = &TooLongError{Most: 10}\n\t}\n\tif problem == nil {\n\t\treturn nil\n\t}\n\treturn problem\n}",
      "func check(title string) (err error) {\n\tif len([]rune(title)) > 10 {\n\t\terr = &TooLongError{Most: 10}\n\t}\n\treturn err\n}",
    ],
    wrong: [
      "func check(title string) error {\n\tvar problem *TooLongError\n\tif len([]rune(title)) > 10 {\n\t\tproblem = &TooLongError{Most: 10}\n\t}\n\treturn problem\n}",
      "func check(title string) error {\n\tif len(title) > 10 {\n\t\treturn &TooLongError{Most: 10}\n\t}\n\treturn nil\n}",
      "func check(title string) *TooLongError {\n\tif len([]rune(title)) > 10 {\n\t\treturn &TooLongError{Most: 10}\n\t}\n\treturn nil\n}",
      "func check(title string) error {\n\tif len([]rune(title)) >= 10 {\n\t\treturn &TooLongError{Most: 10}\n\t}\n\treturn nil\n}",
      'func check(title string) error {\n\tif len([]rune(title)) > 10 {\n\t\treturn errors.New("more than 10 letters")\n\t}\n\treturn nil\n}',
      "func check(title string) error {\n\tif len([]rune(title)) > 10 {\n\t\treturn TooLongError{Most: 10}\n\t}\n\treturn nil\n}",
    ],
  },
  "goroutines step 3": {
    right: [
      "var wg sync.WaitGroup\nfor i := range photos {\n\twg.Add(1)\n\tgo func() {\n\t\tdefer wg.Done()\n\t\tsmall[i] = shrink(photos[i])\n\t}()\n}\nwg.Wait()",
      "done := make(chan bool)\nfor i, p := range photos {\n\tgo func() {\n\t\tsmall[i] = shrink(p)\n\t\tdone <- true\n\t}()\n}\nfor range photos {\n\t<-done\n}",
    ],
    wrong: [
      "for i, p := range photos {\n\tgo func() { small[i] = shrink(p) }()\n}\ntime.Sleep(1100 * time.Millisecond)",
      "var wg sync.WaitGroup\nsmall = small[:0]\nfor _, p := range photos {\n\twg.Go(func() { small = append(small, shrink(p)) })\n}\nwg.Wait()",
      "for i, p := range photos {\n\tsmall[i] = shrink(p)\n}",
      "for i, p := range photos {\n\tgo func() { small[i] = shrink(p) }()\n}",
      "var wg sync.WaitGroup\nfor i, p := range photos {\n\twg.Go(func() { small[i] = shrink(p) })\n\twg.Wait()\n}",
      "var wg sync.WaitGroup\nfor i, p := range photos {\n\twg.Go(func() { small[i] = shrink(p) })\n}",
      "var wg sync.WaitGroup\nfor i, p := range photos {\n\twg.Go(small[i] = shrink(p))\n}\nwg.Wait()",
      "var wg sync.WaitGroup\nfor _, p := range photos {\n\twg.Go(func() { small = append(small, shrink(p)) })\n}\nwg.Wait()",
      "var wg sync.WaitGroup\nfor i, p := range photos {\n\twg.Add(1)\n\tgo func() { small[i] = shrink(p) }()\n}\nwg.Wait()",
    ],
  },
  "races step 3": {
    right: [
      lockAll(
        "\tt.mu.Lock()\n\tsum := t.sum\n\tbeep()\n\tt.sum = sum + amount\n\tt.mu.Unlock()"
      ),
      lockAll(
        "\tt.mu.Lock()\n\tdefer t.mu.Unlock()\n\tnow := t.sum + amount\n\tbeep()\n\tt.sum = now"
      ),
    ],
    wrong: [
      "func (t *Till) Pay(amount int) {\n\tif t.sum < 0 {\n\t\treturn\n\t}\n\tt.mu.Lock()\n\tdefer t.mu.Unlock()\n\tsum := t.sum\n\tbeep()\n\tt.sum = sum + amount\n}",
      "func (t *Till) Pay(amount int) {\n\tbeep()\n\tt.sum += amount\n}",
      "func (t *Till) Pay(amount int) {\n\tt.sum += amount\n\tbeep()\n}",
      "func (t *Till) Pay(amount int) {\n\tvar mu sync.Mutex\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tbeep()\n\tt.sum += amount\n}",
      "func (t *Till) Pay(amount int) {\n\tt.mu.Lock()\n\tdefer t.mu.Unlock()\n\tt.sum += amount\n}",
      lockAll("\tsum := t.sum\n\tbeep()\n\tt.sum = sum + amount"),
      lockAll(
        "\tt.mu.Lock()\n\tsum := t.sum\n\tt.mu.Unlock()\n\tbeep()\n\tt.mu.Lock()\n\tt.sum = sum + amount\n\tt.mu.Unlock()"
      ),
      lockAll(
        "\tsum := t.sum\n\tt.mu.Lock()\n\tdefer t.mu.Unlock()\n\tbeep()\n\tt.sum = sum + amount"
      ),
      lockAll(
        "\tt.mu.Lock()\n\tsum := t.sum\n\tbeep()\n\tt.sum = sum + amount"
      ),
      lockAll(
        "\tvar mu sync.Mutex\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tsum := t.sum\n\tbeep()\n\tt.sum = sum + amount"
      ),
      "func (t Till) Pay(amount int) {\n\tt.mu.Lock()\n\tdefer t.mu.Unlock()\n\tsum := t.sum\n\tbeep()\n\tt.sum = sum + amount\n}",
      lockAll(
        "\tt.mu.Lock()\n\tdefer t.mu.Lock()\n\tsum := t.sum\n\tbeep()\n\tt.sum = sum + amount"
      ),
    ],
  },
  "channels step 3": {
    right: [
      "var first int\nvar wg sync.WaitGroup\nwg.Go(func() { first = sum(nums[:half]) })\nsecond := sum(nums[half:])\nwg.Wait()\nfmt.Println(first + second)",
      "ch := make(chan int, 1)\ngo func(part []int) { ch <- sum(part) }(nums[:half])\nfmt.Println(sum(nums[half:]) + <-ch)",
      "first := 0\nvar wg sync.WaitGroup\nwg.Add(1)\ngo func() {\n\tdefer wg.Done()\n\tfirst = sum(nums[:half])\n}()\nsecond := sum(nums[half:])\nwg.Wait()\nfmt.Println(first + second)",
    ],
    wrong: [
      "ch := make(chan int)\ngo func() {\n\tch <- sum(nums[:half])\n}()\nfirst, second := <-ch, sum(nums[half:])\nfmt.Println(first + second)",
      "first := 0\ngo func() { first = sum(nums[:half]) }()\nsecond := sum(nums[half:])\ntime.Sleep(time.Second)\nfmt.Println(first + second)",
      "first := 0\ngo func() { first = sum(nums[:half]) }()\nfor first == 0 {\n\ttime.Sleep(time.Millisecond)\n}\nfmt.Println(first + sum(nums[half:]))",
      "fmt.Println(sum(nums[:half]) + sum(nums[half:]))",
      "ch := make(chan int)\nch <- sum(nums[:half])\nfmt.Println(<-ch + sum(nums[half:]))",
      "first := 0\ngo func() { first = sum(nums[:half]) }()\nfmt.Println(first + sum(nums[half:]))",
      "first := go sum(nums[:half])\nfmt.Println(first + sum(nums[half:]))",
      "var ch chan int\ngo func() { ch <- sum(nums[:half]) }()\nfmt.Println(<-ch + sum(nums[half:]))",
      "ch := make(chan int)\ngo func() { ch <- sum(nums[:half]) }()\nfmt.Println(<-ch + sum(nums[:half]))",
    ],
  },
  "channels step 4": {
    right: [
      "prices := make([]int, len(shops))\nvar wg sync.WaitGroup\nfor i, shop := range shops {\n\twg.Go(func() { prices[i] = ask(shop) })\n}\nwg.Wait()\nfmt.Println(slices.Min(prices))",
      "answers := make([]int, len(shops))\nvar wg sync.WaitGroup\nfor i, s := range shops {\n\twg.Go(func() { answers[i] = ask(s) })\n}\nwg.Wait()\nfmt.Println(slices.Min(answers))",
      "ch := make(chan int, len(shops))\nfor _, s := range shops {\n\tgo func() { ch <- ask(s) }()\n}\nvar lowest int\nfor i := range shops {\n\tif p := <-ch; i == 0 || p < lowest {\n\t\tlowest = p\n\t}\n}\nfmt.Println(lowest)",
    ],
    wrong: [
      "prices := make([]int, len(shops))\nfor i, s := range shops {\n\tgo func() { prices[i] = ask(s) }()\n}\ntime.Sleep(6100 * time.Millisecond)\nfmt.Println(slices.Min(prices))",
      "lowest := 1000\nvar wg sync.WaitGroup\nfor _, shop := range shops {\n\twg.Go(func() {\n\t\tif p := ask(shop); p < lowest {\n\t\t\tlowest = p\n\t\t}\n\t})\n}\nwg.Wait()\nfmt.Println(lowest)",
      "var prices []int\nvar wg sync.WaitGroup\nfor _, shop := range shops {\n\twg.Go(func() { prices = append(prices, ask(shop)) })\n}\nwg.Wait()\nfmt.Println(slices.Min(prices))",
      "lowest := ask(shops[0])\nfor _, s := range shops[1:] {\n\tlowest = min(lowest, ask(s))\n}\nfmt.Println(lowest)",
      "ch := make(chan int)\nfor _, s := range shops {\n\tgo func() { ch <- ask(s) }()\n}\nfmt.Println(<-ch)",
      "ch := make(chan int)\nlowest := 1000\nfor _, s := range shops {\n\tgo func() { ch <- ask(s) }()\n\tlowest = min(lowest, <-ch)\n}\nfmt.Println(lowest)",
      "ch := make(chan int)\nfor _, s := range shops {\n\tgo func() { ch <- ask(s) }()\n}\nlowest := 0\nfor range shops {\n\tlowest = min(lowest, <-ch)\n}\nfmt.Println(lowest)",
      "ch := make(chan int)\nfor _, s := range shops {\n\tgo func() { ch <- ask(s) }()\n}\nlowest := 1000\nfor p := range ch {\n\tlowest = min(lowest, p)\n}\nfmt.Println(lowest)",
    ],
  },
  "close step 2": {
    right: [
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tsend := func() {\n\t\tfor i := range n {\n\t\t\tch <- n - i\n\t\t}\n\t\tclose(ch)\n\t}\n\tgo send()\n\treturn ch\n}",
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tgo func() {\n\t\tfor i := n; i >= 1; i-- {\n\t\t\tch <- i\n\t\t}\n\t\tclose(ch)\n\t}()\n\treturn ch\n}",
      "func countdown(n int) chan int {\n\tch := make(chan int, n)\n\tfor i := n; i > 0; i-- {\n\t\tch <- i\n\t}\n\tclose(ch)\n\treturn ch\n}",
    ],
    wrong: [
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tvar wg sync.WaitGroup\n\tfor i := n; i > 0; i-- {\n\t\twg.Go(func() { ch <- i })\n\t}\n\tgo func() {\n\t\twg.Wait()\n\t\tclose(ch)\n\t}()\n\treturn ch\n}",
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tfor i := n; i > 0; i-- {\n\t\tnum := i\n\t\tgo func() { ch <- num }()\n\t}\n\tgo func() {\n\t\ttime.Sleep(time.Second)\n\t\tclose(ch)\n\t}()\n\treturn ch\n}",
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tgo func() {\n\t\tfor i := n; i > 0; i-- {\n\t\t\tch <- i\n\t\t}\n\t}()\n\treturn ch\n}",
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tfor i := n; i > 0; i-- {\n\t\tch <- i\n\t}\n\tclose(ch)\n\treturn ch\n}",
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tgo func() {\n\t\tfor i := n; i > 0; i-- {\n\t\t\tch <- i\n\t\t}\n\t}()\n\tclose(ch)\n\treturn ch\n}",
      "func countdown(n int) <-chan int {\n\tch := make(chan int)\n\tgo func() {\n\t\tdefer close(ch)\n\t\tfor i := n; i >= 0; i-- {\n\t\t\tch <- i\n\t\t}\n\t}()\n\treturn ch\n}",
      "func countdown(n int) []int {\n\tvar out []int\n\tfor ; n > 0; n-- {\n\t\tout = append(out, n)\n\t}\n\treturn out\n}",
    ],
  },
  "close step 6": {
    right: [
      "var wg sync.WaitGroup\nfor h := range 2 {\n\twg.Go(func() {\n\t\tfor i := h; i < len(photos); i += 2 {\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nwg.Wait()",
      "var wg sync.WaitGroup\nmid := (len(photos) + 1) / 2\nwg.Go(func() {\n\tfor i := 0; i < mid; i++ {\n\t\tsmall[i] = shrink(photos[i])\n\t}\n})\nwg.Go(func() {\n\tfor i := mid; i < len(photos); i++ {\n\t\tsmall[i] = shrink(photos[i])\n\t}\n})\nwg.Wait()",
      "var wg sync.WaitGroup\nvar mu sync.Mutex\nnext := 0\nfor range 2 {\n\twg.Go(func() {\n\t\tfor {\n\t\t\tmu.Lock()\n\t\t\ti := next\n\t\t\tnext++\n\t\t\tmu.Unlock()\n\t\t\tif i >= len(photos) {\n\t\t\t\treturn\n\t\t\t}\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nwg.Wait()",
      "var wg sync.WaitGroup\nvar next atomic.Int64\nfor range 2 {\n\twg.Go(func() {\n\t\tfor {\n\t\t\ti := int(next.Add(1)) - 1\n\t\t\tif i >= len(photos) {\n\t\t\t\treturn\n\t\t\t}\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nwg.Wait()",
      "for i := 0; i < len(photos); i += 2 {\n\tvar wg sync.WaitGroup\n\twg.Go(func() { small[i] = shrink(photos[i]) })\n\tif i+1 < len(photos) {\n\t\twg.Go(func() { small[i+1] = shrink(photos[i+1]) })\n\t}\n\twg.Wait()\n}",
      "room := make(chan bool, 2)\nvar wg sync.WaitGroup\nfor i, p := range photos {\n\troom <- true\n\twg.Go(func() {\n\t\tdefer func() { <-room }()\n\t\tsmall[i] = shrink(p)\n\t})\n}\nwg.Wait()",
      "type job struct{ slot, photo int }\njobs := make(chan job, len(photos))\nfor i, p := range photos {\n\tjobs <- job{i, p}\n}\nclose(jobs)\nvar wg sync.WaitGroup\nfor range 2 {\n\twg.Go(func() {\n\t\tfor j := range jobs {\n\t\t\tsmall[j.slot] = shrink(j.photo)\n\t\t}\n\t})\n}\nwg.Wait()",
    ],
    wrong: [
      "var wg sync.WaitGroup\nnext := 0\nfor range 2 {\n\twg.Go(func() {\n\t\tfor next < len(photos) {\n\t\t\ti := next\n\t\t\tnext++\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nwg.Wait()",
      "var wg sync.WaitGroup\nvar next int\nfor range 2 {\n\twg.Go(func() {\n\t\tfor next < len(photos) {\n\t\t\ti := next\n\t\t\tnext = next + 1\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nwg.Wait()",
      "slots := make(chan int)\nfor range 2 {\n\tgo func() {\n\t\tfor i := range slots {\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t}()\n}\nfor i := range photos {\n\tslots <- i\n}\nclose(slots)\ntime.Sleep(time.Second)",
      "slots := make(chan int, len(photos))\nfor range 2 {\n\tgo func() {\n\t\tfor i := range slots {\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t}()\n}\nfor i := range photos {\n\tslots <- i\n}\nclose(slots)\ntime.Sleep(3 * time.Second)",
      "slots := make(chan int, len(photos))\nfor range 2 {\n\tgo func() {\n\t\tfor i := range slots {\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t}()\n}\nfor i := range photos {\n\tslots <- i\n}\nclose(slots)\ntime.Sleep(time.Duration((len(photos)+1)/2) * time.Second)",
      "var wg sync.WaitGroup\nfor i, p := range photos {\n\twg.Go(func() { small[i] = shrink(p) })\n}\nwg.Wait()",
      "for i, p := range photos {\n\tsmall[i] = shrink(p)\n}",
      "slots := make(chan int)\nvar wg sync.WaitGroup\nfor range 2 {\n\twg.Go(func() {\n\t\tfor i := range slots {\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nfor i := range photos {\n\tslots <- i\n}\nwg.Wait()",
      "slots := make(chan int)\nvar wg sync.WaitGroup\nfor range 2 {\n\twg.Go(func() {\n\t\tfor i := range slots {\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nfor i := range photos {\n\tslots <- i\n}\nclose(slots)",
      "slots := make(chan int)\nfor i := range photos {\n\tslots <- i\n}\nclose(slots)\nvar wg sync.WaitGroup\nfor range 2 {\n\twg.Go(func() {\n\t\tfor i := range slots {\n\t\t\tsmall[i] = shrink(photos[i])\n\t\t}\n\t})\n}\nwg.Wait()",
    ],
  },
  "select step 2": {
    right: [
      'limit := time.After(2 * time.Second)\nselect {\ncase <-limit:\n\tfmt.Println("too slow")\ncase w := <-ch:\n\tfmt.Println(w)\n}',
      'timer := time.NewTimer(2 * time.Second)\ndefer timer.Stop()\nselect {\ncase answer, ok := <-ch:\n\tfmt.Println(answer)\n\t_ = ok\ncase <-timer.C:\n\tfmt.Println("too slow")\n}',
    ],
    wrong: [
      'time.Sleep(2 * time.Second)\nselect {\ncase a := <-ch:\n\tfmt.Println(a)\ndefault:\n\tfmt.Println("too slow")\n}',
      'select {\ncase w := <-ch:\n\tfmt.Println(w)\ncase <-time.After(4 * time.Second):\n\tfmt.Println("too slow")\n}',
      "fmt.Println(<-ch)",
      'select {\ncase w := <-ch:\n\tfmt.Println(w)\ndefault:\n\tfmt.Println("too slow")\n}',
      'time.Sleep(2 * time.Second)\nfmt.Println("too slow")',
      'select {\ncase w := <-ch:\n\tfmt.Println(w)\ncase time.After(2 * time.Second):\n\tfmt.Println("too slow")\n}',
      'select {\ncase w := <-ch:\n\tfmt.Println(w)\ncase <-time.After(2):\n\tfmt.Println("too slow")\n}',
      'select {\ncase w := <-ch:\n\tfmt.Println(w)\ncase <-time.After(10 * time.Second):\n\tfmt.Println("too slow")\n}',
    ],
  },
  "select step 4": {
    right: [
      "func fastest(a, b string) string {\n\tx, y := make(chan string, 1), make(chan string, 1)\n\tgo func() { x <- get(a) }()\n\tgo func() { y <- get(b) }()\n\tselect {\n\tcase s := <-x:\n\t\treturn s\n\tcase s := <-y:\n\t\treturn s\n\t}\n}",
      "func fastest(mirrors ...string) string {\n\tch := make(chan string, len(mirrors))\n\tfor _, m := range mirrors {\n\t\tgo func() { ch <- get(m) }()\n\t}\n\treturn <-ch\n}",
      "func fastest(a, b string) string {\n\tch := make(chan string)\n\tfor _, m := range []string{a, b} {\n\t\tgo func() {\n\t\t\tanswer := get(m)\n\t\t\tselect {\n\t\t\tcase ch <- answer:\n\t\t\tcase <-time.After(time.Second):\n\t\t\t}\n\t\t}()\n\t}\n\treturn <-ch\n}",
    ],
    wrong: [
      'func fastest(a, b string) string {\n\tanswer := ""\n\tgo func() {\n\t\tif g := get(a); answer == "" {\n\t\t\tanswer = g\n\t\t}\n\t}()\n\tgo func() {\n\t\tif g := get(b); answer == "" {\n\t\t\tanswer = g\n\t\t}\n\t}()\n\tfor answer == "" {\n\t\ttime.Sleep(time.Millisecond)\n\t}\n\treturn answer\n}',
      "func fastest(a, b string) string {\n\tch := make(chan string)\n\tgo func() { ch <- get(a) }()\n\tgo func() { ch <- get(b) }()\n\treturn <-ch\n}",
      "func fastest(a, b string) string {\n\tx, y := make(chan string), make(chan string)\n\tgo func() { x <- get(a) }()\n\tgo func() { y <- get(b) }()\n\tselect {\n\tcase s := <-x:\n\t\treturn s\n\tcase s := <-y:\n\t\treturn s\n\t}\n}",
      "func fastest(a, b string) string {\n\treturn get(a)\n}",
      "func fastest(a, b string) string {\n\tch := make(chan string, 2)\n\tch <- get(a)\n\tch <- get(b)\n\treturn <-ch\n}",
      "func fastest(a, b string) string {\n\tch := make(chan string, 2)\n\tgo func() { ch <- get(a) }()\n\tgo func() { ch <- get(b) }()\n\tfirst := <-ch\n\t<-ch\n\treturn first\n}",
    ],
  },
  "context step 2": {
    right: [
      "func cook(ctx context.Context, minutes int) error {\n\ttimer := time.NewTimer(time.Duration(minutes) * time.Minute)\n\tdefer timer.Stop()\n\tselect {\n\tcase <-ctx.Done():\n\t\treturn ctx.Err()\n\tcase <-timer.C:\n\t\treturn nil\n\t}\n}",
      "func cook(ctx context.Context, minutes int) error {\n\tdone := time.After(time.Minute * time.Duration(minutes))\n\tselect {\n\tcase <-done:\n\tcase <-ctx.Done():\n\t}\n\treturn ctx.Err()\n}",
    ],
    wrong: [
      "func cook(ctx context.Context, minutes int) error {\n\tdone := make(chan bool, 1)\n\tgo func() {\n\t\ttime.Sleep(time.Duration(minutes) * time.Minute)\n\t\tdone <- true\n\t}()\n\tselect {\n\tcase <-done:\n\t\treturn nil\n\tcase <-ctx.Done():\n\t\treturn ctx.Err()\n\t}\n}",
      "func cook(ctx context.Context, minutes int) error {\n\tfor range minutes {\n\t\ttime.Sleep(time.Minute)\n\t\tif ctx.Err() != nil {\n\t\t\treturn ctx.Err()\n\t\t}\n\t}\n\treturn nil\n}",
      "func cook(ctx context.Context, minutes int) error {\n\ttime.Sleep(time.Duration(minutes) * time.Minute)\n\treturn ctx.Err()\n}",
      "func cook(ctx context.Context, minutes int) error {\n\tselect {\n\tcase <-time.After(time.Duration(minutes)):\n\t\treturn nil\n\tcase <-ctx.Done():\n\t\treturn ctx.Err()\n\t}\n}",
      'func cook(ctx context.Context, minutes int) error {\n\tselect {\n\tcase <-time.After(time.Duration(minutes) * time.Minute):\n\t\treturn nil\n\tcase <-ctx.Done():\n\t\treturn errors.New("stopped")\n\t}\n}',
      "func cook(ctx context.Context, minutes int) error {\n\tselect {\n\tcase <-time.After(time.Duration(minutes) * time.Minute):\n\t\treturn nil\n\tcase <-ctx.Done():\n\t\treturn nil\n\t}\n}",
      "func cook(ctx context.Context, minutes int) error {\n\t<-ctx.Done()\n\treturn ctx.Err()\n}",
      "func cook(ctx context.Context, minutes int) error {\n\tselect {\n\tcase <-time.After(minutes * time.Minute):\n\t\treturn nil\n\tcase <-ctx.Done():\n\t\treturn ctx.Err()\n\t}\n}",
    ],
  },
  "context step 3": {
    right: [
      "func quick(parent context.Context, page string) (string, error) {\n\tctx, cancel := context.WithDeadline(parent, time.Now().Add(time.Second))\n\tdefer cancel()\n\tbody, err := load(ctx, page)\n\treturn body, err\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tshort, stop := context.WithTimeout(ctx, 1000*time.Millisecond)\n\tdefer stop()\n\treturn load(short, page)\n}",
    ],
    wrong: [
      "func quick(ctx context.Context, page string) (string, error) {\n\tshort := context.WithTimeout(ctx, time.Second)\n\treturn load(short, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tctx, cancel := context.WithTimeout(ctx, time.Second)\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tctx, cancel := context.WithTimeout(ctx, time.Second)\n\t_ = cancel\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tctx, _ = context.WithTimeout(ctx, time.Second)\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tctx, cancel := context.WithTimeout(context.Background(), time.Second)\n\tdefer cancel()\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tctx, cancel := context.WithTimeout(ctx, time.Second)\n\tcancel()\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tctx, cancel := context.WithTimeout(ctx, time.Second)\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tctx = context.WithTimeout(ctx, time.Second)\n\treturn load(ctx, page)\n}",
      "func quick(ctx context.Context, page string) (string, error) {\n\tshort, cancel := context.WithTimeout(ctx, time.Second)\n\tdefer cancel()\n\t_ = short\n\treturn load(ctx, page)\n}",
    ],
  },
  "tests step 2": {
    right: [
      'func TestFew(t *testing.T) {\n\tif got := Total(9); got != 27 {\n\t\tt.Errorf("got %d", got)\n\t}\n}\n\nfunc TestMany(t *testing.T) {\n\tif got := Total(10); got != 25 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
      'func TestTotal(t *testing.T) {\n\tfor cups, want := range map[int]int{0: 0, 1: 3, 9: 27, 10: 25, 11: 28} {\n\t\tt.Run(fmt.Sprint(cups), func(t *testing.T) {\n\t\t\tif got := Total(cups); got != want {\n\t\t\t\tt.Fatal("got", got, "want", want)\n\t\t\t}\n\t\t})\n\t}\n}',
    ],
    wrong: [
      'func TestTotal(t *testing.T) {\n\tif got := Total(2); got != 6 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
      'func TestTotal(t *testing.T) {\n\tif got := Total(20); got != 55 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
      'func TestTotal(t *testing.T) {\n\tif got := Total(10); got != 30 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
      "func TestTotal(t *testing.T) {\n\tTotal(9)\n\tTotal(10)\n}",
      "func TestTotal(t *testing.T) {\n\texpect(Total(10)).toBe(25)\n}",
      'func testTotal(t *testing.T) {\n\tif got := Total(10); got != 25 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
    ],
  },
  "tests step 4": {
    right: [
      'func TestSplit(t *testing.T) {\n\tgot, err := Split(10, 3)\n\tif err != nil || got != 4 {\n\t\tt.Errorf("got %d, %v", got, err)\n\t}\n\tgot, err = Split(9, 1)\n\tif err != nil || got != 9 {\n\t\tt.Errorf("got %d, %v", got, err)\n\t}\n\tgot, err = Split(8, 2)\n\tif err != nil || got != 4 {\n\t\tt.Errorf("got %d, %v", got, err)\n\t}\n\tif _, err = Split(5, 0); err == nil {\n\t\tt.Error("no error for nobody")\n\t}\n}',
      'func TestSplit(t *testing.T) {\n\tfor _, tc := range []struct {\n\t\ttotal, people, want int\n\t\tfails bool\n\t}{{30, 3, 10, false}, {31, 3, 11, false}, {5, 1, 5, false}, {5, 0, 0, true}} {\n\t\tgot, err := Split(tc.total, tc.people)\n\t\tif (err != nil) != tc.fails {\n\t\t\tt.Fatalf("%v: error %v", tc, err)\n\t\t}\n\t\tif !tc.fails && got != tc.want {\n\t\t\tt.Errorf("%v: got %d", tc, got)\n\t\t}\n\t}\n}',
    ],
    wrong: [
      'func TestSplit(t *testing.T) {\n\tif got, _ := Split(30, 3); got != 10 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
      'func TestSplit(t *testing.T) {\n\tif got, _ := Split(10, 3); got != 4 {\n\t\tt.Errorf("got %d", got)\n\t}\n\tif got, _ := Split(30, 3); got != 10 {\n\t\tt.Errorf("got %d", got)\n\t}\n\tif got, _ := Split(30, 0); got != 0 {\n\t\tt.Errorf("got %d", got)\n\t}\n\tif got, _ := Split(7, 1); got != 7 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
      'func TestSplit(t *testing.T) {\n\tif got := Split(10, 3); got != 4 {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
      'func TestSplit(t *testing.T) {\n\tif _, err := Split(30, 0); err.Error() != "nobody pays" {\n\t\tt.Errorf("got %v", err)\n\t}\n\tif got, err := Split(10, 3); got != 4 || err != nil {\n\t\tt.Errorf("got %d", got)\n\t}\n\tif got, err := Split(30, 3); got != 10 || err != nil {\n\t\tt.Errorf("got %d", got)\n\t}\n\tif got, err := Split(7, 1); got != 7 || err != nil {\n\t\tt.Errorf("got %d", got)\n\t}\n}',
    ],
  },
  "handlers step 2": {
    right: [
      'func price(w http.ResponseWriter, r *http.Request) {\n\tif p, ok := menu[r.PathValue("item")]; ok {\n\t\tfmt.Fprintln(w, p)\n\t} else {\n\t\thttp.Error(w, "not on the menu", http.StatusNotFound)\n\t}\n}',
      'func price(w http.ResponseWriter, req *http.Request) {\n\titem := req.PathValue("item")\n\tif p, ok := menu[item]; ok {\n\t\tfmt.Fprintf(w, "%d", p)\n\t} else {\n\t\thttp.Error(w, "not on the menu", 404)\n\t}\n}',
      'func price(w http.ResponseWriter, r *http.Request) {\n\tp, ok := menu[strings.TrimPrefix(r.URL.Path, "/price/")]\n\tif !ok {\n\t\thttp.Error(w, "not on the menu", http.StatusNotFound)\n\t\treturn\n\t}\n\tw.Write([]byte(strconv.Itoa(p)))\n}',
    ],
    wrong: [
      'func price(w http.ResponseWriter, r *http.Request) {\n\tp := menu[r.PathValue("item")]\n\tif p == 0 {\n\t\thttp.Error(w, "not on the menu", http.StatusNotFound)\n\t\treturn\n\t}\n\tfmt.Fprint(w, p)\n}',
      'func price(w http.ResponseWriter, r *http.Request) {\n\tp, ok := menu[r.PathValue("item")]\n\tif !ok {\n\t\thttp.Error(w, "not on the menu", http.StatusNotFound)\n\t}\n\tfmt.Fprint(w, p)\n}',
      'func price(w http.ResponseWriter, r *http.Request) {\n\tfmt.Println(menu[r.PathValue("item")])\n}',
      'func price(w http.ResponseWriter, r *http.Request) int {\n\treturn menu[r.PathValue("item")]\n}',
      'func price(w http.ResponseWriter, r *http.Request) {\n\tp, ok := menu[r.PathValue("item")]\n\tif !ok {\n\t\tfmt.Fprintln(w, "not on the menu")\n\t\treturn\n\t}\n\tfmt.Fprint(w, p)\n}',
      "func price(req, res) {\n\tres.send(menu[req.params.item])\n}",
      'func price(w http.ResponseWriter, r *http.Request) {\n\tp, ok := menu[r.PathValue("name")]\n\tif !ok {\n\t\thttp.Error(w, "not on the menu", http.StatusNotFound)\n\t\treturn\n\t}\n\tfmt.Fprint(w, p)\n}',
    ],
  },
  "json step 3": {
    right: [
      'func list(w http.ResponseWriter, _ *http.Request) {\n\tdata, err := json.Marshal(books)\n\tif err != nil {\n\t\thttp.Error(w, err.Error(), 500)\n\t\treturn\n\t}\n\tw.Header().Set("content-type", "application/json")\n\tw.Write(data)\n}',
      'func list(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Add("Content-Type", "application/json")\n\tw.WriteHeader(http.StatusOK)\n\tif err := json.NewEncoder(w).Encode(books); err != nil {\n\t\tfmt.Println(err)\n\t}\n}',
    ],
    wrong: [
      'func list(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set("Content-Type", "application/json")\n\tfmt.Fprintln(w, `[{"title":"Dune","pages":412},{"title":"Emma","pages":474}]`)\n}',
      'func list(w http.ResponseWriter, r *http.Request) {\n\tjson.NewEncoder(w).Encode(books)\n\tw.Header().Set("Content-Type", "application/json")\n}',
      "func list(w http.ResponseWriter, r *http.Request) {\n\tjson.NewEncoder(w).Encode(books)\n}",
      'func list(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set("Content-Type", "application/json")\n\tfmt.Fprint(w, books)\n}',
      'func list(w http.ResponseWriter, r *http.Request) {\n\tr.Header.Set("Content-Type", "application/json")\n\tjson.NewEncoder(w).Encode(books)\n}',
      'func list(w http.ResponseWriter, r *http.Request) {\n\tw.WriteHeader(200)\n\tw.Header().Set("Content-Type", "application/json")\n\tjson.NewEncoder(w).Encode(books)\n}',
      'func list(w http.ResponseWriter, r *http.Request) {\n\tw.Header().Set("Content-Type", "application/json")\n\tw.Write(json.Marshal(books))\n}',
    ],
  },
  "handlers step 5": {
    right: [
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tv.mu.Lock()\n\tdefer v.mu.Unlock()\n\tn := v.n\n\tlook()\n\tv.n = n + 1\n\tfmt.Fprintln(w, "visitor", v.n)\n}',
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tfmt.Fprint(w, "visitor ", v.next())\n}\n\nfunc (v *Visits) next() int {\n\tv.mu.Lock()\n\tdefer v.mu.Unlock()\n\tn := v.n + 1\n\tlook()\n\tv.n = n\n\treturn n\n}',
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tv.mu.Lock()\n\tn := v.n\n\tlook()\n\tn++\n\tv.n = n\n\tv.mu.Unlock()\n\tfmt.Fprintf(w, "visitor %d", n)\n}',
    ],
    wrong: [
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tv.mu.Lock()\n\tn := v.n\n\tlook()\n\tv.n = n + 1\n\tv.mu.Unlock()\n\tfmt.Fprintf(w, "visitor %d", v.n)\n}',
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tlook()\n\tv.n++\n\tfmt.Fprintf(w, "visitor %d", v.n)\n}',
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tv.n++\n\tn := v.n\n\tlook()\n\tfmt.Fprintf(w, "visitor %d", n)\n}',
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tn := v.n\n\tlook()\n\tv.n = n + 1\n\tfmt.Fprintf(w, "visitor %d", v.n)\n}',
      'func (v Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tv.mu.Lock()\n\tdefer v.mu.Unlock()\n\tn := v.n\n\tlook()\n\tv.n = n + 1\n\tfmt.Fprintf(w, "visitor %d", v.n)\n}',
      'func (v *Visits) Serve(w http.ResponseWriter, r *http.Request) {\n\tv.mu.Lock()\n\tdefer v.mu.Unlock()\n\tn := v.n\n\tlook()\n\tv.n = n + 1\n\tfmt.Fprintf(w, "visitor %d", v.n)\n}',
      'func (v *Visits) ServeHTTP(w http.ResponseWriter, r *http.Request) {\n\tv.mu.Lock()\n\tdefer v.mu.Unlock()\n\tn := v.n\n\tlook()\n\tv.n = n + 1\n\tfmt.Printf("visitor %d", v.n)\n}',
    ],
  },
  "json step 5": {
    right: [
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tif json.NewDecoder(r.Body).Decode(&b) != nil || b.Title == "" {\n\t\thttp.Error(w, "bad", http.StatusBadRequest)\n\t\treturn\n\t}\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\terr := json.NewDecoder(r.Body).Decode(&b)\n\tmu.Lock()\n\tif err != nil || b.Title == "" {\n\t\tmu.Unlock()\n\t\thttp.Error(w, "bad", http.StatusBadRequest)\n\t\treturn\n\t}\n\tbooks = append(books, b)\n\tmu.Unlock()\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\terr := json.NewDecoder(r.Body).Decode(&b)\n\tif err != nil || b.Title == "" {\n\t\thttp.Error(w, "bad book", http.StatusBadRequest)\n\t\treturn\n\t}\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n\tfmt.Fprintln(w, "added")\n}',
      "func add(w http.ResponseWriter, r *http.Request) {\n\tb := new(Book)\n\tif json.NewDecoder(r.Body).Decode(b) != nil || len(b.Title) == 0 {\n\t\tw.WriteHeader(400)\n\t\treturn\n\t}\n\tmu.Lock()\n\tbooks = append(books, *b)\n\tmu.Unlock()\n\tw.WriteHeader(201)\n}",
    ],
    wrong: [
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tmu.Lock()\n\terr := json.NewDecoder(r.Body).Decode(&b)\n\tmu.Unlock()\n\tif err != nil || b.Title == "" {\n\t\thttp.Error(w, "bad", http.StatusBadRequest)\n\t\treturn\n\t}\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tif err := json.NewDecoder(r.Body).Decode(&b); err != nil || b.Title == "" {\n\t\thttp.Error(w, "bad book", http.StatusBadRequest)\n\t\treturn\n\t}\n\tmu.Lock()\n\tmu.Unlock()\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tif err := json.NewDecoder(r.Body).Decode(&b); err != nil {\n\t\thttp.Error(w, "bad book", http.StatusBadRequest)\n\t\treturn\n\t}\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tif err := json.NewDecoder(r.Body).Decode(b); err != nil {\n\t\thttp.Error(w, "bad book", http.StatusBadRequest)\n\t\treturn\n\t}\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tif err := json.NewDecoder(r.Body).Decode(&b); err != nil || b.Title == "" {\n\t\thttp.Error(w, "bad book", http.StatusBadRequest)\n\t}\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tif err := json.NewDecoder(r.Body).Decode(&b); err != nil || b.Title == "" {\n\t\thttp.Error(w, "bad book", http.StatusBadRequest)\n\t\treturn\n\t}\n\tbooks = append(books, b)\n\tw.WriteHeader(http.StatusCreated)\n}',
      'func add(w http.ResponseWriter, r *http.Request) {\n\tvar b Book\n\tif err := json.NewDecoder(r.Body).Decode(&b); err != nil || b.Title == "" {\n\t\thttp.Error(w, "bad book", http.StatusBadRequest)\n\t\treturn\n\t}\n\tmu.Lock()\n\tdefer mu.Unlock()\n\tbooks = append(books, b)\n\tfmt.Fprintln(w, "added")\n\tw.WriteHeader(http.StatusCreated)\n}',
      "func add(w http.ResponseWriter, r *http.Request) {\n\tb := JSON.parse(r.Body)\n\tbooks = append(books, b)\n}",
    ],
  },
  "checkpoint-advanced step 2": {
    right: [
      'func ask(ctx context.Context, shop string) (price int, err error) {\n\tlimit, stop := context.WithTimeout(ctx, time.Second*3)\n\tdefer stop()\n\tif price, err = fetch(limit, shop); err != nil {\n\t\terr = fmt.Errorf("%v: %w", shop, err)\n\t}\n\treturn price, err\n}',
      'func ask(ctx context.Context, shop string) (int, error) {\n\tctx, cancel := context.WithDeadline(ctx, time.Now().Add(3*time.Second))\n\tdefer cancel()\n\tprice, err := fetch(ctx, shop)\n\tif err == nil {\n\t\treturn price, nil\n\t}\n\treturn 0, fmt.Errorf(shop+": %w", err)\n}',
    ],
    wrong: [
      'func ask(ctx context.Context, shop string) (int, error) {\n\tctx, cancel := context.WithTimeout(ctx, 3*time.Second)\n\t_ = cancel\n\tprice, err := fetch(ctx, shop)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("%s: %w", shop, err)\n\t}\n\treturn price, nil\n}',
      'func ask(ctx context.Context, shop string) (int, error) {\n\tctx, _ = context.WithTimeout(ctx, 3*time.Second)\n\tprice, err := fetch(ctx, shop)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("%s: %w", shop, err)\n\t}\n\treturn price, nil\n}',
      'func ask(ctx context.Context, shop string) (int, error) {\n\tprice, err := fetch(ctx, shop)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("%s: %w", shop, err)\n\t}\n\treturn price, nil\n}',
      'func ask(ctx context.Context, shop string) (int, error) {\n\tctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)\n\tdefer cancel()\n\tprice, err := fetch(ctx, shop)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("%s: %w", shop, err)\n\t}\n\treturn price, nil\n}',
      'func ask(ctx context.Context, shop string) (int, error) {\n\tctx, cancel := context.WithTimeout(ctx, 3*time.Second)\n\tdefer cancel()\n\tprice, err := fetch(ctx, shop)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("%s: %v", shop, err)\n\t}\n\treturn price, nil\n}',
      "func ask(ctx context.Context, shop string) (int, error) {\n\tctx, cancel := context.WithTimeout(ctx, 3*time.Second)\n\tdefer cancel()\n\treturn fetch(ctx, shop)\n}",
      'func ask(ctx context.Context, shop string) (int, error) {\n\tctx, cancel := context.WithTimeout(ctx, 3)\n\tdefer cancel()\n\tprice, err := fetch(ctx, shop)\n\tif err != nil {\n\t\treturn 0, fmt.Errorf("%s: %w", shop, err)\n\t}\n\treturn price, nil\n}',
    ],
  },
  "checkpoint-advanced step 3": {
    right: [
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tfound := make([]int, len(shops))\n\tfailed := make([]bool, len(shops))\n\tvar wg sync.WaitGroup\n\tfor i, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tprice, err := ask(ctx, shop)\n\t\t\tfound[i], failed[i] = price, err != nil\n\t\t})\n\t}\n\twg.Wait()\n\tprices := map[string]int{}\n\tfor i, shop := range shops {\n\t\tif !failed[i] {\n\t\t\tprices[shop] = found[i]\n\t\t}\n\t}\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\ttype answer struct {\n\t\tshop  string\n\t\tprice int\n\t\terr   error\n\t}\n\tch := make(chan answer)\n\tfor _, shop := range shops {\n\t\tgo func() {\n\t\t\tprice, err := ask(ctx, shop)\n\t\t\tch <- answer{shop, price, err}\n\t\t}()\n\t}\n\tprices := map[string]int{}\n\tfor range shops {\n\t\tif a := <-ch; a.err == nil {\n\t\t\tprices[a.shop] = a.price\n\t\t}\n\t}\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tvar (\n\t\tmu     sync.Mutex\n\t\twg     sync.WaitGroup\n\t\tprices = map[string]int{}\n\t)\n\twg.Add(len(shops))\n\tfor _, shop := range shops {\n\t\tgo func(name string) {\n\t\t\tdefer wg.Done()\n\t\t\tif price, err := ask(ctx, name); err == nil {\n\t\t\t\tmu.Lock()\n\t\t\t\tprices[name] = price\n\t\t\t\tmu.Unlock()\n\t\t\t}\n\t\t}(shop)\n\t}\n\twg.Wait()\n\treturn prices\n}",
    ],
    wrong: [
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tfor _, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tprice, err := ask(ctx, shop)\n\t\t\tif err != nil {\n\t\t\t\treturn\n\t\t\t}\n\t\t\tmu.Lock()\n\t\t\tmu.Unlock()\n\t\t\tprices[shop] = price\n\t\t})\n\t}\n\twg.Wait()\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tvar wg sync.WaitGroup\n\tfor _, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tvar mu sync.Mutex\n\t\t\tprice, err := ask(ctx, shop)\n\t\t\tif err != nil {\n\t\t\t\treturn\n\t\t\t}\n\t\t\tmu.Lock()\n\t\t\tdefer mu.Unlock()\n\t\t\tprices[shop] = price\n\t\t})\n\t}\n\twg.Wait()\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tfor _, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tprice, err := ask(context.Background(), shop)\n\t\t\tif err != nil {\n\t\t\t\treturn\n\t\t\t}\n\t\t\tmu.Lock()\n\t\t\tdefer mu.Unlock()\n\t\t\tprices[shop] = price\n\t\t})\n\t}\n\twg.Wait()\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tfor _, shop := range shops {\n\t\tif price, err := ask(ctx, shop); err == nil {\n\t\t\tprices[shop] = price\n\t\t}\n\t}\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tvar wg sync.WaitGroup\n\tfor _, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tif price, err := ask(ctx, shop); err == nil {\n\t\t\t\tprices[shop] = price\n\t\t\t}\n\t\t})\n\t}\n\twg.Wait()\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tfor _, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tmu.Lock()\n\t\t\tdefer mu.Unlock()\n\t\t\tif price, err := ask(ctx, shop); err == nil {\n\t\t\t\tprices[shop] = price\n\t\t\t}\n\t\t})\n\t}\n\twg.Wait()\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tfor _, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tprice, _ := ask(ctx, shop)\n\t\t\tmu.Lock()\n\t\t\tdefer mu.Unlock()\n\t\t\tprices[shop] = price\n\t\t})\n\t}\n\twg.Wait()\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tprices := make(map[string]int)\n\tvar mu sync.Mutex\n\tfor _, shop := range shops {\n\t\tgo func() {\n\t\t\tif price, err := ask(ctx, shop); err == nil {\n\t\t\t\tmu.Lock()\n\t\t\t\tdefer mu.Unlock()\n\t\t\t\tprices[shop] = price\n\t\t\t}\n\t\t}()\n\t}\n\treturn prices\n}",
      "func askAll(ctx context.Context, shops []string) map[string]int {\n\tvar prices map[string]int\n\tvar mu sync.Mutex\n\tvar wg sync.WaitGroup\n\tfor _, shop := range shops {\n\t\twg.Go(func() {\n\t\t\tif price, err := ask(ctx, shop); err == nil {\n\t\t\t\tmu.Lock()\n\t\t\t\tdefer mu.Unlock()\n\t\t\t\tprices[shop] = price\n\t\t\t}\n\t\t})\n\t}\n\twg.Wait()\n\treturn prices\n}",
    ],
  },
  "checkpoint-advanced step 4": {
    right: [
      'func cheapest(w http.ResponseWriter, r *http.Request) {\n\tbest, lowest := "", 0\n\tfor shop, price := range askAll(r.Context(), r.URL.Query()["shop"]) {\n\t\tif best == "" || price < lowest {\n\t\t\tbest, lowest = shop, price\n\t\t}\n\t}\n\tif best == "" {\n\t\tw.WriteHeader(http.StatusBadGateway)\n\t\tfmt.Fprint(w, "no prices")\n\t\treturn\n\t}\n\tfmt.Fprintln(w, best, lowest)\n}',
      'func cheapest(w http.ResponseWriter, r *http.Request) {\n\tprices := askAll(r.Context(), r.URL.Query()["shop"])\n\tif len(prices) == 0 {\n\t\thttp.Error(w, "no prices", http.StatusBadGateway)\n\t\treturn\n\t}\n\tname, low := "", math.MaxInt\n\tfor s, p := range prices {\n\t\tif p < low {\n\t\t\tname, low = s, p\n\t\t}\n\t}\n\tfmt.Fprint(w, name, " ", low)\n}',
      'func cheapest(w http.ResponseWriter, r *http.Request) {\n\tprices := askAll(r.Context(), r.URL.Query()["shop"])\n\tnames := slices.Collect(maps.Keys(prices))\n\tif len(names) == 0 {\n\t\tw.WriteHeader(502)\n\t\tfmt.Fprintln(w, "no prices")\n\t\treturn\n\t}\n\tslices.SortFunc(names, func(a, b string) int { return prices[a] - prices[b] })\n\tfmt.Fprintf(w, "%s %d", names[0], prices[names[0]])\n}',
    ],
    wrong: [
      'func cheapest(w http.ResponseWriter, r *http.Request) {\n\tbest, lowest := "", 0\n\tfor shop, price := range askAll(context.Background(), r.URL.Query()["shop"]) {\n\t\tif best == "" || price < lowest {\n\t\t\tbest, lowest = shop, price\n\t\t}\n\t}\n\tif best == "" {\n\t\thttp.Error(w, "no prices", http.StatusBadGateway)\n\t\treturn\n\t}\n\tfmt.Fprintf(w, "%s %d", best, lowest)\n}',
      'func cheapest(w http.ResponseWriter, r *http.Request) {\n\tbest, lowest := "", 0\n\tfor shop, price := range askAll(r.Context(), r.URL.Query()["shop"]) {\n\t\tif price < lowest {\n\t\t\tbest, lowest = shop, price\n\t\t}\n\t}\n\tfmt.Fprintf(w, "%s %d", best, lowest)\n}',
      'func cheapest(w http.ResponseWriter, r *http.Request) {\n\tbest, lowest := "", 0\n\tfor shop, price := range askAll(r.Context(), []string{r.URL.Query().Get("shop")}) {\n\t\tif best == "" || price < lowest {\n\t\t\tbest, lowest = shop, price\n\t\t}\n\t}\n\tif best == "" {\n\t\thttp.Error(w, "no prices", http.StatusBadGateway)\n\t\treturn\n\t}\n\tfmt.Fprintf(w, "%s %d", best, lowest)\n}',
      'func cheapest(w http.ResponseWriter, r *http.Request) {\n\tbest, lowest := "", 0\n\tfor shop, price := range askAll(r.Context(), r.URL.Query()["shop"]) {\n\t\tif best == "" || price < lowest {\n\t\t\tbest, lowest = shop, price\n\t\t}\n\t}\n\tif best == "" {\n\t\thttp.Error(w, "no prices", http.StatusBadGateway)\n\t}\n\tfmt.Fprintf(w, "%s %d", best, lowest)\n}',
    ],
  },
}

export default Object.fromEntries(
  Object.entries(answers).map(([step, tries]) => [`go/${step}`, tries])
)
