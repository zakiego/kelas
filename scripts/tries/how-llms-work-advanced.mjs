// Other answers to the steps of How LLMs work Advanced. Every right one has to pass and
// every wrong one has to be refused.
const ask = (inside) =>
  `    for block in seen:
        for shares in block:
${inside}`
const things = (inside) =>
  `for name, text in questions.items():\n    c = chances(text)\n${inside}`

const answers = {
  "who-to-look-at step 2": {
    right: [
      "scores = np.sum(words * looker, axis=1)\nshares = softmax(scores)\nmix = shares @ words\nprint(shares.round(2))\nprint(mix.round(2))",
      "shares = softmax(looker @ words.T)\nprint(shares.round(2))\nprint(np.sum(shares.reshape(-1, 1) * words, axis=0).round(2))",
    ],
    wrong: [
      "scores = words @ looker\nprint(scores.round(2))\nprint((scores @ words).round(2))",
      "shares = softmax(words @ looker)\nprint(shares.round(2))\nprint(words[shares.argmax()].round(2))",
      "shares = softmax(words @ looker)\nprint(shares.round(2))\nprint((shares @ words).round(2) + looker)",
      "shares = softmax(words * looker)\nprint(shares.round(2))\nprint((shares * words).round(2))",
      "shares = words @ looker / (words @ looker).sum()\nprint(shares.round(2))\nprint((shares @ words).round(2))",
    ],
  },
  "who-to-look-at step 4": {
    right: [
      "scores = X @ X.T\nshares = softmax(scores)\nout = shares @ X",
      "shares = np.array([softmax(X @ row) for row in X])\nout = np.array([row @ X for row in shares])",
    ],
    wrong: [
      "shares = X @ X.T\nout = shares @ X",
      "shares = softmax(X.T @ X)\nout = X @ shares",
      "shares = softmax(X @ X.T)\nout = shares.T @ X",
      "shares = softmax(X)\nout = shares @ X.T",
      "shares = softmax(X @ X.T)\nout = shares * X.sum()",
    ],
  },
  "ask-match-take step 2": {
    right: [
      "Q, K, V = X @ WQ, X @ WK, X @ WV\nscores = (K @ Q.T).T",
      "Q, K, V = [X @ W for W in (WQ, WK, WV)]\nscores = np.matmul(Q, K.T)",
    ],
    wrong: [
      "Q = X @ WQ\nK = X @ WK\nV = X @ WV\nscores = K @ Q.T",
      "Q = X @ WQ\nK = X @ WK\nV = X @ WV\nscores = Q @ V.T",
      "Q = X @ WQ\nK = X @ WK\nV = X @ WV\nscores = Q @ Q.T",
      "Q = X @ WQ\nK = X @ WK\nV = X\nscores = Q @ K.T",
      "V = X @ WV\nscores = X @ X.T",
    ],
  },
  "ask-match-take step 4": {
    right: [
      "size = K.shape[1]\nscores = Q @ K.T / size ** 0.5\nshares = softmax(scores)",
      "shares = softmax((Q @ K.T) / np.sqrt(len(K[0])))",
    ],
    wrong: [
      "shares = softmax(Q @ K.T)",
      "shares = softmax(Q @ K.T) / np.sqrt(K.shape[1])",
      "shares = softmax(Q @ K.T / K.shape[1])",
      "shares = softmax(Q @ K.T / np.sqrt(K.shape[0]))",
      "shares = softmax(Q @ K.T * np.sqrt(K.shape[1]))",
    ],
  },
  "ask-match-take step 5": {
    right: [
      "    shares = softmax(Q @ K.T / np.sqrt(2))\n    return shares @ V",
      "    scores = Q @ K.T\n    calm = scores / np.sqrt(Q.shape[1])\n    mix = softmax(calm) @ V\n    return mix",
    ],
    wrong: [
      "    return softmax(Q @ K.T) @ V",
      "    scores = Q @ K.T / np.sqrt(K.shape[1])\n    return scores @ V",
      "    scores = Q @ K.T / np.sqrt(K.shape[1])\n    return softmax(scores)",
      "    scores = Q @ V.T / np.sqrt(K.shape[1])\n    return softmax(scores) @ K",
      "    scores = Q @ K.T / np.sqrt(K.shape[1])\n    softmax(scores) @ V",
    ],
  },
  "no-peeking step 2": {
    right: [
      'for i in range(len(words) - 1):\n    print(words[i], "->", words[i + 1])',
      'for word, right in zip(words, words[1:]):\n    print(f"{word} -> {right}")',
    ],
    wrong: [
      'for word in words:\n    print(word, "->", word)',
      'for word, right in zip(words[1:], words[:-1]):\n    print(word, "->", right)',
      'for i in range(len(words)):\n    print(words[i - 1], "->", words[i])',
      'print("the -> red")\nprint("red -> hat")\nprint("hat -> is")',
      'for i in range(len(words)):\n    print(words[i], "->", words[i + 1])',
    ],
  },
  "no-peeking step 3": {
    right: [
      "covered = scores.copy()\ncovered[later == 1] = -np.inf\nshares = softmax(covered)",
      "shares = softmax(np.where(later == 0, scores, -np.inf))",
    ],
    wrong: [
      "shares = softmax(scores)",
      "shares = softmax(np.where(later == 1, 0, scores))",
      "shares = np.where(later == 1, 0, softmax(scores))",
      "shares = softmax(np.where(later == 0, -np.inf, scores))",
      "shares = np.where(later == 1, -np.inf, scores)",
    ],
  },
  "many-looks step 2": {
    right: [
      "a = look(X, *one)\nb = look(X, *two)\nout = np.concatenate([a, b], axis=1) @ WO",
      "out = np.hstack([look(X, one[0], one[1], one[2]), look(X, *two)]) @ WO",
    ],
    wrong: [
      "out = np.concatenate([look(X, *one), look(X, *two)], axis=1)",
      "out = np.concatenate([look(X, *two), look(X, *one)], axis=1) @ WO",
      "out = np.concatenate([look(X, *one), look(X, *one)], axis=1) @ WO",
      "out = np.concatenate([look(X, *one), look(X, *two)]) @ WO",
      "out = (look(X, *one) + look(X, *two)) @ WO[:8]",
    ],
  },
  "many-looks step 3": {
    right: [
      ask(
        "            row = shares[at]\n            i = np.argmax(row)\n            print(i, words[i], round(row[i], 2))"
      ),
      "    for first, second in seen:\n        for row in [first[at], second[at]]:\n            best = row.argmax()\n            print(best, words[best], round(row.max(), 2))",
    ],
    wrong: [
      ask(
        "            best = shares[-1].argmax()\n            print(best, words[best], round(shares[-1][best], 2))"
      ),
      ask(
        "            best = shares[:, at].argmax()\n            print(best, words[best], round(shares[best, at], 2))"
      ),
      ask(
        "            best = shares[at].argmin()\n            print(best, words[best], round(shares[at][best], 2))"
      ),
      "    for shares in seen[0]:\n        best = shares[at].argmax()\n        print(best, words[best], round(shares[at][best], 2))",
      ask(
        "            best = shares[at].argmax()\n            print(best, round(shares[at][best], 2))"
      ),
    ],
  },
  "first-or-last step 2": {
    right: [
      "    rows = []\n    for word in text.split():\n        rows.append(table[word])\n    mixed = attention(np.array(rows))\n    return mixed[-1]",
      "    X = np.stack([table[w] for w in text.split()])\n    return attention(X)[len(X) - 1]",
    ],
    wrong: [
      "    X = np.array([table[word] for word in text.split()])\n    return attention(X)[0]",
      "    X = np.array([table[word] for word in text.split()])\n    return X[-1]",
      "    X = np.array([table[word] for word in text.split()])\n    return attention(X)",
      "    X = np.array([table[word] for word in table])\n    return attention(X)[-1]",
      "    X = np.array([table[word] for word in text.split()])\n    return attention(X).mean(axis=0)",
    ],
  },
  "first-or-last step 3": {
    right: [
      "    places = np.arange(len(ids))\n    return WORD[ids] + PLACE[places]",
      "    x = WORD[ids]\n    return x + PLACE[: len(x)]",
    ],
    wrong: [
      "    return WORD[ids]",
      "    return WORD[ids] + PLACE[ids]",
      "    return PLACE[:len(ids)]",
      "    return WORD[ids] + PLACE",
      "    return WORD[ids] + PLACE[len(ids)]",
      "    return WORD[ids] * PLACE[:len(ids)]",
    ],
  },
  "one-block-many-times step 2": {
    right: [
      "    size = np.sqrt((x ** 2).mean(axis=1, keepdims=True))\n    return x / size",
      "    return x / np.sqrt(np.mean(x ** 2, axis=1, keepdims=True) + 1e-6)",
      "    size = np.sqrt(np.mean(x * x, axis=1))\n    return x / size.reshape(-1, 1)",
    ],
    wrong: [
      "    return x / np.sqrt(np.mean(x ** 2))",
      "    return x",
      "    return x / np.mean(x, axis=1, keepdims=True)",
      "    return x / np.sqrt(np.sum(x ** 2, axis=1, keepdims=True))",
      "    return x / np.sqrt(np.mean(x ** 2, axis=0, keepdims=True))",
      "    return x / np.mean(x ** 2, axis=1, keepdims=True)",
      "    return x / x.max(axis=1, keepdims=True)",
    ],
  },
  "one-block-many-times step 3": {
    right: [
      "    x += attention(norm(x))\n    x += network(norm(x))\n    return x",
      "    looked = x + attention(norm(x))\n    return looked + network(norm(looked))",
    ],
    wrong: [
      "    x = attention(norm(x))\n    return network(norm(x))",
      "    x = x + network(norm(x))\n    return x + attention(norm(x))",
      "    return x + attention(norm(x)) + network(norm(x))",
      "    x = x + attention(x)\n    return x + network(x)",
      "    x = norm(x) + attention(norm(x))\n    return norm(x) + network(norm(x))",
    ],
  },
  "one-block-many-times step 5": {
    right: [
      "for tables in BLOCKS:\n    x = block(x, tables)\nc = softmax(x[-1] @ OUT)\nprint(WORDS[np.argmax(c)], round(np.max(c), 2))",
      "x = block(block(x, BLOCKS[0]), BLOCKS[1])\nchances = softmax(x @ OUT)[-1]\nbest = chances.argmax()\nprint(WORDS[best], round(chances[best], 2))",
    ],
    wrong: [
      "x = block(x, BLOCKS[0])\nchances = softmax(x @ OUT)[-1]\nprint(WORDS[chances.argmax()], round(chances.max(), 2))",
      "for tables in BLOCKS:\n    x = block(x, tables)\nchances = softmax(x @ OUT)[0]\nprint(WORDS[chances.argmax()], round(chances.max(), 2))",
      "for tables in BLOCKS:\n    block(x, tables)\nchances = softmax(x @ OUT)[-1]\nprint(WORDS[chances.argmax()], round(chances.max(), 2))",
      "for tables in BLOCKS:\n    x = block(x, tables)\nscores = (x @ OUT)[-1]\nprint(WORDS[scores.argmax()], round(scores.max(), 2))",
      'print("blue", 1.0)',
    ],
  },
  "from-guessing-to-helping step 4": {
    right: [
      "chances = sigmoid(liked - other)\nbills = -np.log(chances)\nprint(round(bills.mean(), 2))",
      "print(round(np.mean(np.log(1 + np.exp(other - liked))), 2))",
    ],
    wrong: [
      "print(round(np.mean(-np.log(sigmoid(other - liked))), 2))",
      "print(round(np.mean(-np.log(sigmoid(liked))), 2))",
      "print(round(-np.log(np.mean(sigmoid(liked - other))), 2))",
      "print(round(np.mean(sigmoid(liked - other)), 2))",
      "print(round(np.sum(-np.log(sigmoid(liked - other))), 2))",
    ],
  },
  "why-the-first-word-is-slow step 2": {
    right: [
      "    total = 0\n    for i in range(answer):\n        total = total + prompt + i\n    return total",
      "    return prompt * answer + answer * (answer - 1) // 2",
    ],
    wrong: [
      "    return prompt + answer",
      "    return prompt * answer",
      "    return sum(prompt + i for i in range(1, answer + 1))",
      "    return sum(range(prompt, answer))",
      "    return prompt + sum(range(answer))",
    ],
  },
  "why-the-first-word-is-slow step 3": {
    right: [
      "q, k, v = x @ WQ, x @ WK, x @ WV\nK = np.concatenate([K, k.reshape(1, -1)])\nV = np.concatenate([V, v.reshape(1, -1)])\nmix = softmax(K @ q / np.sqrt(4)) @ V",
      "K = np.concatenate([K, [x @ WK]])\nV = np.concatenate([V, [x @ WV]])\nshares = softmax((x @ WQ) @ K.T / np.sqrt(K.shape[1]))\nmix = shares @ V",
    ],
    wrong: [
      "mix = softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
      "K = np.concatenate([[x @ WK], K])\nV = np.concatenate([V, [x @ WV]])\nmix = softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
      "K = np.concatenate([K, [x @ WK]])\nV = np.concatenate([V, [x @ WV]])\nmix = softmax(x @ WQ @ K.T) @ V",
      "K = np.concatenate([K, [x @ WK]])\nV = np.concatenate([V, [x @ WV]])\nmix = softmax(x @ WK @ K.T / np.sqrt(4)) @ V",
      "K = np.concatenate([K, [x @ WK]])\nV = np.concatenate([V, [x @ WK]])\nmix = softmax(x @ WQ @ K.T / np.sqrt(4)) @ V",
    ],
  },
  "why-the-first-word-is-slow step 4": {
    right: [
      "    reading = prompt / 4000\n    writing = answer / 50\n    return reading, reading + writing",
      "    return (prompt / 4000, prompt / 4000 + answer / 50)",
    ],
    wrong: [
      "    return prompt / 4000, answer / 50",
      "    return prompt / 50, prompt / 50 + answer / 4000",
      "    return prompt / 4000 + answer / 50",
      "    return prompt * 4000, prompt * 4000 + answer * 50",
      "    first = prompt / 4000\n    return first, (prompt + answer) / 50",
    ],
  },
  "checkpoint-advanced step 2": {
    right: [
      "    scores = Q @ K.T / np.sqrt(K.shape[1])\n    n = len(scores)\n    scores[np.triu(np.ones((n, n)), 1) == 1] = -np.inf\n    return softmax(scores) @ V",
      "    out = []\n    for i in range(len(Q)):\n        scores = K[: i + 1] @ Q[i] / np.sqrt(K.shape[1])\n        out.append(softmax(scores) @ V[: i + 1])\n    return np.array(out)",
    ],
    wrong: [
      "    return softmax(Q @ K.T / np.sqrt(K.shape[1])) @ V",
      "    later = np.triu(np.ones((len(Q), len(Q))), 1)\n    scores = np.where(later == 1, -np.inf, Q @ K.T)\n    return softmax(scores) @ V",
      "    later = np.triu(np.ones((len(Q), len(Q))), 1)\n    scores = np.where(later == 1, 0, Q @ K.T / np.sqrt(K.shape[1]))\n    return softmax(scores) @ V",
      "    later = np.triu(np.ones((len(Q), len(Q))), 1)\n    shares = softmax(Q @ K.T / np.sqrt(K.shape[1]))\n    return np.where(later == 1, 0, shares) @ V",
      "    later = np.triu(np.ones((len(Q), len(Q))), 1)\n    scores = np.where(later == 1, -np.inf, K @ Q.T / np.sqrt(K.shape[1]))\n    return softmax(scores) @ V",
      "    later = np.triu(np.ones((len(Q), len(Q))))\n    scores = np.where(later == 1, -np.inf, Q @ K.T / np.sqrt(K.shape[1]))\n    return softmax(scores) @ V",
    ],
  },
  "checkpoint-advanced step 3": {
    right: [
      "    x = x + PLACE[np.arange(len(ids))]\n    for block in BLOCKS:\n        x += attention(norm(x), block)\n        x += network(norm(x), block)\n    return softmax(x @ OUT)[-1]",
      "    x = x + PLACE[:len(x)]\n    for block in BLOCKS:\n        looked = x + attention(norm(x), block)\n        x = looked + network(norm(looked), block)\n    scores = x[-1] @ OUT\n    return softmax(scores)",
    ],
    wrong: [
      "    for block in BLOCKS:\n        x = x + attention(norm(x), block)\n        x = x + network(norm(x), block)\n    return softmax(x[-1] @ OUT)",
      "    x = x + PLACE[:len(ids)]\n    for block in BLOCKS:\n        x = attention(norm(x), block)\n        x = network(norm(x), block)\n    return softmax(x[-1] @ OUT)",
      "    x = x + PLACE[:len(ids)]\n    for block in BLOCKS:\n        x = x + attention(norm(x), block)\n    return softmax(x[-1] @ OUT)",
      "    x = x + PLACE[:len(ids)]\n    x = x + attention(norm(x), BLOCKS[0])\n    x = x + network(norm(x), BLOCKS[0])\n    return softmax(x[-1] @ OUT)",
      "    x = x + PLACE[:len(ids)]\n    for block in BLOCKS:\n        x = x + attention(norm(x), block)\n        x = x + network(norm(x), block)\n    return softmax(x @ OUT)",
      "    x = x + PLACE[:len(ids)]\n    for block in BLOCKS:\n        x = x + attention(norm(x), block)\n        x = x + network(norm(x), block)\n    return x[-1] @ OUT",
    ],
  },
  "checkpoint-advanced step 4": {
    right: [
      '    for i in range(times):\n        c = chances(text)\n        text += " " + WORDS[np.argmax(c)]\n    return text',
      '    words = text.split()\n    while times > 0:\n        words.append(WORDS[chances(" ".join(words)).argmax()])\n        times = times - 1\n    return " ".join(words)',
    ],
    wrong: [
      '    rng = np.random.default_rng(0)\n    for _ in range(times):\n        text = text + " " + rng.choice(WORDS, p=chances(text))\n    return text',
      '    for _ in range(times):\n        text = text + " " + WORDS[chances(text).argmax()]\n        return text',
      '    word = WORDS[chances(text).argmax()]\n    return text + (" " + word) * times',
      "    for _ in range(times):\n        text = text + WORDS[chances(text).argmax()]\n    return text",
      '    for _ in range(times):\n        text = text + " " + WORDS[chances(text).argmin()]\n    return text',
      '    for _ in range(3):\n        text = text + " " + WORDS[chances(text).argmax()]\n    return text',
    ],
  },
  "checkpoint-advanced step 5": {
    right: [
      things(
        "    best = np.argmax(c)\n    print(name, WORDS[best], round(c[best], 2))"
      ),
      "for name in questions:\n    c = chances(questions[name])\n    print(name, WORDS[c.argmax()], round(max(c), 2))",
    ],
    wrong: [
      things("    print(name, WORDS[c.argmax()], round(c.min(), 2))"),
      things("    print(name, c.argmax(), round(c.max(), 2))"),
      things("    print(WORDS[c.argmax()], round(c.max(), 2))"),
      "for name, text in questions.items():\n    c = chances(name)\n    print(name, WORDS[c.argmax()], round(c.max(), 2))",
      'print("on the list blue 1.0")\nprint("not there green 0.29")\nprint("color first red 0.87")',
    ],
  },
}

export default Object.fromEntries(
  Object.entries(answers).map(([step, tries]) => [
    `how-llms-work/${step}`,
    tries,
  ])
)
