// Other answers to How LLMs work Basic in Python. The JavaScript ones are next to this file.
const answers = {
  "tokens step 3": {
    right: [
      'answer = "".join([pieces[i] for i in ids])',
      "for i in range(len(ids)):\n    answer += pieces[ids[i]]",
      'for n in ids:\n    answer = f"{answer}{pieces[n]}"',
    ],
    wrong: [
      "for id in ids:\n    answer = pieces[id]",
      "for piece in pieces:\n    answer = answer + piece",
      'answer = "I like strawberry jam"',
      "for id in ids:\n    answer = answer + id",
      "for id in ids:\n    answer = pieces[id] + answer",
    ],
  },
  "tokens step 6": {
    right: [
      "    return word.count(wanted)",
      "    n = 0\n    for i in range(len(word)):\n        if word[i] == wanted:\n            n += 1\n    return n",
      "    return len([c for c in word if c == wanted])",
    ],
    wrong: [
      "    return 3",
      "    return len(word)",
      "    n = 0\n    for c in word:\n        if c == wanted:\n            n = 1\n    return n",
      "    n = 0\n    for c in word:\n        if c == wanted:\n            n = n + 1\n        return n",
      '    n = 0\n    for c in word:\n        if c == "r":\n            n = n + 1\n    return n',
    ],
  },
  "what-comes-next step 2": {
    right: [
      "    here = words[i]\n    after = words[i + 1]\n    if here == word:\n        next_words.append(after)",
      "    if words[i] != word:\n        continue\n    next_words += [words[i + 1]]",
    ],
    wrong: [
      "    next_words.append(words[i + 1])",
      "    if words[i] == word:\n        next_words.append(words[i])",
      '    if words[i] == "the":\n        next_words.append(words[i + 1])',
      "    if words[i] == word:\n        next_words.append(i + 1)",
      "    if words[i + 1] == word:\n        next_words.append(words[i])",
      "    if i == word:\n        next_words.append(words[i + 1])",
    ],
  },
  "what-comes-next step 3": {
    right: [
      '        if pair["word"] == word:\n            if pair["times"] > most:\n                most = pair["times"]\n                best = pair["next"]',
      '        if pair["word"] == word and pair["times"] >= most:\n            best, most = pair["next"], pair["times"]',
    ],
    wrong: [
      '        if pair["word"] == word:\n            best = pair["next"]',
      '        if pair["times"] > most:\n            best = pair["next"]\n            most = pair["times"]',
      '        if pair["word"] == word and pair["times"] > most:\n            best = pair["word"]\n            most = pair["times"]',
      '        best = "cat"',
      '        if pair["word"] == word and pair["times"] > most:\n            best = pair["next"]',
      "        if pair.word == word and pair.times > most:\n            best = pair.next\n            most = pair.times",
    ],
  },
  "what-comes-next step 4": {
    right: [
      '    word = guess(word)\n    story += " " + word',
      '    after = guess(word)\n    story = story + f" {after}"\n    word = after',
    ],
    wrong: [
      '    story = story + " " + guess(word)',
      "    word = guess(word)",
      '    story = story + " " + word\n    word = guess(word)',
      "    word = guess(word)\n    story = story + word",
    ],
  },
  "spin-the-wheel step 2": {
    right: [
      '        edge += option["chance"]\n        if edge > spin:\n            return option["name"]',
      '        if spin < edge + option["chance"]:\n            return option["name"]\n        edge = edge + option["chance"]',
    ],
    wrong: [
      '        if spin < option["chance"]:\n            return option["name"]',
      '        edge = edge + option["chance"]\n        if spin <= edge:\n            return option["name"]',
      '        edge = option["chance"]\n        if spin < edge:\n            return option["name"]',
      '        return "Luna"',
      '        if spin < edge:\n            return option["name"]\n        edge = edge + option["chance"]',
    ],
  },
  "spin-the-wheel step 3": {
    right: [
      "sharper = [c ** 2 / total * 100 for c in chances]",
      "for c in chances:\n    sharper.append(round(c * c * 100 / total))",
      "for i in range(len(chances)):\n    sharper.append(chances[i] * chances[i] / total * 100)",
    ],
    wrong: [
      "for c in chances:\n    sharper.append(c * c)",
      "for c in chances:\n    sharper.append(c / total * 100)",
      "for c in chances:\n    sharper.append(c * c / total)",
      "sharper = [78, 20, 2]",
      "for c in chances:\n    sharper = sharper.append(c * c / total * 100)",
    ],
  },
  "the-desk step 2": {
    right: [
      "desk = chat + [question]",
      "for i in range(len(chat)):\n    desk.append(chat[i])\ndesk.append(question)",
    ],
    wrong: [
      "desk.append(question)",
      "desk.append(question)\nfor m in chat:\n    desk.append(m)",
      "for m in chat:\n    desk.append(m)\n    desk.append(question)",
      "desk.append(chat)\ndesk.append(question)",
      "desk = chat + question",
    ],
  },
  "the-desk step 4": {
    right: [
      'for m in newest_first:\n    if used + m["tokens"] > room:\n        break\n    used += m["tokens"]\n    desk.append(m["says"])',
      'for m in newest_first:\n    used = used + m["tokens"]\n    if used <= room:\n        desk.append(m["says"])',
    ],
    wrong: [
      'for m in newest_first:\n    desk.append(m["says"])',
      'for m in newest_first:\n    if used < room:\n        desk.append(m["says"])\n        used = used + m["tokens"]',
      'for m in newest_first:\n    if used + m["tokens"] < room:\n        desk.append(m["says"])\n        used = used + m["tokens"]',
      'for m in newest_first:\n    if m["tokens"] <= room:\n        desk.append(m["says"])',
      'for m in newest_first:\n    if used + m["tokens"] <= room:\n        desk.append(m["says"])',
    ],
  },
  "sure-and-wrong step 2": {
    right: [
      "    return best or favorite",
      '    if best != "":\n        return best\n    return favorite',
      "    if not best:\n        best = favorite\n    return best",
      "    if most == 0:\n        return favorite\n    else:\n        return best",
    ],
    wrong: [
      "    return best",
      "    return favorite",
      '    if best == "":\n        return "I don\'t know"\n    return best',
      '    return "Paris"',
      "    if best == None:\n        return favorite\n    return best",
    ],
  },
  "checkpoint-basic step 2": {
    right: [
      'for m in log:\n    used = used + m["tokens"]\n    if used > room:\n        print(m["says"])',
      'full = False\nfor m in log:\n    if full or used + m["tokens"] > room:\n        full = True\n        print(m["says"])\n    else:\n        used += m["tokens"]',
    ],
    wrong: [
      'for m in log:\n    if m["tokens"] > room:\n        print(m["says"])',
      'for m in log:\n    if used + m["tokens"] <= room:\n        used += m["tokens"]\n        print(m["says"])',
      'for m in log:\n    if used + m["tokens"] < room:\n        used += m["tokens"]\n    else:\n        print(m["says"])',
      'for m in log:\n    print(m["says"])',
    ],
  },
  "checkpoint-basic step 3": {
    right: [
      'days = 0\ntimes = 0\nfor o in options:\n    if o["times"] > times:\n        times = o["times"]\n        days = o["days"]\nprint("You have", days, "days")',
      'best = max(options, key=lambda o: o["times"])\nprint(f"You have {best[\'days\']} days")',
    ],
    wrong: [
      'print("You have 30 days")',
      'days = 0\nfor o in options:\n    if o["days"] > days:\n        days = o["days"]\nprint(f"You have {days} days")',
      'number = options[1]["days"]\nprint(f"You have {number} days")',
      'print("You have 14 days")',
    ],
  },
}

export default Object.fromEntries(
  Object.entries(answers).map(([step, tries]) => [
    `how-llms-work/${step}, py`,
    tries,
  ])
)
