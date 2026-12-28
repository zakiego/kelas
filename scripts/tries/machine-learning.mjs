// Other answers to the machine learning steps, in both languages. See python.mjs.
const at = (step) => `machine-learning/${step}`

const python = {
  "rules-or-examples step 2": {
    right: [
      "    return 450 / 3 * rooms",
      "    return 150 * rooms",
      "    price = 0\n    for r in range(rooms):\n        price += 150\n    return price",
    ],
    wrong: [
      "    return rooms + 150",
      "    return 750",
      "    print(rooms * 150)",
      "    return rooms * 100",
    ],
  },
  "features-and-labels step 3": {
    right: [
      "for rooms, price in houses:\n    print(price)",
      "for h in houses:\n    print(h[-1])",
      "for i in range(len(houses)):\n    print(houses[i][1])",
    ],
    wrong: [
      "for house in houses:\n    print(house[0])",
      "for house in houses:\n    print(house)",
      "print(380)\nprint(790)",
      "print(houses[0][1])\nprint(houses[1][1])",
      "for house in houses:\nprint(house[1])",
    ],
  },
  "features-and-labels step 4": {
    right: [
      'if garden == "yes":\n    print([rooms, 1, price])\nelse:\n    print([rooms, 0, price])',
      'g = 1 if garden == "yes" else 0\nprint([rooms, g, price])',
      'print([rooms, int(garden == "yes"), price])',
    ],
    wrong: [
      "print([rooms, garden, price])",
      "print([3, 1, 650])",
      'has_garden = 1\nif garden == "yes":\n    has_garden = 0\nprint([rooms, has_garden, price])',
      'print([rooms, garden == "yes", price])',
      'if garden == "yes":\n    print([rooms, 1, price])',
      "if garden == yes:\n    print([rooms, 1, price])",
    ],
  },
  "draw-a-line step 2": {
    right: [
      "    return per_room * rooms",
      "    price = rooms * per_room\n    return price",
    ],
    wrong: [
      "    return rooms * 150",
      "    return rooms + per_room",
      "    return per_room",
      "    print(rooms * per_room)",
    ],
  },
  "draw-a-line step 3": {
    right: ["per_room = 198", "per_room = 205", "per_room = 200.5"],
    wrong: [
      "per_room = 150",
      "per_room = 206",
      "per_room = 190",
      'per_room = "200"',
      "perRoom = 200",
    ],
  },
  "how-wrong step 2": {
    right: [
      "guess = house[0] * per_room\nmiss = guess - house[1]\nprint(miss ** 2)",
      "miss = house[1] - per_room * house[0]\nprint(miss * miss)",
      "print((house[0] * per_room - house[1]) ** 2)",
    ],
    wrong: [
      "miss = house[0] * per_room - house[1]\nprint(miss ^ 2)",
      "miss = house[0] * per_room - house[1]\nprint(miss)",
      "miss = house[0] * per_room - house[1]\nprint(miss * 2)",
      "miss = house[1] * per_room - house[0]\nprint(miss * miss)",
      "print(400)",
    ],
  },
  "how-wrong step 3": {
    right: [
      "        miss = house[1] - house[0] * per_room\n        total += miss ** 2",
      "        guess = per_room * house[0]\n        total = total + (guess - house[1]) * (guess - house[1])",
      "        rooms, price = house\n        total += (rooms * per_room - price) ** 2",
    ],
    wrong: [
      "        miss = house[0] * per_room - house[1]\n        total = total + miss",
      "        miss = house[0] * per_room - house[1]\n        total = miss * miss",
      "        miss = house[0] * 200 - house[1]\n        total = total + miss * miss",
      "        miss = house[0] * per_room - house[1]\n        total = total + abs(miss)",
      "    miss = house[0] * per_room - house[1]\n    total = total + miss * miss",
    ],
  },
  "how-wrong step 4": {
    right: [
      "if loss(budi) <= loss(ana):\n    print(budi)\nelse:\n    print(ana)",
      "best = ana\nif loss(budi) < loss(ana):\n    best = budi\nprint(best)",
      "print(min([ana, budi], key=loss))",
    ],
    wrong: [
      "if ana < budi:\n    print(budi)\nelse:\n    print(ana)",
      "if loss(ana) < loss(budi):\n    print(loss(ana))\nelse:\n    print(loss(budi))",
      "if loss(ana) > loss(budi):\n    print(ana)\nelse:\n    print(budi)",
      "print(budi)",
    ],
  },
  "which-way-is-down step 2": {
    right: [
      'if loss(per_room) > loss(per_room + 1):\n    print("turn up")\nelse:\n    print("turn down")',
      'here = loss(per_room)\nnext_to_it = loss(per_room + 1)\nif next_to_it - here < 0:\n    print("turn up")\nelse:\n    print("turn down")',
      'print("turn up" if loss(per_room + 1) < loss(per_room) else "turn down")',
    ],
    wrong: [
      'if loss(per_room + 1) > loss(per_room):\n    print("turn up")\nelse:\n    print("turn down")',
      'if per_room + 1 < per_room:\n    print("turn up")\nelse:\n    print("turn down")',
      'print("turn up")',
      'if per_room < 199:\n    print("turn up")\nelse:\n    print("turn down")',
    ],
  },
  "which-way-is-down step 4": {
    right: [
      "    return (loss(per_room - 1) - loss(per_room + 1)) / -2",
      "    return (loss(per_room + 1) - loss(per_room - 1)) / 2",
      "    up = loss(per_room + 1)\n    down = loss(per_room - 1)\n    return 0.5 * (up - down)",
      "    return (loss(per_room + 2) - loss(per_room - 2)) / 4",
      "    return (loss(per_room + 0.001) - loss(per_room - 0.001)) / 0.002",
    ],
    wrong: [
      "    return loss(per_room + 1) - loss(per_room - 1)",
      "    return loss(per_room + 1) - loss(per_room - 1) / 2",
      "    return (loss(per_room - 1) - loss(per_room + 1)) / 2",
      "    return -150.0",
      "    return loss(per_room + 1) - loss(per_room)",
    ],
  },
  "which-way-is-down step 5": {
    right: [
      "per_room -= slope(per_room) * 0.01",
      "step = slope(per_room) / 100\nper_room = per_room - step",
      "per_room = per_room - 0.01 * slope(per_room)",
    ],
    wrong: [
      "per_room = per_room + slope(per_room) * 0.01",
      "per_room = per_room - slope(per_room)",
      "per_room = per_room + 15.0",
      "slope(per_room) * 0.01",
      "per_room = slope(per_room) * 0.01",
    ],
  },
  "step-size step 2": {
    right: [
      "    per_room -= rate * slope(per_room)",
      "    s = slope(per_room)\n    per_room = per_room - s * rate",
      "    down = -slope(per_room)\n    per_room = per_room + rate * down",
    ],
    wrong: [
      "    per_room = per_room + rate * slope(per_room)",
      "    per_room = per_room - slope(per_room)",
      "    per_room = per_room - 0.04 * slope(per_room)",
      "    per_room = per_room - rate * slope(100)",
      "    per_room = per_room - rate",
    ],
  },
  "step-size step 3": {
    right: ["rate = 0.01", "rate = 0.025", "rate = 1 / 50"],
    wrong: [
      "rate = 0,02",
      "rate = 0.04",
      "rate = 0.001",
      "rate = 0.1",
      "rate = 5",
      "rate = -0.02",
    ],
  },
  "same-scale step 2": {
    right: [
      "biggest = max(sizes)",
      "for s in sizes:\n    if biggest < s:\n        biggest = s",
      "for size in sizes:\n    biggest = max(biggest, size)",
      "biggest = sorted(sizes)[-1]",
    ],
    wrong: [
      "for size in sizes:\n    biggest = size",
      "biggest = sizes[1]",
      "for size in sizes:\n    if size < biggest:\n        biggest = size",
      "biggest = 200",
      "biggest = sizes[-1]",
    ],
  },
  "same-scale step 3": {
    right: [
      "for size, price in houses:\n    rows.append([size / biggest, price])",
      "rows = [[h[0] / biggest, h[1]] for h in houses]",
      "for house in houses:\n    small = house[0] / biggest\n    rows.append([small, house[1]])",
    ],
    wrong: [
      "for house in houses:\n    rows.append(house[0] / biggest)",
      "for house in houses:\n    rows.append([house[0] / biggest, house[1] / biggest])",
      "for house in houses:\n    rows.append([house[0] / 200, house[1]])",
      "for house in houses:\n    rows.append(house)",
      "for house in houses:\n    rows = [house[0] / biggest, house[1]]",
    ],
  },
  "same-scale step 4": {
    right: [
      "    return round(size / biggest * per_size)",
      "    return size / biggest * per_size",
      "    small = size / biggest\n    return small * per_size",
      "    return per_size * (size / biggest)",
    ],
    wrong: [
      "    return size * per_size",
      "    return (size / 200) * per_size",
      "    return size / biggest",
      "    return size / (biggest * per_size)",
    ],
  },
  "two-knobs step 2": {
    right: [
      "    return size / 200 * per_size + start",
      "    small = size / 200\n    price = start + small * per_size\n    return price",
      "    return start + per_size * (size / 200)",
    ],
    wrong: [
      "    return start + size * per_size",
      "    return (size / 200) * per_size",
      "    return (start + size / 200) * per_size",
      "    return 100 + (size / 200) * 800",
    ],
  },
  "two-knobs step 3": {
    right: [
      "print((loss(start + 1, per_size) - loss(start - 1, per_size)) / 2)",
      "up = loss(start + 1, per_size)\ndown = loss(start - 1, per_size)\nslope = (up - down) / 2\nprint(slope)",
      "print((loss(start + 1, per_size) - loss(start - 1, per_size)) * 0.5)",
    ],
    wrong: [
      "print((loss(start, per_size + 1) - loss(start, per_size - 1)) / 2)",
      "print((loss(start + 1, per_size + 1) - loss(start - 1, per_size - 1)) / 2)",
      "print(loss(start + 1, per_size) - loss(start - 1, per_size))",
      "print((loss(start - 1, per_size) - loss(start + 1, per_size)) / 2)",
      "print(-200.0)",
    ],
  },
  "two-knobs step 4": {
    right: [
      "    start -= rate * a\n    per_size -= rate * b",
      "    per_size = per_size - rate * b\n    start = start - rate * a",
      "    start, per_size = start - rate * a, per_size - rate * b",
    ],
    wrong: [
      "    start = start - rate * b\n    per_size = per_size - rate * a",
      "    start = start + rate * a\n    per_size = per_size + rate * b",
      "    start = start - rate * a",
      "    start = 100\n    per_size = 800",
      "    start = start - a\n    per_size = per_size - b",
    ],
  },
  "keep-some-back step 2": {
    right: [
      "train = houses[:6]\ntest = houses[6:]",
      "for i in range(len(houses)):\n    if i < 6:\n        train.append(houses[i])\n    else:\n        test.append(houses[i])",
      "for house in houses:\n    if len(train) == 6:\n        test.append(house)\n    else:\n        train.append(house)",
    ],
    wrong: [
      "for house in houses:\n    if len(train) <= 6:\n        train.append(house)\n    else:\n        test.append(house)",
      "for house in houses:\n    train.append(house)\n    test.append(house)",
      "test = houses[-2:]\ntrain = houses[:6]",
      "for house in houses:\n    if len(test) < 6:\n        train.append(house)\n    else:\n        test.append(house)",
    ],
  },
  "keep-some-back step 3": {
    right: [
      "    total = 0\n    for size, price in rows:\n        total += price\n    return total / len(rows)",
      "    return sum(r[1] for r in rows) / len(rows)",
      "    prices = [row[1] for row in rows]\n    return sum(prices) / len(prices)",
    ],
    wrong: [
      "    total = 0\n    for row in rows:\n        total = total + row[0]\n    return total / len(rows)",
      "    total = 0\n    for row in rows:\n        total = total + row[1]\n    return total / 6",
      "    total = 0\n    for row in rows:\n        total = total + row[1]\n        return total / len(rows)",
      "    total = 0\n    for row in rows:\n        total = total + row[1]\n    return total",
      "    return 600.0",
    ],
  },
  "keep-some-back step 4": {
    right: [
      "    model_sum += (guess(house[0]) - house[1]) ** 2\n    lazy_sum += (average - house[1]) ** 2",
      "    size, price = house\n    a = price - guess(size)\n    b = price - average\n    model_sum = model_sum + a * a\n    lazy_sum = lazy_sum + b * b",
      "    lazy = average - house[1]\n    lazy_sum += lazy * lazy\n    miss = house[1] - guess(house[0])\n    model_sum += miss * miss",
    ],
    wrong: [
      "    miss = guess(house[0]) - house[1]\n    model_sum = model_sum + miss * miss",
      "    miss = guess(house[0]) - house[1]\n    lazy_sum = lazy_sum + miss * miss\n    other = average - house[1]\n    model_sum = model_sum + other * other",
      "    model_sum = model_sum + guess(house[0]) - house[1]\n    lazy_sum = lazy_sum + average - house[1]",
      "    miss = guess(house[1]) - house[0]\n    model_sum = model_sum + miss * miss\n    other = average - house[1]\n    lazy_sum = lazy_sum + other * other",
    ],
  },
  "checkpoint-basic step 2": {
    right: [
      "for size, price in houses:\n    if len(train) < 6:\n        train.append([size / 200, price])\n    else:\n        test.append([size, price])",
      "train = [[h[0] / 200, h[1]] for h in houses[:6]]\ntest = houses[6:]",
      "for i in range(len(houses)):\n    house = houses[i]\n    if i < 6:\n        train.append([house[0] / 200, house[1]])\n    else:\n        test.append(house)",
    ],
    wrong: [
      "for house in houses:\n    if len(train) < 6:\n        train.append(house)\n    else:\n        test.append(house)",
      "for house in houses:\n    small = [house[0] / 200, house[1]]\n    if len(train) < 6:\n        train.append(small)\n    else:\n        test.append(small)",
      "for house in houses:\n    if len(train) < 6:\n        train.append([house[0] / 200, house[1] / 200])\n    else:\n        test.append(house)",
      "for house in houses:\n    if len(train) <= 6:\n        train.append([house[0] / 200, house[1]])\n    else:\n        test.append(house)",
    ],
  },
  "checkpoint-basic step 3": {
    right: [
      "    total = 0\n    for size, price in train:\n        total += (start + size * per_size - price) ** 2\n    return total / len(train)",
      "    misses = [(start + r[0] * per_size - r[1]) ** 2 for r in train]\n    return sum(misses) / len(misses)",
      "    total = 0\n    for row in train:\n        guess = start + row[0] * per_size\n        miss = row[1] - guess\n        total = total + miss * miss\n    return total / len(train)",
    ],
    wrong: [
      "    total = 0\n    for row in train:\n        miss = start + row[0] * per_size - row[1]\n        total = total + miss * miss\n    return total",
      "    total = 0\n    for row in train:\n        miss = row[0] * per_size - row[1]\n        total = total + miss * miss\n    return total / len(train)",
      "    total = 0\n    for row in train:\n        miss = start + row[0] * per_size - row[1]\n        total = total + miss\n    return total / len(train)",
      "    total = 0\n    for row in train:\n        miss = start + row[0] * per_size - row[1]\n        total = total + miss * miss\n        return total / len(train)",
    ],
  },
  "checkpoint-basic step 4": {
    right: [
      "    a = (loss(start + 1, per_size) - loss(start - 1, per_size)) / 2\n    start -= 0.4 * a\n    per_size -= 0.4 * b",
      "    rate = 0.6\n    a = (loss(start + 1, per_size) - loss(start - 1, per_size)) / 2\n    per_size = per_size - rate * b\n    start = start - rate * a",
      "    up = loss(start + 1, per_size)\n    down = loss(start - 1, per_size)\n    start = start - 0.3 * (up - down) / 2\n    per_size = per_size - 0.3 * b",
    ],
    wrong: [
      "    start = 100\n    per_size = 800",
      "    start = start - 0.5 * b\n    per_size = per_size - 0.5 * b",
      "    a = (loss(start + 1, per_size) - loss(start - 1, per_size)) / 2\n    start = start - 0.001 * a\n    per_size = per_size - 0.001 * b",
      "    a = (loss(start + 1, per_size) - loss(start - 1, per_size)) / 2\n    start = start - 2 * a\n    per_size = per_size - 2 * b",
      "    a = (loss(start + 1, per_size) - loss(start - 1, per_size)) / 2\n    start = start + 0.5 * a\n    per_size = per_size + 0.5 * b",
      "    per_size = per_size - 0.5 * b",
    ],
  },
  "checkpoint-basic step 5": {
    right: [
      "for size, price in test:\n    guess = start + size / 200 * per_size\n    model_sum += (guess - price) ** 2\n    average_sum += (average - price) ** 2\nif average_sum > model_sum:\n    print('model')\nelse:\n    print('average')",
      'for row in test:\n    a = row[1] - (start + (row[0] / 200) * per_size)\n    b = row[1] - average\n    model_sum = model_sum + a * a\n    average_sum = average_sum + b * b\nbest = "average"\nif model_sum / len(test) < average_sum / len(test):\n    best = "model"\nprint(best)',
    ],
    wrong: [
      'for row in test:\n    guess = start + (row[0] / 200) * per_size\n    miss = guess - row[1]\n    model_sum = miss * miss\n    other = average - row[1]\n    average_sum = other * other\nif model_sum < average_sum:\n    print("model")\nelse:\n    print("average")',
      'print("model")',
      'for row in test:\n    guess = start + row[0] * per_size\n    miss = guess - row[1]\n    model_sum = model_sum + miss * miss\n    other = average - row[1]\n    average_sum = average_sum + other * other\nif model_sum < average_sum:\n    print("model")\nelse:\n    print("average")',
      'for row in test:\n    guess = start + (row[0] / 200) * per_size\n    model_sum = model_sum + abs(guess - row[1])\n    average_sum = average_sum + abs(average - row[1])\nif model_sum < average_sum:\n    print("model")\nelse:\n    print("average")',
      'for row in test:\n    guess = start + (row[0] / 200) * per_size\n    miss = guess - row[1]\n    model_sum = model_sum + miss * miss\n    other = average - row[1]\n    average_sum = average_sum + other * other\nif model_sum > average_sum:\n    print("model")\nelse:\n    print("average")',
    ],
  },
}

const loop = (list, body, name = "house") =>
  `for (const ${name} of ${list}) {\n${body}\n}`
const slopes =
  "const a = (loss(start + 1, perSize) - loss(start - 1, perSize)) / 2"

const javascript = {
  "rules-or-examples step 2": {
    right: [
      "  return 150 * rooms",
      "  const price = rooms * 150\n  return price",
    ],
    wrong: [
      "  return rooms + 150",
      "  return 750",
      "  console.log(rooms * 150)",
    ],
  },
  "features-and-labels step 3": {
    right: [
      "for (const [rooms, price] of houses) console.log(price)",
      "houses.forEach((h) => console.log(h[1]))",
      "for (let i = 0; i < houses.length; i++) {\n  console.log(houses[i][1])\n}",
    ],
    wrong: [
      loop("houses", "  console.log(house[0])"),
      loop("houses", "  console.log(house)"),
      "console.log(380)\nconsole.log(790)",
    ],
  },
  "features-and-labels step 4": {
    right: [
      'if (garden === "yes") {\n  console.log([rooms, 1, price])\n} else {\n  console.log([rooms, 0, price])\n}',
      'console.log([rooms, garden === "yes" ? 1 : 0, price])',
    ],
    wrong: [
      "console.log([rooms, garden, price])",
      "console.log([3, 1, 650])",
      'console.log([rooms, garden === "yes", price])',
    ],
  },
  "draw-a-line step 2": {
    right: [
      "  return perRoom * rooms",
      "  const price = rooms * perRoom\n  return price",
    ],
    wrong: [
      "  return rooms * 150",
      "  return rooms + perRoom",
      "  return perRoom",
    ],
  },
  "draw-a-line step 3": {
    right: ["const perRoom = 198", "let perRoom = 205"],
    wrong: [
      "const perRoom = 150",
      "const perRoom = 206",
      "const perRoom = 190",
    ],
  },
  "how-wrong step 2": {
    right: [
      "const miss = house[1] - perRoom * house[0]\nconsole.log(miss ** 2)",
      "console.log((house[0] * perRoom - house[1]) ** 2)",
    ],
    wrong: [
      "const miss = house[0] * perRoom - house[1]\nconsole.log(miss)",
      "const miss = house[0] * perRoom - house[1]\nconsole.log(miss * 2)",
      "console.log(400)",
    ],
  },
  "how-wrong step 3": {
    right: [
      "    const miss = house[1] - house[0] * perRoom\n    sum += miss ** 2",
      "    const guess = perRoom * house[0]\n    sum = sum + (guess - house[1]) * (guess - house[1])",
    ],
    wrong: [
      "    const miss = house[0] * perRoom - house[1]\n    sum = sum + miss",
      "    const miss = house[0] * perRoom - house[1]\n    sum = miss * miss",
      "    const miss = house[0] * 200 - house[1]\n    sum = sum + miss * miss",
    ],
  },
  "how-wrong step 4": {
    right: [
      "if (loss(budi) <= loss(ana)) {\n  console.log(budi)\n} else {\n  console.log(ana)\n}",
      "console.log(loss(ana) < loss(budi) ? ana : budi)",
    ],
    wrong: [
      "if (ana < budi) {\n  console.log(budi)\n} else {\n  console.log(ana)\n}",
      "console.log(Math.min(loss(ana), loss(budi)))",
      "console.log(budi)",
    ],
  },
  "which-way-is-down step 2": {
    right: [
      'if (loss(perRoom) > loss(perRoom + 1)) {\n  console.log("turn up")\n} else {\n  console.log("turn down")\n}',
      'console.log(loss(perRoom + 1) < loss(perRoom) ? "turn up" : "turn down")',
    ],
    wrong: [
      'if (loss(perRoom + 1) > loss(perRoom)) {\n  console.log("turn up")\n} else {\n  console.log("turn down")\n}',
      'console.log("turn up")',
    ],
  },
  "which-way-is-down step 4": {
    right: [
      "  return (loss(perRoom + 1) - loss(perRoom - 1)) / 2",
      "  return 0.5 * (loss(perRoom + 1) - loss(perRoom - 1))",
      "  return (loss(perRoom + 0.001) - loss(perRoom - 0.001)) / 0.002",
    ],
    wrong: [
      "  return loss(perRoom + 1) - loss(perRoom - 1)",
      "  return loss(perRoom + 1) - loss(perRoom - 1) / 2",
      "  return (loss(perRoom - 1) - loss(perRoom + 1)) / 2",
    ],
  },
  "which-way-is-down step 5": {
    right: [
      "perRoom -= slope(perRoom) * 0.01",
      "perRoom = perRoom - slope(perRoom) / 100",
    ],
    wrong: [
      "perRoom = perRoom + slope(perRoom) * 0.01",
      "perRoom = perRoom - slope(perRoom)",
      "perRoom = perRoom + 15",
    ],
  },
  "step-size step 2": {
    right: [
      "  perRoom -= rate * slope(perRoom)",
      "  const s = slope(perRoom)\n  perRoom = perRoom - s * rate",
    ],
    wrong: [
      "  perRoom = perRoom + rate * slope(perRoom)",
      "  perRoom = perRoom - 0.04 * slope(perRoom)",
      "  perRoom = perRoom - rate",
    ],
  },
  "step-size step 3": {
    right: ["const rate = 0.01", "let rate = 0.025"],
    wrong: ["const rate = 0.04", "const rate = 0.001", "const rate = 5"],
  },
  "same-scale step 2": {
    right: [
      "biggest = Math.max(...sizes)",
      loop("sizes", "  biggest = Math.max(biggest, size)", "size"),
    ],
    wrong: [
      loop("sizes", "  biggest = size", "size"),
      "biggest = sizes[1]",
      "biggest = 200",
    ],
  },
  "same-scale step 3": {
    right: [
      "for (const [size, price] of houses) rows.push([size / biggest, price])",
      loop(
        "houses",
        "  const small = house[0] / biggest\n  rows.push([small, house[1]])"
      ),
    ],
    wrong: [
      loop("houses", "  rows.push([house[0] / 200, house[1]])"),
      loop("houses", "  rows.push([house[0] / biggest, house[1] / biggest])"),
      loop("houses", "  rows.push(house)"),
    ],
  },
  "same-scale step 4": {
    right: [
      "  return size / biggest * perSize",
      "  const small = size / biggest\n  return small * perSize",
    ],
    wrong: [
      "  return size * perSize",
      "  return (size / 200) * perSize",
      "  return size / biggest",
    ],
  },
  "two-knobs step 2": {
    right: [
      "  return size / 200 * perSize + start",
      "  const small = size / 200\n  return start + small * perSize",
    ],
    wrong: [
      "  return start + size * perSize",
      "  return (size / 200) * perSize",
      "  return 100 + (size / 200) * 800",
    ],
  },
  "two-knobs step 3": {
    right: [
      "console.log((loss(start + 1, perSize) - loss(start - 1, perSize)) / 2)",
      `${slopes}\nconsole.log(a)`,
    ],
    wrong: [
      "console.log((loss(start, perSize + 1) - loss(start, perSize - 1)) / 2)",
      "console.log(loss(start + 1, perSize) - loss(start - 1, perSize))",
      "console.log(-200)",
    ],
  },
  "two-knobs step 4": {
    right: [
      "  start -= rate * a\n  perSize -= rate * b",
      "  perSize = perSize - rate * b\n  start = start - rate * a",
    ],
    wrong: [
      "  start = start - rate * b\n  perSize = perSize - rate * a",
      "  start = start - rate * a",
      "  start = 100\n  perSize = 800",
    ],
  },
  "keep-some-back step 2": {
    right: [
      "houses.forEach((h, i) => (i < 6 ? train : test).push(h))",
      loop(
        "houses",
        "  if (train.length === 6) {\n    test.push(house)\n  } else {\n    train.push(house)\n  }"
      ),
    ],
    wrong: [
      loop(
        "houses",
        "  if (train.length <= 6) {\n    train.push(house)\n  } else {\n    test.push(house)\n  }"
      ),
      loop("houses", "  train.push(house)\n  test.push(house)"),
    ],
  },
  "keep-some-back step 3": {
    right: [
      "  let total = 0\n  for (const [, price] of rows) total += price\n  return total / rows.length",
      "  return rows.reduce((n, r) => n + r[1], 0) / rows.length",
    ],
    wrong: [
      "  let sum = 0\n  for (const row of rows) sum = sum + row[1]\n  return sum / 6",
      "  let sum = 0\n  for (const row of rows) sum = sum + row[1]\n  return sum",
      "  return 600",
    ],
  },
  "keep-some-back step 4": {
    right: [
      "  modelSum += (guess(house[0]) - house[1]) ** 2\n  lazySum += (average - house[1]) ** 2",
      "  const a = house[1] - guess(house[0])\n  const b = house[1] - average\n  modelSum = modelSum + a * a\n  lazySum = lazySum + b * b",
    ],
    wrong: [
      "  const miss = guess(house[0]) - house[1]\n  modelSum = modelSum + miss * miss",
      "  modelSum = modelSum + guess(house[0]) - house[1]\n  lazySum = lazySum + average - house[1]",
    ],
  },
  "checkpoint-basic step 2": {
    right: [
      loop(
        "houses",
        "  if (train.length < 6) train.push([house[0] / 200, house[1]])\n  else test.push(house)"
      ),
      "houses.forEach(([size, price], i) => {\n  if (i < 6) train.push([size / 200, price])\n  else test.push([size, price])\n})",
    ],
    wrong: [
      loop(
        "houses",
        "  if (train.length < 6) train.push(house)\n  else test.push(house)"
      ),
      loop(
        "houses",
        "  const small = [house[0] / 200, house[1]]\n  if (train.length < 6) train.push(small)\n  else test.push(small)"
      ),
    ],
  },
  "checkpoint-basic step 3": {
    right: [
      "  let total = 0\n  for (const [size, price] of train) total += (start + size * perSize - price) ** 2\n  return total / train.length",
      "  return train.reduce((n, r) => n + (r[1] - start - r[0] * perSize) ** 2, 0) / train.length",
    ],
    wrong: [
      "  let sum = 0\n  for (const row of train) {\n    const miss = start + row[0] * perSize - row[1]\n    sum = sum + miss * miss\n  }\n  return sum",
      "  let sum = 0\n  for (const row of train) {\n    const miss = row[0] * perSize - row[1]\n    sum = sum + miss * miss\n  }\n  return sum / train.length",
    ],
  },
  "checkpoint-basic step 4": {
    right: [
      `  ${slopes}\n  start -= 0.4 * a\n  perSize -= 0.4 * b`,
      `  const rate = 0.6\n  ${slopes}\n  perSize = perSize - rate * b\n  start = start - rate * a`,
    ],
    wrong: [
      "  start = 100\n  perSize = 800",
      "  start = start - 0.5 * b\n  perSize = perSize - 0.5 * b",
      `  ${slopes}\n  start = start - 2 * a\n  perSize = perSize - 2 * b`,
      `  ${slopes}\n  start = start - 0.001 * a\n  perSize = perSize - 0.001 * b`,
    ],
  },
  "checkpoint-basic step 5": {
    right: [
      'for (const [size, price] of test) {\n  modelSum += (start + size / 200 * perSize - price) ** 2\n  averageSum += (average - price) ** 2\n}\nconsole.log(modelSum < averageSum ? "model" : "average")',
      'for (const row of test) {\n  const a = row[1] - (start + (row[0] / 200) * perSize)\n  const b = row[1] - average\n  modelSum = modelSum + a * a\n  averageSum = averageSum + b * b\n}\nif (averageSum > modelSum) {\n  console.log("model")\n} else {\n  console.log("average")\n}',
    ],
    wrong: [
      'for (const row of test) {\n  modelSum = (start + (row[0] / 200) * perSize - row[1]) ** 2\n  averageSum = (average - row[1]) ** 2\n}\nconsole.log(modelSum < averageSum ? "model" : "average")',
      'console.log("model")',
      'for (const row of test) {\n  modelSum += Math.abs(start + (row[0] / 200) * perSize - row[1])\n  averageSum += Math.abs(average - row[1])\n}\nconsole.log(modelSum < averageSum ? "model" : "average")',
      'for (const row of test) {\n  modelSum += (start + row[0] * perSize - row[1]) ** 2\n  averageSum += (average - row[1]) ** 2\n}\nconsole.log(modelSum < averageSum ? "model" : "average")',
    ],
  },
}

export default Object.fromEntries([
  ...Object.entries(python).map(([k, v]) => [`${at(k)}, py`, v]),
  ...Object.entries(javascript).map(([k, v]) => [`${at(k)}, js`, v]),
])
