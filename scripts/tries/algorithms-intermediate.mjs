// Other answers to the steps of Algorithms Intermediate. `slow` ones print the right
// thing and take too many steps.
const p = "algorithms"
export default {
  [`${p}/last-in-first-out step 2`]: {
    right: [
      "if (history.length > 0) {\n  return history.pop()\n}\nreturn text",
      "const old = history.pop()\nif (old === undefined) return text\nreturn old",
      "return history.length ? history.pop() : text",
    ],
    wrong: [
      "return history.pop()",
      "return history[history.length - 1]",
      "return history.pop() || text",
      "if (history.length === 0) return text\nreturn history.shift()",
    ],
  },
  [`${p}/last-in-first-out step 5`]: {
    right: [
      "if (pile.pop() !== partner(sign)) return false",
      "if (pile.length === 0) return false\nif (pile[pile.length - 1] === partner(sign)) {\n  pile.pop()\n} else {\n  return false\n}",
    ],
    wrong: [
      "pile.pop()",
      "if (pile.pop() !== sign) return false",
      "if (!pile.includes(partner(sign))) return false\npile.pop()",
      "return pile.pop() === partner(sign)",
    ],
  },
  [`${p}/first-in-first-out step 2`]: {
    right: [
      'if (turn >= line.length) return "nobody"\nturn++\nreturn line[turn - 1]',
      'if (turn < line.length) {\n  const order = line[turn]\n  turn += 1\n  return order\n}\nreturn "nobody"',
    ],
    wrong: [
      "const order = line[turn]\nturn = turn + 1\nreturn order",
      'if (turn === line.length) return "nobody"\nturn = turn + 1\nreturn line[turn]',
      'if (turn === line.length) return "nobody"\nreturn line[turn]',
      'if (line.length === 0) return "nobody"\nreturn line.pop()',
    ],
    slow: ['if (line.length === 0) return "nobody"\nreturn line.shift()'],
  },
  [`${p}/first-in-first-out step 5`]: {
    right: [
      "job.left--\nif (job.left) line.push(job)\nelse console.log(job.name)",
      "if (job.left > 1) {\n  job.left = job.left - 1\n  line.push(job)\n} else {\n  console.log(job.name)\n}",
      "if (job.left === 1) {\n  console.log(job.name)\n} else {\n  line.push({ name: job.name, left: job.left - 1 })\n}",
    ],
    wrong: [
      "job.left = job.left - 1\nif (job.left > 0) line.push(job)\nconsole.log(job.name)",
      "console.log(job.name)",
      "if (job.left > 0) {\n  job.left = job.left - 1\n  line.push(job)\n} else {\n  console.log(job.name)\n}",
      "while (job.left > 0) job.left = job.left - 1\nconsole.log(job.name)",
    ],
  },
  [`${p}/by-name step 2`]: {
    right: [
      "for (const { name, price } of orders) totals.set(name, (totals.get(name) || 0) + price)",
      "for (const o of orders) {\n  if (totals.has(o.name)) {\n    totals.set(o.name, totals.get(o.name) + o.price)\n  } else {\n    totals.set(o.name, o.price)\n  }\n}",
    ],
    wrong: [
      "for (const order of orders) totals.set(order.name, order.price)",
      "for (const order of orders) totals.set(order.name, totals.get(order.name) + order.price)",
      "for (const order of orders) {\n  if (!totals.has(order.name)) totals.set(order.name, order.price)\n}",
    ],
  },
  [`${p}/by-name step 3`]: {
    right: [
      "for (const d of dishes) {\n  const list = tables.get(d.table) || []\n  list.push(d.dish)\n  tables.set(d.table, list)\n}",
      "for (const d of dishes) {\n  if (tables.has(d.table)) tables.get(d.table).push(d.dish)\n  else tables.set(d.table, [d.dish])\n}",
    ],
    wrong: [
      "for (const d of dishes) tables.set(d.table, [d.dish])",
      "for (const d of dishes) {\n  tables.set(d.table, [])\n  tables.get(d.table).push(d.dish)\n}",
      "for (const d of dishes) tables.get(d.table).push(d.dish)",
      "for (const d of dishes) {\n  if (!tables.has(d.table)) tables.set(d.table, [])\n  tables.get(d.table).push(d)\n}",
    ],
  },
  [`${p}/by-name step 4`]: {
    right: [
      "const byId = {}\nfor (const u of users) byId[u.id] = u.name\nfor (const o of orders) names.push(byId[o.userId])",
      "const byId = new Map(users.map((u) => [u.id, u]))\nfor (const o of orders) names.push(byId.get(o.userId).name)",
    ],
    wrong: [
      "for (const user of users) names.push(user.name)",
      "const byId = new Map()\nfor (const u of users) byId.set(u.name, u.id)\nfor (const o of orders) names.push(byId.get(o.userId))",
      "const byId = new Map()\nfor (const u of users) byId.set(u.id, u)\nfor (const o of orders) names.push(byId.get(o.userId))",
    ],
    slow: [
      "for (const o of orders) {\n  for (const u of users) {\n    if (u.id === o.userId) names.push(u.name)\n  }\n}",
      "for (const o of orders) names.push(users.find((u) => u.id === o.userId).name)",
    ],
  },
  [`${p}/calls-itself step 3`]: {
    right: [
      "total += count(reply)",
      "const below = count(reply)\ntotal = total + below",
    ],
    wrong: [
      "total = total + 1",
      "count(reply)",
      "total = count(reply)",
      "total = total + reply.replies.length",
      "total = total + count(comment)",
    ],
  },
  [`${p}/calls-itself step 4`]: {
    right: [
      "for (const r of comment.replies) deepest = Math.max(deepest, depth(r))\nreturn 1 + deepest",
      "if (comment.replies.length === 0) return 1\nconst all = comment.replies.map(depth)\nreturn Math.max(...all) + 1",
    ],
    slow: [
      "for (const r of comment.replies) {\n  if (depth(r) > deepest) deepest = depth(r)\n}\nreturn deepest + 1",
    ],
    wrong: [
      "for (const r of comment.replies) deepest = depth(r)\nreturn deepest + 1",
      "for (const r of comment.replies) deepest = deepest + depth(r)\nreturn deepest + 1",
      "for (const r of comment.replies) {\n  if (depth(r) > deepest) deepest = depth(r)\n}\nreturn deepest",
      "return comment.replies.length + 1",
    ],
  },
  [`${p}/merge step 2`]: {
    right: [
      "if (b[j] < a[i]) out.push(b[j++])\nelse out.push(a[i++])",
      "if (a[i] < b[j]) {\n  out.push(a[i])\n  i += 1\n} else {\n  out.push(b[j])\n  j += 1\n}",
    ],
    wrong: [
      "if (a[i] <= b[j]) {\n  out.push(a[i])\n} else {\n  out.push(b[j])\n}\ni = i + 1\nj = j + 1",
      "out.push(a[i])\nout.push(b[j])\ni = i + 1\nj = j + 1",
      "if (a[i] >= b[j]) {\n  out.push(a[i])\n  i = i + 1\n} else {\n  out.push(b[j])\n  j = j + 1\n}",
      "if (i <= j) {\n  out.push(a[i])\n  i = i + 1\n} else {\n  out.push(b[j])\n  j = j + 1\n}",
    ],
  },
  [`${p}/merge step 3`]: {
    right: [
      "for (const x of a.slice(i)) out.push(x)\nfor (const x of b.slice(j)) out.push(x)",
      "out.push(...a.slice(i), ...b.slice(j))",
    ],
    wrong: [
      "while (i < a.length) {\n  out.push(a[i])\n  i = i + 1\n}",
      "out.push(a[i])\nout.push(b[j])",
      "return a.concat(b).sort()",
      "for (const x of a) out.push(x)",
    ],
  },
  [`${p}/merge step 5`]: {
    right: [
      "if (i < old.length && old[i] < now[j]) {\n  i++\n} else {\n  if (old[i] === now[j]) i++\n  else added.push(now[j])\n  j++\n}",
      "while (i < old.length && old[i] < now[j]) i = i + 1\nif (old[i] !== now[j]) added.push(now[j])\nj = j + 1",
    ],
    slow: [
      "if (!old.includes(now[j])) added.push(now[j])\nj = j + 1",
      "if (!new Set(old).has(now[j])) added.push(now[j])\nj = j + 1",
    ],
    wrong: [
      "if (now[j] !== old[i]) added.push(now[j])\ni = i + 1\nj = j + 1",
      "if (now[j] === old[i]) {\n  i = i + 1\n  j = j + 1\n} else {\n  added.push(now[j])\n  j = j + 1\n}",
      "added.push(now[j])\nj = j + 1",
    ],
  },
  [`${p}/sort-cost step 2`]: {
    right: [
      "const a = mergeSort(left)\nconst b = mergeSort(right)\nreturn merge(a, b)",
      "return merge(mergeSort(right), mergeSort(left))",
    ],
    wrong: [
      "return list.sort()",
      "return list.sort((a, b) => a - b)",
      "return merge(left, right)",
      "merge(mergeSort(left), mergeSort(right))",
      "return mergeSort(merge(left, right))",
      "return mergeSort(left) + mergeSort(right)",
    ],
  },
  [`${p}/sort-cost step 4`]: {
    right: [
      "products.sort(function (a, b) {\n  return a.price - b.price\n})",
      "products.sort((a, b) => (a.price > b.price ? 1 : -1))",
    ],
    wrong: [
      "products.sort()",
      "products.sort((a, b) => a - b)",
      "products.sort((a, b) => b.price - a.price)",
      "products.sort((a, b) => a.price < b.price)",
      "const sorted = [...products].sort((a, b) => a.price - b.price)",
    ],
  },
  [`${p}/trees step 2`]: {
    right: [
      'const rest = find(child, name)\nif (rest) return folder.name + "/" + rest',
      "if (find(child, name) !== undefined) return `${folder.name}/${find(child, name)}`",
    ],
    wrong: [
      "return `${folder.name}/${find(child, name)}`",
      "const rest = find(child, name)\nif (rest !== undefined) return rest",
      "if (child.name === name) return `${folder.name}/${name}`",
      "find(child, name)",
    ],
  },
  [`${p}/trees step 3`]: {
    right: [
      "for (const f of folder.folders) todo.push(f)\ntotal += folder.size",
      "total += folder.size\ntodo.push(...folder.folders)",
    ],
    wrong: [
      "total = total + folder.size",
      "total = total + folder.size\ntodo.push(folder.folders)",
      "for (const child of folder.folders) {\n  total = total + child.size\n  todo.push(child)\n}",
    ],
  },
  [`${p}/graphs step 3`]: {
    right: [
      "for (const { a, b } of pairs) {\n  friends.get(a).push(b)\n  friends.get(b).push(a)\n}",
      "for (const p of pairs) {\n  const one = friends.get(p.a)\n  const two = friends.get(p.b)\n  one.push(p.b)\n  two.push(p.a)\n}",
    ],
    wrong: [
      "for (const pair of pairs) friends.get(pair.a).push(pair.b)",
      "for (const pair of pairs) {\n  friends.set(pair.a, [pair.b])\n  friends.set(pair.b, [pair.a])\n}",
      "for (const pair of pairs) {\n  friends.get(pair.a).push(pair)\n  friends.get(pair.b).push(pair)\n}",
    ],
  },
  [`${p}/graphs step 4`]: {
    right: [
      "if (heard.has(friend)) continue\nheard.add(friend)\ntodo.push(friend)",
      "const before = heard.size\nheard.add(friend)\nif (heard.size > before) todo.push(friend)",
    ],
    wrong: [
      "heard.add(friend)\ntodo.push(friend)",
      "if (!heard.has(friend)) heard.add(friend)",
      "if (!heard.has(friend)) todo.push(friend)",
      "heard.add(friend)",
    ],
  },
  [`${p}/ring-by-ring step 2`]: {
    right: [
      "if (steps.get(friend) === undefined) {\n  line.push(friend)\n  steps.set(friend, 1 + steps.get(name))\n}",
      "if (steps.has(friend)) continue\nsteps.set(friend, steps.get(name) + 1)\nline.push(friend)",
    ],
    wrong: [
      "if (!steps.has(friend)) {\n  steps.set(friend, turn)\n  line.push(friend)\n}",
      "if (!steps.has(friend)) {\n  steps.set(friend, steps.get(name))\n  line.push(friend)\n}",
      "if (!steps.has(friend)) steps.set(friend, steps.get(name) + 1)",
      "steps.set(friend, steps.get(name) + 1)\nline.push(friend)",
      "if (!steps.has(friend)) {\n  steps.set(friend, steps.get(name) + 1)\n  line.splice(turn, 0, friend)\n}",
    ],
  },
  [`${p}/ring-by-ring step 4`]: {
    right: [
      "while (here) {\n  way.push(here)\n  here = cameFrom.get(here)\n}",
      "for (; here !== null; here = cameFrom.get(here)) way.push(here)",
    ],
    wrong: [
      "while (here !== null) {\n  here = cameFrom.get(here)\n  way.push(here)\n}",
      "way.push(here)\nhere = cameFrom.get(here)",
      "while (here !== null) {\n  way.push(here)\n}",
    ],
  },
  [`${p}/checkpoint-intermediate step 2`]: {
    right: [
      "const add = (from, to) => {\n  if (!next.has(from)) next.set(from, [])\n  next.get(from).push(to)\n}\nfor (const door of doors) {\n  add(door.a, door.b)\n  add(door.b, door.a)\n}",
      "for (const { a, b } of doors) {\n  next.set(a, [...(next.get(a) || []), b])\n  next.set(b, [...(next.get(b) || []), a])\n}",
    ],
    wrong: [
      "for (const door of doors) {\n  next.set(door.a, [door.b])\n  next.set(door.b, [door.a])\n}",
      "for (const door of doors) {\n  if (!next.has(door.a)) next.set(door.a, [])\n  next.get(door.a).push(door.b)\n}",
      "for (const door of doors) {\n  next.get(door.a).push(door.b)\n  next.get(door.b).push(door.a)\n}",
    ],
  },
  [`${p}/checkpoint-intermediate step 3`]: {
    right: [
      "for (const other of next.get(room)) {\n  if (cameFrom.has(other)) continue\n  line.push(other)\n  cameFrom.set(other, room)\n}",
      "next.get(room).forEach((other) => {\n  if (!cameFrom.has(other)) {\n    cameFrom.set(other, room)\n    line.push(other)\n  }\n})",
    ],
    wrong: [
      "for (const other of next.get(room)) {\n  cameFrom.set(other, room)\n  line.push(other)\n}",
      "for (const other of next.get(room)) {\n  if (!cameFrom.get(other)) {\n    cameFrom.set(other, room)\n    line.push(other)\n  }\n}",
      "for (const other of next.get(room)) {\n  if (!cameFrom.has(other)) {\n    cameFrom.set(room, other)\n    line.push(other)\n  }\n}",
      "for (const other of next.get(room)) {\n  if (!cameFrom.has(other)) cameFrom.set(other, room)\n}",
    ],
  },
  [`${p}/checkpoint-intermediate step 6`]: {
    right: [
      "wings.sort((a, b) => (countAll(a) < countAll(b) ? 1 : -1))",
      "wings.sort((a, b) => countAll(a) - countAll(b)).reverse()",
    ],
    wrong: [
      "wings.sort((a, b) => countAll(a) - countAll(b))",
      "wings.sort((a, b) => b.objects - a.objects)",
      "wings.sort(countAll)",
      "wings.sort()",
    ],
  },
  [`${p}/checkpoint-intermediate step 4`]: {
    right: [
      'if (!cameFrom.has(goal)) return "no way"\nconst way = []\nfor (let r = goal; r !== null; r = cameFrom.get(r)) way.unshift(r)\nreturn way',
      'const way = [goal]\nif (cameFrom.get(goal) === undefined) return "no way"\nwhile (cameFrom.get(way[0]) !== null) way.unshift(cameFrom.get(way[0]))\nreturn way',
    ],
    wrong: [
      'if (!cameFrom.has(goal)) return "no way"\nreturn [...cameFrom.keys()]',
      'if (!cameFrom.has(goal)) return "no way"\nconst way = [goal]\nlet here = goal\nwhile (here !== null) {\n  here = cameFrom.get(here)\n  way.push(here)\n}\nreturn way.reverse()',
      'if (!cameFrom.has(goal)) return "no way"\nconst way = [goal]\nlet here = goal\nwhile (here !== "hall") {\n  here = cameFrom.get(here)\n  way.push(here)\n}\nreturn way.reverse()',
      'if (!cameFrom.has(goal)) return "no way"\nconst way = []\nlet here = goal\nwhile (here !== null) {\n  way.push(here)\n  here = cameFrom.get(here)\n}\nreturn way',
      "const way = []\nlet here = goal\nwhile (here) {\n  way.push(here)\n  here = cameFrom.get(here)\n}\nreturn way.reverse()",
      'if (!cameFrom.has(goal)) return "no way"\nconst way = []\nlet here = goal\nwhile (cameFrom.get(here) !== null) {\n  way.push(here)\n  here = cameFrom.get(here)\n}\nreturn way.reverse()',
    ],
  },
  [`${p}/checkpoint-intermediate step 5`]: {
    right: [
      "let total = 0\nconst todo = [place]\nwhile (todo.length > 0) {\n  const now = todo.pop()\n  total += now.objects\n  for (const part of now.inside) todo.push(part)\n}\nreturn total",
      "return place.inside.reduce((sum, part) => sum + countAll(part), place.objects)",
    ],
    wrong: [
      "let total = place.objects\nfor (const part of place.inside) {\n  total = total + part.objects\n}\nreturn total",
      "let total = 0\nfor (const part of place.inside) {\n  total = total + countAll(part)\n}\nreturn total",
      "return place.objects + countAll(place.inside)",
    ],
  },
}
