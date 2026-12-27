// Other answers to the Python steps. Every right one has to pass and every wrong one
// has to be refused. The wrong ones are what beginners really write.
export default {
  "python/values step 2": {
    right: [
      "print('Coffee')\nprint(6 * 5)",
      'print("Coffee")\nprint(5 + 5 + 5 + 5 + 5 + 5)',
      'print("Coffee")\ncups = 6\nprint(cups * 5)',
      "print(\"Coffee\") # it's text\nprint(5 * 6) # it's a sum",
      'print("Coffee")\nprint(f"{5 * 6}")',
    ],
    wrong: [
      'print("Coffee")\nprint(30)',
      "print(Coffee)\nprint(5 * 6)",
      'print("Coffee", 5 * 6)',
      'print("Coffee")\nprint("5 * 6")',
      'print("Coffee") # 5 * 6\nprint(30)',
    ],
  },
  "python/values step 4": {
    right: ["print(90/4)", "bill = 90\nprint(bill / 4)", "print(90 * 0.25)"],
    wrong: ["print(22.5)", "print(90 // 4)", "print(4 / 90)", "90 / 4"],
  },
  "python/variables step 2": {
    right: ["minutes=60", "minutes = 30 + 30", "minutes = 60 # an hour"],
    wrong: [
      "minutes = 45",
      "Minutes = 60",
      'minutes = "60"',
      "let minutes = 60",
      "minutes == 60",
    ],
  },
  "python/variables step 3": {
    right: [
      "visitors += 10",
      "visitors = 10 + visitors",
      "new = visitors + 10\nvisitors = new",
    ],
    wrong: [
      "visitors = 35",
      "visitors + 10",
      "visitors = 10",
      "visitors =+ 10",
    ],
  },
  "python/strings step 2": {
    right: [
      'print(item, "costs", price, "dollars")',
      'print(item + " costs " + str(price) + " dollars")',
      "text = f'{item} costs {price} dollars'\nprint(text)",
      'print("{} costs {} dollars".format(item, price))',
    ],
    wrong: [
      'print("Bread costs 3 dollars")',
      'print("{item} costs {price} dollars")',
      'print(item + " costs " + price + " dollars")',
      'print(f"{item} cost {price} dollars")',
    ],
  },
  "python/strings step 3": {
    right: [
      "used = len(message)\nprint(20 - used)",
      "free = 20 - len(message)\nprint(free)",
      'print(f"{20 - len(message)}")',
    ],
    wrong: [
      "print(len(message))",
      "print(11)",
      "print(20 - message)",
      "print(message.length)",
      "print(len(message) - 20)",
    ],
  },
  "python/decisions step 2": {
    right: [
      "if rain > 5:\n  print('Take an umbrella')",
      'if 5 < rain:\n    print("Take an umbrella")',
      'if rain <= 5:\n    pass\nelse:\n    print("Take an umbrella")',
      'if (rain > 5):\n    print("Take an umbrella")',
      'if rain > 5: print("Take an umbrella")',
    ],
    wrong: [
      'if rain >= 5:\n    print("Take an umbrella")',
      'print("Take an umbrella")',
      'if rain > 5\n    print("Take an umbrella")',
      'if rain > 5:\nprint("Take an umbrella")',
      'if rain == 8:\n    print("take an umbrella")',
    ],
  },
  "python/decisions step 4": {
    right: [
      'if weight > 5:\n    print("Large")\nelif weight > 1:\n    print("Medium")\nelse:\n    print("Small")',
      'if weight <= 1:\n    size = "Small"\nelif weight <= 5:\n    size = "Medium"\nelse:\n    size = "Large"\nprint(size)',
      'if weight <= 1:\n    print("Small")\nelse:\n    if weight <= 5:\n        print("Medium")\n    else:\n        print("Large")',
      'if weight <= 1:\n    print("Small")\nif weight > 1 and weight <= 5:\n    print("Medium")\nif weight > 5:\n    print("Large")',
    ],
    wrong: [
      'if weight < 1:\n    print("Small")\nelif weight < 5:\n    print("Medium")\nelse:\n    print("Large")',
      'if weight <= 5:\n    print("Medium")\nelif weight <= 1:\n    print("Small")\nelse:\n    print("Large")',
      'if weight <= 1:\n    print("Small")\nif weight <= 5:\n    print("Medium")\nelse:\n    print("Large")',
      'print("Medium")',
    ],
  },
  "python/indentation step 3": {
    right: [
      'if booked != "no":\n    print("Your table is ready")\n\nprint("Enjoy your meal")',
      'if booked == "yes":\n    print("Your table is ready")\n    print("Enjoy your meal")\nelse:\n    print("Enjoy your meal")',
      "if booked == 'yes':\n  print('Your table is ready')\nprint('Enjoy your meal')",
    ],
    wrong: [
      'if booked == "yes":\n    print("Your table is ready")\n    print("Enjoy your meal")',
      'print("Your table is ready")\nprint("Enjoy your meal")',
      'if booked == yes:\n    print("Your table is ready")\nprint("Enjoy your meal")',
      'if booked:\n    print("Your table is ready")\nprint("Enjoy your meal")',
    ],
  },
  "python/indentation step 4": {
    right: [
      '    print("Too heavy")\n    if weight >= 31:\n        print("Needs two people")',
      '  print("Too heavy")\n  if weight > 30:\n    print("Needs two people")',
      '    if weight > 30:\n        print("Too heavy")\n        print("Needs two people")\n    else:\n        print("Too heavy")',
    ],
    wrong: [
      '    print("Too heavy")\nif weight > 30:\n    print("Need two people")',
      '    print("Too heavy")\n    print("Needs two people")',
      '    print("Too heavy")\n    if weight > 30:\n    print("Needs two people")',
      '    print("Too heavy")\n    if weight >= 30:\n        print("Needs two people")',
      '    if weight > 30:\n        print("Too heavy")\n        print("Needs two people")',
      'print("Too heavy")\nif weight > 30:\n    print("Needs two people")',
    ],
  },
  "python/both-either-not step 2": {
    right: [
      'if minutes <= 120 and member:\n    print("Free")\nelse:\n    print("Please pay")',
      'if member == True and minutes < 121:\n    print("Free")\nelse:\n    print("Please pay")',
      'if not member or minutes > 120:\n    print("Please pay")\nelse:\n    print("Free")',
      'if member:\n    if minutes <= 120:\n        print("Free")\n    else:\n        print("Please pay")\nelse:\n    print("Please pay")',
    ],
    wrong: [
      'if member and minutes < 120:\n    print("Free")\nelse:\n    print("Please pay")',
      'if member or minutes <= 120:\n    print("Free")\nelse:\n    print("Please pay")',
      'if member && minutes <= 120:\n    print("Free")\nelse:\n    print("Please pay")',
      'if member:\n    print("Free")\nelse:\n    print("Please pay")',
    ],
  },
  "python/both-either-not step 3": {
    right: [
      'if not (holiday or teacher_ill):\n    print("Lesson today")',
      'if holiday == False and teacher_ill == False:\n    print("Lesson today")',
      'if holiday or teacher_ill:\n    pass\nelse:\n    print("Lesson today")',
    ],
    wrong: [
      'if not holiday or not teacher_ill:\n    print("Lesson today")',
      'if not holiday and teacher_ill:\n    print("Lesson today")',
      'if !holiday and !teacher_ill:\n    print("Lesson today")',
      'if not holiday:\n    print("Lesson today")',
      'if holiday == teacher_ill:\n    print("Lesson today")',
    ],
  },
  "python/lists step 3": {
    right: [
      "playlist.append('Halo')",
      'playlist = playlist + ["Halo"]',
      'song = "Halo"\nplaylist.append(song)',
      "playlist += ['Halo']",
    ],
    wrong: [
      "playlist.append(Halo)",
      'playlist.push("Halo")',
      'playlist = ["Halo"]',
      'playlist[2] = "Halo"',
      'playlist = playlist.append("Halo")',
      'playlist.insert(0, "Halo")',
    ],
  },
  "python/lists step 4": {
    right: [
      'print(stops[0], "to", stops[-1])',
      'print(stops[0] + " to " + stops[len(stops) - 1])',
      "first = stops[0]\nlast = stops[-1]\nprint(f'{first} to {last}')",
    ],
    wrong: [
      'print(f"{stops[0]} to {stops[2]}")',
      'print(f"{stops[1]} to {stops[-1]}")',
      'print("Park to Station")',
      'print(f"{stops[0]} to {stops[len(stops)]}")',
      "print(stops[0], stops[-1])",
    ],
  },
  "python/loops step 2": {
    right: [
      'for p in patients:\n    print(p + ", come in")',
      'for name in patients:\n    text = f"{name}, come in"\n    print(text)',
      'for i in range(len(patients)):\n    print(f"{patients[i]}, come in")',
    ],
    wrong: [
      'print("Ana, come in")\nprint("Budi, come in")',
      'for patient in patients:\n    print(f"{patients}, come in")',
      'for patient in patients:\nprint(f"{patient}, come in")',
      'for patient in patients:\n    print(patient, ", come in")',
      "for (patient of patients):\n    print(patient)",
    ],
  },
  "python/loops step 3": {
    right: [
      "for n in steps:\n    total += n",
      "for day in steps:\n    total = day + total",
      "total = sum(steps)",
      "i = 0\nwhile i < len(steps):\n    total = total + steps[i]\n    i = i + 1",
    ],
    wrong: [
      "for day in steps:\n    total = day",
      "for day in steps:\n    total = total + 1",
      "for day in steps:\ntotal = total + day",
      "total = 13500",
      "for day in steps:\n    total + day",
    ],
  },
  "python/loops step 5": {
    right: [
      "for day in steps:\n    if day > 5000:\n        busy += 1",
      "for n in steps:\n    if n <= 5000:\n        continue\n    busy = busy + 1",
      "busy = len([d for d in steps if d > 5000])",
    ],
    wrong: [
      "for day in steps:\n    if day >= 5000:\n        busy = busy + 1",
      "for day in steps:\n    if day > 5000:\n        busy = busy + day",
      "for day in steps:\n    if day > 5000:\n        busy = 1",
      "for day in steps:\n    busy = busy + 1",
      "for day in steps:\n    if day > 5000:\n    busy = busy + 1",
    ],
  },
  "python/range step 3": {
    right: [
      'for n in range(rows):\n    print(f"Row {n + 1}")',
      'for i in range(1, rows + 1):\n    print("Row", i)',
      'n = 1\nwhile n <= rows:\n    print(f"Row {n}")\n    n = n + 1',
    ],
    wrong: [
      'for n in range(rows):\n    print(f"Row {n}")',
      'for n in range(1, rows):\n    print(f"Row {n}")',
      'print("Row 1")\nprint("Row 2")\nprint("Row 3")',
      'for n in rows:\n    print(f"Row {n}")',
      'for n in range(1, rows + 1):\n    print(f"Row{n}")',
    ],
  },
  "python/range step 4": {
    right: [
      "for m in range(1, months + 1):\n    saved += 50\n    print(saved)",
      "for m in range(months):\n    print(saved + 50 * (m + 1))",
      "for month in range(0, months):\n    saved = saved + 50\n    print(saved)",
    ],
    wrong: [
      "for m in range(months):\n    print(saved)\n    saved = saved + 50",
      "for m in range(months):\n    saved = saved + 50\nprint(saved)",
      "for m in range(1, months + 1):\n    print(50 * m)",
      "for m in range(months - 1):\n    saved = saved + 50\n    print(saved)",
    ],
  },
  "python/functions step 2": {
    right: [
      "    return 60 * hours + minutes",
      "    total = hours * 60\n    total = total + minutes\n    return total",
      "  return minutes + hours * 60",
    ],
    wrong: [
      "    print(hours * 60 + minutes)",
      "    hours * 60 + minutes",
      "    return hours + minutes",
      "    return 135",
      "return hours * 60 + minutes",
    ],
  },
  "python/functions step 3": {
    right: [
      "    if age < 12:\n        return 20\n    if age >= 65:\n        return 20\n    return 50",
      "    if age >= 12 and age < 65:\n        return 50\n    else:\n        return 20",
      "    price = 50\n    if age < 12 or age > 64:\n        price = 20\n    return price",
      "    return 20 if age < 12 or age >= 65 else 50",
    ],
    wrong: [
      "    if age <= 12 or age >= 65:\n        return 20\n    return 50",
      "    if age < 10 or age == 65:\n        return 20\n    return 50",
      "    if age < 12 or age > 65:\n        return 20\n    return 50",
      "    if age < 12 and age >= 65:\n        return 20\n    return 50",
      "    if age < 12 or age >= 65:\n        print(20)\n    else:\n        print(50)",
    ],
  },
  "python/functions step 4": {
    right: [
      'def greet(person):\n    return "Good morning, " + person',
      'def greet(name):\n    text = f"Good morning, {name}"\n    return text',
      "def greet(n):\n  return f'Good morning, {n}'",
    ],
    wrong: [
      'def greet(name):\n    print(f"Good morning, {name}")',
      'def greet(name):\n    return "Good morning, Budi"',
      'def greet():\n    return "Good morning"',
      'def greet(name)\n    return f"Good morning, {name}"',
      "function greet(name) {\n    return name\n}",
    ],
  },
  "python/dictionaries step 2": {
    right: [
      "book['shelf'] = 12",
      'book.update({"shelf": 12})',
      'place = "shelf"\nbook[place] = 12',
    ],
    wrong: [
      "book[shelf] = 12",
      "book.shelf = 12",
      'book["shelf"] = "12"',
      'book.append("shelf", 12)',
      'book = {"shelf": 12}',
      'book["shelf"] == 12',
    ],
  },
  "python/dictionaries step 3": {
    right: [
      'print(report["city"], "is", report["temp"], "degrees")',
      "print(f\"{report['city']} is {report['temp']} degrees\")",
      'print(f"{report["city"]} is {report["temp"]} degrees")',
      'print(report["city"] + " is " + str(report["temp"]) + " degrees")',
    ],
    wrong: [
      'print("Malang is 19 degrees")',
      'print(f"{city} is {temp} degrees")',
      "print(f'{report.city} is {report.temp} degrees')",
      'print(report["city"] + " is " + report["temp"] + " degrees")',
      'print(f"{report[0]} is {report[1]} degrees")',
    ],
  },
  "python/dictionaries step 6": {
    right: [
      "for p in plants:\n    if p['days'] > 3:\n        print(p['name'])",
      'for plant in plants:\n    name = plant["name"]\n    days = plant["days"]\n    if days >= 4:\n        print(name)',
      'for i in range(len(plants)):\n    if plants[i]["days"] > 3:\n        print(plants[i]["name"])',
    ],
    wrong: [
      'for plant in plants:\n    if plant["days"] >= 3:\n        print(plant["name"])',
      'for plant in plants:\n    print(plant["name"])',
      'for plant in plants:\n    if plant["days"] > 3:\n        print(plant)',
      "for plant in plants:\n    if plant.days > 3:\n        print(plant.name)",
      'print("Fern")\nprint("Rose")',
    ],
  },
  "python/checkpoint-basic step 2": {
    right: [
      "    cost = 6\n    if kilos > 2:\n        cost = kilos * 3\n    if express:\n        return cost + 5\n    return cost",
      "    if kilos < 2:\n        kilos = 2\n    if express == True:\n        return kilos * 3 + 5\n    else:\n        return kilos * 3",
      "    cost = max(kilos, 2) * 3\n    if express:\n        cost += 5\n    return cost",
    ],
    wrong: [
      "    cost = kilos * 3\n    if express:\n        cost = cost + 5\n    return cost",
      "    if kilos < 2:\n        kilos = 2\n        cost = kilos * 3\n    if express:\n        cost = cost + 5\n    return cost",
      "    if kilos < 2:\n        kilos = 2\n    cost = kilos * 3\n    if express:\n        cost = cost + 5\n    print(cost)",
      "    if kilos == 1:\n        kilos = 2\n    cost = kilos * 3\n    if express:\n        cost = cost + 5\n    return cost",
      "    if kilos < 2:\n        return 6\n    cost = kilos * 3\n    if express:\n        cost = cost + 5\n    return cost",
    ],
  },
  "python/checkpoint-basic step 3": {
    right: [
      "for o in orders:\n    if o['ready'] == True and o['paid'] == False:\n        waiting.append(o['name'])",
      'for order in orders:\n    if order["ready"]:\n        if not order["paid"]:\n            waiting.append(order["name"])',
      'waiting = [o["name"] for o in orders if o["ready"] and not o["paid"]]',
    ],
    wrong: [
      'for order in orders:\n    if order["ready"] and order["paid"]:\n        waiting.append(order["name"])',
      'for order in orders:\n    if order["ready"] or not order["paid"]:\n        waiting.append(order["name"])',
      'for order in orders:\n    if order["ready"] and not order["paid"]:\n        waiting.append(order)',
      'for order in orders:\n    if order["ready"] and not order["paid"]:\n        waiting = order["name"]',
      'for order in orders:\n    if not order["paid"]:\n        waiting.append(order["name"])',
    ],
  },
  "python/checkpoint-basic step 4": {
    right: [
      'total = 0\nfor i in range(len(orders)):\n    order = orders[i]\n    cost = price(order["kilos"], order["express"])\n    total += cost\n    print(f"{i + 1}. {order[\'name\']}: {cost}")\nprint("Total:", total)',
      'n = 1\ntotal = 0\nfor order in orders:\n    cost = price(order["kilos"], order["express"])\n    print(str(n) + ". " + order["name"] + ": " + str(cost))\n    n = n + 1\n    total = total + cost\nprint(f"Total: {total}")',
      'total = 0\nfor n, order in enumerate(orders, 1):\n    cost = price(order["kilos"], order["express"])\n    total = total + cost\n    print(f"{n}. {order["name"]}: {cost}")\nprint(f"Total: {total}")',
    ],
    wrong: [
      'print("1. Ana: 12")\nprint("2. Budi: 11")\nprint("Total: 23")',
      'number = 0\ntotal = 0\nfor order in orders:\n    name = order["name"]\n    cost = price(order["kilos"], order["express"])\n    total = total + cost\n    print(f"{number}. {name}: {cost}")\n    number = number + 1\nprint(f"Total: {total}")',
      'number = 0\ntotal = 0\nfor order in orders:\n    number = number + 1\n    name = order["name"]\n    cost = price(order["kilos"], order["express"])\n    total = total + cost\n    print(f"{number}. {name}: {cost}")\n    print(f"Total: {total}")',
      'number = 0\ntotal = 0\nfor order in orders:\n    number = number + 1\n    name = order["name"]\n    cost = order["kilos"] * 3\n    total = total + cost\n    print(f"{number}. {name}: {cost}")\nprint(f"Total: {total}")',
    ],
  },
}
