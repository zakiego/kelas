import { defineLevel } from "../types"

const HASH = `function hash(text) {
  let n = 7
  for (const ch of text) n = (n * 31 + ch.charCodeAt(0)) % 1000003
  return n
}`

export const advanced = defineLevel({
  id: "advanced",
  goal: "explain the pros and cons of each design choice, and find the cause of an outage in its logs",
  needs: "System design Intermediate",
  lessons: [
    {
      slug: "split-the-data",
      title: "Sharding",
      summary:
        "Split data over several databases, and choose the key to split by",
      blocks: [
        {
          kind: "read",
          title: "Sharding splits the data over databases",
          body: "Every drink at the fair is paid in Loket now, and one database can't save the payments fast enough. Replicas don't help, because each of them has to save every payment too. Another way is to split the data over several databases, so each one has only a part. That's called sharding, and each part is a shard.\n\nA rule decides which shard a row goes to. It looks at one field, the shard key, like the show or the buyer. If you split by show and one show is much more popular, one shard still gets nearly all the work.\n\nIn the drawing, each turtle with a book is a shard, and each paper slip is a sale. The color says which show it's for.",
          figure: "four-books",
        },
        {
          kind: "load",
          title: "Choose the shard key",
          prompt:
            "280 payments a second come in for eight shows, and one show sells far more drinks than the others. You can split the payments by show or by buyer. Try both with the same number of databases, and look at how busy the busiest one is. Then change the design until every goal is reached. A database in this exercise can save 100 payments a second. Real ones can do far more, so always measure before you split",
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
            "Split by show, and add databases one by one. Does the busiest database get less to do?",
            "All payments for one show go to the same database, however many there are. Which other key spreads the payments better?",
            "No buyer buys as much as a whole popular show sells. With that key, work out how many databases you need for 280 payments, with some room left",
          ],
        },
        {
          kind: "write",
          title: "Work out the shard for an order",
          prompt:
            "Write the inside of `shardOf`: return the number of the database that this order goes to. The databases are numbered from 0 up to, but not including, `count`. All orders of one buyer have to go to the same database, and different buyers should be spread over all of them. `hash` turns a text into a big number, and the same text always gives the same number",
          lang: "js",
          before: `${HASH}\n\nfunction shardOf(order, count) {`,
          after:
            '}\n\nconst orders = [\n  { id: 1, buyer: "ana", show: "Magic" },\n  { id: 2, buyer: "budi", show: "Magic" },\n  { id: 3, buyer: "ana", show: "Fire" },\n]\nconst [a, b, c] = orders.map((order) => shardOf(order, 4))\nconsole.log(a === c, a === b)',
          solution: "  return hash(order.buyer) % count",
          expected: "true false",
          cases: [
            {
              when: "a hundred people buy a ticket for the same show",
              after:
                '}\n\nconst used = new Set()\nlet wrong = 0\nfor (let i = 0; i < 100; i++) {\n  const shard = shardOf({ id: i, buyer: `guest ${i}`, show: "Magic" }, 5)\n  used.add(shard)\n  if (!(shard >= 0 && shard < 5)) wrong = wrong + 1\n}\nconsole.log(used.size, wrong)',
              expected: "5 0",
            },
            {
              when: "one person buys a ticket for a hundred shows",
              after:
                '}\n\nconst used = new Set()\nfor (let i = 0; i < 100; i++) used.add(shardOf({ id: i, buyer: "siti", show: `show ${i}` }, 5))\nconsole.log(used.size)',
              expected: "1",
            },
          ],
          hints: [
            "What do two orders of the same buyer have in common? That's the field your rule has to look at",
            "The hash of that field is a big number, and you need one below count. A hash table finds its bucket in the same way",
            "Return hash(order.buyer) % count",
          ],
        },
        {
          kind: "sort",
          title: "Count the shards a question needs",
          question:
            "The payments and the tickets are now split by buyer. How many shards does each question have to go to?",
          groups: ["Just one", "All of them"],
          items: [
            {
              text: "Show Ana her tickets",
              group: 0,
              why: "The name says which shard to ask, and all her tickets are in there",
            },
            {
              text: "Count how many tickets the magic show has sold",
              group: 1,
              why: "The buyers of that show are spread out, so every shard counts its own part, and you add those up",
            },
            {
              text: "Find out who has seat 14 of the magic show",
              group: 1,
              why: "You know the seat, but not the buyer. That's why seats are better split by show, or two shards could both sell this one",
            },
            {
              text: "Add another drink to Budi's bill",
              group: 0,
              why: "This is about one buyer, and his whole bill is in the same place",
            },
            {
              text: "Find the ten people who spent the most tonight",
              group: 1,
              why: "Each shard only knows its own top ten, so you have to put those together",
            },
          ],
          hint: "Does the question say which buyer it's about?",
        },
        {
          kind: "essay",
          title: "Advise when to start sharding",
          question:
            "Loket has one database. It's 40% busy at the busiest moment, and its work grows by about 10% a year. A teammate wants to split it into eight shards now, \"because it's harder later\". What do you advise? Also say when you would do it, and by which key.",
          points: [
            "Gives a reason that fits the numbers: at 40% busy and 10% more a year, there's room for years. A cheaper step first also counts. Choosing the key now and splitting later is fine too",
            "Names something that sharding costs every day, like questions that go to all shards, changes that touch two shards, or more databases to run",
            "Says when to do it, like when one machine can't save all the changes anymore, and names a key with a reason why it spreads the work or keeps together what belongs together",
          ],
          sample:
            "I'd wait. At 40% busy and 10% more each year, it takes years until this database is full. Before that, we can get a bigger machine, or ask the database less. Sharding also has a price every day. For example, a report about all shows would have to ask eight databases and add up the answers. I'd do it when one machine can't save all the changes anymore, because replicas don't help with that. Then I'd split the payments by buyer, because no single buyer is as busy as a popular show. I'd split the seats by show, so all seats of a show stay together. Otherwise two shards could sell the same seat.",
        },
      ],
    },
    {
      slug: "move-as-little-as-you-can",
      title: "Consistent hashing",
      summary: "Add a database without moving nearly all the data",
      blocks: [
        {
          kind: "read",
          title: "A new shard shouldn't move everything",
          body: "With four shards, `hash % 4` says where a key lives. When you add a fifth, the rule becomes `hash % 5`, and that gives another answer for most keys. A key with hash 10 goes from shard 2 to shard 0. So nearly all the data has to move.\n\nConsistent hashing uses another rule. Picture a circle, called a ring, where every database has a place. A key gets a place on the ring too, and belongs to the first database after it, going clockwise. When you put a new database on the ring, only the keys right before it change owner.\n\nIn the drawing, the ring is a carousel seen from above. The databases stand around it, and each key has the color of its database.",
          figure: "carousel",
        },
        {
          kind: "write",
          title: "Count the keys that have to move",
          prompt:
            "In this exercise the keys are numbers. With `old` databases, a key is in the database with the number `key % old`. With `next` databases, it belongs in number `key % next`. `moved` returns how many keys belong in another database after the change. Write the inside of the loop",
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
              when: "the number of databases stays the same",
              after:
                "  }\n  return count\n}\n\nconst keys = Array.from({ length: 1000 }, (_, i) => i)\nconsole.log(moved(keys, 4, 4))",
              expected: "0",
            },
          ],
          hints: [
            "For each key, where was it before, and where does it belong now?",
            "A key only has to move when those two numbers are different",
            "If key % old isn't equal to key % next, add 1 to count",
          ],
        },
        {
          kind: "write",
          title: "Find the owner of a place on the ring",
          prompt:
            "This ring has the places 0 to 99. `ring` is an array with the databases, sorted by their place, `at`. A key has the place `spot`. It belongs to the first database whose place is `spot` or higher. When there's none, go around the ring, back to the first database. Write the inside of `ownerOf`: return the `name` of the database",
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
              when: "there's a new database at 60",
              before:
                'const ring = [\n  { at: 12, name: "red" },\n  { at: 45, name: "blue" },\n  { at: 60, name: "pink" },\n  { at: 80, name: "gold" },\n]\n\nfunction ownerOf(spot) {',
              expected: "blue blue pink red",
            },
            {
              when: "the key is at the start, or at the very end",
              after: "}\n\nconsole.log(ownerOf(0), ownerOf(12), ownerOf(99))",
              expected: "red red red",
            },
          ],
          hints: [
            "Go through the ring from the start. When have you found the owner?",
            "The owner is the first database with an at that's not less than spot. And what do you return when the loop ends without finding one?",
            "Loop over ring, and return db.name as soon as db.at >= spot. After the loop, return ring[0].name",
          ],
        },
        {
          kind: "quiz",
          title: "A database leaves the ring",
          question:
            "Five databases are on the ring, each at one place. One of them breaks and is removed. Which database gets its keys?",
          options: [
            "All four others, and each gets about a quarter of them",
            "The one with the fewest keys, so the work is spread evenly",
            "Only the next one on the ring, which then has about twice as many",
          ],
          answer: 2,
          why: "Each of those keys goes on to the next database on the ring, and that's the same one for all of them. It can get so busy that it breaks too. So in practice every database gets many places on the ring, called virtual nodes. Then its keys are spread over all the others. The ring only says who has to have the data now. You still need a copy of it",
        },
        {
          kind: "quiz",
          title: "Compare a ring with a list of pieces",
          question:
            "Many databases don't use a ring. They cut the data into, say, 1,000 small pieces, and keep a list that says which database has which piece. What's good about that list, and what's the downside?",
          options: [
            "You can move one busy piece, but everybody needs the newest list",
            "You don't have to ask the database anymore, but the list has to fit in memory",
            "You can add a database without moving any data, but the list keeps growing",
          ],
          answer: 0,
          why: "Both ways move only a small part of the data. With a list, you choose what moves, for example the piece with the popular show. With a ring, the rule decides that, but nobody has to keep a list. A server with an old list asks the wrong database, so something has to keep the list and send it to everybody",
        },
      ],
    },
    {
      slug: "when-the-network-splits",
      title: "Network partitions",
      summary: "Choose what an app does when its parts can't reach each other",
      blocks: [
        {
          kind: "read",
          title: "A partition forces you to choose",
          body: "The fair has two gates. For every ticket, a gate calls the other one, so both know it was used. Then the phone line breaks. Somebody shows a ticket at the right gate, and that gate can't find out if it was already used at the left one.\n\nNow there are two choices. The gate keeps letting people in, and some tickets may be used twice. Or it stops until the line works again, and honest visitors wait outside.\n\nDatabases have this problem too. When two parts of a system both run but can't reach each other, that's a network partition. Then you choose between availability, so everybody gets an answer, and consistency, so no answer is out of date. In the drawing, each gate is such a part.",
          figure: "two-gates",
        },
        {
          kind: "quiz",
          title: 'What "pick two of three" really means',
          question:
            'You may have heard of the CAP theorem: consistency (everybody reads the newest data), availability (everybody gets an answer) and partition tolerance (it works when the network is cut), pick two. A teammate says: "We pick the first two, because our network is good." What do you say?',
          options: [
            "That's right, as long as we pay for a good network",
            "We can't choose if the network gets cut, only what we do when it happens",
            "It's better to pick the last two, because those are the safest",
          ],
          answer: 1,
          why: "Cables, machines and settings can fail in every network, so a partition will happen some day. While the network works, you can have both consistency and availability. Only during a partition you have to choose, and that can be different for each question. In 2018, a cut of 43 seconds gave GitHub more than 24 hours of trouble, because both sides had saved changes that the other one didn't have",
        },
        {
          kind: "sort",
          title: "Choose for each part of the app",
          question:
            "Loket runs in two places, and right now they can't reach each other. For each part of the app, should both places keep going, or is it better to stop until they can reach each other again?",
          groups: ["Keep going", "Stop for now"],
          items: [
            {
              text: "Showing the program of tonight",
              group: 0,
              why: "A program from an hour ago helps visitors much more than an error",
            },
            {
              text: "Selling the very last seat of the magic show",
              group: 1,
              why: "Both places have the same seat, so they could both sell it, and there's only one chair",
            },
            {
              text: "Putting tickets in a cart",
              group: 0,
              why: "You can put two carts together later, and the seats are checked again when somebody pays",
            },
            {
              text: "Counting the likes of a photo",
              group: 0,
              why: "Each place can count its own likes, and you add them up later",
            },
            {
              text: "Changing the bank account that the band is paid on",
              group: 1,
              why: "Money that goes to the wrong account is hard to get back, and it's no problem if this waits an hour",
            },
          ],
          hint: "If the two places do different things, can you correct that later without much harm?",
        },
        {
          kind: "write",
          title: "Keep selling with a limit",
          prompt:
            "Often you can also keep going with a limit. Several booths sell the same seats. When the line broke, all of them knew that `left` seats were left. Until it works again, each booth can sell an equal share of those seats, so together they never sell too many.\n\nWrite the inside of `maySell`: return `true` when a booth that already `sold` this many since then can sell one more, and `false` when it can't. `booths` is the number of booths. `Math.floor` rounds down",
          lang: "js",
          before: "function maySell(sold, left, booths) {",
          after: "}\n\nconsole.log(maySell(19, 40, 2), maySell(20, 40, 2))",
          solution: "  return sold < Math.floor(left / booths)",
          expected: "true false",
          cases: [
            {
              when: "the seats can't be divided evenly",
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
            "How many seats can one booth sell, when all booths share what's left?",
            "A share is left divided by booths, rounded down. With 11 seats and 3 booths that's 3 each. If you rounded up, they could sell 12 seats together",
            "Return whether sold is less than Math.floor(left / booths)",
          ],
        },
        {
          kind: "essay",
          title: "Write the rule for the two gates",
          question:
            "You write the rule for the two gates when the line is broken. There are 3,000 people waiting. Each gate has a list from five minutes ago, with all the tickets that were sold, and which of them were used. Do you let people in or not? Give your rule and the reason for it, what can go wrong with it, and what you do when the line works again.",
          points: [
            "Makes a choice and gives the reason, by comparing what goes wrong when you let people in with what goes wrong when you stop. Both are fine",
            "Names something that can go wrong with their own choice, like one ticket used at both gates, a ticket that was sold in the last five minutes and isn't on the list, or thousands of honest people waiting outside",
            "Says what happens when the line works again, like comparing the two lists and dealing with tickets that were used twice, or letting everybody in if they had stopped",
          ],
          sample:
            "I let people in when their ticket is on the list, and it hasn't been used at my own gate. What can go wrong is that somebody uses one ticket twice, once at each gate. That means a few extra people inside, and we can live with that. If we stopped, 3,000 people would have to wait outside, and nearly all of them are honest. Each gate writes down every ticket it lets in, with the time. When the line works again, we put the two lists together and see which tickets were used twice. Then we can call those buyers. If this was the safe of a bank and not a fair, I'd stop, because then one mistake costs far more than waiting.",
        },
      ],
    },
    {
      slug: "how-many-must-agree",
      title: "Quorums",
      summary: "Decide how many copies have to save a change before it counts",
      blocks: [
        {
          kind: "read",
          title: "A quorum makes reads and writes overlap",
          body: "Loket keeps every order in three databases, because one of them can break. When does a change count as saved? If you wait for all three, one broken database stops everything. If you wait for only one, a read from another database can miss the change.\n\nThe solution in between is a quorum. A change counts once two of the three have it, and a read also asks two. Say A and B saved a change. When you read, you ask A and B, A and C, or B and C. One of them always has the newest data, because any two groups of two out of three share a database.\n\nDuring a partition, the side with two databases can go on, and the side with only one can't.",
        },
        {
          kind: "write",
          title: "Check if reads always see the newest",
          prompt:
            "A change is saved once `writes` of the `copies` databases have it. A read asks `reads` of them. Write the inside of `meets`: return `true` when every possible group you read from shares at least one database with every possible group that saved the change, and `false` when they can miss each other",
          lang: "js",
          before: "function meets(copies, writes, reads) {",
          after:
            "}\n\nconsole.log(meets(3, 2, 2), meets(3, 1, 1), meets(3, 3, 1))",
          solution: "  return writes + reads > copies",
          expected: "true false true",
          cases: [
            {
              when: "there are five databases",
              after:
                "}\n\nconsole.log(meets(5, 3, 3), meets(5, 3, 2), meets(5, 1, 5))",
              expected: "true false true",
            },
          ],
          hints: [
            "Draw three circles. Choose the circles you write to, and then the ones you read from. Can you choose them so that no circle is in both groups?",
            "When both groups fit next to each other in the row of databases, they can miss each other. When don't they fit?",
            "Return whether writes + reads is more than copies",
          ],
        },
        {
          kind: "write",
          title: "Choose the newest answer",
          prompt:
            "You asked two or more databases about a seat, and their answers are different. Every change of the seat gets a higher `version`. Write the inside of the loop, so that `best` ends up as the answer with the highest `version`. The answers can be in any order",
          lang: "js",
          before:
            "function newest(answers) {\n  let best = answers[0]\n  for (const answer of answers) {",
          after:
            '  }\n  return best.seat\n}\n\nconsole.log(newest([\n  { seat: "free", version: 6 },\n  { seat: "Ana", version: 7 },\n]))',
          solution: "    if (answer.version > best.version) best = answer",
          expected: "Ana",
          cases: [
            {
              when: "the newest answer comes first",
              after:
                '  }\n  return best.seat\n}\n\nconsole.log(newest([\n  { seat: "Budi", version: 12 },\n  { seat: "free", version: 9 },\n  { seat: "Ana", version: 11 },\n]))',
              expected: "Budi",
            },
            {
              when: "the newest answer is in the middle",
              after:
                '  }\n  return best.seat\n}\n\nconsole.log(newest([\n  { seat: "free", version: 5 },\n  { seat: "Ana", version: 8 },\n  { seat: "Budi", version: 6 },\n]))',
              expected: "Ana",
            },
          ],
          hints: [
            "Compare each answer with the best one so far",
            "The order in which the answers come in says nothing about which one is newer. Which field does?",
            "If answer.version is more than best.version, set best to answer",
          ],
        },
        {
          kind: "quiz",
          title: "Wait for all three copies",
          question:
            "A teammate wants a change to count only when all three databases have it. Then a read has to ask only one. What's the downside?",
          options: [
            "Reads get slower, because you don't know which copy is the newest",
            "It takes more space, because every change is kept three times and not twice",
            "When one copy is down, no change can be saved anymore",
          ],
          answer: 2,
          why: "Every change has to wait for all three, so it's as slow as the slowest one, and it can't be saved at all when one is down. With two out of three, one can be missing. So you choose: when a write waits for more copies, a read can ask fewer, and the other way around",
        },
        {
          kind: "quiz",
          title: "Keep the copies far apart",
          question:
            "The three copies are in Jakarta, Tokyo and London, so one fire can't destroy them all. A change made in Jakarta counts once Jakarta and one other city have it. Tokyo is the fastest to answer, after 70 milliseconds. What does this give you, and what does it cost?",
          options: [
            "It's safer, and every change takes at least 70 ms longer",
            "It's safer, and changes only take 70 ms longer on the day of a fire",
            "It's faster, because the changes are spread over three cities",
          ],
          answer: 0,
          why: "Every change waits for the answer from Tokyo, also on a normal day. If you don't wait for Tokyo, changes are fast, but you lose the last ones when the machine in Jakarta burns down. So you choose between fast and safe all the time, and not only during a partition",
        },
        {
          kind: "sort",
          title: "Choose one copy or two",
          question:
            "There are three copies. You can write to one and read from one, and that's fast. Or you write to two and read from two, so one can break and you still find the newest data. What do you choose for each of these?",
          groups: ["One is enough", "Two and two"],
          items: [
            {
              text: "Somebody likes a photo",
              group: 0,
              why: "If a like gets lost because a machine breaks, nobody will notice",
            },
            {
              text: "Somebody paid for a drink",
              group: 1,
              why: "Losing this means losing money. For a last seat even this isn't enough, because one copy has to decide who was first",
            },
            {
              text: "A visitor's place on the map, sent every five seconds",
              group: 0,
              why: "The next place comes five seconds later, so it doesn't matter if this one is lost",
            },
            {
              text: "Somebody changes their password",
              group: 1,
              why: "A copy that missed the change still accepts the old password, also from the thief it was changed for",
            },
          ],
          hint: "Is it a problem when this change gets lost, or when somebody still reads the old value?",
        },
      ],
    },
    {
      slug: "try-again-gently",
      title: "Retries and circuit breakers",
      summary: "Try a failed request again without making an outage worse",
      blocks: [
        {
          kind: "read",
          title: "Retries can keep a server down",
          body: "When a request fails, an app can send it again. That's a retry, and it helps when the problem is short. But when a server is too busy, every retry gives it even more work.\n\nSay a server is gone for a few seconds, and every app tries 5 more times. Then one visitor can cause 6 requests. When the server is back, it also has to do the old requests, although those apps gave up long ago.\n\nSo the new ones wait too long, their apps retry as well, and the server never catches up. This is called a metastable failure: the first problem is over, but the retries keep the system down.\n\nIn the drawing, a knock is a request, and the clerk is the server.",
          figure: "knocking",
        },
        {
          kind: "load",
          title: "Get through an outage of 4 seconds",
          prompt:
            "There's only one server, and there's no money for a second one. It's gone for 4 seconds and then comes back. Without retries, everybody who comes in those seconds gets no answer. Choose how often the app tries again, and if it waits before each try, until every goal is reached. These visitors only look at pages, so sending a request twice does no harm",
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
            "Let the app try again a few times, without a pause. How long does it take until all those tries are used up?",
            "Without a pause, even five tries are over within half a second. The server is gone for 4 seconds",
            "The last try has to come after the server is back. So let the app wait longer each time, and give it enough tries for that",
          ],
        },
        {
          kind: "write",
          title: "Work out how long to wait",
          prompt:
            "Write the inside of `pause`: return how many seconds the app waits before its next try. After 0 tries the longest wait is 1 second, and it doubles with every try: 2, 4, 8. It's never more than `MOST` seconds. This is called exponential backoff.\n\nIf all apps waited equally long, they'd all come back at the same moment. So multiply the longest wait by `dice`, a random number from 0 to 1. That's called jitter. `2 ** 3` means 2 × 2 × 2",
          lang: "js",
          before: "const MOST = 20\n\nfunction pause(tries, dice) {",
          after: "}\n\nconsole.log(pause(0, 1), pause(3, 1), pause(3, 0.5))",
          solution: "  return Math.min(MOST, 2 ** tries) * dice",
          expected: "1 8 4",
          cases: [
            {
              when: "the app has tried many times",
              after:
                "}\n\nconsole.log(pause(10, 1), pause(10, 0.25), pause(5, 0.5))",
              expected: "20 5 10",
            },
          ],
          hints: [
            "There are three parts: double the wait for every try, keep it under the limit, and take a random part of it",
            "2 ** tries gives 1, 2, 4, 8 and so on. Math.min(a, b) gives the smaller of two numbers, so you can use it for the limit. Do that before you multiply by dice",
            "Return Math.min(MOST, 2 ** tries) times dice",
          ],
        },
        {
          kind: "load",
          title: "Get a server out of its retries",
          prompt:
            "One server does 100 requests a second, and normally 75 people a second come. For ten seconds it's 260, and after that it's 75 again. But the server doesn't recover, because every app tries five more times. Find out what helps and what doesn't, until every goal is reached. One goal allows you to tell some people to come back later",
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
            "First choose fewer retries. Does the server get through its queue before the end?",
            "The apps already wait longer each time, but that only moves the retries to a later moment. The server has to get fewer requests than it can do",
            "Limit how many requests come in each second, a bit below what the server can do. People who are refused don't wait in the queue",
          ],
        },
        {
          kind: "quiz",
          title: "Retries in three layers",
          question:
            "The app tries a request 4 times. For each try, the server asks the ticket service up to 4 times, and for each of those the ticket service asks the database up to 4 times. The database is down. How many questions to the database can one press of a button cause?",
          options: ["12", "64", "16"],
          answer: 1,
          why: "The layers multiply: 4 × 4 × 4 = 64. It isn't 4 + 4 + 4 = 12, because every try in one layer starts 4 new ones in the next. So the database gets the most work exactly when it can do the least. Let only one layer do the retries, and let the others report the error",
        },
        {
          kind: "quiz",
          title: "A circuit breaker in front of four shards",
          question:
            "A circuit breaker is code that counts how many requests to another part fail. When too many fail, say 1 in 5, it stops sending requests for 30 seconds, and then tries one. You put one circuit breaker in front of a database with four shards. One shard goes down. What does the breaker do?",
          options: [
            "It only stops the requests to that shard, and sends on the rest",
            "It does nothing, because three of the four shards still work",
            "It stops all requests, so visitors can't use any of the shards",
          ],
          answer: 2,
          why: "One of the four shards is down, so about 1 in 4 requests fails, and that's more than 1 in 5. The breaker counts all the shards together, so it stops everything. Use one breaker for each shard. Another way is a retry budget, for example at most one retry for every ten requests. That keeps the number of retries small, but the first tries still go to the broken shard",
        },
      ],
    },
    {
      slug: "the-slowest-of-many",
      title: "Tail latency",
      summary: "See why a few slow answers make many pages slow",
      blocks: [
        {
          kind: "read",
          title: "A page waits for its slowest part",
          table: {
            caption: "How often a page is slow, when 1 in 100 answers is slow",
            head: ["Parts the page waits for", "Slow pages"],
            rows: [
              ["1", "1 of 100"],
              ["10", "about 10 of 100"],
              ["100", "about 63 of 100"],
              ["300", "about 95 of 100"],
            ],
          },
          body: "The time until an answer comes is called latency. Loket's servers usually answer in 10 milliseconds, but 1 answer in 100 takes a whole second. That sounds rare. But the first page asks 100 parts of the system at the same time, and it can only show up when all of them have answered. So one slow part makes the whole page slow.\n\nThe more parts a page waits for, the bigger the chance that at least one is slow. The table shows how often that happens. With 100 parts, about 63 of 100 pages take a second.\n\nThese few slow answers are called tail latency. For a page like this they matter more than the average.",
        },
        {
          kind: "write",
          title: "Work out the chance of a slow page",
          prompt:
            "Write the inside of `slowPage`. A page asks `parts` parts of the system. Each part has the same `chance` to be fast, for example 0.99, and whether one is slow has nothing to do with the others.\n\nReturn the chance that at least one of them is slow, as a number from 0 to 1. `**` multiplies a number by itself: `chance ** parts` is the chance that all of them are fast. The last lines turn your answer into a number out of 100",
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
              when: "only 1 in 1,000 answers is slow",
              after:
                "}\n\nconst of100 = (slow) => Math.round(slow * 100)\nconsole.log(of100(slowPage(0.999, 100)))",
              expected: "10",
            },
          ],
          hints: [
            "There are only two possibilities: all parts are fast, or at least one is slow. Which one do you already know?",
            "Together, the two chances are 1, so that's 100%. All parts are fast with a chance of chance ** parts",
            "Return 1 - chance ** parts",
          ],
        },
        {
          kind: "write",
          title: "Find the p95 of a list of times",
          prompt:
            "An average hides the slow answers. So teams look at the p95: 95 out of 100 answers were as fast as this time, or faster. To find it, sort the times from fast to slow and take the one that's 95% of the way. With 20 times, that's the 19th.\n\nWrite the inside of `slowest`: `times` are the times, and `share` is the part, so 0.95 for the p95. `[...times].sort((a, b) => a - b)` gives a sorted copy, and `Math.ceil` rounds up to a whole number",
          lang: "js",
          before: "function slowest(times, share) {",
          after:
            "}\n\nconst times = [12, 9, 900, 11, 10, 8, 13, 10, 12, 9]\nconsole.log(slowest(times, 0.5), slowest(times, 0.9), slowest(times, 1))",
          solution:
            "  const sorted = [...times].sort((a, b) => a - b)\n  return sorted[Math.ceil(times.length * share) - 1]",
          expected: "10 13 900",
          cases: [
            {
              when: "there are 20 times, and you want the p95",
              after:
                "}\n\nconst times = Array.from({ length: 20 }, (_, i) => 100 - i)\nconsole.log(slowest(times, 0.95), times[0])",
              expected: "99 100",
            },
          ],
          hints: [
            "First sort a copy of the times from fast to slow",
            "Math.ceil(times.length * share) says which one you need, like the 19th. Slots start at 0, so in which slot is the 19th?",
            "Sort a copy with (a, b) => a - b, and return the one in slot Math.ceil(times.length * share) - 1",
          ],
        },
        {
          kind: "quiz",
          title: "A good average, but slow pages",
          question:
            "The dashboard says that the average answer takes 20 ms, just like the rest of the week. But visitors complain about pages that take seconds. Both are true. What do you look at next?",
          options: [
            "The slowest 1 in 100 answers, and how many answers one page waits for",
            "The internet at the visitors' homes, because the servers are fine",
            "The average of each hour, because a whole day hides the busy hours",
          ],
          answer: 0,
          why: "Say 99 answers take 10 ms and one takes 1,000 ms. Then the average is (990 + 1,000) / 100 = about 20 ms, and that looks fine. An average for each hour hides the slow one in the same way. A page that waits for many answers does notice it. And people who open the most pages meet slow ones most often, so your best visitors are the first to complain",
        },
        {
          kind: "quiz",
          title: "Send a second request when the first is slow",
          question:
            "There are two copies of the data. When the first copy hasn't answered within the p95, so the time that 95 of 100 answers make, you also ask the second one. Then you use the answer that comes first. How much extra work is that, and when is it a bad idea?",
          options: [
            "Twice as much work, so only do it when there are few visitors",
            "About 5% more work, but it's a bad idea when everything is slow",
            "No extra work, so always do it, as long as you only read",
          ],
          answer: 1,
          why: "This is called a hedged request. You only ask twice for the slowest 5 of 100, so it's about 5% more work. But when both copies are slow because they're too busy, nearly every request is sent twice, and that makes it worse. So put a fixed limit on the number of second requests. And only do it for reading, because buying something twice isn't the same as buying it once",
        },
      ],
    },
    {
      slug: "one-app-or-many",
      title: "Microservices or one app",
      summary: "Know what you win and what you lose when you split an app",
      blocks: [
        {
          kind: "read",
          title: "Splitting an app has pros and cons",
          body: "Loket is one program, and 60 people work on it. That's called a monolith. All changes go live together, so when a test of the payment team fails, the photo team has to wait too.\n\nThey could split Loket into microservices. Each service is a program of its own, with its own data, and its team can release it whenever they want. A mistake in the photo service then doesn't have to stop the ticket sale.\n\nBut services talk over a network. What used to be a call to a function is now a message, and that can be slow, get lost or arrive twice. So you wait less for other teams, but you get new technical problems. That's only worth it when the waiting is the bigger problem.",
        },
        {
          kind: "sort",
          title: "Decide if splitting solves the problem",
          question:
            "Each of these is a reason somebody gives for making a separate service. Does that solve the problem?",
          groups: ["Splitting helps", "It doesn't help"],
          items: [
            {
              text: "Making films of the photos needs special machines, and a team that knows how to do it",
              group: 0,
              why: "It can run on its own machines, and only that team has to know how it works",
            },
            {
              text: "The code is a mess, and nobody knows which part calls which",
              group: 1,
              why: "You'd have the same mess, but with a network in between. First make clear parts inside the program",
            },
            {
              text: "Two teams work on different things, but they can only release together",
              group: 0,
              why: "When they agree on the messages between them, each team can release when it's ready",
            },
            {
              text: "The page with all the shows is slow",
              group: 1,
              why: "The slow question to the database stays as slow as it was, and a call over the network is added",
            },
            {
              text: "Payments have to follow strict rules, and only three people may work on that code",
              group: 0,
              why: "A small program of its own is easier to protect and to check than the whole app",
            },
          ],
          hint: "Do teams or machines need different things here, or is the problem in the code itself?",
        },
        {
          kind: "quiz",
          title: "Services that always change together",
          question:
            "A year later there are eight services. For nearly every new feature, five of them have to be released on the same evening, in the right order. What does the team have now?",
          options: [
            "Good microservices, because each of them is small",
            "Services that are still too big, so they have to be split again",
            "One app with a network in it, so the downsides without the benefit",
          ],
          answer: 2,
          why: "The benefit of services is that each one can be released on its own, and these can't. People call this a distributed monolith. The app was split in the wrong places, and smaller services would have to be released together even more often. Put the parts that always change together back in one service",
        },
        {
          kind: "quiz",
          title: "Two services with the same tables",
          question:
            "The photo service and the ticket service each have their own code, but they read and write the same tables. What goes wrong first?",
          options: [
            "One team changes a column, and the other service breaks",
            "The database gets confused, because two programs use it at once",
            "One service gets slower, because the other one uses up its space",
          ],
          answer: 0,
          why: "Both services depend on the names and types of the columns, so neither team can change a table without asking the other. That's why a service keeps its own data, and other services ask for it with a message. This has a downside too: you can't use a JOIN or a transaction over both databases anymore",
        },
        {
          kind: "essay",
          title: "Advise about a separate photo service",
          question:
            "Loket is one program, with 12 developers in two teams. The photo team releases ten times a day. The ticket team releases once a week, and very carefully. Every release contains the work of both teams, and last month a change to the photos broke the ticket sale. Would you make the photos a separate service? Say what you'd win, what you'd lose, and what you'd try first or instead.",
          points: [
            "What it wins: the photo team can release on its own, and a mistake there doesn't take the ticket sale down so easily",
            "What it costs, at least one: calls over a network that can fail or be slow, data that's split so there's no JOIN or transaction over both, or more to run and to watch",
            "Makes a choice with a reason that fits this case, and names something to try first or instead, like clear parts inside the program, or being able to switch a change off",
          ],
          sample:
            "Yes, but only the photos. The two teams need different things. One releases all day, and the other one has to be careful, but now every photo release can break the ticket sale. If the photos are a separate service, a mistake there only breaks the photo wall. There are downsides. The services talk over a network, so the ticket page has to keep working when the photo service doesn't answer. We can't JOIN their tables anymore, and we have one more program to watch. So first I'd make clear parts inside the program: the photos in their own folder, with their own tables. If even that is hard to do, splitting it into two services would go wrong for sure.",
        },
      ],
    },
    {
      slug: "half-done-in-two-places",
      title: "Sagas",
      summary:
        "Undo the earlier steps when a later one fails in another system",
      blocks: [
        {
          kind: "read",
          title: "A saga undoes the steps that were done",
          body: "Buying a ticket uses two services. The payment service takes the money, and the ticket service gives the seat. When the first works and the second fails, Ana has paid but has no ticket. In one database, a transaction would undo everything. But a transaction doesn't work over two separate services.\n\nA saga is the solution for that. It's a list of steps, and every step has another step that undoes it. For \"take the money\" that's \"give the money back\". When a step fails, you undo the ones that were done, starting with the last.\n\nIt's extra work, so keep data that belongs together in one database when you can. The drawing has three services: Ana gets a seat, she pays, and then printing the ticket fails.",
          figure: "way-back",
        },
        {
          kind: "write",
          title: "Undo the steps when one fails",
          prompt:
            '`buy` runs a list of steps. `run()` does a step, and returns `true` when it worked and `false` when it failed. `undo()` undoes a step.\n\nWrite the inside of the loop. When a step works, save it in `done`. When a step fails, undo all the steps in `done`, starting with the last one, and return `"undone"`. The failed step itself doesn\'t have to be undone. `done.reverse()` turns the order of the list around. A real saga also saves its progress in a database, because the program can crash halfway. And when a step gives no answer, it first has to find out if the step worked',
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
              when: "the first step fails",
              after:
                '  }\n  return "bought"\n}\n\nconst step = (name, works) => ({\n  run() {\n    console.log(name)\n    return works\n  },\n  undo() {\n    console.log("undo " + name)\n  },\n})\nconsole.log(buy([step("hold seat", false), step("charge", true)]))',
              expected: "hold seat\nundone",
            },
          ],
          hints: [
            "There are two possibilities: the step worked, or it failed. In which one does the loop go on?",
            "Call step.run() once and look at what it returns. When it's false, you need a second loop that goes through done from back to front",
            'If step.run() is true, push step to done. Otherwise, loop over done.reverse(), call undo() on each one, and return "undone"',
          ],
        },
        {
          kind: "sort",
          title: "Decide which steps can be undone",
          question:
            "In a saga, every step needs a way to undo it. Which of these steps can you undo?",
          groups: ["Can be undone", "Too late"],
          items: [
            {
              text: "Holding seat 14 for Ana for ten minutes",
              group: 0,
              why: "You release the seat, and it's free for others again",
            },
            {
              text: "Sending Ana an email that says the ticket is hers",
              group: 1,
              why: "She may have read it already. You can only send another email to say sorry",
            },
            {
              text: "Taking 50 dollars from her card",
              group: 0,
              why: "You pay the 50 back. She can see both payments, but the amount is right again",
            },
            {
              text: "Letting somebody in at the gate",
              group: 1,
              why: "They're inside and watching the show, and you can't take that back",
            },
            {
              text: "Adding 1 to the number of tickets sold",
              group: 0,
              why: "You subtract 1 again. Somebody may have seen the wrong number for a moment, but it does no harm",
            },
          ],
          hint: "Is there an action that makes everything right again for the person it's about?",
        },
        {
          kind: "quiz",
          title: "Choose the best order for the steps",
          question:
            "To sell a ticket, you hold a seat, take the money, and send the email. In which order do you do that, and why?",
          options: [
            "Email, money, seat, so Ana hears something right away",
            "Seat, money, email, so the step you can't undo comes last",
            "Money, seat, email, so nobody holds a seat without paying",
          ],
          answer: 1,
          why: "Holding a seat is the easiest to undo, and an email can't be undone at all. When the payment fails, you only have to release the seat. If the money came first, you'd have to pay it back every time that the seat turns out to be gone. And with the email first, Ana could read that she has a ticket, while the payment still has to work",
        },
        {
          kind: "quiz",
          title: "A crash before the message is sent",
          question:
            "The ticket service saves an order in its database, and then sends a message to the payment service. It crashes between those two steps. The order is saved, but the payment service never hears about it. How do you prevent that?",
          options: [
            "Send the message first, and save the order when that worked",
            "Try to send the message three times, with a longer wait each time",
            "Save the message in the database together with the order, and send it later",
          ],
          answer: 2,
          why: "The order and the message go in the same database, so one transaction saves both of them or neither. The table with messages is called an outbox, and a worker sends the ones that aren't sent yet. A message can go out twice then, so the payment service has to be idempotent. With the message first, a crash leaves a message for an order that doesn't exist. And a service that has crashed can't try again",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The outage on Saturday",
      summary:
        "Find out why Loket was down for 47 minutes, and change the design",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Loket was down for 47 minutes",
          body: "On Saturday, during the biggest sale of the year, nobody could buy a ticket for 47 minutes. It started when one of the two servers restarted. That took only 12 seconds. After that all parts were running again, but the app still didn't work.\n\nOn Monday you have to explain this to the team, and say what you're going to change. There's no money for more servers.\n\nIn this checkpoint you first read the logs, and explain what happened. Then you write a better rule for when the app tries again, and test a new design with the same evening. At the end you give advice about three ideas from the team.",
        },
        {
          kind: "essay",
          title: "Explain the 47 minutes",
          question:
            "These are the facts from the graphs and logs. Explain why Loket stayed down for 47 minutes after a problem of only 12 seconds. Also explain why it started working again at that moment.",
          code: {
            lang: "text",
            src: "21:04:10  170 people a second, 2 servers, 85% busy\n21:04:12  server 2 restarts\n21:04:24  server 2 is back\n21:05:00  servers 100% busy, 1,000 requests a second\n          the app tries 5 times, without a pause\n          answers take 9 s, the app gives up after 4 s\n21:51:00  somebody blocks 9 in 10 requests at the door\n21:52:00  servers 40% busy, answers take 0.1 s\n21:55:00  everybody is let in again, all is well",
          },
          points: [
            "While one server was gone, the other one got more requests than it could do. So a queue built up, and the apps gave up and tried again",
            "The retries kept it down: there were many more requests than people, and the servers worked on answers that nobody was waiting for anymore. So it couldn't recover by itself",
            "It came back because fewer requests were let in, so the servers could get through the queue, and not because something was repaired",
          ],
          sample:
            "For 12 seconds, one server had to do the work of two, so a queue built up. The apps gave up after 4 seconds and tried again right away, up to 5 times. That turned 170 people a second into about 1,000 requests a second. The servers were busy all the time, but an answer took 9 seconds, and by then the app had already given up. So nearly all their work was for nothing, and those apps tried again too. Server 2 was back after 12 seconds, but that didn't help, because the retries themselves were the problem by then. At 21:51 somebody blocked 9 in 10 requests. Then the servers could finish the queue, answers were fast again, and the apps had no reason to retry. That's why everybody could be let in again a few minutes later.",
        },
        {
          kind: "write",
          title: "Decide when the app tries again",
          prompt:
            "Write the inside of `mayRetry`: return `true` when the app may send a request again, and `false` when it may not. All of these have to be true. The request is `safe` to send twice. The app has made fewer than 2 `tries` so far. And the server was the problem: there was no answer, so `status` is 0, or `status` is 500 or higher",
          lang: "js",
          before: "function mayRetry({ status, tries, safe }) {",
          after:
            "}\n\nconsole.log(mayRetry({ status: 0, tries: 0, safe: true }))\nconsole.log(mayRetry({ status: 503, tries: 2, safe: true }))\nconsole.log(mayRetry({ status: 503, tries: 1, safe: false }))\nconsole.log(mayRetry({ status: 404, tries: 0, safe: true }))",
          solution:
            "  if (!safe || tries >= 2) return false\n  return status === 0 || status >= 500",
          expected: "true\nfalse\nfalse\nfalse",
          cases: [
            {
              when: "one more try is allowed, or the server says 429",
              after:
                "}\n\nconsole.log(mayRetry({ status: 500, tries: 1, safe: true }))\nconsole.log(mayRetry({ status: 429, tries: 1, safe: true }))\nconsole.log(mayRetry({ status: 0, tries: 0, safe: false }))",
              expected: "true\nfalse\nfalse",
            },
          ],
          hints: [
            "Three things have to be true, and for the third there are two ways. A 429 means that there were too many requests, so it doesn't count as a problem of the server",
            "First return false for a request that isn't safe, or that has used up its tries. After that, only status decides",
            "If not safe, or tries is 2 or more, return false. Otherwise return status === 0 || status >= 500",
          ],
        },
        {
          kind: "load",
          title: "Test a new design with the same evening",
          prompt:
            "This is Saturday evening again: 170 people a second, two servers, and one of them is gone for 12 seconds. There's no money for a third server. Change the design until every goal is reached, so that hardly any visitor notices the restart",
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
            "First run it without changing anything. The server is back at second 42, so look at what the queue does after that",
            "Together, two servers do 200 requests a second. Make sure that no more than that can come in, whatever the apps do",
            "Set a limit that lets in all 170 people but no crowd of retries. Then give the app at least one retry, for people who came at the wrong moment, and a pause before it",
          ],
        },
        {
          kind: "essay",
          title: "Give advice about three ideas",
          question:
            "After your talk, the team has three ideas: split the database into shards, split Loket into services, and turn off retries completely. Choose the idea about retries and one of the other two. For both, tell the team what it costs, and whether it would have helped on Saturday.",
          points: [
            "Says for both ideas whether it would have helped on Saturday, with a reason that fits what happened: the servers were full because of retries. Shards don't help with that, less retrying does, and services only if the answer says how they would have kept the damage small",
            "Names a real cost for both, like questions over all shards, a network that can fail, or a short hiccup that every visitor notices without retries",
            "Gives clear advice for both, which may also be: not now, but when this or that changes",
          ],
          sample:
            "Sharding wouldn't have helped on Saturday, because the database wasn't the problem. The servers were full. And sharding has a price: every report over all buyers would have to ask all the shards. I'd only come back to it when one database can't save all the changes anymore. Turning off retries would have helped. Without them there would have been 170 requests a second instead of 1,000, and the queue would have been gone soon after the server came back. But then visitors see an error at every short problem, and we have those every week. So my advice is to keep one retry, with a pause before it, and only for requests that are safe to send twice. Together with a limit on how many requests come in, that would have been enough on Saturday. If a server is ever gone for longer, we have to lower that limit to what the other server can do.",
        },
      ],
    },
  ],
})
