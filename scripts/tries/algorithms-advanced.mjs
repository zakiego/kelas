// Other answers to the steps of Algorithms Advanced. `slow` ones print the right thing
// and take too many steps.
const p = "algorithms"
export default {
  [`${p}/move-the-window step 2`]: {
    right: [
      "sum += days[i]\nsum -= days[i - size]\nbest = Math.max(best, sum)",
      "const gone = days[i - size]\nsum = sum - gone + days[i]\nif (best < sum) best = sum",
    ],
    wrong: [
      "sum = sum + days[i]\nif (sum > best) best = sum",
      "sum = sum + days[i] - days[0]\nif (sum > best) best = sum",
      "sum = sum + days[i] - days[i - size]\nbest = sum",
      "sum = sum + days[i] - days[i - size + 1]\nif (sum > best) best = sum",
    ],
    slow: [
      "let total = 0\nfor (const day of days.slice(i - size + 1, i + 1)) total = total + day\nif (total > best) best = total",
    ],
  },
  [`${p}/move-the-window step 3`]: {
    right: [
      "while (times[first] <= now - 60) first++\nif (times.length - first < LIMIT) {\n  times.push(now)\n  return true\n}\nreturn false",
      // One at a time is enough, because there are never more than LIMIT.
      "if (times[first] <= now - 60) first = first + 1\nif (times.length - first >= LIMIT) return false\ntimes.push(now)\nreturn true",
      "const recent = times.filter((t) => t > now - 60)\nif (recent.length >= LIMIT) return false\ntimes.push(now)\nreturn true",
    ],
    wrong: [
      "if (times.length - first >= LIMIT) return false\ntimes.push(now)\nreturn true",
      "while (times[first] < now - 60) first = first + 1\nif (times.length - first >= LIMIT) return false\ntimes.push(now)\nreturn true",
      "while (times[first] <= now - 60) first = first + 1\ntimes.push(now)\nif (times.length - first > LIMIT) return false\nreturn true",
    ],
  },
  [`${p}/move-the-window step 5`]: {
    right: [
      // Also right: the window never grows while it's too much.
      "if (sum > room) {\n  sum = sum - sizes[from]\n  from = from + 1\n}\nif (to - from + 1 > best) best = to - from + 1",
      "while (sum > room) sum -= sizes[from++]\nbest = Math.max(best, to - from + 1)",
      "for (; sum > room; from = from + 1) sum = sum - sizes[from]\nconst fit = to + 1 - from\nif (fit > best) best = fit",
    ],
    wrong: [
      "while (sum > room) {\n  sum = sum - sizes[from]\n  from = from + 1\n}\nif (to - from > best) best = to - from",
      "while (sum > room) {\n  from = from + 1\n}\nif (to - from + 1 > best) best = to - from + 1",
      "if (sum <= room) best = to - from + 1",
    ],
    slow: [
      "let total = 0\nlet k = to\nwhile (k >= 0 && total + sizes[k] <= room) {\n  total = total + sizes[k]\n  k = k - 1\n}\nif (to - k > best) best = to - k",
    ],
  },
  [`${p}/slow-once step 2`]: {
    right: [
      "if (used >= size) {\n  size *= 2\n  moved += used\n}\nused++",
      "used = used + 1\nif (used > size) {\n  moved = moved + used - 1\n  size = size * 2\n}",
    ],
    wrong: [
      "if (used === size) {\n  size = size * 2\n}\nused = used + 1",
      "if (used === size) {\n  moved = moved + 1\n  size = size * 2\n}\nused = used + 1",
      "if (used === size) {\n  moved = moved + used\n  size = size + 1\n}\nused = used + 1",
      "used = used + 1\nif (used === size) {\n  moved = moved + used\n  size = size * 2\n}",
    ],
  },
  [`${p}/slow-once step 4`]: {
    right: ["all.push(...page)", "page.forEach((item) => all.push(item))"],
    wrong: ["all.push(page)", "all = page", "all.concat(page)"],
    slow: ["all = [...all, ...page]", "all = all.concat(page)"],
  },
  [`${p}/next-smallest step 3`]: {
    right: [
      "if (heap[i] < heap[above]) {\n  swap(heap, i, above)\n  i = above\n} else {\n  return\n}",
      "if (heap[above] <= heap[i]) break\nswap(heap, above, i)\ni = above",
    ],
    wrong: [
      "if (heap[above] >= heap[i]) return\nswap(heap, i, above)\ni = above",
      "swap(heap, i, above)\ni = above",
      "heap.sort((a, b) => a - b)\nreturn",
      "if (heap[above] <= heap[i]) return\nswap(heap, i, above)\nreturn",
      "if (heap[above] <= heap[i]) return\nswap(heap, i, above)",
    ],
  },
  [`${p}/next-smallest step 4`]: {
    right: [
      "for (const below of [left, right]) {\n  if (below < heap.length && heap[below] < heap[smallest]) smallest = below\n}",
      "if (heap[left] < heap[smallest]) smallest = left\nif (heap[right] < heap[smallest]) smallest = right",
    ],
    wrong: [
      "if (left < heap.length && heap[left] < heap[i]) smallest = left\nif (right < heap.length && heap[right] < heap[i]) smallest = right",
      "if (left < heap.length && heap[left] < heap[smallest]) smallest = left",
      "if (heap[left] < heap[right]) smallest = left\nelse smallest = right",
      "smallest = left",
    ],
  },
  [`${p}/next-smallest step 5`]: {
    right: [
      "if (heap.length === k && score <= heap[0]) continue\nif (heap.length === k) take(heap)\nadd(heap, score)",
      "add(heap, score)\nif (heap.length > k) take(heap)",
    ],
    wrong: [
      "add(heap, score)",
      "if (heap.length < k) add(heap, score)",
      "if (heap.length < k) {\n  add(heap, score)\n} else if (score < heap[0]) {\n  take(heap)\n  add(heap, score)\n}",
      "if (heap.length < k) {\n  add(heap, score)\n} else if (score > heap[0]) {\n  add(heap, score)\n}",
    ],
    slow: [
      "heap.push(score)\nheap.sort((a, b) => a - b)\nif (heap.length > k) heap.shift()",
      "if (heap.length < k) heap.push(score)\nelse {\n  const low = Math.min(...heap)\n  if (score > low) heap[heap.indexOf(low)] = score\n}",
    ],
  },
  [`${p}/roads-with-lengths step 3`]: {
    right: [
      "const km = far.get(here) + road.km\nif (km < (far.get(road.to) ?? Infinity)) far.set(road.to, km)",
      "const km = far.get(here) + road.km\nif (far.has(road.to)) {\n  if (km < far.get(road.to)) far.set(road.to, km)\n} else {\n  far.set(road.to, km)\n}",
    ],
    wrong: [
      "far.set(road.to, road.km)",
      "far.set(road.to, far.get(here) + road.km)",
      "if (!far.has(road.to)) far.set(road.to, far.get(here) + road.km)",
      "far.set(road.to, far.get(here) + 1)",
      "const km = far.get(here) + road.km\nif (km < far.get(road.to)) far.set(road.to, km)",
    ],
  },
  [`${p}/roads-with-lengths step 2`]: {
    right: [
      "if (!done.has(place) && (best === null || far.get(place) < far.get(best))) best = place",
      "if (done.has(place)) continue\nif (best === null) best = place\nelse if (far.get(place) < far.get(best)) best = place",
    ],
    wrong: [
      "if (best === null || far.get(place) < far.get(best)) best = place",
      "if ((!done.has(place) && best === null) || far.get(place) < far.get(best)) best = place",
      "if (done.has(place)) continue\nif (far.get(place) < far.get(best)) best = place",
      "if (done.has(place)) continue\nif (best === null) best = place",
      "if (done.has(place)) continue\nbest = place",
    ],
  },
  [`${p}/what-comes-first step 2`]: {
    right: [
      "let count = 0\nfor (const need of task.needs) {\n  count = count + 1\n  frees.get(need).push(task.name)\n}\nwaits.set(task.name, count)",
      "task.needs.forEach((need) => frees.get(need).push(task.name))\nwaits.set(task.name, task.needs.length)",
    ],
    wrong: [
      "waits.set(task.name, task.needs.length)\nfor (const need of task.needs) frees.get(task.name).push(need)",
      "waits.set(task.name, task.needs)\nfor (const need of task.needs) frees.get(need).push(task.name)",
      "waits.set(task.name, task.needs.length)",
      "waits.set(task.name, task.needs.length)\nfor (const need of task.needs) frees.set(need, [task.name])",
    ],
  },
  [`${p}/what-comes-first step 3`]: {
    right: [
      "const left = waits.get(next) - 1\nwaits.set(next, left)\nif (left === 0) ready.push(next)",
      "if (waits.get(next) === 1) ready.push(next)\nwaits.set(next, waits.get(next) - 1)",
    ],
    wrong: [
      "ready.push(next)",
      "if (waits.get(next) === 0) ready.push(next)\nwaits.set(next, waits.get(next) - 1)",
      "waits.set(next, 0)\nready.push(next)",
      "waits.set(next, waits.get(next) - 1)",
    ],
  },
  [`${p}/save-the-answer step 3`]: {
    right: [
      "if (!saved.has(name)) {\n  let total = parts.get(name).price\n  for (const need of parts.get(name).needs) total += cost(need)\n  saved.set(name, total)\n}\nreturn saved.get(name)",
      "const known = saved.get(name)\nif (known !== undefined) return known\nconst { price, needs } = parts.get(name)\nconst total = needs.map(cost).reduce((a, b) => a + b, price)\nsaved.set(name, total)\nreturn total",
    ],
    wrong: [
      "const part = parts.get(name)\nlet total = part.price\nfor (const need of part.needs) total = total + parts.get(need).price\nsaved.set(name, total)\nreturn total",
      "if (saved.has(name)) return saved.get(name)\nconst part = parts.get(name)\nlet total = part.price\nfor (const need of part.needs) total = total + cost(need)\nreturn total",
      "if (saved.has(name)) return saved.get(name)\nlet total = 0\nfor (const need of parts.get(name).needs) total = total + cost(need)\nsaved.set(name, total)\nreturn total",
    ],
    slow: [
      "if (saved.get(name)) return saved.get(name)\nconst part = parts.get(name)\nlet total = part.price\nfor (const need of part.needs) total = total + cost(need)\nsaved.set(name, total)\nreturn total",
      "const part = parts.get(name)\nlet total = part.price\nfor (const need of part.needs) total = total + cost(need)\nsaved.set(name, total)\nreturn total",
    ],
  },
  [`${p}/save-the-answer step 5`]: {
    right: [
      "if (!saved.has(name)) {\n  const task = tasks.get(name)\n  let start = 0\n  for (const need of task.needs) start = Math.max(start, done(need))\n  saved.set(name, start + task.days)\n}\nreturn saved.get(name)",
      "if (saved.has(name)) return saved.get(name)\nconst { days, needs } = tasks.get(name)\nconst end = Math.max(0, ...needs.map(done)) + days\nsaved.set(name, end)\nreturn end",
    ],
    wrong: [
      "if (saved.has(name)) return saved.get(name)\nlet total = tasks.get(name).days\nfor (const need of tasks.get(name).needs) total = total + done(need)\nsaved.set(name, total)\nreturn total",
      "const task = tasks.get(name)\nlet start = 0\nfor (const need of task.needs) start = done(need)\nsaved.set(name, start + task.days)\nreturn start + task.days",
      "const task = tasks.get(name)\nlet start = 0\nfor (const need of task.needs) {\n  const day = done(need)\n  if (day > start) start = day\n}\nreturn start",
    ],
    slow: [
      "const task = tasks.get(name)\nlet start = 0\nfor (const need of task.needs) {\n  const day = done(need)\n  if (day > start) start = day\n}\nreturn start + task.days",
    ],
  },
  [`${p}/fewest-coins step 3`]: {
    right: [
      "if (coin <= a) best[a] = Math.min(best[a], best[a - coin] + 1)",
      "if (coin > a) continue\nconst used = 1 + best[a - coin]\nif (used < best[a]) best[a] = used",
    ],
    wrong: [
      "if (coin <= a) best[a] = best[a - coin] + 1",
      "best[a] = Math.min(best[a], best[a - coin] + 1)",
      "if (coin <= a && best[a - coin] < best[a]) best[a] = best[a - coin]",
      "if (coin === a) best[a] = 1",
    ],
  },
  [`${p}/fewest-coins step 4`]: {
    right: [
      "const coins = []\nfor (let left = amount; left > 0; left -= last[left]) coins.push(last[left])\nreturn coins",
      "if (amount === 0) return []\nreturn [last[amount], ...pay(amount - last[amount])]",
    ],
    wrong: [
      "return [last[amount]]",
      "const coins = []\nwhile (amount > 0) {\n  amount = amount - last[amount]\n  coins.push(last[amount])\n}\nreturn coins",
      "const coins = []\nwhile (amount > 0) {\n  coins.push(last[amount])\n  amount = amount - 1\n}\nreturn coins",
      "const coins = []\nfor (const coin of [4, 3, 1]) {\n  while (coin <= amount) {\n    coins.push(coin)\n    amount = amount - coin\n  }\n}\nreturn coins",
    ],
  },
  [`${p}/good-enough step 3`]: {
    right: [
      "const next = [...left].sort((a, b) => km(here, a) - km(here, b))[0]",
      "let next = null\nfor (const stop of left) {\n  if (next === null || km(here, stop) < km(here, next)) next = stop\n}",
    ],
    wrong: [
      "const next = left[0]",
      "let next = left[0]\nfor (const stop of left) {\n  if (stop < next) next = stop\n}",
      "let next = left[0]\nfor (const stop of left) {\n  if (km(here, stop) > km(here, next)) next = stop\n}",
      "let next = left[0]\nfor (const stop of left) {\n  if (km(start, stop) < km(start, next)) next = stop\n}",
    ],
  },
  [`${p}/good-enough step 4`]: {
    right: [
      "const now = lengthOf(start, route)\nif (now > lengthOf(start, other)) {\n  better = true\n  route = other\n}",
      "if (lengthOf(start, other) - lengthOf(start, route) < 0) {\n  route = other\n  better = true\n}",
    ],
    wrong: [
      "route = other",
      "if (lengthOf(start, other) > lengthOf(start, route)) {\n  route = other\n  better = true\n}",
      "if (lengthOf(start, other) <= lengthOf(start, route)) {\n  route = other\n  better = true\n}",
      "if (lengthOf(start, other) < lengthOf(start, route)) route = other",
      "if (other.length < route.length) {\n  route = other\n  better = true\n}",
    ],
  },
  [`${p}/checkpoint-advanced step 2`]: {
    right: [
      "done.add(here)\nfor (const { to, km } of roads.get(here)) {\n  const total = far.get(here) + km\n  if (total < (far.get(to) ?? Infinity)) far.set(to, total)\n}",
      "for (const road of roads.get(here)) {\n  const km = far.get(here) + road.km\n  if (far.has(road.to) && far.get(road.to) <= km) continue\n  far.set(road.to, km)\n}\ndone.add(here)",
    ],
    wrong: [
      "for (const road of roads.get(here)) {\n  const km = far.get(here) + road.km\n  if (!far.has(road.to) || km < far.get(road.to)) far.set(road.to, km)\n}",
      "done.add(here)\nfor (const road of roads.get(here)) {\n  if (!far.has(road.to)) far.set(road.to, far.get(here) + road.km)\n}",
      "done.add(here)\nfor (const road of roads.get(here)) {\n  far.set(road.to, far.get(here) + road.km)\n}",
      "done.add(here)\nfor (const road of roads.get(here)) far.set(road.to, road.km)",
    ],
  },
  [`${p}/checkpoint-advanced step 3`]: {
    right: [
      "let far = saved.get(a)\nif (far === undefined) {\n  far = distances(a)\n  saved.set(a, far)\n}\nreturn far.get(b)",
      "if (saved.has(a)) return saved.get(a).get(b)\nconst far = distances(a)\nsaved.set(a, far)\nreturn far.get(b)",
    ],
    wrong: [
      "return distances(a).get(b)",
      "if (!saved.has(a)) saved.set(a, distances(a).get(b))\nreturn saved.get(a)",
      "saved.set(a, distances(a))\nreturn saved.get(a).get(b)",
      "if (!saved.has(b)) saved.set(b, distances(a))\nreturn saved.get(b).get(b)",
    ],
  },
  [`${p}/checkpoint-advanced step 4`]: {
    right: [
      'for (const name of ready) {\n  for (const next of frees.get(name)) {\n    const left = waits.get(next) - 1\n    waits.set(next, left)\n    if (left === 0) ready.push(next)\n  }\n}\nreturn ready.length === stops.length ? ready : "stuck"',
      'const order = []\nwhile (ready.length > 0) {\n  const name = ready.shift()\n  order.push(name)\n  for (const next of frees.get(name)) {\n    waits.set(next, waits.get(next) - 1)\n    if (waits.get(next) === 0) ready.push(next)\n  }\n}\nif (order.length !== stops.length) return "stuck"\nreturn order',
    ],
    wrong: [
      "while (turn < ready.length) {\n  const name = ready[turn]\n  turn = turn + 1\n  for (const next of frees.get(name)) {\n    waits.set(next, waits.get(next) - 1)\n    if (waits.get(next) === 0) ready.push(next)\n  }\n}\nreturn ready",
      'while (turn < ready.length) {\n  const name = ready[turn]\n  turn = turn + 1\n  for (const next of frees.get(name)) ready.push(next)\n}\nif (ready.length < stops.length) return "stuck"\nreturn ready',
      'if (ready.length < stops.length) return "stuck"\nreturn ready',
      "return stops.map((stop) => stop.name)",
    ],
  },
}
