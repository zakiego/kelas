import { defineLevel } from "../types"

const SWAP = `function swap(heap, i, j) {
  const old = heap[i]
  heap[i] = heap[j]
  heap[j] = old
}`
const ADD_START = `function add(heap, n) {
  heap.push(n)
  let i = heap.length - 1
  while (i > 0) {
    const above = Math.floor((i - 1) / 2)`
const ADD = `${ADD_START}
    if (heap[above] <= heap[i]) return
    swap(heap, i, above)
    i = above
  }
}`
const TAKE_START = `function take(heap) {
  const top = heap[0]
  const last = heap.pop()
  if (heap.length === 0) return top
  heap[0] = last
  let i = 0
  while (true) {
    const left = 2 * i + 1
    const right = 2 * i + 2
    let smallest = i`
const TAKE_END = `    if (smallest === i) return top
    swap(heap, i, smallest)
    i = smallest
  }
}`
const TAKE = `${TAKE_START}
    if (left < heap.length && heap[left] < heap[smallest]) smallest = left
    if (right < heap.length && heap[right] < heap[smallest]) smallest = right
${TAKE_END}`
const HEAP = `${SWAP}\n\n${ADD}\n\n${TAKE}`

// Roads from a place, with their length. The way over the bridge is shorter than the
// straight one.
const ROADS = `const roads = new Map()
for (const place of ["home", "park", "bridge", "school"]) roads.set(place, [])

function road(a, b, km) {
  roads.get(a).push({ to: b, km: km })
  roads.get(b).push({ to: a, km: km })
}
road("home", "park", 5)
road("home", "bridge", 2)
road("bridge", "park", 2)
road("bridge", "school", 8)
road("park", "school", 3)`
const NEAREST = `function nearest(far, done) {
  let best = null
  for (const place of far.keys()) {
    if (done.has(place)) continue
    if (best === null || far.get(place) < far.get(best)) best = place
  }
  return best
}`
const DISTANCES = `function distances(roads, start) {
  const far = new Map()
  far.set(start, 0)
  const done = new Set()
  let here = start
  while (here !== null) {
    done.add(here)
    for (const road of roads.get(here)) {`

// Every level needs the one below it twice, so asking again and again doubles the work
// 20 times.
const LAYERS = `parts.set("p0", { price: 0, needs: [] })
for (let i = 1; i <= 20; i++) {
  parts.set(\`p\${i}\`, { price: 0, needs: [\`p\${i - 1}\`, \`p\${i - 1}\`] })
}`

export const advanced = defineLevel({
  id: "advanced",
  goal: "choose an algorithm that fits a new problem, and explain what it costs",
  needs: "Algorithms Intermediate",
  lessons: [
    {
      slug: "move-the-window",
      title: "Sliding window",
      summary:
        "Find the best stretch of a list without adding everything up again",
      blocks: [
        {
          kind: "read",
          title: "A sliding window updates the last total",
          body: "A shop wants to know which 100 days in a row sold the most, out of 1,000 days. The simple way adds up 100 days for every possible start. There are 901 starts, so that's 901 × 100 = 90,100 additions.\n\nBut two stretches next to each other share 99 of their 100 days. So keep the total of the last stretch, add the day that comes in, and subtract the day that drops out. That's 2 steps for each move, however wide the stretch is. This is called a sliding window, and it's O(n).\n\nIn the drawing, each pile is a day, and the red frame is a window of 3 days. The sign shows how the total changes when the frame moves.",
          figure: "window",
        },
        {
          kind: "write",
          title: "Find the best days in a row",
          prompt:
            "`bestTotal` returns the highest total of `size` days in a row. The first window is already added up in `sum`. After that, `i` is the slot of the day that comes in. It starts at `size`, the first day after the window, the loop runs while `i` is a slot of `days`, and `i = i + 1` goes to the next day. Write what happens to `sum` and `best` when day `i` comes in. We also run it with 1,000 days and a window of 100, and count the steps",
          lang: "js",
          before:
            "function bestTotal(days, size) {\n  let sum = 0\n  for (const day of days.slice(0, size)) sum = sum + day\n  let best = sum\n  let i = size\n  while (i < days.length) {",
          after:
            "    i = i + 1\n  }\n  return best\n}\n\nconsole.log(bestTotal([3, 1, 4, 2, 6, 5, 1, 2], 3))",
          solution:
            "    sum = sum + days[i] - days[i - size]\n    if (sum > best) best = sum",
          expected: "13",
          cases: [
            {
              when: "the first days are the best ones",
              after:
                "    i = i + 1\n  }\n  return best\n}\n\nconsole.log(bestTotal([9, 9, 1, 1, 1], 2))",
              expected: "18",
            },
            {
              when: "the last days are the best ones",
              after:
                "    i = i + 1\n  }\n  return best\n}\n\nconsole.log(bestTotal([1, 2, 3, 4], 2))",
              expected: "7",
            },
          ],
          work: {
            when: "1,000 days and a window of 100",
            data: "const many = Array.from({ length: 1000 }, (_, i) => (i * 7) % 13)",
            after:
              "    i = i + 1\n  }\n  return best\n}\n\nconsole.log(bestTotal(many, 100))",
            expected: "610",
            enough: 1100,
            most: 5000,
          },
          hints: [
            "You have the total of the last window. Which two days are different in the new one?",
            "The day that comes in is days[i]. The window is size days wide, so the day that drops out is size slots before it",
            "Add days[i] to sum and subtract days[i - size]. When sum is more than best, best becomes sum",
          ],
        },
        {
          kind: "write",
          title: "Limit the requests per minute",
          prompt:
            "An API lets each client make 3 requests within 60 seconds. This is called a rate limit. `times` has the seconds at which a request was allowed, in order, and `first` is the slot of the oldest one that still counts. Write the inside of `allow`, for a request at second `now`. Requests of 60 seconds ago or longer don't count anymore. If there's room for one more, save `now` and return `true`. If not, return `false`, and save nothing",
          lang: "js",
          before:
            "const LIMIT = 3\nconst times = []\nlet first = 0\n\nfunction allow(now) {",
          after:
            "}\n\nfor (const now of [0, 10, 20, 30, 60, 65, 70]) {\n  console.log(now, allow(now))\n}",
          solution:
            "  while (first < times.length && times[first] <= now - 60) first = first + 1\n  if (times.length - first >= LIMIT) return false\n  times.push(now)\n  return true",
          expected:
            "0 true\n10 true\n20 true\n30 false\n60 true\n65 false\n70 true",
          cases: [
            {
              when: "there are no requests for an hour",
              after:
                "}\n\nfor (const now of [0, 1, 2, 3600, 3601, 3602, 3603]) {\n  console.log(now, allow(now))\n}",
              expected:
                "0 true\n1 true\n2 true\n3600 true\n3601 true\n3602 true\n3603 false",
            },
          ],
          hints: [
            "This is a sliding window too, but it's 60 seconds wide instead of a fixed number of items",
            "First move first to the oldest request that still counts. After that, times.length - first tells you how many there are",
            "While first < times.length and times[first] <= now - 60, add 1 to first. If times.length - first is LIMIT or more, return false. If not, push now and return true",
          ],
        },
        {
          kind: "quiz",
          title: "Keep the highest day up to date",
          question:
            "Now someone wants to know the highest single day in every window, instead of the total. Can you update that in the same way, while you keep only one number?",
          options: [
            "Yes, compare the new day with the highest so far",
            "Yes, subtract the old day and add the new one",
            "No, when the highest day drops out, you don't know which day is highest now",
          ],
          answer: 2,
          why: "You can subtract a day from a total, but you can't take a day out of a highest number. Say the window is 9, 2, 5 and the 9 drops out. If you only kept the 9, nothing tells you that 5 is next. So you have to remember more than one number, for example every day that could still become the highest",
        },
        {
          kind: "write",
          title: "Find the longest run of songs that fits",
          prompt:
            "You drive for `room` minutes, and `sizes` has the length of each song in your playlist. `longest` returns the most songs in a row that fit. The window goes from slot `from` up to slot `to`, and both are in it. Each round, song `to` comes in on the right. Write what happens then: as long as the total is more than `room`, take songs out on the left. After that, update `best` if this window has more songs than any before",
          lang: "js",
          before:
            "function longest(sizes, room) {\n  let sum = 0\n  let from = 0\n  let best = 0\n  let to = 0\n  while (to < sizes.length) {\n    sum = sum + sizes[to]",
          after:
            "    to = to + 1\n  }\n  return best\n}\n\nconsole.log(longest([4, 2, 1, 3, 6, 1, 1], 8))",
          solution:
            "    while (sum > room) {\n      sum = sum - sizes[from]\n      from = from + 1\n    }\n    if (to - from + 1 > best) best = to - from + 1",
          expected: "3",
          cases: [
            {
              when: "one song is already too long by itself",
              after:
                "    to = to + 1\n  }\n  return best\n}\n\nconsole.log(longest([9, 1, 1, 9], 5))",
              expected: "2",
            },
            {
              when: "everything fits",
              after:
                "    to = to + 1\n  }\n  return best\n}\n\nconsole.log(longest([1, 1, 1], 10))",
              expected: "3",
            },
          ],
          work: {
            when: "1,000 songs",
            data: "const many = Array.from({ length: 1000 }, () => 1)",
            after:
              "    to = to + 1\n  }\n  return best\n}\n\nconsole.log(longest(many, 300))",
            expected: "300",
            enough: 1700,
            most: 6000,
          },
          hints: [
            "This window doesn't have a fixed width. It grows on the right and shrinks on the left. That works because no song is shorter than 0 minutes",
            "A new song can be so long that more than one song has to go, so one check isn't enough. And how many slots are there from slot 2 up to and including slot 4?",
            "While sum > room, subtract sizes[from] from sum and add 1 to from. After that, the window has to - from + 1 songs. When that's more than best, save it in best",
          ],
        },
      ],
    },
    {
      slug: "slow-once",
      title: "Amortized cost",
      summary: "See why push is fast on average, even when one push is slow",
      blocks: [
        {
          kind: "read",
          title: "A full array moves to a bigger place",
          body: "An array lives in one block of memory, with some free slots at the end. `push` fills the next free slot, and that's 1 step. When there are no free slots left, the array gets a bigger block, and every item has to be copied to it. So that one `push` is slow.\n\nBut when the new block is twice as big, it takes a long time before it's full again. For 1,000 pushes, all the copying together is 1,023 items, so about 1 extra step per push. Spread over all pushes, `push` is still O(1). That's called amortized O(1), and it's about the average, not about each single push.\n\nIn the drawing, the room is the block of memory, and the pots are the items.",
          figure: "moving",
        },
        {
          kind: "write",
          title: "Count how many items get moved",
          prompt:
            "Follow what happens inside an array when you add items. `size` is how many slots there are, `used` is how many of them are filled, and `moved` counts every item that was copied to a bigger block. Write the inside of `add`. When all slots are filled, every item moves to a block with twice as many slots. After that, the new item goes in. The new item itself doesn't count as moved",
          lang: "js",
          before:
            "let size = 1\nlet used = 0\nlet moved = 0\n\nfunction add() {",
          after:
            "}\n\nlet i = 0\nwhile (i < 1000) {\n  add()\n  i = i + 1\n}\nconsole.log(used, size, moved)",
          solution:
            "  if (used === size) {\n    moved = moved + used\n    size = size * 2\n  }\n  used = used + 1",
          expected: "1000 1024 1023",
          cases: [
            {
              when: "you add 5 items",
              after:
                "}\n\nadd()\nadd()\nadd()\nadd()\nadd()\nconsole.log(used, size, moved)",
              expected: "5 8 7",
            },
            {
              when: "you add 4 items, so it's exactly full",
              after:
                "}\n\nadd()\nadd()\nadd()\nadd()\nconsole.log(used, size, moved)",
              expected: "4 4 3",
            },
          ],
          hints: [
            "Most of the time, add only fills one slot. In which case does it have to do more?",
            "All slots are filled when used is the same as size. How many items have to move then?",
            "If used === size, add used to moved and multiply size by 2. After the if, always add 1 to used",
          ],
        },
        {
          kind: "quiz",
          title: "Grow by 10 slots instead of doubling",
          question:
            "You counted 1,023 moves for 1,000 items, when the block doubles each time. Someone wants to waste less memory, so their block starts with 10 slots and gets only 10 more each time it's full. About how many moves is that for 1,000 items?",
          options: ["10,000", "50,000", "1,100"],
          answer: 1,
          why: "The block is full at 10, 20, 30 items, and so on up to 990. That's 99 times, and each time everything moves: 10 + 20 + 30 + ... + 990 = 49,500. With twice as many items it's about four times as much, like a nested loop. Moves only become rare when the block is multiplied each time, for example by 2, and not when it gets a fixed number of slots",
        },
        {
          kind: "write",
          title: "Collect pages without copying",
          prompt:
            "`collect` puts the items of all pages in one array. The comment shows how it was. The three dots in `[...all, ...page]` put every item of that array in a new one, so for every page, everything collected so far was copied again. With 10,000 pages of 20 items, that takes seconds. Write the new code inside the loop, so that no item is copied twice. We also run it with 1,000 pages and count the steps",
          lang: "js",
          before:
            "function collect(pages) {\n  let all = []\n  for (const page of pages) {\n    // it was: all = [...all, ...page]",
          after:
            '  }\n  return all\n}\n\nconsole.log(collect([["a", "b"], [], ["c"]]))',
          solution: "    for (const item of page) all.push(item)",
          expected: '["a","b","c"]',
          cases: [
            {
              when: "there are no pages",
              after: "  }\n  return all\n}\n\nconsole.log(collect([]))",
              expected: "[]",
            },
          ],
          work: {
            when: "1,000 pages of 2 items",
            data: "const many = Array.from({ length: 1000 }, (_, i) => [i, i])",
            after: "  }\n  return all\n}\n\nconsole.log(collect(many).length)",
            expected: "2000",
            enough: 3000,
            most: 12000,
          },
          hints: [
            "The items that are in all already don't have to move. Only the items of the new page have to be added",
            "There's a method that adds an item to an array without making a new one",
            "Loop over page, and push each item to all",
          ],
        },
        {
          kind: "quiz",
          title: "When fast on average isn't enough",
          question:
            "`push` is fast on average, but now and then one push is slow. For which of these programs is that a problem?",
          options: [
            "A report that adds a million rows, and runs at night",
            "A shop that remembers which products you looked at",
            "Software in a car, which has 5 milliseconds to react to the brake",
          ],
          answer: 2,
          why: "Amortized O(1) says something about all pushes together, not about each one. If the slow push happens just when you brake, the car reacts too late. So there you reserve enough memory before the program starts. For the report and the shop, only the total time matters",
        },
        {
          kind: "essay",
          title: "Explain one slow push",
          question:
            'A teammate measured every `push` to an array that grows to ten million items. Nearly all of them take almost no time, but one took 40 milliseconds. They want to replace the array, because "push is broken". What do you tell them?',
          points: [
            "There were no free slots left, so that push copied every item to a bigger block of memory, and with millions of items that takes time",
            "The new block is much bigger, so this happens rarely. Spread over all pushes, each one still costs very little",
          ],
          sample:
            "Nothing is broken. An array has some free slots at the end, and at that push there were none left. So JavaScript got a bigger block of memory and copied millions of items to it. That's the 40 milliseconds you measured. The new block has a lot of free slots, so it takes a long time before it happens again. If you divide all the copying over all the pushes, it's almost nothing for each of them. I'd only change something if a pause of 40 milliseconds is a real problem here, like in a game.",
        },
      ],
    },
    {
      slug: "next-smallest",
      title: "Heaps",
      summary:
        "Get the smallest item again and again without sorting everything",
      blocks: [
        {
          kind: "read",
          title: "A heap keeps the smallest item on top",
          body: "An emergency room always helps the most urgent patient next, while new patients keep coming in. Sorting the whole list each time is too much work, because you only need the first one.\n\nA heap is a tree made for this. Its rule is that no item is bigger than the items right below it. So the smallest is always on top, but the rest isn't fully sorted. A new item starts at the bottom and climbs until the rule is right again. When you take the top out, the last item moves there and sinks.\n\nIt climbs or sinks at most one step per level, and a million items fit in 20 levels. So both are O(log n). In the drawing, a lower number is more urgent.",
          figure: "climb",
        },
        {
          kind: "quiz",
          title: "Find the second smallest in a heap",
          question:
            "In this kind of heap, every item has at most two items right below it. All numbers are different, and the smallest is on top. Where can the second smallest be?",
          options: [
            "Right below the top, on the left or on the right",
            "Right below the top, always on the left",
            "Anywhere",
          ],
          answer: 0,
          why: "Everything above the second smallest has to be smaller, and there's only one number that's smaller: the top. So it's right below the top. The rule of the heap says nothing about left or right, so it can be either one. In a sorted list you'd know its exact place, but a heap isn't fully sorted",
        },
        {
          kind: "write",
          title: "Let a new item climb up",
          prompt:
            "A heap can be stored in an array, one level after the other. Below slot 0 are slots 1 and 2, below slot 1 are 3 and 4, and below slot 2 are 5 and 6. `add` puts the new number at the end, in slot `i`, and `above` is the slot right above it. Write one step of the climb. When the number above isn't bigger, the new number is in the right place, so stop. Otherwise, `swap` the two and go on from the new slot",
          lang: "js",
          before: `${SWAP}\n\n${ADD_START}`,
          after:
            "  }\n}\n\nconst heap = [3, 5, 4, 9, 6, 7]\nadd(heap, 2)\nconsole.log(heap)",
          solution:
            "    if (heap[above] <= heap[i]) return\n    swap(heap, i, above)\n    i = above",
          expected: "[2,5,3,9,6,7,4]",
          cases: [
            {
              when: "the new number is the biggest",
              after:
                "  }\n}\n\nconst heap = [3, 5, 4]\nadd(heap, 8)\nconsole.log(heap)",
              expected: "[3,5,4,8]",
            },
            {
              when: "the heap is empty",
              after:
                "  }\n}\n\nconst heap = []\nadd(heap, 1)\nconsole.log(heap)",
              expected: "[1]",
            },
          ],

          hints: [
            "Compare the new number with the one right above it. There are two possibilities",
            "After the swap, the new number is in another slot. So which variable has to change for the next round?",
            "If heap[above] <= heap[i], return. After that, call swap(heap, i, above), and change i to above",
          ],
        },
        {
          kind: "write",
          title: "Take the top out of a heap",
          prompt:
            "`take` removes the smallest number and returns it. The last number takes its place in slot 0, and sinks until nothing right below it is smaller. `while (true)` repeats until a `return` ends the function. `left` and `right` are the slots right below `i`, but the array can be too short to have them. Write the two checks that are missing, so `smallest` becomes the slot with the smallest of the three numbers: the one in `i`, in `left` and in `right`",
          lang: "js",
          fold: SWAP,
          before: `${SWAP}\n\n${TAKE_START}`,
          after: `${TAKE_END}\n\nconst heap = [2, 5, 3, 9, 6, 7, 4]\nconsole.log(take(heap), heap)\nconsole.log(take(heap), heap)`,
          solution:
            "    if (left < heap.length && heap[left] < heap[smallest]) smallest = left\n    if (right < heap.length && heap[right] < heap[smallest]) smallest = right",
          expected: "2 [3,5,4,9,6,7]\n3 [4,5,7,9,6]",
          cases: [
            {
              when: "the number on the left is the smallest",
              after: `${TAKE_END}\n\nconst heap = [1, 2, 6, 5, 3, 8]\nconsole.log(take(heap), heap)`,
              expected: "1 [2,3,6,5,8]",
            },
            {
              when: "there's only one number in the heap",
              after: `${TAKE_END}\n\nconst heap = [7]\nconsole.log(take(heap), heap)`,
              expected: "7 []",
            },
          ],
          hints: [
            "Compare three numbers: the one in slot i, and the two right below it",
            "A slot only exists when it's less than heap.length. And after the first check smallest may have changed, so the second check has to compare with heap[smallest]",
            "If left < heap.length and heap[left] < heap[smallest], smallest becomes left. Then do the same for right",
          ],
        },
        {
          kind: "write",
          title: "Keep the highest scores",
          prompt:
            "Scores come in all day, and a screen shows the `k` highest. Keep only those in `heap`. Because the smallest is on top, `heap[0]` is the lowest of the best scores. Write what happens when one `score` comes in. `add(heap, n)` and `take(heap)` are the functions from the last exercises. When a score equals the lowest one, it doesn't matter which you keep. We also run it with 2,000 scores and count the steps",
          lang: "js",
          fold: HEAP,
          before: `${HEAP}\n\nfunction best(scores, k) {\n  const heap = []\n  for (const score of scores) {`,
          after:
            "  }\n  return heap.sort((a, b) => b - a)\n}\n\nconsole.log(best([5, 12, 7, 30, 2, 12, 9], 3))",
          solution:
            "    if (heap.length < k) {\n      add(heap, score)\n    } else if (score > heap[0]) {\n      take(heap)\n      add(heap, score)\n    }",
          expected: "[30,12,12]",
          cases: [
            {
              when: "there are fewer scores than k",
              after:
                "  }\n  return heap.sort((a, b) => b - a)\n}\n\nconsole.log(best([4, 8], 5))",
              expected: "[8,4]",
            },
          ],
          work: {
            when: "2,000 scores and 100 places",
            data: "const many = Array.from({ length: 2000 }, (_, i) => (i * 7919) % 2003)",
            after:
              "  }\n  return heap.sort((a, b) => b - a)\n}\n\nconsole.log(best(many, 100)[0])",
            expected: "2002",
            enough: 5348,
            most: 40000,
          },
          hints: [
            "As long as there are fewer than k scores, each new one goes in. After that, which score does a new one have to beat?",
            "When a better score comes in, the lowest of the best has to go, and that's the one on top of the heap",
            "If heap.length < k, add the score. Otherwise, when the score is more than heap[0], call take(heap) and then add the score",
          ],
        },
        {
          kind: "quiz",
          title: "Find the ten most expensive products once",
          question:
            "JavaScript has no heap built in. A page needs the ten most expensive of 3,000 products, one time, when it opens. What do you do?",
          options: [
            "Write a heap, because it takes fewer steps than sorting",
            "Sort the products and take the first ten",
            "Go through the products ten times, for the next highest each time",
          ],
          answer: 1,
          why: "Sorting 3,000 products takes about a millisecond and one line of code, so nobody notices the difference. A heap would be a lot of code to save almost nothing. It pays off when new items keep coming in and you need the smallest again and again, or when not all items fit in memory",
        },
      ],
    },
    {
      slug: "roads-with-lengths",
      title: "Dijkstra's algorithm",
      summary: "Find the shortest way when every road has its own length",
      blocks: [
        {
          kind: "read",
          title: "Dijkstra goes on from the nearest place",
          body: "Breadth-first search finds the way with the fewest roads. But one road can be 2 km and another 20 km. When you want the fewest kilometers, you need Dijkstra's algorithm. Route planners are built on it.\n\nIt keeps the shortest distance found so far for every place. Each round, it takes the nearest place that isn't done yet. That distance is final, because every other way there would first go through a place that's at least as far. Then it checks the roads from that place. When a road gives another place a shorter distance, it saves the new one.\n\nIn the drawing, the ant is at the place whose turn it is. The number at a place is its distance from home so far, in km.",
          figure: "roads",
        },
        {
          kind: "write",
          title: "Choose the nearest place that isn't done",
          prompt:
            "`far` is a Map with the distance to each place, and `done` is a Set with the places that are finished. `nearest` returns the place with the lowest distance that isn't in `done`, or `null` when there's none left. Write the inside of the loop, so `best` becomes that place. `far.keys()` gives all the places. `continue` ends this round of the loop, and goes on with the next place",
          lang: "js",
          before:
            "function nearest(far, done) {\n  let best = null\n  for (const place of far.keys()) {",
          after:
            '  }\n  return best\n}\n\nconst far = new Map()\nfar.set("home", 0)\nfar.set("park", 5)\nfar.set("bridge", 2)\nfar.set("lake", 9)\nconst done = new Set()\ndone.add("home")\nconsole.log(nearest(far, done))',
          solution:
            "    if (done.has(place)) continue\n    if (best === null || far.get(place) < far.get(best)) best = place",
          expected: "bridge",
          cases: [
            {
              when: "every place is done",
              after:
                '  }\n  return best\n}\n\nconst far = new Map()\nfar.set("home", 0)\nconst done = new Set()\ndone.add("home")\nconsole.log(nearest(far, done))',
              expected: "null",
            },
            {
              when: "a place that's done comes last",
              after:
                '  }\n  return best\n}\n\nconst far = new Map()\nfar.set("lake", 9)\nfar.set("park", 5)\nfar.set("home", 0)\nconst done = new Set()\ndone.add("home")\nconsole.log(nearest(far, done))',
              expected: "park",
            },
          ],
          hints: [
            "It's like looking for the lowest price in a list, but some of the places don't count",
            "First skip a place that's done. And at the first place that counts, best is still null, so there's nothing to compare with yet",
            "If done has the place, continue. If best is null, or far.get(place) < far.get(best), best becomes place",
          ],
        },
        {
          kind: "write",
          title: "Save a distance when it's shorter",
          prompt:
            "`distances` returns the shortest distance from `start` to every place. `here` is the place whose turn it is, so its distance in `far` is final. Write what happens for each `road` from `here`. It leads to `road.to` and is `road.km` long. Work out how far `road.to` is when you go through `here`, and save that in `far` when the place has no distance yet, or a longer one",
          lang: "js",
          fold: NEAREST,
          before: `${NEAREST}\n\n${ROADS}\n\n${DISTANCES}`,
          after:
            '    }\n    here = nearest(far, done)\n  }\n  return far\n}\n\nconst far = distances(roads, "home")\nconsole.log(far.get("park"), far.get("school"))',
          solution:
            "      const km = far.get(here) + road.km\n      if (!far.has(road.to) || km < far.get(road.to)) far.set(road.to, km)",
          expected: "4 7",
          cases: [
            {
              when: "you start at the bridge",
              after:
                '    }\n    here = nearest(far, done)\n  }\n  return far\n}\n\nconst far = distances(roads, "bridge")\nconsole.log(far.get("school"), far.get("home"))',
              expected: "5 2",
            },
            {
              when: "the short way is found first, and a detour later",
              before: `${NEAREST}\n\nconst roads = new Map()\nroads.set("a", [{ to: "b", km: 1 }, { to: "c", km: 2 }])\nroads.set("b", [{ to: "c", km: 5 }])\nroads.set("c", [])\n\n${DISTANCES}`,
              after:
                '    }\n    here = nearest(far, done)\n  }\n  return far\n}\n\nconst far = distances(roads, "a")\nconsole.log(far.get("b"), far.get("c"))',
              expected: "1 2",
            },
          ],
          hints: [
            "To get to road.to, you first go from the start to here, and then you take this road. How many km is that together?",
            "The place may already have a distance, from another way. In which two cases do you save the new one?",
            "Keep far.get(here) + road.km in a const. If far doesn't have road.to, or the new number is less than far.get(road.to), set it",
          ],
        },
        {
          kind: "quiz",
          title: "Stop the search early",
          question:
            "You only want the distance to school. To save time, someone stops the search as soon as school has a number in `far`. In the drawing, the first number at school was 10. What's wrong with stopping there?",
          options: [
            "Nothing, because the first way it finds is the shortest",
            "The number can still get lower",
            "Other places on the map don't have a number yet",
          ],
          answer: 1,
          why: "The 10 was the way over the bridge. Later, the search found a way of 7 km through the park. You can stop early, but only when it's school's turn, so when it's the nearest place that isn't done. Then every other place is at least as far away, so no shorter way to school can come up",
        },
        {
          kind: "sort",
          title: "Choose the search for each problem",
          question:
            "All of these are a search through a graph. Which algorithm do you need for each one?",
          groups: ["Breadth-first", "Dijkstra"],
          items: [
            {
              text: "The shortest chain of friends between you and a stranger",
              group: 0,
              why: "Every friend on the way counts as one, so you only have to count them",
            },
            {
              text: "The cheapest trip from Jakarta to Oslo, with as many stopovers as you like",
              group: 1,
              why: "You add up money, and every flight has its own price",
            },
            {
              text: "The fastest way for data through a network where some cables are slow",
              group: 1,
              why: "You add up time, and one slow cable can take longer than three fast ones",
            },
            {
              text: "The fewest moves to solve a small sliding puzzle",
              group: 0,
              why: "Every position is a node, and every move leads to another one. All moves count the same",
            },
            {
              text: "The way through a city with the least climbing, for someone in a wheelchair",
              group: 1,
              why: "You add up meters of climbing, and one street is steeper than the other",
            },
          ],
          hint: "Does every step count the same, or does each one have its own length, price or time?",
        },
        {
          kind: "quiz",
          title: "Speed up nearest on a big map",
          question:
            "Every time `nearest` runs, it looks at all the places, and it runs once for each place. With 1,000 crossings that's fast. With 40,000 crossings it takes seconds. What helps?",
          options: [
            "Use breadth-first search first, to skip the places that are far away",
            "Keep the places in a heap, with the nearest on top",
            "Save what nearest returns, and use it again",
          ],
          answer: 1,
          why: "Now it takes 40,000 × 40,000 = 1.6 billion looks, which is O(n²). You need the smallest number again and again, while new numbers keep coming in, and that's what a heap is for. Then it's about log n steps for each road. For a small map, the simple loop is fine",
        },
        {
          kind: "quiz",
          title: "A road with a cost below zero",
          question:
            "In a game, roads cost coins. But one road gives you 5 coins, so its cost is -5. Why can Dijkstra's algorithm give a wrong answer here?",
          options: [
            "A place that's already final could still get cheaper through that road",
            "It can't add up numbers below zero",
            "It would use that road only once",
          ],
          answer: 0,
          why: "Dijkstra calls the nearest place final, because a longer way can never become shorter again. With a cost of -5 it can: a way that costs 8 so far drops to 3, and beats a place that was final at 4. For costs below zero there are other algorithms, like Bellman-Ford",
        },
      ],
    },
    {
      slug: "what-comes-first",
      title: "Topological sort",
      summary: "Put tasks in order when some have to wait for others",
      blocks: [
        {
          kind: "read",
          title: "Topological sort puts tasks in order",
          body: "Some tasks have to wait for others. You can only put on your shoes after your socks and pants, but the hat can come at any moment. In the code, `needs` says which tasks have to be done first.\n\nThis is a graph: every task is a node, and an arrow goes from each task to the ones that wait for it. A topological sort finds an order in which nobody goes too early.\n\nStart with the tasks that wait for nothing, here socks, pants and hat. When a task is done, the ones that waited for it have one less to wait for. Shoes goes from 2 to 1 to 0, and then it's ready. Every task and arrow is handled once. Build tools and spreadsheets work this way.",
          code: {
            lang: "js",
            src: 'const tasks = [\n  { name: "shoes", needs: ["socks", "pants"] },\n  { name: "socks", needs: [] },\n  { name: "pants", needs: [] },\n  { name: "hat", needs: [] },\n]',
          },
        },
        {
          kind: "write",
          title: "Count what each task waits for",
          prompt:
            "Fill two Maps, for one `task` in each round. In `waits`, the key is the task's name, and the value is how many tasks it has to wait for. In `frees`, the key is a task's name, and the value is an array with the tasks that wait for it. The empty arrays in `frees` are there already",
          lang: "js",
          before:
            'const tasks = [\n  { name: "test", needs: ["build"] },\n  { name: "build", needs: ["install"] },\n  { name: "install", needs: [] },\n  { name: "deploy", needs: ["test", "build"] },\n]\nconst waits = new Map()\nconst frees = new Map()\nfor (const task of tasks) frees.set(task.name, [])\nfor (const task of tasks) {',
          after:
            '}\nconsole.log(waits.get("deploy"), waits.get("install"))\nconsole.log(frees.get("build"))',
          solution:
            "  waits.set(task.name, task.needs.length)\n  for (const need of task.needs) frees.get(need).push(task.name)",
          expected: '2 0\n["test","deploy"]',
          cases: [
            {
              when: "you look up install and test",
              after: '}\nconsole.log(frees.get("install"), waits.get("test"))',
              expected: '["build"] 1',
            },
          ],
          hints: [
            "task.needs has the names this task waits for. In frees it's the other way around: who waits for this name?",
            "For waits, you only need to know how long the array needs is. For frees, go to the array of each need, and add this task there",
            "Set waits for task.name to task.needs.length. Then, for each need, push task.name to frees.get(need)",
          ],
        },
        {
          kind: "write",
          title: "Work out the order of the tasks",
          prompt:
            "`order` returns the names in an order that works. `ready` is a queue with the tasks that wait for nothing anymore, and `name` is the one that's done now. Write what happens for each task `next` that waited for `name`: it has one task less to wait for. When there's nothing left to wait for, it joins `ready`",
          lang: "js",
          before:
            "function order(waits, frees) {\n  const ready = []\n  for (const name of waits.keys()) {\n    if (waits.get(name) === 0) ready.push(name)\n  }\n  let turn = 0\n  while (turn < ready.length) {\n    const name = ready[turn]\n    turn = turn + 1\n    for (const next of frees.get(name)) {",
          after:
            '    }\n  }\n  return ready\n}\n\nconst waits = new Map()\nwaits.set("shoes", 2)\nwaits.set("socks", 0)\nwaits.set("pants", 0)\nwaits.set("walk", 1)\nconst frees = new Map()\nfrees.set("shoes", ["walk"])\nfrees.set("socks", ["shoes"])\nfrees.set("pants", ["shoes"])\nfrees.set("walk", [])\nconsole.log(order(waits, frees))',
          solution:
            "      waits.set(next, waits.get(next) - 1)\n      if (waits.get(next) === 0) ready.push(next)",
          expected: '["socks","pants","shoes","walk"]',
          cases: [
            {
              when: "the tasks are one long chain",
              after:
                '    }\n  }\n  return ready\n}\n\nconst waits = new Map()\nwaits.set("c", 1)\nwaits.set("b", 1)\nwaits.set("a", 0)\nconst frees = new Map()\nfrees.set("a", ["b"])\nfrees.set("b", ["c"])\nfrees.set("c", [])\nconsole.log(order(waits, frees))',
              expected: '["a","b","c"]',
            },
          ],
          hints: [
            "shoes waits for two tasks. When only the socks are done, shoes isn't ready yet",
            "Lower the number of next in waits by 1, and then check what the number is now",
            "Set waits for next to its old number minus 1. If waits.get(next) is 0 now, push next to ready",
          ],
        },
        {
          kind: "quiz",
          title: "Two tasks that wait for each other",
          question:
            "By mistake, task a needs b, and b needs a. There are 10 other tasks without any mistakes, and none of them needs a or b. What does your function do?",
          options: [
            "It never stops, because a and b keep freeing each other",
            "It puts a before b, because a comes first in the list",
            "It returns the 10 other tasks, without a and b",
          ],
          answer: 2,
          why: "a and b both wait for 1 task, and that number never becomes 0. So neither of them joins `ready`, and the loop ends after the other 10. That's also how you find such a mistake: when fewer tasks come out than went in, the missing ones wait in a circle, or for a task in that circle",
        },
        {
          kind: "essay",
          title: "Explain a circular reference",
          question:
            "In a spreadsheet, cell A1 is B1 + 1, and cell B1 is A1 + 1. The program says \"circular reference\" and shows no number. A colleague thinks the program just isn't smart enough to work it out. Explain why there's no order in which these cells can be worked out, and how the program finds that out without trying forever.",
          points: [
            "A1 has to wait for B1 and B1 has to wait for A1, so neither can be worked out first",
            "The program works out every cell that waits for nothing, and then the cells that become ready because of that. When cells are left but none of them is ready, they wait for each other in a circle",
          ],
          sample:
            "To work out A1 you need B1, and to work out B1 you need A1. So there's no cell you can start with. The program doesn't have to try for long to find out. It first works out all the cells that wait for nothing. Then it does the cells that became ready because of that, and so on. At some point no cell is ready anymore, but A1 and B1 are still left. That only happens when cells wait for each other in a circle, so the program stops and says so.",
        },
      ],
    },
    {
      slug: "save-the-answer",
      title: "Memoization",
      summary:
        "Save the answers to small problems, so you don't work them out again",
      blocks: [
        {
          kind: "read",
          title: "Memoization saves every answer",
          body: "What does it cost to build a bike? In the code, a bike has its own price of 50, and it needs two wheels and a screw. A wheel needs two screws. With recursion you can add up a part's price and the cost of everything it needs.\n\nBut the same part gets worked out again and again. For one bike, that's 5 times for the screw: twice for each wheel, and once for the bike itself. With many layers of parts, that number can double at every layer.\n\nSo save each answer in a `Map` the first time, and look there first. That's called memoization. It's one of two ways to do dynamic programming: solving a big problem with the saved answers of smaller ones.",
          code: {
            lang: "js",
            src: 'const parts = new Map()\nparts.set("screw", { price: 1, needs: [] })\nparts.set("wheel", { price: 20, needs: ["screw", "screw"] })\nparts.set("bike", { price: 50, needs: ["wheel", "wheel", "screw"] })',
          },
        },
        {
          kind: "quiz",
          title: "Count the work without saving",
          question:
            "A machine has one screw at the bottom, and 30 layers on top of it. Every layer needs the layer right below it twice. When you save nothing, how often is the cost of the screw worked out?",
          options: ["60 times", "About a billion times", "900 times"],
          answer: 1,
          why: "Every layer doubles the number: 2, 4, 8, and after 30 layers it's 1,073,741,824. But there are only 31 different parts, the screw and 30 layers. So when you save each answer, you work out 31 costs instead of more than a billion",
        },
        {
          kind: "write",
          title: "Work out the cost of a part once",
          prompt:
            "Write the inside of `cost`: return the part's own `price`, plus the cost of every part in `needs`. Save every answer in `saved`, with the name as the key, and don't work out a part that's already in there. We also run it with 20 layers of parts, and count the steps",
          lang: "js",
          before:
            'const parts = new Map()\nparts.set("screw", { price: 1, needs: [] })\nparts.set("wheel", { price: 20, needs: ["screw", "screw"] })\nparts.set("bike", { price: 50, needs: ["wheel", "wheel", "screw"] })\nconst saved = new Map()\n\nfunction cost(name) {',
          after:
            '}\n\nconsole.log(cost("bike"))\nconsole.log(saved.get("wheel"))',
          solution:
            "  if (saved.has(name)) return saved.get(name)\n  const part = parts.get(name)\n  let total = part.price\n  for (const need of part.needs) total = total + cost(need)\n  saved.set(name, total)\n  return total",
          expected: "95\n22",
          cases: [
            {
              when: "a part is free",
              before:
                'const parts = new Map()\nparts.set("air", { price: 0, needs: [] })\nparts.set("tire", { price: 9, needs: ["air", "air"] })\nconst saved = new Map()\n\nfunction cost(name) {',
              after: '}\n\nconsole.log(cost("tire"), saved.get("air"))',
              expected: "9 0",
            },
          ],
          work: {
            when: "20 layers, each with the one below it twice",
            data: `const parts = new Map()\n${LAYERS}\nconst saved = new Map()`,
            before: "function cost(name) {",
            after: '}\n\nconsole.log(cost("p20"))',
            expected: "0",
            enough: 81,
            most: 500,
          },
          hints: [
            "First write it as if nothing gets saved: the part's own price, plus the cost of each part it needs",
            "Then add the saving. What do you check before you start, and what do you do right before you return the answer?",
            "If saved has the name, return saved.get(name). Otherwise, start with part.price, add cost(need) for each need, set the total in saved and return it",
          ],
        },
        {
          kind: "quiz",
          title: "Why the old price is still there",
          question:
            "The screw gets more expensive, and someone changes its price in `parts`. But the page still shows the old cost of the bike. Why?",
          options: [
            "cost only looks at the bike's own price",
            "A Map can't be changed once it's filled",
            "saved still has the answer with the old price",
          ],
          answer: 2,
          why: "`cost` finds the bike in `saved` and returns that answer, without looking at the screw. A saved answer is only right as long as nothing it was made from changes. So after a new price, delete the saved answers of every part that uses the screw, or simply all of them",
        },
        {
          kind: "write",
          title: "Find the day a task is done",
          prompt:
            "A builder wants to know on which day each task is done. A task can start when every task in `needs` is done, and those can run at the same time. A task that needs nothing starts at day 0. Then it takes its own number of `days`. Write the inside of `done`: return the day on which the task is done. Several tasks can need the same one, so save every answer in `saved`, and don't work anything out twice",
          lang: "js",
          before:
            'const tasks = new Map()\ntasks.set("floor", { days: 3, needs: [] })\ntasks.set("walls", { days: 5, needs: ["floor"] })\ntasks.set("pipes", { days: 2, needs: ["floor"] })\ntasks.set("roof", { days: 4, needs: ["walls", "pipes"] })\nconst saved = new Map()\n\nfunction done(name) {',
          after: '}\n\nconsole.log(done("pipes"))\nconsole.log(done("roof"))',
          solution:
            "  if (saved.has(name)) return saved.get(name)\n  const task = tasks.get(name)\n  let start = 0\n  for (const need of task.needs) {\n    const day = done(need)\n    if (day > start) start = day\n  }\n  saved.set(name, start + task.days)\n  return start + task.days",
          expected: "5\n12",
          cases: [
            {
              when: "the first task it needs is the slowest",
              before:
                'const tasks = new Map()\ntasks.set("a", { days: 9, needs: [] })\ntasks.set("b", { days: 1, needs: [] })\ntasks.set("c", { days: 1, needs: ["a", "b"] })\nconst saved = new Map()\n\nfunction done(name) {',
              after: '}\n\nconsole.log(done("c"))',
              expected: "10",
            },
          ],
          work: {
            when: "20 layers of two tasks, and each one needs both tasks below it",
            data: 'const tasks = new Map()\ntasks.set("a0", { days: 1, needs: [] })\ntasks.set("b0", { days: 1, needs: [] })\nfor (let i = 1; i <= 20; i++) {\n  const needs = [`a${i - 1}`, `b${i - 1}`]\n  tasks.set(`a${i}`, { days: 1, needs })\n  tasks.set(`b${i}`, { days: 1, needs })\n}\nconst saved = new Map()',
            before: "function done(name) {",
            after: '}\n\nconsole.log(done("a20"))',
            expected: "21",
            enough: 157,
            most: 1000,
          },
          hints: [
            "It looks like the cost of a bike. But the tasks it needs can run at the same time, so you don't add up their days. Which one of them decides when this task can start?",
            "The roof needs the walls and the pipes, so it has to wait for the one that's done last",
            "Look in saved first. Then find the highest done(need), add task.days, save the result and return it",
          ],
        },
      ],
    },
    {
      slug: "fewest-coins",
      title: "Dynamic programming with a table",
      summary: "Find the best answer by solving the small amounts first",
      blocks: [
        {
          kind: "read",
          title: "Taking the biggest coin can be wrong",
          body: "You want to pay 6 with as few coins as you can, and there are coins of 1, 3 and 4. The simple way is to take the biggest coin that fits each time. That's a greedy algorithm: it takes what looks best now. It gives 4 + 1 + 1, but 3 + 3 is only 2 coins.\n\nThe other way is a table that you fill from small to big. For 6, the last coin is a 1, a 3 or a 4, so before it you had 5, 3 or 2. The table says those take 2, 1 and 2 coins. The fewest is 1, plus the last coin makes 2.\n\nThat's the second way to do dynamic programming. In the drawing, the tiles are the table.",
          figure: "coins",
        },
        {
          kind: "quiz",
          title: "Give change with the biggest coin first",
          question:
            "A country has coins of 1, 10 and 25, and you give back 30. How many coins does the greedy way use, and what's the fewest that's possible?",
          options: [
            "Greedy uses 6, but 3 is possible",
            "Greedy uses 3, and that's the fewest",
            "Greedy uses 6, and that's the fewest",
          ],
          answer: 0,
          why: "Greedy takes the 25 first. Then there's 5 left, and that takes five coins of 1, so 6 coins together. But 10 + 10 + 10 is only 3 coins. Greedy never takes back a choice, so it can't find out that the 25 was a bad start",
        },
        {
          kind: "write",
          title: "Fill the table of fewest coins",
          prompt:
            "`fewest` returns the fewest coins that make up `amount`. `best` is the table: `best[a]` is the fewest coins for the amount `a`. The outer loop starts `a` at 1, goes on while `a` is at most `amount`, and adds 1 each round, so everything below `a` is filled in already. `best[a]` starts at `Infinity`, a number bigger than all others, which means that there's no way yet. Write what happens for each `coin`: when it fits in `a`, find out how many coins you need if this is the last one, and save that number if it's lower",
          lang: "js",
          before:
            "function fewest(coins, amount) {\n  const best = [0]\n  let a = 1\n  while (a <= amount) {\n    best[a] = Infinity\n    for (const coin of coins) {",
          after:
            "    }\n    a = a + 1\n  }\n  return best[amount]\n}\n\nconsole.log(fewest([1, 3, 4], 6))\nconsole.log(fewest([1, 10, 25], 30))",
          solution:
            "      if (coin <= a && best[a - coin] + 1 < best[a]) {\n        best[a] = best[a - coin] + 1\n      }",
          expected: "2\n3",
          cases: [
            {
              when: "the amount can't be paid with these coins",
              after:
                "    }\n    a = a + 1\n  }\n  return best[amount]\n}\n\nconsole.log(fewest([5], 7))",
              expected: "Infinity",
            },
            {
              when: "one coin is exactly the amount",
              after:
                "    }\n    a = a + 1\n  }\n  return best[amount]\n}\n\nconsole.log(fewest([1, 5, 12], 12))",
              expected: "1",
            },
          ],
          hints: [
            "Imagine this coin is the last one you put down. Which amount was there before it?",
            "That amount is a - coin, and the table says how many coins it takes. This coin adds one to that number",
            "If coin <= a, and best[a - coin] + 1 is lower than best[a], set best[a] to that number",
          ],
        },
        {
          kind: "write",
          title: "Find out which coins to give",
          prompt:
            "The cashier needs the coins themselves, not only how many. `last` is a second table. In the slot for each amount, it has the last coin in the best way to pay that amount. Write the inside of `pay`: return an array with the coins that add up to `amount`, starting with the last coin. For an amount of 0 it's empty",
          lang: "js",
          before:
            "// the last coin for 0, 1, 2 ... 7, with coins of 1, 3 and 4\nconst last = [0, 1, 1, 3, 4, 1, 3, 3]\n\nfunction pay(amount) {",
          after: "}\n\nconsole.log(pay(6))\nconsole.log(pay(7))",
          solution:
            "  const coins = []\n  while (amount > 0) {\n    coins.push(last[amount])\n    amount = amount - last[amount]\n  }\n  return coins",
          expected: "[3,3]\n[3,4]",
          cases: [
            {
              when: "there's nothing to pay",
              after: "}\n\nconsole.log(pay(0))",
              expected: "[]",
            },
            {
              when: "the amount is 5",
              after: "}\n\nconsole.log(pay(5))",
              expected: "[1,4]",
            },
          ],
          hints: [
            "It's like going back through cameFrom to find the way. Here you go back from amount to 0",
            "When you know the last coin, subtract it. Then you have a smaller amount, and the table knows the last coin of that one too",
            "Start with an empty array. While amount is more than 0, push last[amount] and then subtract last[amount] from amount. Return the array",
          ],
        },
        {
          kind: "sort",
          title: "Decide when greedy is safe",
          question:
            "Each of these is a greedy rule: take what looks best now, and never change it later. Does the rule always give the best result?",
          groups: ["Always best", "Can go wrong"],
          items: [
            {
              text: "As many talks as possible in one room: always take the one that ends first",
              group: 0,
              why: "Any other talk ends later, so it leaves less time for the talks after it",
            },
            {
              text: "A bag holds 10 kilos and should be worth the most: always take the most valuable thing left",
              group: 1,
              why: "One heavy thing can fill the whole bag, while two lighter things together are worth more",
            },
            {
              text: "The cheapest trip through several cities: always take the cheapest next flight",
              group: 1,
              why: "The cheap first flight can bring you to a city where every next flight is expensive",
            },
            {
              text: "As many pieces of 1 meter as possible from some ropes: always cut the longest rope",
              group: 0,
              why: "Every full meter of rope gives one piece, whichever rope you cut first",
            },
            {
              text: "As few trucks as possible for all boxes: put each box in the first truck with room",
              group: 1,
              why: "Trucks hold 10, and the boxes are 4, 4, 6, 6. The two fours share one, so it takes three, but two are enough",
            },
          ],
          hint: "Try to find a small example where the first choice gets in the way of a better result",
        },
        {
          kind: "quiz",
          title: "Check how big the table gets",
          question:
            "Your function fills the table for every amount up to the one you want. For 6 that's only a few steps. For which job is this way not a good idea?",
          options: [
            "1,000,000 customers, who each get less than 500 back",
            "One payment of 90 million, exact to the cent",
            "Prices up to 10,000, in a country with 40 kinds of coins",
          ],
          answer: 1,
          why: "The table needs one slot for every amount. 90 million in cents is 9,000,000,000 slots, and that doesn't fit in memory. For the customers, one table up to 500 is enough for all of them. And 10,000 amounts with 40 coins each is only 400,000 steps. So this way is fast when the amounts are small",
        },
      ],
    },
    {
      slug: "good-enough",
      title: "When the best answer takes too long",
      summary: "Find a good route when nobody can try every order",
      blocks: [
        {
          kind: "read",
          title: "Some problems have too many answers to try",
          body: "A courier has 20 stops and wants the shortest route. The first stop can be any of 20, the next any of 19, and so on. That makes 2,432,902,008,176,640,000 orders, so no computer can try them all.\n\nThere are smarter ways that still find the best route for 20 stops. But nobody knows a way that stays fast when the number of stops grows. Problems like this are called NP-hard.\n\nSo in practice you often take a good route instead of the best one. A simple rule gives you a first route, like always going to the nearest stop. Then you improve it with small changes, until none of them makes it shorter. The drawing shows both for 7 stops, next to the best of all 5,040 orders.",
          figure: "route",
        },
        {
          kind: "quiz",
          title: "Try every order with five more stops",
          question:
            "A program tries every order of the stops. With 10 stops that takes one second. How long does it take with 15 stops?",
          options: ["About 4 days", "About 5 seconds", "About 3 minutes"],
          answer: 0,
          why: "Every new stop multiplies the number of orders: 11 × 12 × 13 × 14 × 15 = 360,360 times as many. And 360,360 seconds is about 4 days. A computer that's 10 times as fast doesn't help much, because one extra stop already takes more than 10 times as long",
        },
        {
          kind: "write",
          title: "Always go to the nearest stop",
          prompt:
            "`plan` makes a route that always goes to the nearest stop. In this lesson all stops are along one road, and each number is the kilometer where a stop is. `left` has the stops that still have to be done, and `km(a, b)` gives the distance between two of them. Write the part that chooses: make a variable `next` with the stop in `left` that's nearest to `here`. The line with `filter` then makes a new array without that stop. `Math.abs` turns a number below zero into the same number above zero",
          lang: "js",
          before:
            "function km(a, b) {\n  return Math.abs(a - b)\n}\n\nfunction plan(start, stops) {\n  let left = stops\n  let here = start\n  const route = []\n  while (left.length > 0) {",
          after:
            "    route.push(next)\n    here = next\n    left = left.filter((stop) => stop !== next)\n  }\n  return route\n}\n\n// stops along one road, at these kilometers\nconsole.log(plan(10, [1, 16, 8, 11]))",
          solution:
            "    let next = left[0]\n    for (const stop of left) {\n      if (km(here, stop) < km(here, next)) next = stop\n    }",
          expected: "[11,8,1,16]",
          cases: [
            {
              when: "you start at 0",
              after:
                "    route.push(next)\n    here = next\n    left = left.filter((stop) => stop !== next)\n  }\n  return route\n}\n\nconsole.log(plan(0, [7, 3, 5]))",
              expected: "[3,5,7]",
            },
            {
              when: "there are no stops",
              after:
                "    route.push(next)\n    here = next\n    left = left.filter((stop) => stop !== next)\n  }\n  return route\n}\n\nconsole.log(plan(4, []))",
              expected: "[]",
            },
          ],
          hints: [
            "It's like looking for the lowest price in a list. What do you have to compare here?",
            "Compare how far each stop is from here, not the stops themselves. Start with the first stop as the nearest so far",
            "Let next be left[0]. Loop over left, and when km(here, stop) < km(here, next), next becomes stop",
          ],
        },
        {
          kind: "write",
          title: "Improve a route with small changes",
          prompt:
            "The route from the last exercise is 11, 8, 1, 16, and that's 26 km. Now improve it by turning around one piece of the route at a time. That's called 2-opt. The two loops go through all pairs of slots `i` and `j`, and `turned` returns a new route with the piece from `i` to `j` in the opposite order. Write what happens with `other`: when it's shorter than `route`, keep it, and set `better` to true so the outer loop goes around again. `lengthOf(start, route)` gives the length in km",
          lang: "js",
          before:
            "function lengthOf(start, route) {\n  let total = 0\n  let here = start\n  for (const stop of route) {\n    total = total + Math.abs(here - stop)\n    here = stop\n  }\n  return total\n}\n\nfunction turned(route, i, j) {\n  const piece = route.slice(i, j + 1).reverse()\n  return [...route.slice(0, i), ...piece, ...route.slice(j + 1)]\n}\n\nfunction improve(start, first) {\n  let route = first\n  let better = true\n  while (better) {\n    better = false\n    for (const i of route.keys()) {\n      for (const j of route.keys()) {\n        if (j <= i) continue\n        const other = turned(route, i, j)",
          after:
            "      }\n    }\n  }\n  return route\n}\n\nconst route = improve(10, [11, 8, 1, 16])\nconsole.log(route, lengthOf(10, route))",
          solution:
            "        if (lengthOf(start, other) < lengthOf(start, route)) {\n          route = other\n          better = true\n        }",
          expected: "[16,11,8,1] 21",
          cases: [
            {
              when: "the route is already the best one",
              after:
                "      }\n    }\n  }\n  return route\n}\n\nconsole.log(improve(0, [1, 2, 3]))",
              expected: "[1,2,3]",
            },
            {
              when: "one change isn't enough",
              after:
                "      }\n    }\n  }\n  return route\n}\n\nconsole.log(improve(10, [1, 16, 8, 11]))",
              expected: "[16,11,8,1]",
            },
            {
              when: "it stops at 23 km, although 19 km is possible",
              after:
                "      }\n    }\n  }\n  return route\n}\n\nconst stuck = improve(10, [8, 5, 1, 13, 15])\nconsole.log(stuck, lengthOf(10, stuck))",
              expected: "[8,5,1,13,15] 23",
            },
          ],
          hints: [
            "You have two routes, route and other. When do you want to go on with the other one?",
            "lengthOf measures a route from start. When no change makes it shorter, better stays false, and the search ends",
            "If lengthOf(start, other) < lengthOf(start, route), route becomes other, and better becomes true",
          ],
        },
        {
          kind: "quiz",
          title: "How far you are from the best route",
          question:
            "Your route is 52 km. Finding the best route takes too long. But a solver, a program made for this kind of problem, has proved that no route can be shorter than 50 km. What does that tell you?",
          options: [
            "There's a route of exactly 50 km, so keep looking",
            "Your route is the best one",
            "You can save 2 km at most, so it's fine to stop here",
          ],
          answer: 2,
          why: "The best route is somewhere from 50 to 52 km, so yours is at most 2 km too long, which is 4 percent of 50. That doesn't mean there is a route of 50 km. With such a number you can explain why your route is good enough: you know how much better it could get",
        },
        {
          kind: "essay",
          title: "Explain why you can't try every order",
          question:
            'Your program plans 40 stops, and calls the result "a good enough route". Your boss writes: "I pay for the best route. Then let it try every order tonight." Explain why one night isn\'t enough for that, and what you can offer instead.',
          points: [
            "Trying every order of 40 stops takes far too long, because each extra stop multiplies the number of orders. One night or a faster computer hardly changes that",
            "Offer a way that doesn't try them all, like a simple rule with small improvements, or a ready-made solver. And say how good the route is, for example compared with the route of today, or with a length that no route can beat",
          ],
          sample:
            "Trying every order of 40 stops won't be done tonight, or in a million years. For 10 stops there are about 3.6 million orders, and every extra stop multiplies that again. What I can do is make a first route that always goes to the nearest stop. Then the program turns pieces of it around, as long as that makes it shorter. That takes about a second, and I can show you how much shorter it is than the route we drive now. If you really want the best route, there are solvers that find it without trying every order. For 40 stops that often works, but for a thousand it gets hard. Let's first look at how much we could still save.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The delivery route",
      summary: "Plan a day for a bike courier, and explain your choices",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Dodi plans his deliveries by hand",
          body: "Dodi delivers parcels in the city with a cargo bike. Until now, he worked out his route on paper every morning.\n\nHe has a map, which is a list of roads with their lengths, and a list of stops. He wants a short route along all of them. But some stops have to wait for others. For example, he has to pick up a key at one address before he can deliver at the next.\n\nIn this checkpoint you write the parts of a planner for him: the distances on the map, and an order in which no stop comes too early. After that you help him with a few other questions, and explain to him why the planner doesn't try every route.",
        },
        {
          kind: "write",
          title: "Find the distance to every place",
          prompt:
            "`distances` returns a Map with the shortest distance in km from `start` to every place. `roads.get(here)` is an array of roads, and each one has a `to` and a `km`. `nearest` returns the nearest place that isn't in `done`, or `null` when there's none left. Write what happens with the place `here` when it gets its turn",
          lang: "js",
          fold: NEAREST,
          before: `${NEAREST}\n\nfunction distances(roads, start) {\n  const far = new Map()\n  far.set(start, 0)\n  const done = new Set()\n  let here = start\n  while (here !== null) {`,
          after:
            '    here = nearest(far, done)\n  }\n  return far\n}\n\nconst roads = new Map()\nroads.set("shop", [{ to: "mill", km: 7 }, { to: "dock", km: 1 }])\nroads.set("dock", [{ to: "mill", km: 3 }, { to: "zoo", km: 9 }])\nroads.set("mill", [{ to: "zoo", km: 2 }])\nroads.set("zoo", [])\nconst far = distances(roads, "shop")\nconsole.log(far.get("mill"), far.get("zoo"))',
          solution:
            "    done.add(here)\n    for (const road of roads.get(here)) {\n      const km = far.get(here) + road.km\n      if (!far.has(road.to) || km < far.get(road.to)) far.set(road.to, km)\n    }",
          expected: "4 6",
          cases: [
            {
              when: "one of the roads is a detour",
              after:
                '    here = nearest(far, done)\n  }\n  return far\n}\n\nconst roads = new Map()\nroads.set("a", [{ to: "b", km: 1 }, { to: "c", km: 2 }])\nroads.set("b", [{ to: "c", km: 5 }])\nroads.set("c", [{ to: "a", km: 1 }])\nconst far = distances(roads, "a")\nconsole.log(far.get("b"), far.get("c"), far.get("a"))',
              expected: "1 2 0",
            },
          ],
          hints: [
            "The distance to here is final now. Make sure nearest won't choose this place again, or the loop never ends",
            "For each road from here, work out how far road.to is this way. When is that number better than what far has?",
            "Add here to done. For each road, the new number is far.get(here) + road.km. Set it for road.to when far has no number there, or a higher one",
          ],
        },
        {
          kind: "write",
          title: "Don't work out a distance twice",
          prompt:
            "The planner asks for the same distances many times, and `distances` is slow. Here it's a stand-in that only takes a start, and counts in `asked` how often it's called. Write the inside of `kmBetween`: return the shortest distance from `a` to `b`. Call `distances` at most once for each start, and keep what it returns in `saved`",
          lang: "js",
          before:
            '// stands in for the real one, and counts how often it\'s asked\nlet asked = 0\nfunction distances(start) {\n  asked = asked + 1\n  const far = new Map()\n  far.set("mill", start.length)\n  far.set("zoo", start.length + 2)\n  return far\n}\n\nconst saved = new Map()\n\nfunction kmBetween(a, b) {',
          after:
            '}\n\nconsole.log(kmBetween("shop", "mill"), kmBetween("shop", "zoo"))\nconsole.log(kmBetween("harbor", "zoo"), kmBetween("shop", "mill"))\nconsole.log(asked)',
          solution:
            "  if (!saved.has(a)) saved.set(a, distances(a))\n  return saved.get(a).get(b)",
          expected: "4 6\n8 4\n2",
          cases: [
            {
              when: "it's the first question",
              after:
                '}\n\nconsole.log(kmBetween("dock", "zoo"))\nconsole.log(asked, saved.size)',
              expected: "6\n1 1",
            },
          ],
          hints: [
            "One call of distances gives you the distance to every place, and not only to b",
            "So what's worth saving: one number, or the whole Map that distances returns? And which key do you give it?",
            "If saved doesn't have a, set it to distances(a). Then return saved.get(a).get(b)",
          ],
        },
        {
          kind: "write",
          title: "Put the stops in an order that works",
          prompt:
            "Each stop has a `name`, and `after` lists the stops that have to come first. `inOrder` returns the names in an order where no stop comes too early. The first part is there: `waits` says how many stops each one still waits for, `frees` has the stops that wait for it, and `ready` has the ones that can go. Write the rest. Stops go in the order in which they became ready. When stops wait for each other in a circle, return `stuck`",
          lang: "js",
          before:
            "function inOrder(stops) {\n  const waits = new Map()\n  const frees = new Map()\n  const ready = []\n  for (const stop of stops) frees.set(stop.name, [])\n  for (const stop of stops) {\n    waits.set(stop.name, stop.after.length)\n    for (const first of stop.after) {\n      frees.get(first).push(stop.name)\n    }\n    if (stop.after.length === 0) ready.push(stop.name)\n  }\n  let turn = 0",
          after:
            '}\n\nconst stops = [\n  { name: "flat 3", after: ["key", "bakery"] },\n  { name: "bakery", after: [] },\n  { name: "key", after: [] },\n  { name: "office", after: ["flat 3"] },\n]\nconsole.log(inOrder(stops))',
          solution:
            '  while (turn < ready.length) {\n    const name = ready[turn]\n    turn = turn + 1\n    for (const next of frees.get(name)) {\n      waits.set(next, waits.get(next) - 1)\n      if (waits.get(next) === 0) ready.push(next)\n    }\n  }\n  if (ready.length < stops.length) return "stuck"\n  return ready',
          expected: '["bakery","key","flat 3","office"]',
          cases: [
            {
              when: "two stops wait for each other",
              after:
                '}\n\nconsole.log(\n  inOrder([\n    { name: "a", after: ["b"] },\n    { name: "b", after: ["a"] },\n    { name: "c", after: [] },\n  ])\n)',
              expected: "stuck",
            },
            {
              when: "no stop waits for another",
              after:
                '}\n\nconsole.log(inOrder([{ name: "x", after: [] }, { name: "y", after: [] }]))',
              expected: '["x","y"]',
            },
          ],
          hints: [
            "ready is a queue, and it can grow while you go through it. What changes for the other stops when one stop is done?",
            "Every stop that waited for it has one less to wait for. And at the end, how can you see that some stops never became ready?",
            "While turn < ready.length: take ready[turn], add 1 to turn, and lower waits by 1 for each name in frees. When it's 0, push that name. If ready is shorter than stops at the end, return stuck",
          ],
        },
        {
          kind: "sort",
          title: "Choose an algorithm for each question",
          question:
            "Dodi has more questions about his work. What answers each of them best? The table of answers is the one from dynamic programming",
          groups: ["A sliding window", "A heap", "A table of answers"],
          items: [
            {
              text: "Which three hours in a row were the busiest of the whole year?",
              group: 0,
              why: "Three hours and the next three share two of them, so you only add one hour and subtract one",
            },
            {
              text: "Which of the waiting parcels is the most urgent right now, while new ones keep coming in?",
              group: 1,
              why: "You only need the most urgent one each time, and the parcels change all day, so sorting them all is too much",
            },
            {
              text: "He packs 47 jars in full boxes of 1, 9 or 20. What's the fewest boxes he needs?",
              group: 2,
              why: "Taking the biggest box first gives 9 boxes, but 4 is possible. You find that by solving smaller numbers of jars first",
            },
            {
              text: "Did he ever ride more than 30 kilometers within 60 minutes?",
              group: 0,
              why: "New rides come in and rides older than 60 minutes drop out, so you can keep one total up to date",
            },
            {
              text: "The bike can carry 80 kilos. Which parcels together pay the most?",
              group: 2,
              why: "The best load for 80 kilos is one parcel plus the best load for the kilos that are left, so solve small loads first",
            },
            {
              text: "A million parcels go past on a belt, one by one. Which 20 were the heaviest?",
              group: 1,
              why: "Keep 20 parcels. When a heavier one comes, the lightest of those 20 has to go, so that's the one you need quickly",
            },
          ],
          hint: "Is it about items next to each other, about the smallest or biggest one again and again, or about the best combination?",
        },
        {
          kind: "quiz",
          title: "A bridge closes during the day",
          question:
            "At two o'clock a bridge closes, and you remove that road from `roads`. The planner still sends Dodi over the bridge. What did you forget?",
          options: [
            "The distances in saved were worked out when the bridge was open",
            "Going to the nearest stop doesn't work when a road is closed",
            "Dijkstra's algorithm only works when every road is open",
          ],
          answer: 0,
          why: "`kmBetween` first looks in `saved`, and the old distances over the bridge are still in there. A saved answer is only right as long as nothing it was made from changes. So empty `saved` when a road changes. Then the next question works out the distances again, without the bridge",
        },
        {
          kind: "essay",
          title: "Explain your planner to Dodi",
          question:
            "Dodi has 25 stops today. Your planner goes to the nearest stop each time, and then turns pieces of the route around while that makes it shorter. A friend told him that a real planner tries every order. Explain why yours doesn't, what can go wrong with your way, and when you would try every order.",
          points: [
            "With 25 stops there are far too many orders to try, because every extra stop multiplies the number, and a faster computer hardly helps",
            "Going to the nearest stop and then making small improvements is fast, but it doesn't promise the shortest route. It can leave a far stop for the end, or get stuck where no small change helps",
            "With only a few stops, trying every order is fine and gives the best route",
          ],
          sample:
            "Your friend is right that my planner doesn't promise the shortest route. But with 25 stops, no computer can try every order. For 8 stops there are about 40,000 orders, and every stop you add multiplies that number. With 25 stops a computer would be busy for longer than you'll live. My planner goes to the nearest stop each time, and then turns pieces of the route around as long as that makes it shorter. That's done in a moment, and the result is usually close to the best. But it can leave one far stop for the end, or get stuck at a route where every small change makes it longer. If you want to be sure, there are solvers that find the best route without trying every order. And on a quiet day with 7 or 8 stops, I'd simply try them all.",
        },
      ],
    },
  ],
})
