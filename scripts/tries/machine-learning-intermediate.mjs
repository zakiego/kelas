// Other answers to the steps of Machine learning Intermediate. Every right one has to
// pass and every wrong one has to be refused.
const load =
  "live = rows.copy()\nlive[:, 2] = 0\nprint(model(rows)[sick == 1].mean())\n"
const piles = (x, y) => `${x}\n${y}`
const loops = (inside, before = "best = None\n") =>
  `${before}for k in [1, 5, 15]:\n    for cut in [0.1, 0.3, 0.5, 0.7]:\n${inside}`

const answers = {
  "yes-or-no step 2": {
    right: [
      "    score = start + per_link * links\n    return sigmoid(score)",
      "    return 1 / (1 + np.exp(-(start + links * per_link)))",
    ],
    wrong: [
      "    return start + per_link * links",
      "    return sigmoid(links)",
      "    return sigmoid(per_link * links)",
      "    print(sigmoid(start + per_link * links))",
      "    return sigmoid(start) + per_link * links",
    ],
  },
  "yes-or-no step 5": {
    right: [
      "given = spam * chances + (1 - spam) * (1 - chances)\nprint(round(np.mean(-np.log(given)), 2))",
      "bills = np.where(spam == 1, -np.log(chances), -np.log(1 - chances))\nprint(round(bills.mean(), 2))",
      "bills = []\nfor c, s in zip(chances, spam):\n    if s == 1:\n        bills.append(-np.log(c))\n    else:\n        bills.append(-np.log(1 - c))\nprint(round(sum(bills) / len(bills), 2))",
    ],
    wrong: [
      "print(round(np.mean(-np.log(chances)), 2))",
      "given = np.where(spam == 1, chances, 1 - chances)\nprint(round(-np.log(np.mean(given)), 2))",
      "given = np.where(spam == 1, 1 - chances, chances)\nprint(round(np.mean(-np.log(given)), 2))",
      "print(round(np.mean((chances - spam) ** 2), 2))",
      "given = np.where(spam == 1, chances, 1 - chances)\nprint(round(np.sum(-np.log(given)), 2))",
    ],
  },
  "yes-or-no step 6": {
    right: [
      "    misses = chances - spam\n    start -= rate * misses.mean()\n    per_link -= rate * (misses * links).mean()",
      "    start = start - rate * np.mean(chances - spam)\n    per_link = per_link - rate * np.mean((chances - spam) * links)",
    ],
    wrong: [
      "    misses = chances - spam\n    start = start + rate * np.mean(misses)\n    per_link = per_link + rate * np.mean(misses * links)",
      "    misses = chances - spam\n    start = start - rate * np.mean(misses)\n    per_link = per_link - rate * np.mean(misses)",
      "    misses = chances - spam\n    start = start - rate * np.mean(misses)",
      "    misses = chances - spam\n    start = rate * np.mean(misses)\n    per_link = rate * np.mean(misses * links)",
      "    start = -2.7\n    per_link = 0.8",
      "    misses = chances - spam\n    start = start - np.mean(misses)\n    per_link = per_link - rate * np.mean(misses * links)",
      "    misses = chances - spam\n    start = start - 2 * rate * np.mean(misses)\n    per_link = per_link - 2 * rate * np.mean(misses * links)",
    ],
  },
  "when-99-is-bad step 2": {
    right: [
      "print(np.mean(sick == 0))",
      "print(1 - sick.mean())",
      "print(sum(sick == 0) / len(sick))",
    ],
    wrong: [
      "print(np.mean(sick == 1))",
      "print(0.99)",
      "print(np.sum(sick == 0))",
      "guesses = np.zeros(1000)\nprint(guesses == sick)",
    ],
  },
  "when-99-is-bad step 4": {
    right: [
      "print(round((guess == sick).mean(), 2))\nprint(round(np.sum(guess[sick == 1]) / np.sum(sick), 2))",
      "found = np.sum((guess == 1) & (sick == 1))\nprint(round(np.mean(guess == sick), 2))\nprint(round(found / sick.sum(), 2))",
    ],
    wrong: [
      "print(round(np.mean(guess == sick), 2))\nprint(round(sick[guess == 1].mean(), 2))",
      "print(round(np.mean(guess == sick), 2))\nprint(round(guess.mean(), 2))",
      "print(round(np.mean(guess == sick), 2))\nprint(round(np.mean((guess == 1) & (sick == 1)), 2))",
      "print(0.75)\nprint(0.33)",
    ],
  },
  "precision-and-recall step 2": {
    right: [
      "print(np.sum(picked * good) / np.sum(picked))",
      "basket = good[picked == 1]\nprint(np.mean(basket))",
      "both = np.sum((picked == 1) & (good == 1))\nprint(both / picked.sum())",
    ],
    wrong: [
      "print(picked[good == 1].mean())",
      "print(np.mean(picked == good))",
      "print(good.mean())",
      "print(0.75)",
    ],
  },
  "precision-and-recall step 3": {
    right: [
      "    both = np.sum(guess * real)\n    return both / guess.sum(), both / real.sum()",
      "    return real[guess == 1].mean(), guess[real == 1].mean()",
    ],
    wrong: [
      "    precision = guess[real == 1].mean()\n    recall = real[guess == 1].mean()\n    return precision, recall",
      "    return real[guess == 1].mean()\n    return guess[real == 1].mean()",
      "    precision = np.mean(guess == real)\n    recall = guess[real == 1].mean()\n    return precision, recall",
      "    return 0.75, 0.5",
    ],
  },
  "where-to-cut step 2": {
    right: [
      '    p, r = scores(chances >= cut, sick)\n    print(f"{cut} {p:.2f} {r:.2f}")',
      "    guess = chances >= cut\n    p, r = scores(guess, sick)\n    print(cut, round(p, 2), round(r, 2))",
      "    guess = np.where(chances >= cut, 1, 0)\n    p = sick[guess == 1].mean()\n    r = guess[sick == 1].mean()\n    print(cut, round(p, 2), round(r, 2))",
    ],
    wrong: [
      "    p, r = scores(sick >= cut, chances)\n    print(cut, round(p, 2), round(r, 2))",
      "    p, r = scores(chances > cut, sick)\n    print(cut, round(p, 2), round(r, 2))",
      "    p, r = scores(chances, sick)\n    print(cut, round(p, 2), round(r, 2))",
      "    p, r = scores(chances >= 0.5, sick)\n    print(cut, round(p, 2), round(r, 2))",
      "    p, r = scores(sick, chances >= cut)\n    print(cut, round(p, 2), round(r, 2))",
      "    p, r = scores(chances <= cut, sick)\n    print(cut, round(p, 2), round(r, 2))",
    ],
  },
  "where-to-cut step 4": {
    right: [
      "    total = 0\n    for c, s in zip(chances, sick):\n        if c < cut and s == 1:\n            total += 50\n        if c >= cut and s == 0:\n            total += 5\n    return total",
      "    called = chances >= cut\n    return 50 * np.sum(sick[~called]) + 5 * np.sum(1 - sick[called])",
      "    return 50 * sum((chances < cut) & (sick == 1)) + 5 * sum((chances >= cut) & (sick == 0))",
    ],
    wrong: [
      "    missed = np.sum((chances < cut) & (sick == 1))\n    alarms = np.sum((chances >= cut) & (sick == 0))\n    return missed * 5 + alarms * 50",
      "    missed = np.sum(chances < cut and sick == 1)\n    alarms = np.sum(chances >= cut and sick == 0)\n    return missed * 50 + alarms * 5",
      "    missed = np.sum(chances < cut & sick == 1)\n    alarms = np.sum(chances >= cut & sick == 0)\n    return missed * 50 + alarms * 5",
      "    missed = np.sum((chances <= cut) & (sick == 1))\n    alarms = np.sum((chances >= cut) & (sick == 0))\n    return missed * 50 + alarms * 5",
      "    missed = np.sum((chances <= cut) & (sick == 1))\n    alarms = np.sum((chances > cut) & (sick == 0))\n    return missed * 50 + alarms * 5",
      "    missed = np.sum(chances < cut)\n    alarms = np.sum(chances >= cut)\n    return missed * 50 + alarms * 5",
      "    return np.sum((chances < cut) & (sick == 1)) * 50",
    ],
  },
  "where-to-cut step 5": {
    right: [
      "best = cuts[0]\nfor cut in cuts:\n    if cost(cut) < cost(best):\n        best = cut\nprint(best)",
      "print(min(cuts, key=cost))",
      "costs = np.array([cost(c) for c in cuts])\nprint(cuts[costs.argmin()])",
    ],
    wrong: [
      "costs = [cost(cut) for cut in cuts]\nprint(np.argmin(costs))",
      "costs = [cost(cut) for cut in cuts]\nprint(min(costs))",
      "costs = [cost(cut) for cut in cuts]\nprint(cuts[np.argmax(costs)])",
      "print(0.2)",
      "print(cuts[np.argmin(cost(cuts))])",
    ],
  },
  "three-piles step 2": {
    right: [
      "train, validation, test = order[0:6], order[6:8], order[8:len(order)]",
      "train = order[:6]\nrest = order[6:]\nvalidation = rest[:2]\ntest = rest[2:]",
    ],
    wrong: [
      "train = order[:6]\nvalidation = order[6:8]\ntest = order[8:10]",
      "train = order[:6]\nvalidation = order[7:9]\ntest = order[9:]",
      "train = order[:6]\nvalidation = order[6:2]\ntest = order[2:]",
      "train = order[:6]\nvalidation = order[:2]\ntest = order[8:]",
      "order.sort()\ntrain = order[:6]\nvalidation = order[6:8]\ntest = order[8:]",
    ],
  },
  "three-piles step 3": {
    right: [
      "best = on_validation.argmax()\nprint(on_validation.max())\nprint(on_test[best])",
      "best = 0\nfor i in range(50):\n    if on_validation[i] > on_validation[best]:\n        best = i\nprint(on_validation[best])\nprint(on_test[best])",
    ],
    wrong: [
      "print(on_validation.max())\nprint(on_test.max())",
      "best = np.argmax(on_test)\nprint(on_validation[best])\nprint(on_test[best])",
      "best = np.argmax(on_validation)\nprint(best)\nprint(on_test[best])",
      "print(on_validation.max())\nprint(on_test.mean())",
    ],
  },
  "closest-neighbors step 2": {
    right: [
      "    steps = table - new\n    return np.sqrt((steps * steps).sum(axis=1))",
      "    return np.linalg.norm(table - new, axis=1)",
      "    return np.array([np.sqrt(np.sum((row - new) ** 2)) for row in table])",
    ],
    wrong: [
      "    return np.sqrt(np.sum((table - new) ** 2))",
      "    return np.sqrt(np.sum((table - new) ** 2, axis=0))",
      "    return np.sum((table - new) ** 2, axis=1)",
      "    return np.sum(np.abs(table - new), axis=1)",
      "    return np.sqrt(np.sum(table - new, axis=1) ** 2)",
    ],
  },
  "closest-neighbors step 3": {
    right: [
      "    order = np.argsort(far(people, new))\n    return np.mean(bought[order[:3]])",
      "    distances = far(people, new)\n    order = distances.argsort()\n    return sum(bought[order][:3]) / 3",
    ],
    wrong: [
      "    nearest = np.argsort(far(people, new))[-3:]\n    return bought[nearest].mean()",
      "    nearest = np.sort(far(people, new))[:3]\n    return bought[nearest].mean()",
      "    nearest = np.argsort(far(people, new))[:3]\n    return nearest.mean()",
      "    nearest = np.argsort(far(people, new))[0]\n    return bought[nearest].mean()",
      "    return bought[:3].mean()",
    ],
  },
  "closest-neighbors step 5": {
    right: [
      "    distances = far(people / biggest, new / biggest)\n    return np.mean(bought[distances.argsort()[:3]])",
      "    scaled = people / people.max(axis=0)\n    nearest = np.argsort(far(scaled, new / people.max(axis=0)))[:3]\n    return bought[nearest].mean()",
    ],
    wrong: [
      "    nearest = np.argsort(far(people, new))[:3]\n    return bought[nearest].mean()",
      "    nearest = np.argsort(far(people / biggest, new))[:3]\n    return bought[nearest].mean()",
      "    nearest = np.argsort(far(people / people.max(), new / people.max()))[:3]\n    return bought[nearest].mean()",
      "    nearest = np.argsort(far(people / biggest, new / new.max()))[:3]\n    return bought[nearest].mean()",
    ],
  },
  "twenty-questions step 2": {
    right: [
      "    return min(np.sum(group == 1), np.sum(group == 0))",
      "    most = group.mean() > 0.5\n    return np.sum(group != most)",
      "    ones = sum(group)\n    zeros = len(group) - ones\n    if ones < zeros:\n        return ones\n    return zeros",
    ],
    wrong: [
      "    return group.sum()",
      "    return len(group) - group.sum()",
      "    ones = group.sum()\n    return max(ones, len(group) - ones)",
      "    return min(group)",
      "    return np.sum(group != group[0])",
      "    ones = group.sum()\n    return abs(len(group) - ones)",
    ],
  },
  "twenty-questions step 3": {
    right: [
      "best = None\nfor cut in cuts:\n    low = stopped[hours < cut]\n    high = stopped[hours >= cut]\n    total = mistakes(low) + mistakes(high)\n    if best is None or total < best[1]:\n        best = [cut, total]\nprint(best[0], best[1])",
      "totals = np.array([mistakes(stopped[hours < c]) + mistakes(stopped[hours >= c]) for c in cuts])\nprint(cuts[totals.argmin()], totals.min())",
    ],
    wrong: [
      "totals = [mistakes(stopped[hours < cut]) for cut in cuts]\nbest = np.argmin(totals)\nprint(cuts[best], totals[best])",
      "totals = [mistakes(stopped[hours < cut]) + mistakes(stopped[hours >= cut]) for cut in cuts]\nbest = np.argmin(totals)\nprint(best, totals[best])",
      "totals = [mistakes(hours[hours < cut]) + mistakes(hours[hours >= cut]) for cut in cuts]\nbest = np.argmin(totals)\nprint(cuts[best], totals[best])",
      "totals = [mistakes(stopped[hours < cut]) + mistakes(stopped[hours > cut]) for cut in cuts]\nbest = np.argmin(totals)\nprint(cuts[best], totals[best])",
      "print(7, 2)",
      "totals = [np.sum(stopped[hours < c] == 0) + np.sum(stopped[hours >= c] == 1) for c in cuts]\nprint(cuts[np.argmin(totals)], min(totals))",
    ],
  },
  "twenty-questions step 5": {
    right: [
      "    if hours < 7:\n        if months <= 12:\n            return 1\n        else:\n            return 0\n    else:\n        return 0",
      "    return int(hours < 7 and months <= 12)",
      "    if hours >= 7 or months > 12:\n        return 0\n    return 1",
    ],
    wrong: [
      "    if hours < 7 or months <= 12:\n        return 1\n    return 0",
      "    if hours <= 7 and months <= 12:\n        return 1\n    return 0",
      "    if hours < 7 and months < 12:\n        return 1\n    return 0",
      "    if hours < 7:\n        return 1\n    return 0",
      "    if hours < 7 and months <= 12:\n        print(1)\n    print(0)",
    ],
  },
  "learned-by-heart step 2": {
    right: [
      "tree = grow(X_train, y_train, 10)\nfor X, y in [(X_train, y_train), (X_check, y_check)]:\n    print(round(1 - np.mean(predict(tree, X) == y), 2))",
      "tree = grow(X_train, y_train, depth=10)\nseen = predict(tree, X_train)\nfresh = predict(tree, X_check)\nprint(round(np.sum(seen != y_train) / len(y_train), 2))\nprint(round(np.sum(fresh != y_check) / len(y_check), 2))",
    ],
    wrong: [
      "tree = grow(X_train, y_train, 3)\nprint(round(np.mean(predict(tree, X_train) != y_train), 2))\nprint(round(np.mean(predict(tree, X_check) != y_check), 2))",
      "tree = grow(X_train, y_train, 10)\nprint(round(np.mean(predict(tree, X_train) == y_train), 2))\nprint(round(np.mean(predict(tree, X_check) == y_check), 2))",
      "tree = grow(X_train, y_train, 10)\nprint(round(np.mean(predict(tree, X_train) != y_train), 2))\ntree = grow(X_check, y_check, 10)\nprint(round(np.mean(predict(tree, X_check) != y_check), 2))",
      "tree = grow(X_train, y_train, 10)\nprint(np.mean(predict(tree, X_train) != y_train))\nprint(np.mean(predict(tree, X_check) != y_check))",
    ],
  },
  "learned-by-heart step 3": {
    right: [
      "def wrong(tree, X, y):\n    return np.mean(predict(tree, X) != y)\n\nfor d in range(1, 11):\n    tree = grow(X_train, y_train, d)\n    seen.append((d, wrong(tree, X_train, y_train)))\n    fresh.append((d, wrong(tree, X_check, y_check)))",
      "depths = range(1, 11)\ntrees = [grow(X_train, y_train, d) for d in depths]\nseen = [[d, (predict(t, X_train) != y_train).mean()] for d, t in zip(depths, trees)]\nfresh = [[d, (predict(t, X_check) != y_check).mean()] for d, t in zip(depths, trees)]",
    ],
    wrong: [
      "for depth in range(10):\n    tree = grow(X_train, y_train, depth)\n    seen.append([depth, np.mean(predict(tree, X_train) != y_train)])\n    fresh.append([depth, np.mean(predict(tree, X_check) != y_check)])",
      "for depth in range(1, 11):\n    seen.append([depth, np.mean(predict(grow(X_train, y_train, depth), X_train) != y_train)])\n    fresh.append([depth, np.mean(predict(grow(X_check, y_check, depth), X_check) != y_check)])",
      "for depth in range(10):\n    tree = grow(X_train, y_train, depth + 1)\n    seen.append([depth, np.mean(predict(tree, X_train) != y_train)])\n    fresh.append([depth, np.mean(predict(tree, X_check) != y_check)])",
      "for depth in range(1, 10):\n    tree = grow(X_train, y_train, depth)\n    seen.append([depth, np.mean(predict(tree, X_train) != y_train)])\n    fresh.append([depth, np.mean(predict(tree, X_check) != y_check)])",
      "for depth in range(1, 11):\n    tree = grow(X_train, y_train, depth)\n    seen.append(np.mean(predict(tree, X_train) != y_train))\n    fresh.append(np.mean(predict(tree, X_check) != y_check))",
    ],
  },
  "the-answer-leaked-in step 2": {
    right: [
      "for name, column in zip(names, rows.T):\n    print(name, round(np.mean(column == sick), 2))",
      "for i, name in enumerate(names):\n    print(name, round((rows[:, i] == sick).mean(), 2))",
    ],
    wrong: [
      "for i in range(len(names)):\n    print(names[i], round(np.mean(rows[i] == sick[i]), 2))",
      "for i in range(len(names)):\n    print(names[i], round(np.mean(rows[:, i]), 2))",
      "for i in range(len(names)):\n    print(names[i], np.sum(rows[:, i] == sick))",
      "for i in range(len(names)):\n    print(names[i], round(rows[sick == 1, i].mean(), 2))",
    ],
  },
  "the-answer-leaked-in step 3": {
    right: [
      "live = rows.copy()\nlive[:, 2] = 0\nfor table in [rows, live]:\n    print(np.mean(model(table)[sick == 1]))",
      "live = np.column_stack([rows[:, 0], rows[:, 1], np.zeros(len(rows))])\nprint(model(rows)[sick == 1].mean())\nprint(model(live)[sick == 1].mean())",
    ],
    wrong: [
      "live = rows\nlive[:, 2] = 0\nprint(model(rows)[sick == 1].mean())\nprint(model(live)[sick == 1].mean())",
      `${load}print(np.mean(model(live) == sick))`,
      "print(model(rows)[sick == 1].mean())\nlive = rows\nlive[:, 2] = 0\nprint(model(live)[sick == 1].mean())",
      "live = np.zeros_like(rows)\nprint(model(rows)[sick == 1].mean())\nprint(model(live)[sick == 1].mean())",
      "live = rows.copy()\nlive[2] = 0\nprint(model(rows)[sick == 1].mean())\nprint(model(live)[sick == 1].mean())",
    ],
  },
  "checkpoint-intermediate step 2": {
    right: [
      "for i, name in enumerate(names):\n    print(name, round(alone(members[:, i]), 2))",
      "for name, column in zip(names, members.T):\n    print(name, round(alone(column), 2))",
    ],
    wrong: [
      "for i in range(len(names)):\n    print(names[i], round(alone(members[i]), 2))",
      "for i in range(len(names)):\n    print(names[i], alone(members[:, i]))",
      "for name in names:\n    print(name, round(alone(name), 2))",
      'print("visits 0.85")\nprint("months 0.81")\nprint("refund 0.99")',
    ],
  },
  "checkpoint-intermediate step 3": {
    right: [
      piles(
        "X_train = members[:120, :2]\nX_check = members[120:180, :2]\nX_test = members[180:, :2]",
        "y_train = left[:120]\ny_check = left[120:180]\ny_test = left[180:]"
      ),
      "X = members[:, [0, 1]]\nX_train, X_check, X_test = X[:120], X[120:180], X[180:240]\ny_train, y_check, y_test = left[:120], left[120:180], left[180:240]",
    ],
    wrong: [
      piles(
        "X = members[:, :3]\nX_train, X_check, X_test = X[:120], X[120:180], X[180:]",
        "y_train, y_check, y_test = left[:120], left[120:180], left[180:]"
      ),
      piles(
        "X = members[:, :2]\nX_train, X_check, X_test = X[:120], X[120:60], X[180:]",
        "y_train, y_check, y_test = left[:120], left[120:60], left[180:]"
      ),
      piles(
        "X = members[:, :2]\nX_train, X_check, X_test = X[:120], X[120:180], X[180:]",
        "y_train, y_check, y_test = left[:120], left[180:], left[120:180]"
      ),
      piles(
        "X = members[:, 1:3]\nX_train, X_check, X_test = X[:120], X[120:180], X[180:]",
        "y_train, y_check, y_test = left[:120], left[120:180], left[180:]"
      ),
    ],
  },
  "checkpoint-intermediate step 4": {
    right: [
      loops(
        "        bill = cost(chances(X_check, k) >= cut, y_check)\n        tries.append((bill, k, cut))",
        "tries = []\n"
      ) + "\nprint(*min(tries))",
      loops(
        "        guess = np.where(chances(X_check, k) >= cut, 1, 0)\n        bill = cost(guess, y_check)\n        if bill < lowest:\n            lowest, best_k, best_cut = bill, k, cut",
        "lowest = 10 ** 9\n"
      ) + "\nprint(lowest, best_k, best_cut)",
    ],
    wrong: [
      loops(
        "        bill = cost(chances(X_test, k) >= cut, y_test)\n        if best is None or bill < best[0]:\n            best = [bill, k, cut]"
      ) + "\nprint(best[0], best[1], best[2])",
      loops(
        "        bill = cost(chances(X_check, k) > cut, y_check)\n        if best is None or bill > best[0]:\n            best = [bill, k, cut]"
      ) + "\nprint(best[0], best[1], best[2])",
      loops(
        "        bill = cost(chances(X_train, k) >= cut, y_train)\n        if best is None or bill < best[0]:\n            best = [bill, k, cut]"
      ) + "\nprint(best[0], best[1], best[2])",
      loops(
        "        bill = cost(chances(X_check, k), y_check)\n        if best is None or bill < best[0]:\n            best = [bill, k, cut]"
      ) + "\nprint(best[0], best[1], best[2])",
      "print(40, 5, 0.1)",
      "bills = [[cost(chances(X_check, 5) >= cut, y_check), 5, cut] for cut in [0.1, 0.3, 0.5, 0.7]]\nprint(*min(bills))",
    ],
  },
  "checkpoint-intermediate step 5": {
    right: [
      "c = chances(X_test, k)\ncalled = (c >= cut).astype(int)\nhits = np.sum(called * y_test)\nprint(round(hits / called.sum(), 2))\nprint(round(hits / y_test.sum(), 2))\nprint(cost(called, y_test))\nprint(int(np.sum(y_test == 0) * 5))",
      "guess = chances(X_test, k) >= cut\nprint(round(np.mean(y_test[guess == 1]), 2))\nprint(round(np.mean(guess[y_test == 1]), 2))\nprint(cost(guess, y_test))\nprint(cost(np.ones(60), y_test))",
    ],
    wrong: [
      "guess = chances(X_check, k) >= cut\nprint(round(y_check[guess].mean(), 2))\nprint(round(guess[y_check == 1].mean(), 2))\nprint(cost(guess, y_check))\nprint(cost(np.ones(len(y_check)), y_check))",
      "guess = chances(X_test, k) >= cut\nprint(round(guess[y_test == 1].mean(), 2))\nprint(round(y_test[guess].mean(), 2))\nprint(cost(guess, y_test))\nprint(cost(np.ones(len(y_test)), y_test))",
      "guess = chances(X_test, k) >= cut\nprint(round(y_test[guess].mean(), 2))\nprint(round(guess[y_test == 1].mean(), 2))\nprint(cost(guess, y_test))\nprint(cost(np.zeros(len(y_test)), y_test))",
      "guess = chances(X_test, 5) >= 0.1\nprint(round(y_test[guess].mean(), 2))\nprint(round(guess[y_test == 1].mean(), 2))\nprint(cost(guess, y_test))\nprint(cost(np.ones(len(y_test)), y_test))",
      "guess = chances(X_test, k)\nprint(round(y_test[guess > 0.5].mean(), 2))\nprint(round(guess[y_test == 1].mean(), 2))\nprint(cost(guess, y_test))\nprint(cost(np.ones(len(y_test)), y_test))",
    ],
  },
}

export default Object.fromEntries(
  Object.entries(answers).map(([step, tries]) => [
    `machine-learning/${step}`,
    tries,
  ])
)
