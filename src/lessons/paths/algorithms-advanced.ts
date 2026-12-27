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
roads.set("home", [{ to: "park", km: 5 }, { to: "bridge", km: 2 }])
roads.set("bridge", [{ to: "park", km: 2 }, { to: "school", km: 8 }])
roads.set("park", [{ to: "school", km: 3 }])
roads.set("school", [])`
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
const LAYERS = `parts.set("p0", { price: 1, needs: [] })
for (let i = 1; i <= 20; i++) {
  parts.set(\`p\${i}\`, { price: 0, needs: [\`p\${i - 1}\`, \`p\${i - 1}\`] })
}`

export const advanced = defineLevel({
  id: "advanced",
  goal: "see when a new problem is one you already know, and say what each way costs",
  needs: "Algorithms Intermediate",
  lessons: [
    {
      slug: "move-the-window",
      title: "Move the window",
      summary: "Keep a total up to date instead of adding it up again",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "One in, one out",
          body: "Which 30 days sold the most? Adding up 30 days for every start is a loop in a loop, and most of that work is the same: two windows next to each other share 29 days. So put a frame around the first 30 and move it one day at a time. The new day comes in, the old one goes out, and the total stays right.",
          figure: "window",
        },
        {
          kind: "write",
          title: "The best stretch",
          prompt:
            "`bestTotal` finds the highest total of `size` days in a row. The first window is added up already. Write what happens when the frame moves, so day `i` comes in. We count the steps for 1,000 days and a window of 100",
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
            "You have the total of the last window. What's different in the new one?",
            "One day came in at the front, days[i]. The one that dropped out stood `size` places before it",
            "Add days[i] to sum and take off days[i - size]. When sum is over best, keep it",
          ],
        },
        {
          kind: "write",
          title: "Too many requests",
          prompt:
            "An API lets each client in 3 times per 60 seconds. `times` has the moments it said yes, and `first` is the oldest one that still counts. Write the inside of `allow`: let go of what's 60 seconds old or more, then say `true` and remember `now`, or say `false`",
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
              when: "nobody came for an hour",
              after:
                "}\n\nfor (const now of [0, 1, 2, 3600, 3601, 3602, 3603]) {\n  console.log(now, allow(now))\n}",
              expected:
                "0 true\n1 true\n2 true\n3600 true\n3601 true\n3602 true\n3603 false",
            },
          ],
          hints: [
            "It's a window again, only now it's 60 seconds wide and not a number of items",
            "First move the back edge: which moments don't count anymore? What's left is times.length - first",
            "While times[first] <= now - 60, make first 1 bigger. If LIMIT or more are left, return false. If not, push now and return true",
          ],
        },
        {
          kind: "quiz",
          title: "The highest day",
          question:
            "Now someone wants the single highest day in every window, not the total. Can you keep that up to date in the same way, with one number?",
          options: [
            "Yes, compare the new day with the highest so far",
            "Yes, take the old day off and add the new one",
            "No, when the highest day drops out you don't know who's next",
          ],
          answer: 2,
          why: "You can take a day off a total, but not off a highest. The trick needs something you can undo. For the highest you have to remember more than one number, like which days could still become it",
        },
        {
          kind: "write",
          title: "As much as fits",
          prompt:
            "A chatbot reads at most `room` words. `longest` says how many messages in a row can fit. Day by day the window grows at the end. Write what happens after message `to` came in: while it's too much, let go at the front, and then see if this is the longest so far",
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
              when: "one message is too big on its own",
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
            when: "1,000 messages",
            data: "const many = Array.from({ length: 1000 }, () => 1)",
            after:
              "    to = to + 1\n  }\n  return best\n}\n\nconsole.log(longest(many, 300))",
            expected: "300",
            enough: 1700,
            most: 6000,
          },
          hints: [
            "The frame isn't always as wide now. It can grow at one end and shrink at the other",
            "One message can be so big that several have to go. So is that an if or a while? And from slot 2 up to slot 4, how many is that?",
            "While sum > room: take sizes[from] off sum and make from 1 bigger. Then to - from + 1 is how many fit",
          ],
        },
      ],
    },
    {
      slug: "slow-once",
      title: "Slow once, quick mostly",
      summary: "Spread one big cost over many small ones",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A bigger room",
          body: "How can `push` be one step, when nobody knows how long the array gets? It has some free room. When that's full, it moves to a bigger place and carries everything over. That one `push` is slow. But the new place is twice as big, so the next move is far away. Spread over all of them, each one costs a little. That's called amortized O(1).",
          figure: "moving",
        },
        {
          kind: "write",
          title: "Count the moving",
          prompt:
            "`size` is how much room there is, `used` is how much is in it, and `moved` counts what was carried. Write the inside of `add`: when it's full, everything moves to a place twice as big. Then one more comes in",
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
              when: "you add 5",
              after:
                "}\n\nadd()\nadd()\nadd()\nadd()\nadd()\nconsole.log(used, size, moved)",
              expected: "5 8 7",
            },
          ],
          hints: [
            "Most of the time only one thing happens. When does more happen?",
            "It's full when used is as big as size. How many have to be carried then?",
            "If used === size, add used to moved and double size. After that, always make used 1 bigger",
          ],
        },
        {
          kind: "quiz",
          title: "Ten more each time",
          question:
            "Your count says 1,023 moves for 1,000 items, about one each. Someone wants to waste less room and makes space for only 10 more each time. About how many moves for 1,000 items?",
          options: ["10,000", "50,000", "1,100"],
          answer: 1,
          why: "Now it moves 99 times, and each time a bit more: 10, 20, 30, up to 990. That adds up to 49,500, and for twice the items it's four times as much. It's doubling that makes moves rare",
        },
        {
          kind: "write",
          title: "The hidden move",
          prompt:
            "This function put all items of all pages in one list with `all = [...all, ...page]`. It was right, but it copied everything so far for every page. Write the inside of the loop so nothing is copied twice. We count the steps for 1,000 pages",
          lang: "js",
          before:
            "function collect(pages) {\n  let all = []\n  for (const page of pages) {",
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
            "What's in all already is in the right place. It doesn't have to move",
            "push adds to an array without making a new one",
            "Loop over page, and push each item to all",
          ],
        },
        {
          kind: "quiz",
          title: "Where it still hurts",
          question: "For which of these is quick on average not good enough?",
          options: [
            "A report that adds a million rows and runs at night",
            "A shop that remembers which products you looked at",
            "Software in a car that has to react within 5 milliseconds, every time",
          ],
          answer: 2,
          why: "Amortized says the total is fine, not every single step. If one slow push comes at the wrong moment, the car is late. There you make enough room up front. For the other two, only the total counts",
        },
        {
          kind: "essay",
          title: "One push took 40 milliseconds",
          question:
            'A teammate measured every `push` onto a list that grows to ten million items. Nearly all of them take no time at all, but one took 40 milliseconds. They want to replace the array, because "push is broken". What do you tell them?',
          points: [
            "The array was full, so that one push moved everything to a bigger place, and that takes time with a lot of items",
            "The new place is much bigger, so moves get rare, and spread over all the pushes each one is still cheap",
          ],
          sample:
            "Nothing is broken. An array has some free room, and that push was the one that found it full. So JavaScript made a bigger place and carried millions of items over, and you measured that. The new place is a lot bigger, so it takes a long time before it happens again. Divide all the moving over all the pushes and it's next to nothing for each. I'd only do something about it if a pause of 40 milliseconds really hurts here, like in a game.",
        },
      ],
    },
    {
      slug: "next-smallest",
      title: "The next one, always",
      summary: "Keep the smallest on top with a heap",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "Only the top matters",
          body: "An emergency room helps whoever is most urgent, and new people keep coming in. Sorting everyone again each time is too much: you only need the next one. A heap keeps a small promise: nobody has a smaller number below them. So the smallest is on top, and the rest is only roughly in order. Coming in and leaving take O(log n), one step a level.",
          figure: "climb",
        },
        {
          kind: "quiz",
          title: "What do you know for sure",
          question:
            "In a heap with the smallest on top, everyone has at most two below them. Where can the second smallest be?",
          options: [
            "Right below the top, on the left or on the right",
            "Always on the left, right below the top",
            "Anywhere",
          ],
          answer: 0,
          why: "Whoever is above the second smallest has a smaller number, and only the top does. So it's one of the two right below it, but the heap doesn't say which. It isn't a sorted list",
        },
        {
          kind: "write",
          title: "Climb up",
          prompt:
            "A heap fits in a plain array, level by level: `above` is the slot of the one above `i`. A new number starts at the end. Write one step of the climb: stop when the one above isn't bigger. Otherwise `swap` the two and go on from there",
          lang: "js",
          before: `${SWAP}\n\n${ADD_START}`,
          after:
            "  }\n}\n\nconst heap = [3, 5, 4, 9, 6, 7]\nadd(heap, 2)\nconsole.log(heap)",
          solution:
            "    if (heap[above] <= heap[i]) return\n    swap(heap, i, above)\n    i = above",
          expected: "[2,5,3,9,6,7,4]",
          cases: [
            {
              when: "the new one is the biggest",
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
          work: {
            when: "1,000 numbers, each smaller than the last",
            after:
              "  }\n}\n\nconst heap = []\nlet n = 1000\nwhile (n > 0) {\n  add(heap, n)\n  n = n - 1\n}\nconsole.log(heap[0], heap.length)",
            expected: "1 1000",
            enough: 8987,
            most: 30000,
          },
          hints: [
            "Compare the new one with the one above it. There are two ways to go on",
            "When they trade places, the new one is in another slot. Where do you look next time around?",
            "If heap[above] <= heap[i], return. Otherwise swap(heap, i, above), and set i to above",
          ],
        },
        {
          kind: "write",
          title: "Sink down",
          prompt:
            "`take` gives back the top. The last one takes its place, and sinks until nobody below is smaller. `left` and `right` are the two below `i`, if they exist. Write the two checks, so `smallest` is the slot with the smallest of the three",
          lang: "js",
          fold: SWAP,
          before: `${SWAP}\n\n${TAKE_START}`,
          after: `${TAKE_END}\n\nconst heap = [2, 5, 3, 9, 6, 7, 4]\nconsole.log(take(heap), heap)\nconsole.log(take(heap), heap)`,
          solution:
            "    if (left < heap.length && heap[left] < heap[smallest]) smallest = left\n    if (right < heap.length && heap[right] < heap[smallest]) smallest = right",
          expected: "2 [3,5,4,9,6,7]\n3 [4,5,7,9,6]",
          cases: [
            {
              when: "the left one is the smallest",
              after: `${TAKE_END}\n\nconst heap = [1, 2, 6, 5, 3, 8]\nconsole.log(take(heap), heap)`,
              expected: "1 [2,3,6,5,8]",
            },
            {
              when: "only one is left",
              after: `${TAKE_END}\n\nconst heap = [7]\nconsole.log(take(heap), heap)`,
              expected: "7 []",
            },
          ],
          hints: [
            "Three are in this contest: the one at i, and the two below it",
            "A slot past the end is nobody. And after the first check, smallest may have changed already, so compare with that one",
            "If left < heap.length and heap[left] < heap[smallest], smallest is left. Then the same for right",
          ],
        },
        {
          kind: "write",
          title: "The ten best, live",
          prompt:
            "Scores come in all day, and the screen shows the `k` highest. Keep only those in `heap`, so the lowest of them is on top. Write what happens with one `score`. `add` and `take` are yours. We count the steps for 2,000 scores",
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
              when: "there are fewer scores than places",
              after:
                "  }\n  return heap.sort((a, b) => b - a)\n}\n\nconsole.log(best([4, 8], 5))",
              expected: "[8,4]",
            },
          ],
          work: {
            when: "2,000 scores and 10 places",
            data: "const many = Array.from({ length: 2000 }, (_, i) => (i * 7919) % 2003)",
            after:
              "  }\n  return heap.sort((a, b) => b - a)\n}\n\nconsole.log(best(many, 10)[0])",
            expected: "2002",
            enough: 2318,
            most: 12000,
          },
          hints: [
            "At first there's room for everyone. After that, a new score has to beat somebody. Whom?",
            "The one that has to go is the lowest of the best, and that one is on top of the heap",
            "If heap.length < k, add the score. Otherwise, when the score is over heap[0], take one out and add the score",
          ],
        },
        {
          kind: "quiz",
          title: "No heap needed",
          question:
            "JavaScript has no heap built in. You need the ten most expensive of 3,000 products, once, when the page opens. What do you do?",
          options: [
            "Write a heap, it takes fewer steps than sorting",
            "Sort them and take the first ten",
            "Go past the list ten times for the next highest",
          ],
          answer: 1,
          why: "Sorting 3,000 products takes about a millisecond and one line. A heap pays off when things keep coming in and you need the next one again and again, or when they don't all fit in memory",
        },
      ],
    },
    {
      slug: "roads-with-lengths",
      title: "Roads with lengths",
      summary: "Find the cheapest way by always going on from the nearest",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "The nearest one first",
          body: "Ring by ring finds the fewest stops. But one road is 2 km and another 20. So change one thing: don't go on from whoever came first, go on from the place that's nearest to the start so far. Nothing can beat that way later, because every other way is longer already before it gets there. This is Dijkstra's algorithm, and maps are built on ideas like it.",
          figure: "roads",
        },
        {
          kind: "write",
          title: "Is this way shorter",
          prompt:
            "`far` leads from a place to its shortest way so far, in km. You're at `here`, and that one is final. Write what happens for each `road` from here: work out how far `road.to` is this way, and keep it when the place is new or this is shorter",
          lang: "js",
          fold: `${ROADS}\n\n${NEAREST}`,
          before: `${ROADS}\n\n${NEAREST}\n\n${DISTANCES}`,
          after:
            '    }\n    here = nearest(far, done)\n  }\n  return far\n}\n\nconst far = distances(roads, "home")\nconsole.log(far.get("park"), far.get("school"))',
          solution:
            "      const km = far.get(here) + road.km\n      if (!far.has(road.to) || km < far.get(road.to)) far.set(road.to, km)",
          expected: "4 7",
          cases: [
            {
              when: "you start at the bridge",
              after:
                '    }\n    here = nearest(far, done)\n  }\n  return far\n}\n\nconst far = distances(roads, "bridge")\nconsole.log(far.get("school"), far.has("home"))',
              expected: "5 false",
            },
          ],
          hints: [
            "The way to the next place is the way to here, and then this road",
            "There may be a number already, from another way. When does the new one win?",
            "Put far.get(here) + road.km in a const. If far doesn't have road.to, or the new number is lower, set it",
          ],
        },
        {
          kind: "quiz",
          title: "Done too early",
          question:
            "Someone wants to save time and stops as soon as school has a number in `far`. In the picture, school first got a 10. What's wrong with stopping there?",
          options: [
            "Nothing, the first number is always the shortest",
            "That number can still get lower, it's only final when school is the nearest one left",
            "You always have to visit every place in the city first",
          ],
          answer: 1,
          why: "10 was the way over the bridge. Over the park it turned into 7. You may stop early, but only when it's school's turn. By then every other place left is at least as far",
        },
        {
          kind: "write",
          title: "Who's next",
          prompt:
            "Write the inside of the loop in `nearest`: of all places in `far` that aren't `done`, `best` has to end on the one with the lowest number. `far.keys()` goes through the places",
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
              when: "everything is done",
              after:
                '  }\n  return best\n}\n\nconst far = new Map()\nfar.set("home", 0)\nconst done = new Set()\ndone.add("home")\nconsole.log(nearest(far, done))',
              expected: "null",
            },
          ],
          hints: [
            "It's the search for the lowest price again, with one rule on top",
            "Skip who's done. `continue` jumps to the next round. And the first one you see has nobody to beat yet",
            "If done has the place, continue. If best is null, or far.get(place) < far.get(best), best becomes place",
          ],
        },
        {
          kind: "sort",
          title: "What are you adding up",
          question:
            "All of these are a search through a graph. Which way of choosing the next one fits?",
          groups: ["Ring by ring", "Nearest first"],
          items: [
            {
              text: "The fewest clicks from one page of a website to another",
              group: 0,
              why: "Every click counts the same, so there's nothing to weigh",
            },
            {
              text: "The cheapest trip from Jakarta to Oslo, with as many stopovers as you like",
              group: 1,
              why: "What you add up is money, and every flight has another price",
            },
            {
              text: "The quickest way for data through a network where some cables are slow",
              group: 1,
              why: "What you add up is time, and one slow cable can cost more than three quick ones",
            },
            {
              text: "The fewest moves to solve a small sliding puzzle",
              group: 0,
              why: "Each position is a place, each move leads to another, and all moves count as one",
            },
            {
              text: "The way through a city with the least climbing for a wheelchair",
              group: 1,
              why: "What you add up is height, and one street is steeper than the other",
            },
          ],
          hint: "Does every step count the same, or does each have its own cost?",
        },
        {
          kind: "quiz",
          title: "A road that pays you",
          question:
            "In a game, some roads cost coins and one road gives you 5 back, so its cost is -5. Why can't you trust Dijkstra there?",
          options: [
            "A place that's final could still get cheaper over that road",
            "It can't add up numbers below zero",
            "It would use the road that pays only once",
          ],
          answer: 0,
          why: "Going on from the nearest works because a way only gets longer. With a road that makes it shorter, a way that looks expensive can win in the end. There are other algorithms for that, like Bellman-Ford",
        },
      ],
    },
    {
      slug: "what-comes-first",
      title: "What comes first",
      summary: "Put things in order when some wait for others",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Socks before shoes",
          body: "You can't put on shoes before socks, but it doesn't matter when the hat comes. A build tool has the same problem with files, and a spreadsheet with its cells. Start with everything that waits for nothing. When something is done, cross it off everywhere. Whoever waits for nothing now is next. The name for it is a topological sort, and it walks past every arrow once.",
          code: {
            lang: "js",
            src: 'const tasks = [\n  { name: "shoes", needs: ["socks", "pants"] },\n  { name: "socks", needs: [] },\n  { name: "pants", needs: [] },\n  { name: "hat", needs: [] },\n]',
          },
        },
        {
          kind: "write",
          title: "Who waits for whom",
          prompt:
            "Every task gets two things: `waits` says how many tasks it still waits for, and `frees` leads to the tasks that wait for this one. The arrays in `frees` are there already. Fill both, for one `task`",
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
              when: "you ask for install and test",
              after: '}\nconsole.log(frees.get("install"), waits.get("test"))',
              expected: '["build"] 1',
            },
          ],
          hints: [
            "task.needs is about this task. frees is the same arrow, seen from the other end",
            "The number is quick: how long is the list of needs? For the arrows, go to each need and leave a note there",
            "Set waits for task.name to task.needs.length. Then, for each need, push task.name to frees.get(need)",
          ],
        },
        {
          kind: "write",
          title: "Cross it off",
          prompt:
            "`ready` is the line of tasks that wait for nothing. One of them, `name`, is done now. Write what happens for every `next` that waited for it: one less to wait for, and when nothing is left, it joins the line",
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
              when: "it's one long chain",
              after:
                '    }\n  }\n  return ready\n}\n\nconst waits = new Map()\nwaits.set("c", 1)\nwaits.set("b", 1)\nwaits.set("a", 0)\nconst frees = new Map()\nfrees.set("a", ["b"])\nfrees.set("b", ["c"])\nfrees.set("c", [])\nconsole.log(order(waits, frees))',
              expected: '["a","b","c"]',
            },
          ],
          hints: [
            "shoes waits for two things. After the socks it isn't its turn yet",
            "Make its number one smaller, and look at what's left",
            "Set waits for next to its old number minus 1. If it's 0 now, push next to ready",
          ],
        },
        {
          kind: "quiz",
          title: "Round and round",
          question:
            "By mistake, a needs b and b needs a. There are 10 other tasks. What does your function do?",
          options: [
            "It never stops, because a and b keep freeing each other",
            "It puts a before b, because a came first in the list",
            "It gives back 10 tasks, and a and b are missing",
          ],
          answer: 2,
          why: "Neither ever gets to 0, so neither joins the line. That's also how you notice it: when fewer come out than went in, the rest waits in a circle, or for something in one",
        },
        {
          kind: "essay",
          title: "The cell that needs itself",
          question:
            'In a spreadsheet, A1 is B1 + 1, and B1 is A1 * 2. The program says "circular reference" and shows no number. A colleague thinks the program is too stupid to work it out. Explain why it can\'t pick an order, and how it can tell without trying forever.',
          points: [
            "A1 has to wait for B1 and B1 has to wait for A1, so neither can be worked out first",
            "The program works out every cell that waits for nothing, crosses it off, and goes on. When cells are left but none of them is free, they wait for each other in a circle",
          ],
          sample:
            "To know A1 you need B1, and to know B1 you need A1. So there's no cell you could start with. The program doesn't have to try for long to find out. It works out all cells that wait for nothing, crosses them off, and then does the ones that got free. At some point nothing is free anymore, but A1 and B1 are still there. That can only happen when cells wait for each other in a circle, so it stops and says so.",
        },
      ],
    },
    {
      slug: "save-the-answer",
      title: "Don't solve it twice",
      summary: "Write down small answers, and use them again",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The same screw again",
          body: "What does a bike cost? Add up its parts. A wheel has parts too, so the function calls itself. But the wheel, the brake and the saddle all need the same screw, and it gets worked out every time somebody asks. With parts in parts in parts, that explodes. So write an answer down the first time, and look there first. That's called memoization, a first step into dynamic programming.",
          code: {
            lang: "js",
            src: 'const parts = new Map()\nparts.set("screw", { price: 1, needs: [] })\nparts.set("wheel", { price: 20, needs: ["screw", "screw"] })\nparts.set("bike", { price: 50, needs: ["wheel", "wheel", "screw"] })',
          },
        },
        {
          kind: "quiz",
          title: "How bad is it",
          question:
            "A machine has 30 layers. Each layer needs the one below it twice. Without writing anything down, how often is the bottom part worked out?",
          options: ["60 times", "About a billion times", "900 times"],
          answer: 1,
          why: "Every layer doubles it: 2, 4, 8, and after 30 layers 1,073,741,824. There are only 31 different answers, though. So write them down, and 31 is enough",
        },
        {
          kind: "write",
          title: "Look it up first",
          prompt:
            "Write the inside of `cost`: the part's own `price`, plus the cost of everything in `needs`. Keep every answer in `saved`, and look there before you work anything out. We count the steps for 20 layers",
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
            expected: "1048576",
            enough: 81,
            most: 500,
          },
          hints: [
            "First write it as if nothing were saved: own price, plus the cost of each need",
            "Then two lines around that. What do you do before you work, and what before you give the answer back?",
            "If saved has the name, return that. Add up part.price and cost(need) for each need, set it in saved, and return it",
          ],
        },
        {
          kind: "quiz",
          title: "A new price",
          question:
            "The screw gets more expensive, and someone changes its price in `parts`. The page still shows the old price of the bike. Why?",
          options: [
            "cost only adds up the bike's own price",
            "The Map can't be changed once it's filled",
            "saved still has the answers from before",
          ],
          answer: 2,
          why: "A saved answer is only right as long as nothing under it changes. After a new price, throw away what's saved, at least for everything that uses the screw. Remembering is easy, knowing when to forget is the hard part",
        },
        {
          kind: "write",
          title: "When is it done",
          prompt:
            "A builder wants to know on which day a task is `done`. A task starts when everything it `needs` is done, so it waits for the slowest of those, and then takes its own `days`. Write the inside. Several tasks need the same one, so don't work it out twice",
          lang: "js",
          before:
            'const tasks = new Map()\ntasks.set("floor", { days: 3, needs: [] })\ntasks.set("walls", { days: 5, needs: ["floor"] })\ntasks.set("pipes", { days: 2, needs: ["floor"] })\ntasks.set("roof", { days: 4, needs: ["walls", "pipes"] })\nconst saved = new Map()\n\nfunction done(name) {',
          after: '}\n\nconsole.log(done("pipes"))\nconsole.log(done("roof"))',
          solution:
            "  if (saved.has(name)) return saved.get(name)\n  const task = tasks.get(name)\n  let start = 0\n  for (const need of task.needs) {\n    const day = done(need)\n    if (day > start) start = day\n  }\n  saved.set(name, start + task.days)\n  return start + task.days",
          expected: "5\n12",
          cases: [
            {
              when: "the first one it needs is the slowest",
              before:
                'const tasks = new Map()\ntasks.set("a", { days: 9, needs: [] })\ntasks.set("b", { days: 1, needs: [] })\ntasks.set("c", { days: 1, needs: ["a", "b"] })\nconst saved = new Map()\n\nfunction done(name) {',
              after: '}\n\nconsole.log(done("c"))',
              expected: "10",
            },
          ],
          work: {
            when: "20 layers, each with two that need both below",
            data: 'const tasks = new Map()\ntasks.set("a0", { days: 1, needs: [] })\ntasks.set("b0", { days: 1, needs: [] })\nfor (let i = 1; i <= 20; i++) {\n  const needs = [`a${i - 1}`, `b${i - 1}`]\n  tasks.set(`a${i}`, { days: 1, needs })\n  tasks.set(`b${i}`, { days: 1, needs })\n}\nconst saved = new Map()',
            before: "function done(name) {",
            after: '}\n\nconsole.log(done("a20"))',
            expected: "21",
            enough: 157,
            most: 1000,
          },
          hints: [
            "It looks like the cost of a bike, but the days next to each other don't add up. Which one counts?",
            "Walls and pipes can happen at the same time. The roof waits for whoever is last",
            "Look in saved first. Then find the highest done(need), add task.days, save that and give it back",
          ],
        },
      ],
    },
    {
      slug: "fewest-coins",
      title: "Build it up from small",
      summary: "Find the best answer when the obvious pick is wrong",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The biggest coin first",
          body: "Give back 6 with as few coins as you can. Taking the biggest that fits is called greedy, and it works with the money in your pocket. But with coins of 1, 3 and 4 it takes 4, 1 and 1, while 3 and 3 is better. So build it up: work out the best for 1, then for 2, then 3. The best for 6 is one coin more than the best for 5, 3 or 2.",
          figure: "coins",
        },
        {
          kind: "quiz",
          title: "Greedy at the counter",
          question:
            "A country has coins of 1, 10 and 25. You give back 30. How many coins does the greedy way use, and how few are enough?",
          options: [
            "6, and 3 are enough",
            "3, and that's the fewest",
            "6, and that's the fewest",
          ],
          answer: 0,
          why: "Greedy takes 25 and then five times 1. Three times 10 is better. Greedy never looks back, so it can't see that skipping the big one pays off",
        },
        {
          kind: "write",
          title: "One coin more",
          prompt:
            "`best[a]` is the fewest coins for amount `a`, and everything below `a` is known already. It starts at `Infinity`, which means: no way found yet. Write what happens for one `coin`: if it fits, would it be better to use it for the last step?",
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
              when: "there's no way to pay it",
              after:
                "    }\n    a = a + 1\n  }\n  return best[amount]\n}\n\nconsole.log(fewest([5], 7))",
              expected: "Infinity",
            },
            {
              when: "one coin is exactly right",
              after:
                "    }\n    a = a + 1\n  }\n  return best[amount]\n}\n\nconsole.log(fewest([1, 5, 12], 12))",
              expected: "1",
            },
          ],
          hints: [
            "Say this coin is the last one you put down. How much was there before it?",
            "That's a - coin, and you know the fewest coins for that. This coin is one more",
            "If coin <= a, and best[a - coin] + 1 is lower than best[a], then that's the new best[a]",
          ],
        },
        {
          kind: "write",
          title: "Which coins",
          prompt:
            "The cashier wants the coins, not their number. `last[a]` is the last coin of the best way to pay `a`. Write the inside of `pay`: go back from `amount` to 0, and give back the coins you pass",
          lang: "js",
          before:
            "// the last coin for 0, 1, 2 ... 7, with coins of 1, 3 and 4\nconst last = [0, 1, 1, 3, 4, 4, 3, 4]\n\nfunction pay(amount) {",
          after: "}\n\nconsole.log(pay(6))\nconsole.log(pay(7))",
          solution:
            "  const coins = []\n  while (amount > 0) {\n    coins.push(last[amount])\n    amount = amount - last[amount]\n  }\n  return coins",
          expected: "[3,3]\n[4,3]",
          cases: [
            {
              when: "there's nothing to pay",
              after: "}\n\nconsole.log(pay(0))",
              expected: "[]",
            },
            {
              when: "it's 5",
              after: "}\n\nconsole.log(pay(5))",
              expected: "[4,1]",
            },
          ],
          hints: [
            "It's like walking back over cameFrom in the museum. Where does each step bring you?",
            "The last coin for this amount takes you to a smaller amount. There you ask again",
            "While amount is over 0: push last[amount], and take that off amount. Give back the list",
          ],
        },
        {
          kind: "sort",
          title: "Can you trust greedy",
          question:
            "Each of these takes what looks best right now and never looks back. Does that always give the best result?",
          groups: ["Always best", "Can go wrong"],
          items: [
            {
              text: "As many talks as possible in one room: always take the one that ends first",
              group: 0,
              why: "Whatever you pick instead ends later, and leaves less time for the rest",
            },
            {
              text: "A bag that holds 10 kilos, worth as much as possible: always take the most valuable thing",
              group: 1,
              why: "One heavy thing can fill the bag, while two lighter ones together are worth more",
            },
            {
              text: "The cheapest trip over several cities: always take the cheapest next flight",
              group: 1,
              why: "A cheap first flight can bring you to a place where every next one is expensive",
            },
            {
              text: "Cut ropes into pieces of 1 meter and sell as many as you can: always cut the longest rope",
              group: 0,
              why: "Every full meter gives one piece, in whatever order you cut",
            },
            {
              text: "Fill trucks with boxes, as few trucks as possible: put each box in the first truck with room",
              group: 1,
              why: "Small boxes can fill up the early trucks, so two big ones that would fit together don't get a place",
            },
          ],
          hint: "Look for a small example where the first pick gets in the way of something better",
        },
        {
          kind: "quiz",
          title: "What it costs",
          question:
            "Your function works out every amount up to the one you want. For 6 that's nothing. For which job would you not use it like this?",
          options: [
            "Prices up to 500, with 8 kinds of coins",
            "An amount of 90,000,000,000, with 12 kinds of notes",
            "10,000 customers who all pay less than 500",
          ],
          answer: 1,
          why: "It fills a list with one slot for each amount, and 90 billion slots don't fit in memory. The other two are small, and for the customers you need the list only once. It's quick when the numbers themselves stay small",
        },
      ],
    },
    {
      slug: "good-enough",
      title: "Good enough",
      summary: "Know when to stop looking for the best answer",
      minutes: 13,
      blocks: [
        {
          kind: "read",
          title: "Every order of 20 stops",
          body: "A courier has 20 stops. Which order is the shortest? You could try them all, but there are 2,432,902,008,176,640,000. Nobody knows a quick way that always finds the best one, and many other planning problems are like this. So don't look for the best. Take a simple rule, like always the nearest stop next, and make the result a bit better as long as you have time.",
          figure: "route",
        },
        {
          kind: "quiz",
          title: "Five more stops",
          question:
            "A program tries every order. With 10 stops it needs one second. How long with 15?",
          options: ["About 4 days", "About 5 seconds", "About 3 minutes"],
          answer: 0,
          why: "Each new stop multiplies: times 11, 12, 13, 14 and 15. That's 360,360 times as long. A computer that's 10 times as fast doesn't even buy you one more stop",
        },
        {
          kind: "write",
          title: "The nearest stop next",
          prompt:
            "`left` are the stops that still have to be done, and `km` gives the distance between two. Write the part that picks: `next` has to be the stop in `left` that's nearest to `here`",
          lang: "js",
          before:
            "function km(a, b) {\n  return Math.abs(a - b)\n}\n\nfunction plan(start, stops) {\n  let left = stops\n  let here = start\n  const route = []\n  while (left.length > 0) {",
          after:
            "    route.push(next)\n    here = next\n    left = left.filter((stop) => stop !== next)\n  }\n  return route\n}\n\n// stops along one road, at these kilometers\nconsole.log(plan(10, [2, 30, 13, 9]))",
          solution:
            "    let next = left[0]\n    for (const stop of left) {\n      if (km(here, stop) < km(here, next)) next = stop\n    }",
          expected: "[9,13,2,30]",
          cases: [
            {
              when: "you start at 0",
              after:
                "    route.push(next)\n    here = next\n    left = left.filter((stop) => stop !== next)\n  }\n  return route\n}\n\nconsole.log(plan(0, [7, 3, 5]))",
              expected: "[3,5,7]",
            },
            {
              when: "there's nothing to deliver",
              after:
                "    route.push(next)\n    here = next\n    left = left.filter((stop) => stop !== next)\n  }\n  return route\n}\n\nconsole.log(plan(4, []))",
              expected: "[]",
            },
          ],
          hints: [
            "It's the lowest of a list again. What do you compare?",
            "Not the stops themselves, but how far each is from here. Start with the first one as your best",
            "Let next be left[0]. For each stop: when km(here, stop) < km(here, next), next becomes that stop",
          ],
        },
        {
          kind: "write",
          title: "A little better each time",
          prompt:
            "The route from the last step went 9, 13, 2, 30, and that's 44 km. Now improve it: turn a piece of it around and keep that only when it's shorter. `turned` makes such a route. Write what happens for one `other`, and set `better` when it helped, so the search goes on",
          lang: "js",
          before:
            "function lengthOf(start, route) {\n  let total = 0\n  let here = start\n  for (const stop of route) {\n    total = total + Math.abs(here - stop)\n    here = stop\n  }\n  return total\n}\n\nfunction turned(route, i, j) {\n  const piece = route.slice(i, j + 1).reverse()\n  return [...route.slice(0, i), ...piece, ...route.slice(j + 1)]\n}\n\nfunction improve(start, first) {\n  let route = first\n  let better = true\n  while (better) {\n    better = false\n    for (const i of route.keys()) {\n      for (const j of route.keys()) {\n        const other = turned(route, i, j)",
          after:
            "      }\n    }\n  }\n  return route\n}\n\nconst route = improve(10, [9, 13, 2, 30])\nconsole.log(route, lengthOf(10, route))",
          solution:
            "        if (lengthOf(start, other) < lengthOf(start, route)) {\n          route = other\n          better = true\n        }",
          expected: "[9,2,13,30] 36",
          cases: [
            {
              when: "the route is the best one already",
              after:
                "      }\n    }\n  }\n  return route\n}\n\nconsole.log(improve(0, [1, 2, 3]))",
              expected: "[1,2,3]",
            },
          ],
          hints: [
            "You have two routes. When is the other one worth it?",
            "lengthOf(start, ...) measures a route. If nothing is shorter anymore, better stays false and the search ends",
            "If lengthOf(start, other) < lengthOf(start, route), route becomes other and better becomes true",
          ],
        },
        {
          kind: "quiz",
          title: "How much is left to win",
          question:
            "Your route is 52 km. You also worked out that no route at all can be under 50 km, because every stop has a nearest road that you need anyway. What does that tell you?",
          options: [
            "There's a route of 50 km, keep looking",
            "Your route is the best one",
            "You can win 2 km at most, so you can stop here",
          ],
          answer: 2,
          why: "You don't know the best route, but you know how far off you can be: 4 percent. That's how you defend a good enough answer. You don't say \"it's fine\", you say how much there's still to win",
        },
        {
          kind: "essay",
          title: "The best one, please",
          question:
            'Your boss reads that your program plans 40 stops with "a good enough route". They write: "I pay for the best route. Let it run overnight if you have to." Explain why a night doesn\'t help, and what you offer instead.',
          points: [
            "With 40 stops there are far too many orders to try, and every extra stop multiplies the work, so a night or a faster computer hardly changes anything",
            "A simple rule plus small improvements gives a short route quickly, and you can say how good it is, for example by comparing it with today's route or with a length nobody can beat",
          ],
          sample:
            "A night isn't nearly enough. Ten stops have about 3.6 million orders, and with every extra stop that gets multiplied again. With 40 stops all the computers in the world wouldn't get through them. What I can do is start with the nearest stop each time and then keep turning pieces around as long as the route gets shorter. That takes a second. And I can show you what you get: it's 15 percent shorter than what we drive now, and I can work out how much there could still be to win at most.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The delivery route",
      summary: "Plan a day for a bike courier, and defend your choices",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Dodi's cargo bike",
          body: "Dodi delivers parcels by cargo bike. The city map is a list of roads, each with its length. In the morning he has a pile of parcels and wants a short round. During the day new ones come in, and some have to be there by noon. He planned it all by hand until now. You build his planner, and then you have to explain to him why it works the way it does.",
        },
        {
          kind: "write",
          title: "How far is everything",
          prompt:
            "Write what `distances` does with one place `here`: it's `done`, and every `road` from here may be a shorter way to `road.to`. In `far` you keep the shortest way so far. `nearest` is the one you know",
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
              when: "a road is a detour",
              after:
                '    here = nearest(far, done)\n  }\n  return far\n}\n\nconst roads = new Map()\nroads.set("a", [{ to: "b", km: 1 }, { to: "c", km: 2 }])\nroads.set("b", [{ to: "c", km: 5 }])\nroads.set("c", [{ to: "a", km: 1 }])\nconst far = distances(roads, "a")\nconsole.log(far.get("b"), far.get("c"), far.get("a"))',
              expected: "1 2 0",
            },
          ],
          hints: [
            "This place is final now. Say so, or the loop never ends",
            "For each road: how far is it over here? And is that news for road.to?",
            "Add here to done. For each road, far.get(here) + road.km is the new number. Set it when far has none for road.to, or a higher one",
          ],
        },
        {
          kind: "write",
          title: "The same question again",
          prompt:
            "The planner asks for the same distances all the time, and working them out is slow. Write the inside of `kmBetween`: the length of the shortest way from `a` to `b`. Call `distances` at most once for each start, and keep what it gives back in `saved`",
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
              when: "nobody asked anything before",
              after:
                '}\n\nconsole.log(kmBetween("dock", "zoo"))\nconsole.log(asked, saved.size)',
              expected: "6\n1 1",
            },
          ],
          hints: [
            "One call of distances gives you the way to every place, not only to b",
            "So what do you keep: one number, or the whole Map? And under which name?",
            "If saved doesn't have a, set it to distances(a). Then return saved.get(a).get(b)",
          ],
        },
        {
          kind: "write",
          title: "A first round",
          prompt:
            "Write the inside of `plan`: give back the `stops` in a good order. From where Dodi is, always go to the nearest stop he hasn't done. `stops` itself stays as it is",
          lang: "js",
          before:
            "function kmBetween(a, b) {\n  return Math.abs(a - b)\n}\n\nfunction plan(start, stops) {\n  let left = stops\n  let here = start\n  const route = []",
          after:
            "}\n\n// stops along one long road, at these kilometers\nconst stops = [2, 30, 13, 9]\nconsole.log(plan(10, stops), stops.length)",
          solution:
            "  while (left.length > 0) {\n    let next = left[0]\n    for (const stop of left) {\n      if (kmBetween(here, stop) < kmBetween(here, next)) next = stop\n    }\n    route.push(next)\n    left = left.filter((stop) => stop !== next)\n    here = next\n  }\n  return route",
          expected: "[9,13,2,30] 4",
          cases: [
            {
              when: "there are no parcels",
              after: "}\n\nconsole.log(plan(5, []))",
              expected: "[]",
            },
            {
              when: "he starts at 0",
              after: "}\n\nconsole.log(plan(0, [8, 1, 4]))",
              expected: "[1,4,8]",
            },
          ],
          hints: [
            "As long as stops are left: pick one, go there, and it's not left anymore",
            "Picking is the lowest of a list, measured from here. And filter makes a new list without the one you did",
            "While left isn't empty: find the nearest next, push it to route, filter it out of left, and make it here. Return route",
          ],
        },
        {
          kind: "quiz",
          title: "By noon, please",
          question:
            "During the day 5,000 parcels come in at the depot, one by one. In between, someone takes out the one with the earliest deadline, again and again. What fits best?",
          options: [
            "A queue, because the first one in goes out first",
            "A heap, with the earliest deadline on top",
            "An array that gets sorted after each new parcel",
          ],
          answer: 1,
          why: "A queue goes by who came first, not by the deadline. Sorting works, but puts everything in order each time, and you only want the next one. A heap does exactly that, in about 12 steps for each",
        },
        {
          kind: "quiz",
          title: "A road is closed",
          question:
            "At two o'clock the bridge closes, and you take that road out of `roads`. The planner still sends Dodi over the bridge. What did you forget?",
          options: [
            "The distances in saved were worked out with the bridge",
            "The nearest stop next doesn't work with closed roads",
            "Dijkstra needs every road to be open",
          ],
          answer: 0,
          why: "A saved answer is only right while nothing under it changes. Empty saved when a road changes, and the distances get worked out again when someone asks",
        },
        {
          kind: "essay",
          title: "Explain it to Dodi",
          question:
            "Dodi has 25 stops today. A friend told him that your planner doesn't find the shortest round, and that a real one tries every order. Dodi wants that. Explain why your planner doesn't try them all, what it does instead, how you'd make its round better, and when you would try all of them.",
          points: [
            "With 25 stops there are far too many orders to try, because every extra stop multiplies the number, and a faster computer hardly helps",
            "It takes the nearest stop next, which is quick but can miss the shortest round, and small changes that make the round shorter, like turning a piece around, improve it",
            "With only a few stops, trying every order is fine and gives the best round",
          ],
          sample:
            "Your friend is right that it doesn't promise the shortest round. But with 25 stops nobody can try them all. For 8 stops there are about 40,000 orders, and each stop you add multiplies that, so with 25 a computer would be busy for longer than you'll live. The planner goes to the nearest stop each time. That's done at once and usually fine, but it can leave one far away stop for the end. So I'd let it turn pieces of the round around for a second and keep what gets shorter. On a quiet day with 7 or 8 stops I'd simply try every order, because then we do know it's the best.",
        },
      ],
    },
  ],
})
