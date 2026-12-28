// Other answers to the steps of Python Intermediate. Every right one has to pass and
// every wrong one has to be refused. The wrong ones are what beginners really write.
const answers = {
  "list-in-one-line step 2": {
    right: [
      "badges = ['Hi ' + g for g in guests]",
      'badges = [f"Hi {guests[i]}" for i in range(len(guests))]',
      "badges = [\n    f'Hi {guest}'\n    for guest in guests\n]",
      'badges = list("Hi " + name for name in guests)\nbadges = [b for b in badges]',
    ],
    wrong: [
      'badges = []\nfor name in guests:\n    badges.append(f"Hi {name}")',
      "badges = [name for name in guests]",
      'badges = ["Hi {name}" for name in guests]',
      'badges = ["Hi Ana", "Hi Budi", "Hi Citra"]',
      'badges = [for name in guests: f"Hi {name}"]',
      'badges = [print(f"Hi {name}") for name in guests]',
    ],
  },
  "list-in-one-line step 4": {
    right: [
      "far = []\nfor run in runs:\n    if run > 5:\n        far.append(run * 1000)",
      "far = [r * 1000 for r in runs if not r <= 5]",
      "far = [m for m in [r * 1000 for r in runs] if m > 5000]",
    ],
    wrong: [
      "far = [run for run in runs if run > 5]",
      "far = [run * 1000 for run in runs]",
      "far = [run * 1000 > 5 for run in runs]",
      "far = [run * 1000 for run in runs if run >= 5]",
      "far = [if run > 5: run * 1000 for run in runs]",
      "far = [8000, 12000]",
    ],
  },
  "two-at-once step 2": {
    right: [
      "for name in stock:\n    if stock[name] < 3:\n        print(name)",
      "for name, left in stock.items():\n    if left <= 2:\n        print(name)",
      "for pair in stock.items():\n    if pair[1] < 3:\n        print(pair[0])",
      'low = [n for n, left in stock.items() if left < 3]\nprint("\\n".join(low))',
    ],
    wrong: [
      "for name, left in stock:\n    if left < 3:\n        print(name)",
      "for left, name in stock.items():\n    if left < 3:\n        print(name)",
      "for name, left in stock.items():\n    if left <= 3:\n        print(name)",
      "for name, left in stock.items():\n    if left < 3:\n        print(name, left)",
      'print("milk")\nprint("sugar")',
    ],
  },
  "two-at-once step 3": {
    right: [
      "misses = []\nfor g, r in zip(guesses, real):\n    misses.append(g - r)",
      "misses = [guesses[i] - real[i] for i in range(len(real))]",
      "misses = [a - b for (a, b) in zip(guesses, real)]",
    ],
    wrong: [
      "misses = guesses - real",
      "misses = [r - g for g, r in zip(guesses, real)]",
      "misses = [abs(g - r) for g, r in zip(guesses, real)]",
      "misses = [g - r for g in guesses for r in real]",
      "misses = [g - r for g, r in guesses, real]",
    ],
  },
  "two-at-once step 5": {
    right: [
      "    return (min(prices), max(prices))",
      "    low = min(prices)\n    high = max(prices)\n    return low, high",
      "    return [min(prices), max(prices)]",
      "    ordered = sorted(prices)\n    return ordered[0], ordered[-1]",
    ],
    wrong: [
      "    return min(prices)\n    return max(prices)",
      "    print(min(prices), max(prices))",
      "    return max(prices), min(prices)",
      "    return prices[0], prices[-1]",
      "    return min(prices) + max(prices)",
    ],
  },
  "named-arguments step 2": {
    right: [
      "def coffee(size, shots = 1, sugar = False):",
      "def coffee(size, sugar=False, shots=1):",
      'def coffee(size="small", shots=1, sugar=False):',
    ],
    wrong: [
      "def coffee(size, shots, sugar):",
      "def coffee(shots=1, sugar=False, size):",
      'def coffee(size, shots=1, sugar="False")',
      "def coffee(size, shots=2, sugar=False):",
      "def coffee(size, shots=1, sugar=True):",
    ],
  },
  "named-arguments step 3": {
    right: [
      'send(text="Server is down", urgent=True)',
      "send('Server is down', urgent = True)",
      'send("Server is down", "team", urgent=True)',
      'send(urgent=True, text="Server is down")',
    ],
    wrong: [
      'send("Server is down", True)',
      'send("Server is down", "team", False, True)',
      'send("Server is down", copy=True)',
      'send("Server is down")',
      'send(urgent=True, "Server is down")',
      'send("Server is down", urgent)',
    ],
  },
  "two-tags step 2": {
    right: [
      'tomorrow = today + ["soup"]',
      'tomorrow = [*today, "soup"]',
      'tomorrow = list(today)\ntomorrow.append("soup")',
      'tomorrow = [dish for dish in today]\ntomorrow += ["soup"]',
      'tomorrow = today[:]\ntomorrow.append("soup")',
    ],
    wrong: [
      'tomorrow = today\ntomorrow.append("soup")',
      'tomorrow = today.append("soup")',
      'tomorrow = today.copy\ntomorrow.append("soup")',
      'tomorrow = today + "soup"',
      'tomorrow = ["rice", "fish", "soup"]',
      'tomorrow = [today, "soup"]',
    ],
  },
  "two-tags step 5": {
    right: [
      "    if cart == None:\n        cart = []",
      "    cart = [] if cart is None else cart",
      "    if cart is None:\n        cart = list()",
    ],
    wrong: [
      "    cart = []",
      "    if not cart:\n        cart = []",
      "    if cart is None:\n        cart.append(item)",
      '    if cart == "None":\n        cart = []',
      "    if cart is None:\n        cart == []",
    ],
  },
  "read-a-file step 2": {
    right: [
      "with open('menu.csv') as file:\n    rows = csv.DictReader(file)\n    for row in rows:\n        print(f\"{row['drink']} {row['price']}\")",
      'with open("menu.csv") as f:\n    rows = list(csv.DictReader(f))\nfor row in rows:\n    print(row["drink"], row["price"])',
      'f = open("menu.csv")\nfor row in csv.DictReader(f):\n    print(row["drink"], row["price"])\nf.close()',
    ],
    wrong: [
      'with open("menu.csv") as f:\n    for row in csv.DictReader(f):\n        print(row)',
      'with open("menu.csv") as f:\n    for row in f:\n        print(row["drink"], row["price"])',
      'with open("menu.csv") as f:\n    rows = csv.DictReader(f)\nfor row in rows:\n    print(row["drink"], row["price"])',
      'with open("menu.csv") as f:\n    for row in csv.reader(f):\n        print(row[0], row[1])',
      'with open("menu") as f:\n    for row in csv.DictReader(f):\n        print(row["drink"], row["price"])',
      'print("tea 2")\nprint("latte 4.5")',
    ],
  },
  "read-a-file step 4": {
    right: [
      'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        total = total + float(row["price"]) * float(row["cups"])',
      'with open("orders.csv") as f:\n    total = sum(float(r["price"]) * int(r["cups"]) for r in csv.DictReader(f))',
      'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        price = float(row["price"])\n        cups = int(row["cups"])\n        total += price * cups',
    ],
    wrong: [
      'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        total += row["price"] * row["cups"]',
      'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        total += int(row["price"]) * int(row["cups"])',
      'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        total = float(row["price"]) * int(row["cups"])',
      'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        total += float(row["price"]) + int(row["cups"])',
      'with open("orders.csv") as f:\n    for row in csv.DictReader(f):\n        total += float(row["price"])',
    ],
  },
  "when-it-goes-wrong step 2": {
    right: [
      "for text in prices:\n    try:\n        number = float(text)\n    except ValueError:\n        skipped = skipped + 1\n    else:\n        total = total + number",
      "for text in prices:\n    try:\n        total += float(text)\n    except ValueError as error:\n        skipped += 1",
      "for text in prices:\n    try:\n        number = float(text)\n    except ValueError:\n        skipped += 1\n        continue\n    total += number",
    ],
    wrong: [
      "try:\n    for text in prices:\n        total += float(text)\nexcept ValueError:\n    skipped += 1",
      "for text in prices:\n    total += float(text)",
      "for text in prices:\n    try:\n        total += float(text)\n    except ValueError:\n        pass",
      "for text in prices:\n    try:\n        total += float(text)\n    except KeyError:\n        skipped += 1",
      "for text in prices:\n    try:\n        total += float(text)\n    except ValueError:\n        skipped = 1",
      "for text in prices:\n    try:\n        total += float(text)\n    except:\n        skipped += 1",
      "for text in prices:\n    try:\n        total += float(text)\n    except Exception:\n        skipped += 1",
      "for text in prices:\n    try:\n        total += text\n    except ValueError:\n        skipped += 1",
    ],
  },
  "when-it-goes-wrong step 5": {
    right: [
      '    if not 0 <= percent <= 100:\n        raise ValueError("not a discount")',
      "    if percent < 0:\n        raise ValueError('not a discount')\n    if percent > 100:\n        raise ValueError('not a discount')",
      '    if percent > 100 or percent < 0:\n        problem = "not a discount"\n        raise ValueError(problem)',
    ],
    wrong: [
      `    if percent not in range(0, 101):
        raise ValueError("not a discount")`,
      '    if percent < 0 and percent > 100:\n        raise ValueError("not a discount")',
      '    if percent > 100:\n        raise ValueError("not a discount")',
      '    if percent < 0 or percent > 100:\n        return "not a discount"',
      '    if percent < 0 or percent > 100:\n        print("not a discount")',
      '    if percent < 0 or percent > 100:\n        return "stopped: not a discount"',
      '    if percent < -1 or percent > 200:\n        raise ValueError("not a discount")',
      '    if percent <= 0 or percent >= 100:\n        raise ValueError("not a discount")',
      '    if percent < 0 or percent > 100:\n        raise "not a discount"',
      '    if percent < 0 or percent > 100:\n        ValueError("not a discount")',
    ],
  },
  "use-whats-there step 2": {
    right: [
      "import collections\n\nbest = collections.Counter(sold).most_common(1)\nprint(best[0][0], best[0][1])",
      "from collections import Counter\ncounts = Counter(sold)\nbest = max(counts, key=counts.get)\nprint(best, counts[best])",
      'from collections import Counter\nfor name, times in Counter(sold).most_common(1):\n    print(f"{name} {times}")',
    ],
    wrong: [
      "name, times = Counter(sold).most_common(1)[0]\nprint(name, times)",
      "from collections import Counter\nprint(Counter(sold).most_common(1))",
      "from collections import Counter\nprint(Counter(sold).most_common(1)[0])",
      "from collections import Counter\nname, times = Counter(sold).most_common(1)\nprint(name, times)",
      'from collections import Counter\nprint("tea", Counter(sold)["tea"])',
      "print(sold[0], sold.count(sold[0]))",
      "import Counter\nprint(Counter(sold).most_common(1)[0])",
    ],
  },
  "use-whats-there step 4": {
    right: [
      "a = date.fromisoformat(sent)\nb = date.fromisoformat(arrived)\nprint((b - a).days)",
      "print((date.fromisoformat(arrived) - date.fromisoformat(sent)).days)",
      "from datetime import datetime\ngone = datetime.fromisoformat(arrived) - datetime.fromisoformat(sent)\nprint(gone.days)",
    ],
    wrong: [
      "print(arrived - sent)",
      "print(date.fromisoformat(arrived) - date.fromisoformat(sent))",
      "print((date.fromisoformat(sent) - date.fromisoformat(arrived)).days)",
      "print(date.fromisoformat(arrived).day - date.fromisoformat(sent).day)",
      "print(5)",
    ],
  },
  "use-whats-there step 5": {
    right: [
      "from tax import with_tax\nprint(with_tax(50))",
      "import tax as t\nprint(t.with_tax(50))",
      "import tax\ncost = tax.with_tax(price=50)\nprint(cost)",
    ],
    wrong: [
      "import tax\nprint(with_tax(50))",
      "print(tax.with_tax(50))",
      "import tax.py\nprint(tax.with_tax(50))",
      "print(50 + 50 * 10 / 100)",
      "import tax\ntax.with_tax(50)",
    ],
  },
  "classes step 2": {
    right: [
      "class Tank:\n    def __init__(self, size):\n        self.liters = 0\n        self.size = size",
      "class Tank():\n    def __init__(self, big):\n        self.size, self.liters = big, 0",
      "class Tank:\n    liters = 0\n    def __init__(self, size):\n        self.size = size",
    ],
    wrong: [
      "class Tank:\n    def __init__(self, size):\n        size = size\n        liters = 0",
      "class Tank:\n    def __init__(self, size):\n        self.size = size",
      "class Tank:\n    def __init__(self, size):\n        self.size = 40\n        self.liters = 0",
      "class Tank:\n    def __init__(size):\n        self.size = size\n        self.liters = 0",
      "class Tank:\n    def init(self, size):\n        self.size = size\n        self.liters = 0",
      "def Tank(size):\n    self.size = size\n    self.liters = 0",
      "class Tank(size):\n    self.size = size\n    self.liters = 0",
    ],
  },
  "classes step 3": {
    right: [
      "        self.liters = min(self.size, self.liters + amount)",
      "        if self.liters + amount > self.size:\n            self.liters = self.size\n        else:\n            self.liters += amount",
      "        room = self.size - self.liters\n        if amount > room:\n            amount = room\n        self.liters = self.liters + amount",
    ],
    wrong: [
      "        self.liters += amount",
      "        if amount > self.size:\n            self.liters = self.size\n        else:\n            self.liters += amount",
      "        liters += amount",
      "        self.liters = amount\n        if self.liters > self.size:\n            self.liters = self.size",
      "        if self.liters + amount <= self.size:\n            self.liters += amount",
      "        self.liters += amount\n        if self.liters > 40:\n            self.liters = 40",
      "        self.liters += amount\n        if self.liters > size:\n            self.liters = size",
    ],
  },
  "classes step 5": {
    right: [
      "        return [self.average] * len(rows)",
      "        guesses = []\n        for row in rows:\n            guesses.append(self.average)\n        return guesses",
      "        return [self.average for _ in rows]",
    ],
    wrong: [
      "        return self.average",
      "        return [self.average]",
      "        return [average for row in rows]",
      "        return [row for row in rows]",
      "        for row in rows:\n            return self.average",
      "        return [300.0 for row in rows]",
    ],
  },
  "numbers-in-bulk step 3": {
    right: [
      "small = sizes / max(sizes)",
      "small = sizes / np.max(sizes)",
      "small = np.array([s / sizes.max() for s in sizes])",
      "biggest = sizes.max()\nsmall = sizes / biggest",
    ],
    wrong: [
      "small = sizes / 200",
      "small = sizes.max() / sizes",
      "small = sizes / sizes.mean()",
      "small = sizes / sizes",
      "small = [s / sizes.max() for s in sizes]",
      "small = sizes / len(sizes)",
    ],
  },
  "numbers-in-bulk step 4": {
    right: [
      "misses = guesses - real\nprint((misses ** 2).mean())",
      "misses = real - guesses\nprint(np.mean(misses * misses))",
      "print(sum((guesses - real) ** 2) / len(real))",
      "print(np.sum((guesses - real) ** 2) / len(real))",
    ],
    wrong: [
      "print(np.mean(guesses - real ** 2))",
      "print(np.mean(guesses - real) ** 2)",
      "print((guesses - real) ** 2)",
      "print(np.sum((guesses - real) ** 2))",
      "print(np.mean(np.abs(guesses - real)))",
      "print(325.0)",
    ],
  },
  "numbers-in-bulk step 5": {
    right: [
      "print(np.sum(calls > 10))\nprint(calls[calls > 10].mean())",
      "print((calls > 10).sum())\nprint(np.mean(calls[calls > 10]))",
      "long = calls[calls > 10]\nprint(long.size)\nprint(sum(long) / len(long))",
      "long = [c for c in calls if c > 10]\nprint(len(long))\nprint(np.mean(long))",
    ],
    wrong: [
      "long = calls > 10\nprint(len(long))\nprint(long.mean())",
      "long = calls[calls >= 10]\nprint(len(long))\nprint(long.mean())",
      "if calls > 10:\n    print(len(calls))\n    print(calls.mean())",
      "print(len(calls[calls > 10]))\nprint(calls.mean())",
      "long = calls[calls > 10]\nprint(len(long))\nprint(np.median(long))",
      "long = calls[10]\nprint(len(long))\nprint(long.mean())",
    ],
  },
  "rows-and-columns step 3": {
    right: [
      "sizes = houses[:, 0]\nprices = houses[:, 2]\nprint(prices / sizes)",
      "print(houses[:, -1] / houses[:, 0])",
      "print(np.array([h[2] / h[0] for h in houses]))",
    ],
    wrong: [
      "print(houses[2] / houses[0])",
      "print(houses[:, 0] / houses[:, 2])",
      "print(houses[:, 2] / houses[:, 1])",
      "print(houses[2, :] / houses[0, :])",
      "print(houses[:, 3] / houses[:, 1])",
    ],
  },
  "rows-and-columns step 4": {
    right: [
      "biggest = table.max(axis=0)\nscaled = table / biggest",
      "scaled = table / np.max(table, axis=0)",
      "scaled = np.column_stack([table[:, 0] / table[:, 0].max(), table[:, 1] / table[:, 1].max()])",
    ],
    wrong: [
      "scaled = table / table.max()",
      "scaled = table / table.max(axis=1)",
      "scaled = table / table.sum(axis=0)",
      "scaled = table / [200, 4]",
      "scaled = table.max(axis=0) / table",
    ],
  },
  "rows-and-columns step 6": {
    right: [
      "print(houses[houses[:, 1] >= 3, 2].mean())",
      "print(houses[:, 2][houses[:, 1] >= 3].mean())",
      "enough = houses[:, 1] > 2\nprint(np.mean(houses[enough][:, 2]))",
      "prices = [h[2] for h in houses if h[1] >= 3]\nprint(np.mean(prices))",
    ],
    wrong: [
      "print(houses[houses >= 3][:, 2].mean())",
      "print(houses[houses[:, 1] > 3][:, 2].mean())",
      "print(houses[houses[1] >= 3][:, 2].mean())",
      "big = houses[houses[:, 1] >= 3]\nprint(big.mean())",
      "print(houses[:, 2].mean())",
      "print(houses[houses[:, 0] >= 80][:, 2].mean())",
      "print(houses[houses[:, 2] >= 300][:, 2].mean())",
      "print(np.median(houses[houses[:, 1] >= 3][:, 2]))",
      "print(350.0)",
    ],
  },
  "shapes-that-fit step 2": {
    right: [
      "last = houses.shape[1] - 1\nX = houses[:, :last]\ny = houses[:, last]",
      "X, y = houses[:, 0:-1], houses[:, -1]",
      "X = np.array([row[:-1] for row in houses])\ny = np.array([row[-1] for row in houses])",
    ],
    wrong: [
      "X = houses[:, :2]\ny = houses[:, 2]",
      "X = houses[:-1]\ny = houses[-1]",
      "X = houses[:, :-1]\ny = houses[:, -1:]",
      "X = houses[:, -1]\ny = houses[:, :-1]",
      "X = houses\ny = houses[:, -1]",
    ],
  },
  "shapes-that-fit step 5": {
    right: [
      "print(np.mean((guesses.reshape(-1) - real) ** 2))",
      "print(np.mean((guesses.ravel() - real) ** 2))",
      "print(np.mean((guesses - real.reshape(-1, 1)) ** 2))",
      "misses = [g[0] - r for g, r in zip(guesses, real)]\nprint(np.mean(np.array(misses) ** 2))",
    ],
    wrong: [
      "print(np.mean((guesses - real) ** 2))",
      "print(np.mean((guesses[0] - real) ** 2))",
      "print(np.mean(guesses[:, 0] - real) ** 2)",
      "print(np.mean((guesses - real) ** 2, axis=1))",
      "print(66.66666666666667)",
    ],
  },
  "checkpoint-intermediate step 2": {
    right: [
      '    cups = int(row["cups"])\n    if cups < 1:\n        raise ValueError("no cups")\n    return [date.fromisoformat(row["date"]).month, row["drink"], float(row["price"]) * cups]',
      '    day = date.fromisoformat(row["date"])\n    if int(row["cups"]) < 1:\n        raise ValueError("no cups")\n    money = float(row["price"]) * int(row["cups"])\n    return day.month, row["drink"], money',
      '    cups = int(row["cups"])\n    if cups <= 0:\n        raise ValueError("no cups")\n    return (date.fromisoformat(row["date"]).month, row["drink"], cups * float(row["price"]))',
      '    cups = int(row["cups"])\n    if cups < 1:\n        raise ValueError("no cups")\n    return int(row["date"][5:7]), row["drink"], float(row["price"]) * cups',
    ],
    wrong: [
      '    return date.fromisoformat(row["date"]).month, row["drink"], float(row["price"]) * int(row["cups"])',
      '    if row["cups"] < 1:\n        raise ValueError("no cups")\n    return date.fromisoformat(row["date"]).month, row["drink"], float(row["price"]) * int(row["cups"])',
      '    cups = int(row["cups"])\n    if cups == 0:\n        raise ValueError("no cups")\n    return date.fromisoformat(row["date"]).month, row["drink"], float(row["price"]) * cups',
      '    cups = int(row["cups"])\n    if cups < 1:\n        print("no cups")\n    return date.fromisoformat(row["date"]).month, row["drink"], float(row["price"]) * cups',
      '    cups = int(row["cups"])\n    if cups < 1:\n        raise ValueError("no cups")\n    return row["date"].month, row["drink"], float(row["price"]) * cups',
    ],
  },
  "checkpoint-intermediate step 3": {
    right: [
      "    rows, skipped = [], 0\n    with open(name) as f:\n        for line in csv.DictReader(f):\n            try:\n                good = read(line)\n            except ValueError:\n                skipped = skipped + 1\n            else:\n                rows.append(good)\n    return rows, skipped",
      "    rows = []\n    with open(name) as f:\n        lines = list(csv.DictReader(f))\n    for line in lines:\n        try:\n            rows.append(read(line))\n        except ValueError:\n            pass\n    return rows, len(lines) - len(rows)",
      "    rows = []\n    bad = []\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except ValueError as error:\n                bad.append(error)\n    return rows, len(bad)",
    ],
    wrong: [
      "    rows = []\n    skipped = 0\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                read(row)\n                rows.append(row)\n            except ValueError:\n                skipped += 1\n    return rows, skipped",
      "    rows = []\n    skipped = 0\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except:\n                skipped += 1\n    return rows, skipped",
      "    rows = []\n    skipped = 0\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except Exception:\n                skipped += 1\n    return rows, skipped",
      "    rows = []\n    skipped = 0\n    with open(name) as f:\n        try:\n            for row in csv.DictReader(f):\n                rows.append(read(row))\n        except ValueError:\n            skipped += 1\n    return rows, skipped",
      "    rows = []\n    skipped = 0\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            rows.append(read(row))\n    return rows, skipped",
      '    rows = []\n    skipped = 0\n    with open("sales.csv") as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except ValueError:\n                skipped += 1\n    return rows, skipped',
      "    rows = []\n    skipped = 0\n    with open(name) as f:\n        for row in csv.DictReader(f):\n            try:\n                rows.append(read(row))\n            except ValueError:\n                skipped += 1\n    return rows",
    ],
  },
  "checkpoint-intermediate step 4": {
    right: [
      "for row in rows:\n    column = DRINKS.index(row[1])\n    table[row[0] - 1][column] += row[2]",
      "for month, drink, money in rows:\n    r = month - 1\n    c = DRINKS.index(drink)\n    table[r, c] = table[r, c] + money",
    ],
    wrong: [
      "for month, drink, money in rows:\n    table[month - 1, DRINKS.index(drink)] = money",
      "for month, drink, money in rows:\n    table[month, DRINKS.index(drink)] += money",
      "for month, drink, money in rows:\n    table[month - 1, drink] += money",
      "for month, drink, money in rows:\n    table[DRINKS.index(drink), month - 1] += money",
      "table[month - 1, DRINKS.index(drink)] += money",
    ],
  },
  "checkpoint-intermediate step 5": {
    right: [
      "class Report:\n    def __init__(self, table, names):\n        self.table = table\n        self.names = names\n    def months(self):\n        return np.sum(self.table, axis=1)\n    def best(self):\n        totals = self.table.sum(axis=0)\n        return self.names[np.argmax(totals)]",
      "class Report:\n    def __init__(self, table, drinks):\n        self.rows = table.sum(axis=1)\n        self.top = drinks[table.sum(axis=0).argmax()]\n\n    def months(self):\n        return self.rows\n\n    def best(self):\n        return self.top",
      "class Report:\n    def __init__(self, table, drinks):\n        self.table = table\n        self.drinks = drinks\n\n    def months(self):\n        return self.table.sum(axis=1)\n\n    def best(self):\n        most = 0\n        name = None\n        for i, drink in enumerate(self.drinks):\n            total = self.table[:, i].sum()\n            if total > most:\n                most, name = total, drink\n        return name",
    ],
    wrong: [
      "class Report:\n    def __init__(self, table, drinks):\n        self.table = table\n        self.drinks = drinks\n\n    def months(self):\n        return self.table.sum(axis=0)\n\n    def best(self):\n        return self.drinks[self.table.sum(axis=1).argmax()]",
      "class Report:\n    def __init__(self, table, drinks):\n        self.table = table\n        self.drinks = drinks\n\n    def months(self):\n        return self.table.sum(axis=1)\n\n    def best(self):\n        return self.table.sum(axis=0).argmax()",
      "class Report:\n    def __init__(self, table, drinks):\n        self.table = table\n        self.drinks = drinks\n\n    def months():\n        return self.table.sum(axis=1)\n\n    def best():\n        return self.drinks[self.table.sum(axis=0).argmax()]",
      "class Report:\n    def __init__(self, table, drinks):\n        table = table\n        drinks = drinks\n\n    def months(self):\n        return table.sum(axis=1)\n\n    def best(self):\n        return drinks[table.sum(axis=0).argmax()]",
      "class Report:\n    def __init__(self, table, drinks):\n        self.table = table\n        self.drinks = drinks\n\n    def months(self):\n        return self.table.sum(axis=1)\n\n    def best(self):\n        return self.drinks[self.table.max(axis=0).argmax()]",
    ],
  },
}

export default Object.fromEntries(
  Object.entries(answers).map(([step, tries]) => [`python/${step}`, tries])
)
