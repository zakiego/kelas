// Other answers to the steps of Machine learning Advanced. Every right one has to pass and
// every wrong one has to be refused.
const lamp = (inside) => `best = 0\nfor row in tries:\n${inside}\nprint(best)`
const four = (w2, s2, w1, s1) =>
  `    W2 = W2 ${w2}\n    start2 = start2 ${s2}\n    W1 = W1 ${w1}\n    start1 = start1 ${s1}`
const weights =
  "W1 = rng.normal(0, 0.1, (64, 16))\nW2 = rng.normal(0, 0.1, (16, 10))\n"
const epochs = (inside, n = 20) =>
  `for epoch in range(${n}):\n    order = rng.permutation(300)\n${inside}`
const batches =
  "    for at in range(0, 300, 20):\n        step(order[at:at + 20])"

const answers = {
  "a-neuron step 2": {
    right: [
      "    score = np.sum(inputs * weights) + start\n    return sigmoid(score)",
      "    return 1 / (1 + np.exp(-(weights @ inputs + start)))",
      "    score = start\n    for i in range(len(inputs)):\n        score = score + inputs[i] * weights[i]\n    return sigmoid(score)",
    ],
    wrong: [
      "    return inputs @ weights + start",
      "    return sigmoid(inputs @ weights)",
      "    return sigmoid(inputs @ weights) + start",
      "    return sigmoid(inputs * weights + start).sum()",
      "    return sigmoid(np.sum(inputs + weights) + start)",
      "    print(sigmoid(inputs @ weights + start))",
    ],
  },
  "a-neuron step 4": {
    right: [
      "weights = np.array([10, 10])\nstart = -15",
      "weights = [1, 2]\nstart = -2.5",
      "weights = np.array([0.6, 0.6])\nstart = -1",
      "weights = np.array([1, 1])\nstart = -1",
    ],
    wrong: [
      "weights = np.array([1, 1])\nstart = 0",
      "weights = np.array([1, 1])\nstart = -0.5",
      "weights = np.array([1, 1])\nstart = -2",
      "weights = np.array([1, 0])\nstart = -0.5",
    ],
  },
  "a-neuron step 5": {
    right: [
      lamp(
        "    right = np.sum((rows @ row[:2] + row[2] > 0) == lamp)\n    if right > best:\n        best = right"
      ),
      "print(max(np.sum((rows @ t[:2] + t[2] > 0) == lamp) for t in tries))",
      "scores = rows @ tries[:, :2].T + tries[:, 2]\nright = np.sum((scores > 0) == lamp.reshape(-1, 1), axis=0)\nprint(right.max())",
    ],
    wrong: [
      lamp("    best = np.sum((rows @ row[:2] + row[2] > 0) == lamp)"),
      "print(4)",
      "print(3)",
      lamp("    best = max(best, np.sum(rows @ row[:2] + row[2] > 0))"),
      lamp(
        "    best = max(best, np.mean((rows @ row[:2] + row[2] > 0) == lamp))"
      ),
      "print(len(tries))",
    ],
  },
  "layers step 2": {
    right: [
      "    scores = X @ W + starts\n    return np.where(scores > 0, scores, 0)",
      "    scores = X @ W + starts\n    return scores * (scores > 0)",
      "    return np.maximum(X @ W + starts, 0)",
    ],
    wrong: [
      "    return X @ W + starts",
      "    return np.maximum(0, X @ W) + starts",
      "    return np.maximum(0, X @ W)",
      "    return np.maximum(0, X * W + starts)",
      "    return max(0, X @ W + starts)",
      "    return np.maximum(0, W @ X + starts)",
    ],
  },
  "layers step 3": {
    right: [
      "weights = np.array([1, -2])\nstart = -0.5",
      "weights = np.array([1, -3])\nstart = 0",
      "weights = [10, -20]\nstart = -5",
    ],
    wrong: [
      "weights = np.array([1, 1])\nstart = -0.5",
      "weights = np.array([1, -1])\nstart = 0",
      "weights = np.array([1, -1])\nstart = -0.5",
      "weights = np.array([1, -2])\nstart = 0.5",
      "weights = np.array([-1, 2])\nstart = 0.5",
    ],
  },
  "layers step 4": {
    right: ["C = np.matmul(A, B)", "C = (B.T @ A.T).T", "C = A.dot(B)"],
    wrong: [
      "C = B @ A",
      "C = A * B",
      "C = A + B",
      "C = np.array([[4, 5], [1, 3]])",
      "C = X @ A @ B",
    ],
  },
  "slopes-multiply step 2": {
    right: [
      "    up = f(x + h)\n    down = f(x - h)\n    return (up - down) / (2 * h)",
      "    return (f(x + h) - f(x - h)) / 0.002",
      "    return (f(x + h) - f(x - h)) / 2 / h",
    ],
    wrong: [
      "    return (f(x + h) - f(x - h)) / 2",
      "    return (f(x + h) - f(x - h)) / h",
      "    return f(x + h) - f(x - h) / (2 * h)",
      "    return (f(x + h) - f(x - h)) / 2 * h",
      "    return (f(x - h) - f(x + h)) / (2 * h)",
      "    return f(x + h) - f(x - h)",
    ],
  },
  "slopes-multiply step 4": {
    right: [
      "    return 6 * b",
      "    return 18 * x + 6",
      "    slope_a = 3\n    slope_b = 1\n    return slope_a * slope_b * 2 * b",
    ],
    wrong: [
      "    return 3 + 1 + 2 * b",
      "    return 3 * 1 * 2 * x",
      "    return 2 * b",
      "    return 3 * 1 * b ** 2",
      "    return 3 * 1 * 2",
      "    return 3 * 0 * 2 * b",
      "    return 24",
    ],
  },
  "slopes-multiply step 7": {
    right: [
      "    first = 2 * b\n    second = 3 * a\n    return first + second",
      "    return 12 * x + 2",
    ],
    wrong: [
      "    return 2 * b * 3 * a",
      "    return 2 * 3",
      "    return 2 + 3",
      "    return 2 * a + 3 * b",
      "    return a + b",
      "    return 2 * b",
    ],
  },
  "whose-fault step 2": {
    right: [
      "hidden = x * w1\nif hidden < 0:\n    hidden = 0\nguess = hidden * w2\nmiss = guess - real\nloss = miss * miss",
      "hidden = max(w1 * x, 0)\nguess = hidden * w2\nloss = (real - guess) ** 2",
    ],
    wrong: [
      "hidden = w1 * x\nguess = w2 * hidden\nloss = (guess - real) ** 2",
      "hidden = max(0, w1 * x)\nguess = w2 * hidden\nloss = guess - real",
      "hidden = max(0, w1 * x)\nguess = w2 * x\nloss = (guess - real) ** 2",
      "hidden = max(0, w1 * x)\nguess = w2 + hidden\nloss = (guess - real) ** 2",
      "hidden = 6\nguess = 3.0\nloss = 4.0",
    ],
  },
  "whose-fault step 3": {
    right: [
      "slope_w2 = hidden * back",
      "slope_w2 = 2 * (guess - real) * hidden",
    ],
    wrong: [
      "slope_w2 = back * w2",
      "slope_w2 = back",
      "slope_w2 = back * w2 * hidden",
      "slope_w2 = back + hidden",
      "slope_w2 = back * x",
      "slope_w2 = -24.0",
    ],
  },
  "whose-fault step 4": {
    right: [
      "back_hidden = back * w2\nif hidden > 0:\n    slope_w1 = back_hidden * x\nelse:\n    slope_w1 = 0.0",
      "awake = hidden > 0\nslope_w1 = x * awake * w2 * back",
    ],
    wrong: [
      "slope_w1 = back * w2 * x",
      "slope_w1 = back * hidden * x",
      "slope_w1 = back * w2 * hidden * x",
      "slope_w1 = back * (hidden > 0) * x",
      "slope_w1 = back * w2 * (hidden > 0)",
      "slope_w1 = back + w2 + (hidden > 0) + x",
      "slope_w1 = -4.0",
    ],
  },
  "a-whole-layer step 2": {
    right: [
      "slope_W2 = (back.T @ hidden).T",
      "slope_W2 = np.sum(hidden * back, axis=0).reshape(2, 1)",
      "slope_W2 = np.matmul(hidden.T, back)",
    ],
    wrong: [
      "slope_W2 = hidden @ back",
      "slope_W2 = hidden * back",
      "slope_W2 = back.T @ hidden",
      "slope_W2 = np.sum(hidden * back, axis=0)",
      "slope_W2 = np.array([[0], [2]])",
    ],
  },
  "a-whole-layer step 3": {
    right: [
      "awake = hidden > 0\nback_hidden = (back @ W2.T) * awake\nslope_W1 = X.T @ back_hidden",
      "back_hidden = back * W2.T * (hidden > 0)\nslope_W1 = (back_hidden.T @ X).T",
      "back_hidden = np.where(hidden > 0, back @ W2.T, 0)\nslope_W1 = X.T @ back_hidden",
    ],
    wrong: [
      "back_hidden = back @ W2.T\nslope_W1 = X.T @ back_hidden",
      "back_hidden = back @ W2.T * hidden\nslope_W1 = X.T @ back_hidden",
      "back_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = back_hidden.T @ X",
      "back_hidden = back @ W2 * (hidden > 0)\nslope_W1 = X.T @ back_hidden",
      "back_hidden = back * (hidden > 0)\nslope_W1 = X.T @ back_hidden",
    ],
  },
  "a-whole-layer step 4": {
    right: [
      "    W2 -= rate * hidden.T @ back\n    start2 -= rate * back.sum(axis=0)\n    W1 -= rate * X.T @ back_hidden\n    start1 -= rate * back_hidden.sum(axis=0)",
      "    slope_W1 = X.T @ back_hidden\n    slope_W2 = hidden.T @ back\n    W1 = W1 - rate * slope_W1\n    W2 = W2 - rate * slope_W2\n    start1 = start1 - rate * np.sum(back_hidden, axis=0)\n    start2 = start2 - rate * np.sum(back, axis=0)",
    ],
    wrong: [
      four(
        "+ rate * hidden.T @ back",
        "+ rate * back.sum(axis=0)",
        "+ rate * X.T @ back_hidden",
        "+ rate * back_hidden.sum(axis=0)"
      ),
      "    W2 = W2 - rate * hidden.T @ back\n    start2 = start2 - rate * back.sum(axis=0)",
      four(
        "- hidden.T @ back",
        "- back.sum(axis=0)",
        "- X.T @ back_hidden",
        "- back_hidden.sum(axis=0)"
      ),
      four(
        "- rate * hidden.T @ back",
        "- rate * back.sum()",
        "- rate * X.T @ back_hidden",
        "- rate * back_hidden.sum()"
      ),
      four(
        "- rate * X.T @ back",
        "- rate * back.sum(axis=0)",
        "- rate * X.T @ back_hidden",
        "- rate * back_hidden.sum(axis=0)"
      ),
    ],
  },
  "many-choices step 2": {
    right: [
      "    return np.exp(scores) / np.sum(np.exp(scores))",
      "    parts = np.exp(scores - scores.max())\n    return parts / parts.sum()",
    ],
    wrong: [
      "    return np.exp(scores)",
      "    return scores / scores.sum()",
      "    parts = np.exp(scores)\n    return parts / parts.max()",
      "    return 1 / (1 + np.exp(-scores))",
      "    parts = np.exp(scores)\n    return parts / len(parts)",
    ],
  },
  "many-choices step 4": {
    right: [
      "bills = -np.log(chances[np.arange(3), kind])\nprint(round(bills.mean(), 2))",
      "bills = []\nfor i in range(3):\n    bills.append(-np.log(chances[i, kind[i]]))\nprint(round(sum(bills) / 3, 2))",
    ],
    wrong: [
      "print(round(np.mean(-np.log(chances)), 2))",
      "print(round(np.mean(-np.log(chances.max(axis=1))), 2))",
      "print(round(-np.log(np.mean(chances[np.arange(3), kind])), 2))",
      "print(round(np.mean(-np.log(chances[:, kind])), 2))",
      "print(round(np.sum(-np.log(chances[np.arange(3), kind])), 2))",
      "print(round(np.mean(np.log(chances[np.arange(3), kind])), 2))",
    ],
  },
  "many-choices step 5": {
    right: [
      "    back = (chances - right) / len(X)\n    W -= 0.1 * X.T @ back\n    starts -= 0.1 * np.sum(back, axis=0)",
      "    back = (chances - right) / 36\n    slopes = X.T @ back\n    W = W - 0.1 * slopes\n    starts = starts - 0.1 * back.sum(axis=0)",
    ],
    wrong: [
      "    back = (right - chances) / len(X)\n    W = W - 0.1 * X.T @ back\n    starts = starts - 0.1 * back.sum(axis=0)",
      "    back = (chances - right) / len(X)\n    W = W - 0.1 * X.T @ back",
      "    back = chances / len(X)\n    W = W - 0.1 * X.T @ back\n    starts = starts - 0.1 * back.sum(axis=0)",
      "    back = (chances - right) / len(X)\n    W = W - 0.1 * X @ back\n    starts = starts - 0.1 * back.sum(axis=0)",
      "    back = (chances - right) / len(X)\n    W = W - 0.1 * X.T @ back\n    starts = starts - 0.1 * back.sum()",
    ],
  },
  "a-few-at-a-time step 2": {
    right: [
      "at = 0\nwhile at < len(order):\n    print(order[at:at + size])\n    at = at + size",
      "for at in range(0, len(order), size):\n    batch = order[at : at + size]\n    print(batch)",
    ],
    wrong: [
      "for at in range(0, 10, 4):\n    print(order[at:at + 4])",
      "for at in range(0, len(order), size):\n    print(order[at:size])",
      "for at in range(len(order)):\n    print(order[at:at + size])",
      "for at in range(0, len(order) - size, size):\n    print(order[at:at + size])",
      "print(order)",
    ],
  },
  "a-few-at-a-time step 3": {
    right: [
      "            batch = order[at:at + size]\n            model.step(batch)\n        curve.append([epoch, model.loss()])",
      "            model.step(order[at : at + size])\n        loss = model.loss()\n        curve.append((epoch, loss))",
    ],
    wrong: [
      "            model.step(order[at:at + size])\n            curve.append([epoch, model.loss()])",
      "            model.step(order)\n        curve.append([epoch, model.loss()])",
      "            model.step(order[:size])\n        curve.append([epoch, model.loss()])",
      "            model.step(order[at:at + size])\n    curve.append([epoch, model.loss()])",
      "            model.step(at)\n        curve.append([epoch, model.loss()])",
    ],
  },
  "the-world-moves step 2": {
    right: [
      "for m in np.unique(month):\n    print(m, round((guess == real)[month == m].mean(), 2))",
      "right = guess == real\nfor m in sorted(set(month)):\n    print(m, round(right[month == m].mean(), 2))",
    ],
    wrong: [
      "print(round(np.mean(guess == real), 2))",
      "for m in np.unique(month):\n    print(m, round(np.mean(guess == real), 2))",
      "for m in month:\n    here = month == m\n    print(m, round(np.mean(guess[here] == real[here]), 2))",
      "for m in np.unique(month):\n    here = month == m\n    print(m, round(np.mean(guess[here]), 2))",
      "for m in [3, 4, 5]:\n    here = month == m\n    print(m, round(np.mean(guess[here] == real[here]), 2))",
    ],
  },
  "the-world-moves step 4": {
    right: [
      "    away = new.mean() - old.mean()\n    return away / old.std()",
      "    normal = np.std(old)\n    return np.mean(new) / normal - np.mean(old) / normal",
    ],
    wrong: [
      "    return np.mean(new) - np.mean(old)",
      "    return np.mean(new) - np.mean(old) / np.std(old)",
      "    return (np.mean(old) - np.mean(new)) / np.std(old)",
      "    return (np.mean(new) - np.mean(old)) / np.std(new)",
      "    return (np.mean(new) - np.mean(old)) / np.mean(old)",
      "    return abs(np.mean(new) - np.mean(old)) / np.std(old)",
    ],
  },
  "who-it-fails step 2": {
    right: [
      "    here = side == s\n    right = np.mean(yes[here] == paid[here])\n    refused = np.mean(~yes[here & (paid == 1)])\n    print(round(right, 2), round(refused, 2))",
      "    y, p = yes[side == s], paid[side == s]\n    print(round((y == p).mean(), 2), round((y[p == 1] == 0).mean(), 2))",
    ],
    wrong: [
      "    here = side == s\n    print(round(np.mean(yes[here] == paid[here]), 2), round(1 - yes[here].mean(), 2))",
      "    good = paid == 1\n    print(round(np.mean(yes == paid), 2), round(1 - yes[good].mean(), 2))",
      "    here = side == s\n    good = here & (paid == 1)\n    print(round(np.mean(yes[here] == paid[here]), 2), round(yes[good].mean(), 2))",
      "    here = side == s\n    no = here & (yes == 0)\n    print(round(np.mean(yes[here] == paid[here]), 2), round(paid[no].mean(), 2))",
      "    here = side == s\n    bad = here & (paid == 0)\n    print(round(np.mean(yes[here] == paid[here]), 2), round(yes[bad].mean(), 2))",
    ],
  },
  "who-it-fails step 3": {
    right: [
      "print(round(((bus > 4) == side).mean(), 2))",
      "guess = np.where(bus <= 4, 0, 1)\nprint(round(np.mean(guess == side), 2))",
    ],
    wrong: [
      "print(round(np.mean(bus == side), 2))",
      "print(round(np.mean((bus <= 4) == side), 2))",
      "print(round(np.mean(bus >= 5), 2))",
      "print(round(np.mean((bus > 5) == side), 2))",
      "print(0.91)",
    ],
  },
  "who-it-fails step 5": {
    right: [
      "    share = np.mean(yes)\n    precision = np.mean(real[yes])\n    refused = np.mean(~yes[real == 1])\n    print(round(share, 2), round(precision, 2), round(refused, 2))",
      "    recall = yes[real == 1].mean()\n    print(round(np.mean(yes), 2), round(np.mean(real[yes]), 2), round(1 - recall, 2))",
    ],
    wrong: [
      "    print(round(yes.mean(), 2), round(yes[real == 1].mean(), 2), round(1 - yes[real == 1].mean(), 2))",
      "    print(round(yes.mean(), 2), round(real[yes].mean(), 2), round(yes[real == 1].mean(), 2))",
      "    print(round(yes.mean(), 2), round(real[yes].mean(), 2), round(1 - real[yes].mean(), 2))",
      "    print(round(yes.mean(), 2), round(real[yes].mean(), 2), round(real[~yes].mean(), 2))",
      "    print(round(real.mean(), 2), round(real[yes].mean(), 2), round(1 - yes[real == 1].mean(), 2))",
    ],
  },
  "checkpoint-advanced step 2": {
    right: [
      "X = X / 16\nX_train = X[:300]\nX_test = X[300:]\ny_train = y[:300]\ny_test = y[300:]\nprint((y_test == 8).mean())",
      "X_train, X_test = X[:300] / 16, X[-200:] / 16\ny_train, y_test = y[:300], y[-200:]\nprint(np.sum(y_test == 8) / 200)",
    ],
    wrong: [
      "X_train, X_test = X[:300], X[300:]\ny_train, y_test = y[:300], y[300:]\nprint(np.mean(y_test == 8))",
      "X_train, X_test = X[:300] / 16, X[300:] / 16\ny_train, y_test = y[:300], y[300:]\nprint(np.mean(y_train == 8))",
      "X_train, X_test = X[:300] / 16, X[301:] / 16\ny_train, y_test = y[:300], y[301:]\nprint(np.mean(y_test == 8))",
      "X_train, X_test = X[:300] / 16, X[300:] / 16\ny_train, y_test = y[:300], y[300:]\nprint(0.065)",
      "X_train, X_test = X[:300] / 16, X[300:] / 16\ny_train, y_test = y[:300], y[300:]\nprint(np.mean(y == 8))",
    ],
  },
  "checkpoint-advanced step 3": {
    right: [
      "n = len(X_train)\nback = (chances - right) / n\nslope_W2 = hidden.T @ back\nback_hidden = (back @ W2.T) * (hidden > 0)\nslope_W1 = X_train.T @ back_hidden",
      "back = chances - right\nback_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = X_train.T @ back_hidden / 300\nslope_W2 = hidden.T @ back / 300",
    ],
    wrong: [
      "back = (chances - right) / len(X_train)\nback_hidden = back @ W2.T\nslope_W1 = X_train.T @ back_hidden\nslope_W2 = hidden.T @ back",
      "back = chances - right\nback_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = X_train.T @ back_hidden\nslope_W2 = hidden.T @ back",
      "back = (right - chances) / len(X_train)\nback_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = X_train.T @ back_hidden\nslope_W2 = hidden.T @ back",
      "back = (chances - right) / len(X_train)\nback_hidden = back @ W2.T * hidden\nslope_W1 = X_train.T @ back_hidden\nslope_W2 = hidden.T @ back",
      "back = chances / len(X_train)\nback_hidden = back @ W2.T * (hidden > 0)\nslope_W1 = X_train.T @ back_hidden\nslope_W2 = hidden.T @ back",
    ],
  },
  "checkpoint-advanced step 4": {
    right: [
      `${weights}for epoch in range(20):\n    order = rng.permutation(300)\n    for batch in order.reshape(15, 20):\n        step(batch)`,
      `W1 = rng.normal(size=(64, 16)) * 0.1\nW2 = rng.normal(size=(16, 10)) * 0.1\n${epochs(batches)}`,
      `W2 = rng.normal(0, 0.1, (16, 10))\nW1 = rng.normal(0, 0.1, (64, 16))\n${epochs(batches)}`,
    ],
    wrong: [
      `W1 = np.zeros((64, 16))\nW2 = np.zeros((16, 10))\n${epochs(batches)}`,
      `W1 = np.full((64, 16), 0.1)\nW2 = np.full((16, 10), 0.1)\n${epochs(batches)}`,
      weights.trim(),
      `${weights}${epochs(batches, 1)}`,
      `${weights}${epochs("    step(order)")}`,
      `${weights}${epochs("    step(order[:20])")}`,
    ],
  },
  "checkpoint-advanced step 5": {
    right: [
      "parts = []\nfor d in range(10):\n    parts.append(np.mean(guess[y_test == d] == d))\nprint(np.argmin(parts), round(min(parts), 2))",
      "right = guess == y_test\nparts = np.array([right[y_test == d].mean() for d in range(10)])\nprint(parts.argmin(), round(parts.min(), 2))",
    ],
    wrong: [
      "parts = [np.mean(y_test[guess == d] == d) for d in range(10)]\nprint(np.argmin(parts), round(min(parts), 2))",
      "parts = [np.sum((guess == d) & (y_test == d)) for d in range(10)]\nprint(np.argmin(parts), round(min(parts), 2))",
      "parts = [np.mean(guess[y_test == d] == d) for d in range(10)]\nprint(np.argmax(parts), round(max(parts), 2))",
      "print(8, 0.69)",
      "parts = [np.mean(guess == d) for d in range(10)]\nprint(np.argmin(parts), round(min(parts), 2))",
    ],
  },
  "checkpoint-advanced step 6": {
    right: [
      "def look(rows):\n    c = network(rows)[1]\n    right = np.mean(np.argmax(c, axis=1) == y_test)\n    print(round(right, 2), round(np.mean(np.max(c, axis=1)), 2))\n\nlook(X_test)\nlook(X_moved)",
      "for rows in (X_test, X_moved):\n    hidden, chances = network(rows)\n    top = chances.max(axis=1)\n    print(round((chances.argmax(axis=1) == y_test).mean(), 2), round(top.mean(), 2))",
    ],
    wrong: [
      "for rows in [X_test, X_moved]:\n    chances = network(rows)[1]\n    print(round(np.mean(chances.argmax(axis=1) == y_test), 2), round(chances.max(), 2))",
      "for rows in [X_test, X_moved]:\n    chances = network(rows)[1]\n    print(round(np.mean(chances.argmax(axis=1) == y_test), 2), round(chances.mean(), 2))",
      "for rows in [X_test, X_test]:\n    chances = network(rows)[1]\n    print(round(np.mean(chances.argmax(axis=1) == y_test), 2), round(chances.max(axis=1).mean(), 2))",
      "for rows in [X_moved, X_test]:\n    chances = network(rows)[1]\n    print(round(np.mean(chances.argmax(axis=1) == y_test), 2), round(chances.max(axis=1).mean(), 2))",
      "for rows in [X_test, X_moved]:\n    hidden = network(rows)[0]\n    print(round(np.mean(hidden.argmax(axis=1) == y_test), 2), round(hidden.max(axis=1).mean(), 2))",
    ],
  },
}

export default Object.fromEntries(
  Object.entries(answers).map(([step, tries]) => [
    `machine-learning/${step}`,
    tries,
  ])
)
