import { defineLevel } from "../types"

const HASH = `function hash(text) {
  let n = 7
  for (const ch of text) n = (n * 31 + ch.charCodeAt(0)) % 1000003
  return n
}`

export const advanced = defineLevel({
  id: "advanced",
  goal: "name what each choice costs, and read an outage well enough to change the design",
  needs: "System design Intermediate",
  lessons: [
    {
      slug: "split-the-data",
      title: "Split the data",
      summary: "The key you split by decides what gets easy and what gets hard",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Four books instead of one",
          body: "Every drink at the fair is paid in Loket now, and one database can't write that fast. Copies don't help: each has to do every write too. So split the data over several databases, called shards. A rule says what goes where, like the letter a name starts with. Pick it badly, and one of them still does nearly everything.",
          figure: "four-books",
        },
        {
          kind: "load",
          title: "Which rule",
          prompt:
            "280 payments a second at eight shows, and the bar at one show sells far more than the rest. You can split the payments by show or by buyer. Try both with the same number of databases, and look at the fullest one. (A database of this fair writes 100 a second. Real ones do far more, so measure before you split)",
          world: {
            seconds: 60,
            crowd: [
              [0, 60],
              [10, 280],
              [45, 60],
            ],
            server: 100,
            db: 100,
            patience: 8,
            pages: 8,
            writes: 1,
          },
          start: { servers: 4, shards: 1, key: 0 },
          knobs: { shards: [1, 2, 3, 4, 6], key: [0, 1] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "full", most: 85 },
            { metric: "parts", most: 9 },
          ],
          solution: { shards: 4, key: 1 },
          hints: [
            "Add databases while you split by show. Does the fullest one get any quieter?",
            "All payments of one show land in the same database, however many you have. Is there something that's more spread out?",
            "Four databases, split by buyer. No buyer is as busy as a famous show",
          ],
        },
        {
          kind: "write",
          title: "Everything of one buyer together",
          prompt:
            "Write the inside of `shardOf`: in which of `count` databases does this order go? All orders of one buyer have to end up in the same one. `hash` turns a text into a number, always the same one for the same text",
          lang: "js",
          before: `${HASH}\n\nfunction shardOf(order, count) {`,
          after:
            '}\n\nconst orders = [\n  { id: 1, buyer: "ana", show: "Magic" },\n  { id: 2, buyer: "budi", show: "Magic" },\n  { id: 3, buyer: "ana", show: "Fire" },\n]\nconst [a, b, c] = orders.map((order) => shardOf(order, 4))\nconsole.log(a === c, a === b)',
          solution: "  return hash(order.buyer) % count",
          expected: "true false",
          cases: [
            {
              when: "a hundred people buy the same show",
              after:
                '}\n\nconst used = new Set()\nlet wrong = 0\nfor (let i = 0; i < 100; i++) {\n  const shard = shardOf({ id: i, buyer: `guest ${i}`, show: "Magic" }, 5)\n  used.add(shard)\n  if (!(shard >= 0 && shard < 5)) wrong = wrong + 1\n}\nconsole.log(used.size, wrong)',
              expected: "5 0",
            },
            {
              when: "one person buys a hundred things",
              after:
                '}\n\nconst used = new Set()\nfor (let i = 0; i < 100; i++) used.add(shardOf({ id: i, buyer: "siti", show: `show ${i}` }, 5))\nconsole.log(used.size)',
              expected: "1",
            },
          ],
          hints: [
            "What do two orders of the same buyer have in common? That's what the rule has to look at",
            "The hash of the buyer is a big number. You need one from 0 up to count, like a bucket in a hash table",
            "Return hash(order.buyer) % count",
          ],
        },
        {
          kind: "sort",
          title: "One database or all of them",
          question:
            "The payments and tickets are split by buyer now. How many databases does each question have to go to?",
          groups: ["Just one", "All of them"],
          items: [
            {
              text: "Show Ana her tickets",
              group: 0,
              why: "Her name says where to look, and everything of hers is there",
            },
            {
              text: "How many tickets has the magic show sold?",
              group: 1,
              why: "Its buyers are spread out, so everybody has to count their own part, and then you add it up",
            },
            {
              text: "Who has seat 14 of the magic show?",
              group: 1,
              why: "You know the seat and not the person. So seats are better split by show, or two databases could each sell this one",
            },
            {
              text: "Put another drink on Budi's bill",
              group: 0,
              why: "It's about one buyer, and his bill is in one place",
            },
            {
              text: "The ten people who spent most tonight",
              group: 1,
              why: "Each part has a top ten of its own, and only together do they make the real one",
            },
          ],
          hint: "Does the question say which buyer it's about?",
        },
        {
          kind: "essay",
          title: "Split it now",
          question:
            'Loket has one database, 40% busy at its peak, and grows about 10% a year. A teammate wants to split it into eight shards now, "because later it\'s harder". What do you advise? And when would you do it, and by which key?',
          points: [
            "Gives a reason that fits the numbers: at 40% and 10% a year there's room for years (a cheaper step first also counts). Choosing the key now and splitting later is fine too",
            "Names something that splitting costs every day, like questions that go to all shards, changes that touch two shards, or more to run",
            "Names when to do it, like when the writes don't fit in one machine anymore, and a key with a reason why it spreads the work or keeps together what belongs together",
          ],
          sample:
            "I'd wait. At 40% and 10% growth a year this takes years to fill up, and before that we can get a bigger machine or ask it less. Splitting isn't free. A report over all shows then has to ask eight databases, and that every day. I'd do it when the writes really don't fit in one machine anymore, because copies don't help with that. Then I'd split the payments by buyer, because no buyer is as busy as a famous show. The seats I'd keep together per show, or two shards could sell the same one.",
        },
      ],
    },
    {
      slug: "move-as-little-as-you-can",
      title: "Move as little as you can",
      summary: "Add a database without carrying everything around",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A carousel with names",
          body: "Four databases are full, so you add a fifth. With `hash % 5` instead of `hash % 4` nearly everything belongs somewhere else, and has to move. So think of a carousel. The databases stand around it, and each key walks on to the first one it meets. Put a new one in between, and only the keys right before it move. That's consistent hashing.",
          figure: "carousel",
        },
        {
          kind: "write",
          title: "How many have to move",
          prompt:
            "Write what comes in the loop. A key lives in database `key % old`, and after the change in `key % next`. Count the keys that end up somewhere else",
          lang: "js",
          before:
            "function moved(keys, old, next) {\n  let count = 0\n  for (const key of keys) {",
          after:
            "  }\n  return count\n}\n\nconst keys = Array.from({ length: 1000 }, (_, i) => i)\nconsole.log(moved(keys, 4, 5))",
          solution: "    if (key % old !== key % next) count = count + 1",
          expected: "800",
          cases: [
            {
              when: "the number of databases doubles",
              after:
                "  }\n  return count\n}\n\nconst keys = Array.from({ length: 1000 }, (_, i) => i)\nconsole.log(moved(keys, 4, 8))",
              expected: "500",
            },
            {
              when: "nothing changes",
              after:
                "  }\n  return count\n}\n\nconst keys = Array.from({ length: 1000 }, (_, i) => i)\nconsole.log(moved(keys, 4, 4))",
              expected: "0",
            },
          ],
          hints: [
            "For each key: where was it, and where should it be now?",
            "It only has to move when those two aren't the same",
            "If key % old is not key % next, make count 1 bigger",
          ],
        },
        {
          kind: "write",
          title: "Walk to the next one",
          prompt:
            "The carousel has places 0 to 99. `ring` has the databases, sorted by their place `at`. A key belongs to the first one at its own `spot` or after it. Past the last one, it goes around to the first. Write the inside of `ownerOf`, so it gives back the `name`",
          lang: "js",
          before:
            'const ring = [\n  { at: 12, name: "red" },\n  { at: 45, name: "blue" },\n  { at: 80, name: "gold" },\n]\n\nfunction ownerOf(spot) {',
          after:
            "}\n\nconsole.log(ownerOf(20), ownerOf(45), ownerOf(46), ownerOf(90))",
          solution:
            "  for (const db of ring) if (db.at >= spot) return db.name\n  return ring[0].name",
          expected: "blue blue gold red",
          cases: [
            {
              when: "a new one stands at 60",
              before:
                'const ring = [\n  { at: 12, name: "red" },\n  { at: 45, name: "blue" },\n  { at: 60, name: "pink" },\n  { at: 80, name: "gold" },\n]\n\nfunction ownerOf(spot) {',
              expected: "blue blue pink red",
            },
            {
              when: "it's right at the start",
              after: "}\n\nconsole.log(ownerOf(0), ownerOf(12), ownerOf(99))",
              expected: "red red red",
            },
          ],
          hints: [
            "Walk along the ring from the start. When can you stop?",
            "The first one with an at that isn't before your spot is the one. And what if you get to the end without finding any?",
            "Loop over ring and return db.name as soon as db.at >= spot. After the loop, return ring[0].name",
          ],
        },
        {
          kind: "quiz",
          title: "One of them leaves",
          question:
            "Five databases stand on the ring, each at one place. One breaks and is taken out. Who gets its keys?",
          options: [
            "The other four, and each of them gets about a quarter",
            "The one that had the fewest keys, so that it evens out",
            "The next one on the ring, which has twice as much now",
          ],
          answer: 2,
          why: "Its keys walk on, and all of them meet the same one, which may be the next to break. So every database stands on the ring many times, in lots of small places. Then what it leaves behind is spread over all the others, and a new one helps all of them. The ring only says who's next. The data itself is only there if you kept a copy",
        },
        {
          kind: "quiz",
          title: "Do you need a ring",
          question:
            "Many databases don't use a ring. They cut the data in, say, 1,000 small pieces, and keep a list of which piece is where. What does that list give you, and what does it cost?",
          options: [
            "You can move one busy piece, but everybody needs the right list",
            "You save the trip to the database, but the list has to fit in memory",
            "You can add a database without moving data, but the list keeps growing",
          ],
          answer: 0,
          why: "Both ways move only a small part. With a list you choose what moves, for example the piece with the famous show. With a ring the rule decides and there's no list. But whoever has an old list asks in the wrong place, so somebody has to keep it and hand it out",
        },
      ],
    },
    {
      slug: "when-the-network-splits",
      title: "When the network splits",
      summary: "Go on and risk being wrong, or stop and be right",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Two gates and a dead phone",
          body: "The fair has two gates, and they phone each other for every ticket. Then the line goes dead. Somebody shows a ticket. Let them in, and maybe that ticket was used at the other gate already. Send them away, and maybe you refuse an honest visitor. That's a partition, and it happens to databases too. Either you go on, or you stay right.",
          figure: "two-gates",
        },
        {
          kind: "quiz",
          title: "Pick two of three",
          question:
            'You may have heard: consistent (everybody reads the newest), available (everybody gets an answer), or safe against a cut network, pick two. "We pick the first two," says a teammate. "Our network is good." What do you say?',
          options: [
            "That's right, as long as you pay for a good network",
            "The cut isn't yours to pick, only what you do then",
            "It's better to pick the last two, because those are safest",
          ],
          answer: 1,
          why: "Cables, switches and settings fail in every network. As long as it works you can be right and available. The choice only comes when two halves can't reach each other, and then each question gets an old answer or none. In 2018 a cut of 43 seconds gave GitHub 24 hours of trouble, because both sides had taken changes the other one didn't have",
        },
        {
          kind: "sort",
          title: "For each one apart",
          question:
            "Loket runs in two places, and they can't reach each other. What do you want in both of them, for each part, until the line is back?",
          groups: ["Keep going", "Better stop"],
          items: [
            {
              text: "Reading the program of tonight",
              group: 0,
              why: "An hour-old program helps people a lot more than an error",
            },
            {
              text: "Selling the very last seat of the magic show",
              group: 1,
              why: "The other place has the same one, and you can't make a second chair",
            },
            {
              text: "Putting things in a cart",
              group: 0,
              why: "Two carts can be put together later, and it gets checked again when somebody pays",
            },
            {
              text: "Hearts for a photo",
              group: 0,
              why: "Both halves count their own, and later you add them up",
            },
            {
              text: "Changing the bank account that the band gets paid to",
              group: 1,
              why: "Money to the wrong account is hard to get back, and nobody minds if this waits an hour",
            },
          ],
          hint: "Can you put it right later, and what does that cost compared with an hour of nothing?",
        },
        {
          kind: "write",
          title: "Something in between",
          prompt:
            "There's often a third way: go on, but with a limit. All booths know that there were `left` seats at the last moment the line worked. Until it's back, every booth may sell its own equal share of those, and not one more. Write the inside of `maySell`, for a booth that `sold` this many since then. `Math.floor` rounds down",
          lang: "js",
          before: "function maySell(sold, left, booths) {",
          after: "}\n\nconsole.log(maySell(19, 40, 2), maySell(20, 40, 2))",
          solution: "  return sold < Math.floor(left / booths)",
          expected: "true false",
          cases: [
            {
              when: "it doesn't divide evenly",
              after: "}\n\nconsole.log(maySell(3, 11, 3), maySell(2, 11, 3))",
              expected: "false true",
            },
            {
              when: "there are fewer seats than booths",
              after: "}\n\nconsole.log(maySell(0, 2, 3))",
              expected: "false",
            },
          ],
          hints: [
            "How many may one booth sell, when they share what's left?",
            "It's left divided by booths. With 11 seats and 3 booths, rounding up would sell 12",
            "Return whether sold is less than Math.floor(left / booths)",
          ],
        },
        {
          kind: "essay",
          title: "The gate decides",
          question:
            "You write the rules for the two gates. The line is dead, there are 3,000 people in front, and each gate has a list from five minutes ago with all sold tickets, and which were used. Do you let people in or not? Give your rule, what can go wrong with it, and what you do when the line is back.",
          points: [
            "Makes a choice and gives the reason, by comparing what goes wrong when you let people in with what goes wrong when you stop. Both are fine",
            "Names something that can go wrong with their own choice, like one ticket used at both gates, a ticket that was sold in the last five minutes and isn't on the list, or thousands of honest people waiting outside",
            "Says what happens when the line is back, like comparing the two lists and dealing with tickets that were used twice, or letting everybody in if they had stopped",
          ],
          sample:
            "I let people in if their ticket is on the list and wasn't used at my gate. A few could get in twice with one ticket, one at each gate. That costs us a few seats of standing room. Stopping would leave 3,000 people outside, and nearly all of them are honest. Each gate writes down every ticket it let in, with the time. When the line is back we put the lists together and see which tickets were used twice, and call those buyers. If this were a bank safe and not a fair, I'd stop.",
        },
      ],
    },
    {
      slug: "how-many-must-agree",
      title: "How many must agree",
      summary: "Every copy you wait for makes it safer and slower",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Ask more than one",
          body: "Databases die, so Loket keeps each order in three. When is it saved: once one has it, or all three? If two write it down, and you ask two when you read, one of those always knows the newest: two groups of two can't fit in three without sharing one. That's a quorum. With a cut network, the side with two can go on.",
        },
        {
          kind: "write",
          title: "Do they meet",
          prompt:
            "There are `copies` in total. A change is saved once `writes` of them have it, and to read you ask `reads` of them. Write the inside of `meets`: is there always at least one in both groups?",
          lang: "js",
          before: "function meets(copies, writes, reads) {",
          after:
            "}\n\nconsole.log(meets(3, 2, 2), meets(3, 1, 1), meets(3, 3, 1))",
          solution: "  return writes + reads > copies",
          expected: "true false true",
          cases: [
            {
              when: "there are five",
              after:
                "}\n\nconsole.log(meets(5, 3, 3), meets(5, 3, 2), meets(5, 1, 5))",
              expected: "true false true",
            },
          ],
          hints: [
            "Draw three circles, and pick two and then two again. Can you do it without picking one twice?",
            "If both groups fit next to each other, they don't have to meet. When don't they fit?",
            "Return whether writes + reads is more than copies",
          ],
        },
        {
          kind: "write",
          title: "Who's the newest",
          prompt:
            "You asked two, and they say different things. Every change gets a higher `version`. Write what comes in the loop, so `best` ends up as the answer with the highest version",
          lang: "js",
          before:
            "function newest(answers) {\n  let best = answers[0]\n  for (const answer of answers) {",
          after:
            '  }\n  return best.seat\n}\n\nconsole.log(newest([\n  { seat: "free", version: 6 },\n  { seat: "Ana", version: 7 },\n]))',
          solution: "    if (answer.version > best.version) best = answer",
          expected: "Ana",
          cases: [
            {
              when: "the newest comes first",
              after:
                '  }\n  return best.seat\n}\n\nconsole.log(newest([\n  { seat: "Budi", version: 12 },\n  { seat: "free", version: 9 },\n  { seat: "Ana", version: 11 },\n]))',
              expected: "Budi",
            },
            {
              when: "the newest is in the middle",
              after:
                '  }\n  return best.seat\n}\n\nconsole.log(newest([\n  { seat: "free", version: 5 },\n  { seat: "Ana", version: 8 },\n  { seat: "Budi", version: 6 },\n]))',
              expected: "Ana",
            },
          ],
          hints: [
            "Compare each answer with the best one so far. A higher version was written later",
            "What tells you that one is newer than another? Not the order they came in",
            "If answer.version is more than best.version, make best this answer",
          ],
        },
        {
          kind: "quiz",
          title: "All three, to be sure",
          question:
            "A teammate wants a change to be saved only when all three copies have it. Reading can then ask just one. What does that cost?",
          options: [
            "Reading gets slower, because you never know which copy is the newest",
            "More room, because every change is now kept three times and not two",
            "One copy that's down is enough to stop every change",
          ],
          answer: 2,
          why: "Every change waits for the slowest of the three, and any one that's down stops them all. With two of three, one may be missing. It's a dial: more to wait for when you write is less when you read, and the other way around",
        },
        {
          kind: "quiz",
          title: "Far away",
          question:
            "The three copies are in Jakarta, Tokyo and London, so a fire can't take them all. A change made in Jakarta counts once Jakarta and one other have it. Tokyo answers after 70 milliseconds. What did you buy?",
          options: [
            "Safety, and every change takes at least 70 ms longer",
            "Safety, and it takes 70 ms longer only on the day of a fire",
            "Speed, because changes are spread over three places",
          ],
          answer: 0,
          why: "The price is paid on every change, not only on the bad day. If you don't wait for Tokyo, changes are quick, and when Jakarta burns down you lose the last moment. People argue about partitions, but this trade between quick and sure is there all day long",
        },
        {
          kind: "sort",
          title: "Turn the dial",
          question:
            "Three copies. You can write to one and read from one, which is quick. Or write to two and read from two, so one may die and you still find the newest. What fits?",
          groups: ["One is enough", "Two and two"],
          items: [
            {
              text: "Somebody tapped a heart under a photo",
              group: 0,
              why: "If one gets lost when a machine dies, nobody will ever know",
            },
            {
              text: "Somebody paid for a drink",
              group: 1,
              why: "Forgetting this means money that's gone. For the last seat even this isn't enough: there one copy has to decide who was first",
            },
            {
              text: "Where a visitor stands on the map, sent every five seconds",
              group: 0,
              why: "The next one is on its way already, so losing one changes nothing",
            },
            {
              text: "A new password",
              group: 1,
              why: "Read from one that missed it, and the old password still works for the thief it was changed for",
            },
          ],
          hint: "What happens if the last second of this gets lost?",
        },
      ],
    },
    {
      slug: "try-again-gently",
      title: "Try again, gently",
      summary: "Retries can save a request, or finish off a sick server",
      minutes: 14,
      blocks: [
        {
          kind: "read",
          title: "Everybody knocks harder",
          body: "The clerk faints for a few seconds. Everybody in line knocks again, and again. When she's back there are five times as many knocks as people, and she does them all, also for who already left. So nobody gets help in time, and they knock on. Why she fell is long over, but it stays broken by itself. Only fewer knocks end it.",
          figure: "knocking",
        },
        {
          kind: "load",
          title: "A short hiccup",
          prompt:
            "The only server is gone for 4 seconds, and comes back. There's no money for a second one. Without retries, whoever came in those seconds is lost. Find out how the app has to try again, so that hardly anybody notices. These people only look around, so it's safe to ask twice",
          world: {
            seconds: 90,
            crowd: [[0, 60]],
            server: 100,
            db: 400,
            patience: 4,
            dies: { part: "server", at: 20, seconds: 4 },
          },
          start: { servers: 1, retries: 0, pause: 0 },
          knobs: { retries: [0, 1, 3, 5], pause: [0, 1], servers: [1, 2] },
          goals: [
            { metric: "failed", most: 1 },
            { metric: "parts", most: 2 },
          ],
          solution: { retries: 3, pause: 1, servers: 1 },
          hints: [
            "Try again a few times first. How long do those tries last together, without a pause?",
            "Five tries within half a second are all over before the server is back",
            "Three tries, with a pause that gets longer each time",
          ],
        },
        {
          kind: "write",
          title: "Not all at the same time",
          prompt:
            "Write the inside of `pause`: how many seconds to wait before the next try. After 0 tries that's at most 1 second, and it doubles every time: 2, 4, 8, but never more than `MOST`. Then take a random part of that, so not everybody comes back at once: `dice` is a number from 0 to 1. `2 ** 3` is 2 times 2 times 2",
          lang: "js",
          before: "const MOST = 20\n\nfunction pause(tries, dice) {",
          after: "}\n\nconsole.log(pause(0, 1), pause(3, 1), pause(3, 0.5))",
          solution: "  return Math.min(MOST, 2 ** tries) * dice",
          expected: "1 8 4",
          cases: [
            {
              when: "it has failed many times",
              after:
                "}\n\nconsole.log(pause(10, 1), pause(10, 0.25), pause(5, 0.5))",
              expected: "20 5 10",
            },
          ],
          hints: [
            "Three parts: doubling, a limit, and a random part of it",
            "Doubling is 2 ** tries. Math.min(a, b) keeps it under the limit. Do the limit first, then the dice",
            "Return Math.min(MOST, 2 ** tries) times dice",
          ],
        },
        {
          kind: "load",
          title: "It stays broken",
          prompt:
            "The server can do 100 a second, and 75 come. For ten seconds it's 260, and then it's 75 again. But it never gets better, because every app tries five more times. Find out what gets it out of there, and what doesn't. What you pay is in the goals: some people are told to come back later",
          world: {
            seconds: 120,
            crowd: [
              [0, 75],
              [20, 260],
              [30, 75],
            ],
            server: 100,
            db: 400,
            patience: 4,
          },
          start: { servers: 1, retries: 5, pause: 1, limit: 0 },
          knobs: { retries: [0, 1, 3, 5], limit: [0, 50, 90, 300] },
          goals: [
            { metric: "failed", most: 2 },
            { metric: "turned", most: 30 },
            { metric: "parts", most: 2 },
          ],
          solution: { retries: 3, limit: 90 },
          hints: [
            "Turn the retries down first. Does the server get rid of its line in time?",
            "The apps wait longer each time already, and it doesn't help: a longer pause moves the work, it doesn't make less of it. The server has to get less than it can do",
            "Only let 90 a second in. Who's told to come back later doesn't stand in line",
          ],
        },
        {
          kind: "quiz",
          title: "Three layers deep",
          question:
            "The app tries 4 times. For each try the server asks the ticket service up to 4 times, and that one asks the database up to 4 times. The database is sick. How many questions can one tap cause?",
          options: ["12", "64", "16"],
          answer: 1,
          why: "Each layer multiplies the one above it: 4 times 4 times 4. So a sick database gets the most work exactly when it can do the least. Let one layer do the retrying, and let the others just say that it failed",
        },
        {
          kind: "quiz",
          title: "Stop asking for a while",
          question:
            "A circuit breaker watches for failures. When, say, 1 in 5 fails, it stops asking for 30 seconds, and then tries one. You put one in front of the database, which has four shards. One shard goes down. What does the breaker do?",
          options: [
            "It stops the questions for that one shard, and lets the rest through",
            "It stays closed, because three of the four shards still work",
            "It stops all questions, so all four are down for visitors",
          ],
          answer: 2,
          why: "A breaker only knows what you count. A quarter fails, so it switches off the other three quarters too. One for each shard is better. There's a calmer choice as well, a budget: at most one retry for every ten requests. That stops retries from piling up, but first tries still go to the sick one, and only a breaker stops those",
        },
      ],
    },
    {
      slug: "the-slowest-of-many",
      title: "The slowest of many",
      summary: "One in a hundred is rare, until you ask a hundred",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "On average it's quick",
          body: "Loket's servers answer in 10 milliseconds, and 1 in 100 takes a second. That's nothing, right? But the first page asks 100 parts of the system at once and waits for all. Like a group photo, it's only taken when the last one looks. So for most visitors at least one of the hundred is slow, and the page is as slow as that.",
        },
        {
          kind: "write",
          title: "All of them quick",
          prompt:
            "Each part has the same chance to be quick, like `0.99`. They're slow by chance, each on its own. Write the inside of `slowPage`: how big is the chance that a page waits for at least one slow part, when it asks `parts` of them? `chance ** parts` is the chance times itself that many times. It's printed as so many out of 100",
          lang: "js",
          before: "function slowPage(chance, parts) {",
          after:
            "}\n\nconst of100 = (slow) => Math.round(slow * 100)\nconsole.log(of100(slowPage(0.99, 100)), of100(slowPage(0.99, 1)))",
          solution: "  return 1 - chance ** parts",
          expected: "63 1",
          cases: [
            {
              when: "the page asks ten parts",
              after:
                "}\n\nconst of100 = (slow) => Math.round(slow * 100)\nconsole.log(of100(slowPage(0.99, 10)))",
              expected: "10",
            },
            {
              when: "the parts get ten times better",
              after:
                "}\n\nconst of100 = (slow) => Math.round(slow * 100)\nconsole.log(of100(slowPage(0.999, 100)))",
              expected: "10",
            },
          ],
          hints: [
            "It's easier to work out how often all of them are quick",
            "All quick is chance ** parts. In every other case at least one is slow",
            "Return 1 - chance ** parts",
          ],
        },
        {
          kind: "write",
          title: "Not the average",
          prompt:
            "An average hides the slow ones. So sort the times and look near the end: 95 out of 100 were at least as quick as the one you find there. `[...times].sort((a, b) => a - b)` gives a sorted copy. Write the inside of `slowest`: `share` is 0.95 for that. `Math.ceil` rounds up. With 20 times and 0.95, it's the 19th. On a dashboard this one is called p95",
          lang: "js",
          before: "function slowest(times, share) {",
          after:
            "}\n\nconst times = [12, 9, 900, 11, 10, 8, 13, 10, 12, 9]\nconsole.log(slowest(times, 0.5), slowest(times, 0.9), slowest(times, 1))",
          solution:
            "  const sorted = [...times].sort((a, b) => a - b)\n  return sorted[Math.ceil(times.length * share) - 1]",
          expected: "10 13 900",
          cases: [
            {
              when: "there are 20 times",
              after:
                "}\n\nconst times = Array.from({ length: 20 }, (_, i) => 100 - i)\nconsole.log(slowest(times, 0.95), times[0])",
              expected: "99 100",
            },
          ],
          hints: [
            "First put them in order, from quick to slow. Numbers need a compare function",
            "The 19th of a list is in slot 18. Which one you need is Math.ceil(times.length * share)",
            "Sort a copy with (a, b) => a - b, and return the one in slot Math.ceil(times.length * share) - 1",
          ],
        },
        {
          kind: "quiz",
          title: "The dashboard is green",
          question:
            "The average is 20 ms, as it has been all week. Support gets complaints about pages that take seconds. Both are true. What do you look at?",
          options: [
            "The slowest 1 in 100, and how many answers a page waits for",
            "The internet at the visitors' homes, because the servers are fine",
            "The average of every single hour, because a day hides the busy ones",
          ],
          answer: 0,
          why: "99 answers of 10 ms and one of a second make an average of 20 ms, and that looks healthy. An average of every hour hides them just as well. And whoever opens the most pages meets the slow ones most often, so it's your best visitors who complain",
        },
        {
          kind: "quiz",
          title: "Ask a second one",
          question:
            "There are two copies. When one hasn't answered after the time that 95 in 100 make, you also ask the other one, and take whoever is first. What does it cost, and when do you leave it?",
          options: [
            "Twice the work for each request, so only when it's quiet",
            "About 5% more work, so not when everything is slow",
            "No extra work, so always, as long as it's only for reading",
          ],
          answer: 1,
          why: "You only ask twice for the slowest 5 in 100, so it's little work for a much better worst case. But when all copies are slow because they're full, everybody asks twice, and you make it worse. So put a hard limit on it, because nobody switches it off in time. And only do it for reading, because buying twice isn't the same as once",
        },
      ],
    },
    {
      slug: "one-app-or-many",
      title: "One app or many",
      summary: "What you win when you cut an app in pieces, and what you pay",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Who's waiting for whom",
          body: "Loket is one program, and 60 people work on it. The photo team can't ship because a test of the payment team is red. So they want to cut it into services, each with its own data and releases. That can help. But a function call becomes a message over a network: slow, lost or twice. You swap waiting for people for problems between machines.",
        },
        {
          kind: "sort",
          title: "A reason to cut",
          question:
            "Somebody gives this as the reason to make it a service of its own. Does cutting solve it?",
          groups: ["Cutting helps", "It doesn't"],
          items: [
            {
              text: "Making films of the photos needs special machines, and a team of its own that knows how",
              group: 0,
              why: "It can have its own machines and its own releases, and nobody else has to know how it works",
            },
            {
              text: "The code is a mess, and nobody knows what calls what",
              group: 1,
              why: "Then you get the same mess with a network in it. Draw the borders inside the program first",
            },
            {
              text: "Two teams work on different things, but can only release together",
              group: 0,
              why: "With an agreement about the messages in between, each one can ship when it's ready",
            },
            {
              text: "The page with the shows is slow",
              group: 1,
              why: "A trip over the network gets added, and the slow question is still as slow",
            },
            {
              text: "Payments have to follow strict rules, and only three people may touch them",
              group: 0,
              why: "A small part with its own border is easier to guard and to check than the whole thing",
            },
          ],
          hint: "Is the problem between people or machines that need different things, or is it in the code itself?",
        },
        {
          kind: "quiz",
          title: "Eight services, one release",
          question:
            "A year later there are eight services. For nearly every new feature, five of them have to be released at the same evening, in the right order. What do you have?",
          options: [
            "Microservices as they should be, because each one is small",
            "Services that are still too big, so each has to be cut again",
            "One app with a network in the middle, so all of the cost",
          ],
          answer: 2,
          why: "The point was that each could ship alone. If they always change together, the border is in the wrong place, and cutting smaller makes it worse. Put together what changes together",
        },
        {
          kind: "quiz",
          title: "They share a database",
          question:
            "The photo service and the ticket service each have their own code, but read and write the same tables. What goes wrong first?",
          options: [
            "One changes a column, and the other one breaks",
            "The database gets confused by two programs at once",
            "One gets slower, because the other one uses up its room",
          ],
          answer: 0,
          why: "The table is now an agreement that nobody wrote down. So a service keeps its data to itself, and others ask for it with a message. That costs you too: no JOIN between them anymore, and no transaction over both",
        },
        {
          kind: "essay",
          title: "Cut it or not",
          question:
            "Loket is one program with 12 developers in two teams. The photo team ships ten times a day, the ticket team once a week and very carefully. Now each release goes out with everything in it, and last month a photo change broke the ticket sale. Would you make photos a service of its own? Say what you'd win, what you'd pay, and what you'd try first or instead.",
          points: [
            "What it wins: photos can ship on their own, and a mistake there can't take the ticket sale down so easily",
            "What it costs, at least one: calls over a network that can fail or be slow, data that's split so no JOIN or transaction over both, or more to run and to watch",
            "Makes a choice with a reason that fits this case, and names something to try first or instead, like clear borders inside the program or being able to switch a change off",
          ],
          sample:
            "I would, but only photos. The two teams want different things: one ships all day, the other one has to be careful, and now each release puts the sale at risk. With a service of its own, a broken photo wall is only a broken photo wall. We pay for it with a network in between, so the ticket page has to work when photos don't answer. We also can't join their tables anymore, and it's one more thing to watch at night. First I'd draw the border inside the program: photos in their own folder with their own tables. If that turns out to be hard, cutting it would have been a disaster.",
        },
      ],
    },
    {
      slug: "half-done-in-two-places",
      title: "Half done in two places",
      summary: "One change over two systems, without a transaction for both",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Paid, but no seat",
          body: "Buying a ticket touches two services: payments takes the money, tickets gives the seat. If the second fails after the first worked, Ana has paid for nothing, and no transaction covers both. In one database it would, so keep things together when you can. If you can't, give every step an opposite: the money goes back. Such a list of steps is a saga.",
          figure: "way-back",
        },
        {
          kind: "write",
          title: "The way back",
          prompt:
            'Every step has `run()`, which gives back `true` when it worked, and `undo()`. Write what comes in the loop. When a step worked, remember it in `done`. When one fails, undo what\'s done, the last one first, and give back `"undone"`. `done.reverse()` turns the list around. (A real one also saves every step first, because it can crash itself. And no answer means maybe, so it finds out before it goes on)',
          lang: "js",
          before:
            "function buy(steps) {\n  const done = []\n  for (const step of steps) {",
          after:
            '  }\n  return "bought"\n}\n\nconst step = (name, works) => ({\n  run() {\n    console.log(name)\n    return works\n  },\n  undo() {\n    console.log("undo " + name)\n  },\n})\nconsole.log(buy([step("hold seat", true), step("charge", true), step("print", false)]))',
          solution:
            '    if (step.run()) {\n      done.push(step)\n    } else {\n      for (const old of done.reverse()) old.undo()\n      return "undone"\n    }',
          expected:
            "hold seat\ncharge\nprint\nundo charge\nundo hold seat\nundone",
          cases: [
            {
              when: "everything works",
              after:
                '  }\n  return "bought"\n}\n\nconst step = (name, works) => ({\n  run() {\n    console.log(name)\n    return works\n  },\n  undo() {\n    console.log("undo " + name)\n  },\n})\nconsole.log(buy([step("hold seat", true), step("charge", true)]))',
              expected: "hold seat\ncharge\nbought",
            },
            {
              when: "the very first one fails",
              after:
                '  }\n  return "bought"\n}\n\nconst step = (name, works) => ({\n  run() {\n    console.log(name)\n    return works\n  },\n  undo() {\n    console.log("undo " + name)\n  },\n})\nconsole.log(buy([step("hold seat", false), step("charge", true)]))',
              expected: "hold seat\nundone",
            },
          ],
          hints: [
            "Two roads: it worked, or it didn't. Only in one of them do you go on to the next step",
            "If step.run() is true, push the step to done. If it isn't, go through done from back to front",
            'If step.run(), push step to done. Else loop over done.reverse(), call undo() on each, and return "undone"',
          ],
        },
        {
          kind: "sort",
          title: "Can you take it back",
          question:
            "For a way back, each step needs an opposite. Which of these have one?",
          groups: ["Has an opposite", "Gone is gone"],
          items: [
            {
              text: "Holding seat 14 for Ana for ten minutes",
              group: 0,
              why: "You let it go again, and nobody ever noticed",
            },
            {
              text: "Sending an email that says: it's yours",
              group: 1,
              why: "She has read it. You can only send another one that says sorry",
            },
            {
              text: "Taking 50 from her card",
              group: 0,
              why: "You pay it back. She may see both on her account, but it adds up again",
            },
            {
              text: "Opening the gate for somebody",
              group: 1,
              why: "They're inside, and the first song is playing",
            },
            {
              text: "Adding one to the number of sold tickets",
              group: 0,
              why: "Take one off again. In between somebody may have seen one too many",
            },
          ],
          hint: "Can you make it right again for the person it's about?",
        },
        {
          kind: "quiz",
          title: "In which order",
          question:
            "You can hold a seat, take the money, and send the email. What's the best order, and why?",
          options: [
            "Email, money, seat, so that Ana hears something right away",
            "Seat, money, email, so what can't be undone comes last",
            "Money, seat, email, so that nobody holds a seat for free",
          ],
          answer: 1,
          why: "Start with what's easy to turn around, and end with what isn't. If the money fails, you let go of the seat and nobody is hurt. With the money first, every sold-out seat means paying people back",
        },
        {
          kind: "quiz",
          title: "Saved, but nobody knows",
          question:
            "The ticket service saves the order in its database, and then sends a message to payments. It crashes in between. The order is there, and payments never hears about it. What fixes this for good?",
          options: [
            "Send the message first, and save the order when that has worked",
            "Try three times to send it, with a longer pause each time",
            "Save the message together with the order, and send it later",
          ],
          answer: 2,
          why: "Turned around, a crash leaves a message about an order that doesn't exist. And who crashed doesn't try again. But one database can save two things in one transaction. So the message goes in a table next to the orders, called an outbox, and a worker sends what's not sent yet. That can happen twice, so the other side has to be able to handle that, and you know how",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The outage",
      summary:
        "Find out what happened on the busiest night, and change the design",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Saturday night",
          body: "Loket was down for 47 minutes on Saturday, in the middle of the biggest sale of the year. It began with one server that restarted, for 12 seconds. The rest of the time nothing was broken, and still nobody could buy anything. There's no money for more servers. On Monday you tell the team what happened, and what you're going to change.",
        },
        {
          kind: "essay",
          title: "What happened",
          question:
            "This is what the graphs and logs say. Explain why it stayed down for 47 minutes after a problem of 12 seconds, and why it came back when it did.",
          code: {
            lang: "text",
            src: "21:04:10  170 people a second, 2 servers, 85% busy\n21:04:12  server 2 restarts\n21:04:24  server 2 is back\n21:05:00  servers 100% busy, 1,000 requests a second\n          the app tries 5 times, without a pause\n          answers take 9 s, the app gives up after 4 s\n21:51:00  somebody blocks 9 in 10 requests at the door\n21:52:00  servers 40% busy, answers take 0.1 s\n21:55:00  everybody is let in again, all is well",
          },
          points: [
            "While one server was gone the other got more than it could do, so a line built up and people's apps gave up and tried again",
            "The retries kept it going: many more requests than people, and the servers spent their time on answers nobody was waiting for anymore, so it couldn't recover by itself",
            "It came back because fewer requests were let in, so the servers could get rid of the line, and not because anything was repaired",
          ],
          sample:
            "For 12 seconds one server had to do the work of two, so a line built up. The apps gave up after 4 seconds and tried again, up to five times and right away. So 170 people became about 1,000 requests a second. The servers were working all the time, but on requests of people whose app had given up already, so those tried again too. Server 2 was back long before, only that didn't matter anymore, because the retries themselves were the problem now. It ended when somebody let only 1 in 10 in. Then the servers got through their line, answers were quick again, and nobody had a reason to retry.",
        },
        {
          kind: "write",
          title: "When to try again",
          prompt:
            "Write the inside of `mayRetry` for the new app. It only tries again when the request is `safe` to send twice, when there were fewer than 2 `tries` so far, and when the server was the problem: there was no answer (`status` is 0), or it's 500 or higher. Give back `true` or `false`",
          lang: "js",
          before: "function mayRetry({ status, tries, safe }) {",
          after:
            "}\n\nconsole.log(mayRetry({ status: 0, tries: 0, safe: true }))\nconsole.log(mayRetry({ status: 503, tries: 2, safe: true }))\nconsole.log(mayRetry({ status: 503, tries: 1, safe: false }))\nconsole.log(mayRetry({ status: 404, tries: 0, safe: true }))",
          solution:
            "  if (!safe || tries >= 2) return false\n  return status === 0 || status >= 500",
          expected: "true\nfalse\nfalse\nfalse",
          cases: [
            {
              when: "it's the last allowed try",
              after:
                "}\n\nconsole.log(mayRetry({ status: 500, tries: 1, safe: true }))\nconsole.log(mayRetry({ status: 429, tries: 1, safe: true }))\nconsole.log(mayRetry({ status: 0, tries: 0, safe: false }))",
              expected: "true\nfalse\nfalse",
            },
          ],
          hints: [
            "Three things have to be true, and the third one has two ways to be true. (A 429 means come back later, so not right away)",
            "First send away what's not safe or has had its tries. What's left depends on status",
            "If not safe, or tries is 2 or more, return false. Otherwise return status === 0 || status >= 500",
          ],
        },
        {
          kind: "load",
          title: "The same night again",
          prompt:
            "The same night: 170 people a second, and one server that's gone for 12 seconds. Change the design so that hardly anybody notices. There's no money for a third server",
          world: {
            seconds: 150,
            crowd: [[0, 170]],
            server: 100,
            db: 600,
            patience: 4,
            dies: { part: "server", at: 30, seconds: 12 },
          },
          start: { servers: 2, check: 2, retries: 5, pause: 0, limit: 0 },
          knobs: {
            retries: [0, 1, 3, 5],
            pause: [0, 1],
            limit: [0, 90, 170, 280],
            servers: [2, 3, 4],
          },
          goals: [
            { metric: "failed", most: 1 },
            { metric: "turned", most: 10 },
            { metric: "parts", most: 4 },
          ],
          solution: { servers: 2, limit: 170, retries: 1, pause: 1 },
          hints: [
            "Press the button without changing anything, and look at the line after second 42. The server is back by then",
            "Two servers do 200 a second when both are there. The door should never let in more than that, whatever the apps do",
            "Let in 170 a second, and keep at least one retry for whoever came at the wrong moment. It's enough for 12 seconds. For an outage of minutes the limit has to go down with the servers that are left",
          ],
        },
        {
          kind: "essay",
          title: "What you won't change",
          question:
            "After your talk, three ideas come up: split the database into shards, cut Loket into services, and turn off retries completely. Take the last one and one of the others, and tell the team for each what it costs and whether it would have helped on Saturday.",
          points: [
            "Says for both ideas whether it would have helped on Saturday, with a reason that fits what happened: the servers were full because of retries. Shards don't help with that, less retrying does, and services only if the answer says how they would have kept the damage small",
            "Names a real cost for both, like questions over all shards, a network that can fail, or a short hiccup that every visitor notices without retries",
            "Comes to a clear advice for both, which may also be: not now, but when this or that changes",
          ],
          sample:
            "Shards first: the database wasn't the problem, the servers were full. Splitting would have changed nothing on Saturday. And from then on every report has to ask all the shards. I'd come back to it when the writes don't fit in one database. Turning off retries would have helped, because without them the 1,000 requests would have been 170, and the line would have been gone soon after the server was back. But then every tiny hiccup is an error on somebody's screen, and we have those every week. So I'd keep one retry, with a pause, and only for things that are safe to repeat. Together with a limit at the door that would have held on Saturday. For a longer outage the limit has to go down with the servers that are left.",
        },
      ],
    },
  ],
})
