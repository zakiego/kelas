import { defineLevel } from "../types"

// The path is about one app, Loket. It sells the tickets of a night fair, and visitors
// share their photos in it. Every number in a text comes from the sum next to it or from
// running src/lib/load-sim.ts.
export const basic = defineLevel({
  id: "basic",
  goal: "draw a small app, work out roughly how busy it gets, and say what breaks first",
  needs: "How the web works Basic, SQL Basic and Hash tables Basic",
  lessons: [
    {
      slug: "who-keeps-what",
      title: "Who keeps what",
      summary: "A phone, a server and a database, and what each one remembers",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "A photo only Ana can see",
          body: "Ana adds a photo of the Ferris wheel in Loket, the app of the night fair. Budi opens it and sees nothing: her photo never left her phone. An app many people share needs three parts, like the fair's ticket booth. Visitors ask, a clerk answers, and one big book in the back remembers. That's phone, server and database.",
          figure: "booth",
        },
        {
          kind: "sort",
          title: "Where does it live",
          question: "Does the phone know this alone, or is it in the big book?",
          groups: ["Only on the phone", "In the database"],
          items: [
            {
              text: "The ticket Budi paid for",
              group: 1,
              why: "He may show it on another phone tomorrow, and the gate has to know it too",
            },
            {
              text: "How far Ana has scrolled down",
              group: 0,
              why: "Nobody else needs it, and it's no loss when it's gone",
            },
            {
              text: "The comment Ana is still typing",
              group: 0,
              why: "She hasn't sent it, so nobody else can have it yet",
            },
            {
              text: "How many seats the magic show has left",
              group: 1,
              why: "Everybody asks about the same show, so the number has to come from one place",
            },
            {
              text: "The photo Ana took, before the upload is done",
              group: 0,
              why: "Until the upload is done, there's one copy in the world, and it's hers",
            },
            {
              text: "The comment Budi sent a minute ago",
              group: 1,
              why: "It's been sent, and others want to read it",
            },
          ],
          hint: "Would anybody miss it if this one phone fell in the water?",
        },
        {
          kind: "quiz",
          title: "Follow one tap",
          question:
            "Budi presses Buy. Why does his phone ask the server, and not the database directly?",
          options: [
            "It's quicker, because the server is closer to him",
            "His phone has no way to reach a database",
            "He could change what his phone sends",
          ],
          answer: 2,
          why: "It could reach one, but whatever is on a phone, its owner can change. A phone that writes in the book itself could say that a ticket costs nothing. The server is yours, so that's where the price and the seat get checked",
        },
        {
          kind: "quiz",
          title: "The server falls over",
          question:
            "The server crashes and starts again a minute later. The database kept running. What's gone?",
          options: [
            "Every ticket that was sold today",
            "What the server had in its own memory",
            "Nothing, because the database kept running",
          ],
          answer: 1,
          why: "A server forgets its variables when it stops, like a clerk who goes home. What's in the book is still there in the morning. So before it says Paid, it writes the ticket down",
        },
        {
          kind: "quiz",
          title: "A quicker seat count",
          question:
            "A teammate wants to save trips to the database, and keeps the number of free seats in a variable on the server. It works on their laptop. What goes wrong at the fair?",
          options: [
            "After a restart or with a second server, the number is wrong",
            "Visitors can change the number from their phone",
            "The number takes up more and more memory",
          ],
          answer: 0,
          why: "After a restart it begins again from the start. And two servers each have a number of their own, so both sell the last seat. What everybody has to agree on lives in one place. And there, checking and taking the last seat has to be one step, which comes back in Intermediate",
        },
      ],
    },
    {
      slug: "how-many-a-second",
      title: "How many a second",
      summary: "Turn a big number of people into a number you can use",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Is that a lot",
          body: "Loket has 10,000 visitors a day, and each opens 10 pages. Is that a lot? You can't tell until you know how many come in one second. A day has 86,400 seconds, so call it 100,000. Then 100,000 pages a day is about 1 a second, which is very quiet. Rough is fine: you only want to know if it's 1, 100 or 10,000.",
        },
        {
          kind: "write",
          title: "From a day to a second",
          prompt:
            "Write the inside of `perSecond`. `people` come in a day, and each opens `pages` pages, one request a page. Give back how many requests that is in one second, on average. There are 86,400 seconds in a day, and `/` divides",
          lang: "js",
          before: "function perSecond(people, pages) {",
          after: "}\n\nconsole.log(perSecond(43200, 10))",
          solution: "  return (people * pages) / 86400",
          expected: "5",
          cases: [
            {
              when: "more people come",
              after: "}\n\nconsole.log(perSecond(432000, 20))",
              expected: "100",
            },
            {
              when: "it's very quiet",
              after: "}\n\nconsole.log(perSecond(8640, 5))",
              expected: "0.5",
            },
          ],
          hints: [
            "First work out how many requests there are in the whole day",
            "All the people times what each one sends. Then spread that over the seconds of a day",
            "Return people times pages, divided by 86400",
          ],
        },
        {
          kind: "quiz",
          title: "Nobody visits at four in the morning",
          question:
            "A bigger fair gets 864,000 requests a day. That's 10 a second on average. But half of them come between 7 and 8 in the evening. What does the app have to be ready for?",
          options: [
            "10 a second, because that's the average",
            "About 20 a second, twice the average to be safe",
            "At least 120 a second",
          ],
          answer: 2,
          why: "Half is 432,000 requests, in one hour of 3,600 seconds. That's 120 a second, twelve times the average, and some minutes of that hour are busier still. Plan for the busiest moment, not for the average",
        },
        {
          kind: "write",
          title: "The busiest minute",
          prompt:
            "At 10:00 the tickets go on sale. Of all `buyers`, a part (`share`, like 0.5 for half) comes in the first `seconds`, and each buyer sends `clicks` requests. Write the inside of `busiest`: how many requests a second is that?",
          lang: "js",
          before: "function busiest(buyers, clicks, share, seconds) {",
          after: "}\n\nconsole.log(busiest(6000, 4, 0.5, 60))",
          solution: "  return (buyers * clicks * share) / seconds",
          expected: "200",
          cases: [
            {
              when: "they come more spread out",
              after: "}\n\nconsole.log(busiest(6000, 4, 0.5, 600))",
              expected: "20",
            },
            {
              when: "all of them come in one second",
              after: "}\n\nconsole.log(busiest(50, 2, 1, 1))",
              expected: "100",
            },
          ],
          hints: [
            "The rest of the day doesn't matter now. How many requests come in those first seconds?",
            "All requests are buyers times clicks. Only a share of them comes now",
            "Return buyers times clicks times share, divided by seconds",
          ],
        },
        {
          kind: "load",
          title: "Open the doors",
          prompt:
            "Now try it on a real crowd. This evening 150 people a second come at the busiest, each for one page, and a server of this fair does 100. Press the button and look, then change the design so that it holds. With more than one server you also need a balancer, which sends each visitor to one of them",
          world: {
            seconds: 60,
            crowd: [
              [0, 20],
              [15, 150],
              [45, 20],
            ],
            server: 100,
            db: 400,
            patience: 8,
          },
          start: { servers: 1 },
          knobs: { servers: [1, 2, 3, 4, 5, 6] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "parts", most: 4 },
          ],
          solution: { servers: 2 },
          hints: [
            "How many can your servers do together, and how many come at the busiest?",
            "Enough for 150 a second is enough. Everything more is something to pay for and look after",
            "Two servers do 200 a second. With the balancer and the database that's four parts. It's enough for the crowd, not yet for a server that breaks. That comes later",
          ],
        },
      ],
    },
    {
      slug: "how-much-it-keeps",
      title: "How much it keeps",
      summary: "Work out what fills the disk, and where it should go",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "A ticket and a photo",
          body: "Requests come and go, but what people save stays. A ticket is one line of text, about 200 bytes. A photo from a phone is about 3 MB, as much as 15,000 tickets. So one visitor with a camera can fill more than an evening of sales. It counts in thousands: 1,000 KB is an MB, 1,000 MB a GB, 1,000 GB a TB.",
        },
        {
          kind: "write",
          title: "A year of photos",
          prompt:
            "Write the inside of `gbAYear`: how many GB do the photos of a year take, when visitors add `photos` a day and each one is `mb` MB? A year has 365 days",
          lang: "js",
          before: "function gbAYear(photos, mb) {",
          after: "}\n\nconsole.log(gbAYear(2000, 3))",
          solution: "  return (photos * mb * 365) / 1000",
          expected: "2190",
          cases: [
            {
              when: "the photos are smaller",
              after: "}\n\nconsole.log(gbAYear(2000, 0.5))",
              expected: "365",
            },
            {
              when: "there are ten times as many",
              after: "}\n\nconsole.log(gbAYear(20000, 3))",
              expected: "21900",
            },
          ],
          hints: [
            "Start with one day. How many MB is that?",
            "A year is 365 of those days. And how many MB go in one GB?",
            "Return photos times mb times 365, divided by 1000",
          ],
        },
        {
          kind: "sort",
          title: "What fills the disk",
          question:
            "One server has a disk of 500 GB. Work it out roughly: does this fill it within a year?",
          groups: ["Fills up fast", "Stays small"],
          items: [
            {
              text: "The tickets of the last ten years, 5,000 a day at 200 bytes, all at once",
              group: 1,
              why: "18 million lines of 200 bytes come to under 4 GB. That's not even 1% of the disk",
            },
            {
              text: "A video of 10 MB from each visitor, 10,000 a day",
              group: 0,
              why: "That's 100 GB, every single day. The disk is full before the week is over",
            },
            {
              text: "The names and email addresses of 500,000 visitors",
              group: 1,
              why: "Half a million short lines is about 50 MB, the same as 17 photos",
            },
            {
              text: "A line of 200 bytes for every request, 100 a second, never thrown away",
              group: 0,
              why: "That's a log. The lines are short, but there are 8.6 million a day, and over 600 GB in a year",
            },
            {
              text: "One photo of the menu from each of the 200 stalls",
              group: 1,
              why: "Photos are big, but 200 times 3 MB is only 600 MB, and it happens once",
            },
          ],
          hint: "How big is one, and how many come every day?",
        },
        {
          kind: "quiz",
          title: "All in one database",
          question:
            "So far Loket keeps the photos in the big book too, next to the tickets. Now it's 2 TB, and making a copy takes all night. The tickets are 1 GB of that. What helps most?",
          options: [
            "Add a second server, so there's more room for the photos",
            "Put the photos in a service made for files, and only their addresses in the database",
            "Delete old tickets every night, because those keep piling up",
          ],
          answer: 1,
          why: "A database is good at small facts you search and change. A photo is one big lump that never changes. File storage is a service that keeps those for much less, and every server can reach it, so it isn't a folder on one of them. The row only says where the photo is",
        },
        {
          kind: "quiz",
          title: "Slow on a phone",
          question:
            "The photo wall shows 20 photos of 3 MB. The servers are quiet and the storage has room, but visitors on a phone say it's slow. Which number do you look at?",
          options: [
            "The 60 MB each visitor has to download, so also keep a small copy of every photo",
            "The 2 TB in storage, so buy a bigger disk",
            "The requests a second, so add a server",
          ],
          answer: 0,
          why: "Numbers tell you where to look. On a phone 60 MB takes long, whatever the servers do. With small copies of 100 KB the same wall is 2 MB. That's a bit more to store, and 30 times less to download",
        },
      ],
    },
    {
      slug: "when-the-line-grows",
      title: "When the line grows",
      summary: "What happens when a few more come than you can help",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "Ten more than she can help",
          body: "A clerk helps 100 visitors a minute, and 110 come. That's close, so it'll be a little slower, right? But every minute ten more join the line than leave it. After half an hour 300 people wait, and she never stopped for a drink. A server that gets more than it can do isn't a bit slow. Its line grows until people walk away.",
          figure: "queue",
        },
        {
          kind: "write",
          title: "How long is the line",
          prompt:
            "Every second `come` requests arrive, and the server gets `done` of them done. Write the inside of `waiting`: how many are in line after this many `seconds`? When it keeps up, nobody waits, so the line is 0 and never less",
          lang: "js",
          before: "function waiting(come, done, seconds) {",
          after:
            "}\n\nconsole.log(waiting(110, 100, 60))\nconsole.log(waiting(90, 100, 60))",
          solution:
            "  if (come <= done) return 0\n  return (come - done) * seconds",
          expected: "600\n0",
          cases: [
            {
              when: "twice as many come",
              after:
                "}\n\nconsole.log(waiting(200, 100, 30))\nconsole.log(waiting(100, 100, 30))",
              expected: "3000\n0",
            },
          ],
          hints: [
            "Look at one second first. How many come in, and how many get done?",
            "The line grows by come - done every second, but only when come is the bigger one",
            "If come is not more than done, return 0. If it is, return come minus done, times seconds",
          ],
        },
        {
          kind: "quiz",
          title: "After the rush",
          question:
            "600 requests are in line. The rush is over: from now on 90 a second come, and the server does 100. How long until the line is gone?",
          options: [
            "It's gone at once, because 90 is less than 100",
            "About 6 seconds, because 600 divided by 100 is 6",
            "About a minute",
          ],
          answer: 2,
          why: "New ones keep coming, so only 10 a second are left over for the line, and 600 divided by 10 is 60. A nearly full server gets rid of a line very slowly, so people still wait long after the rush",
        },
        {
          kind: "load",
          title: "Nobody left, everybody waited",
          prompt:
            "At the fireworks 260 people a second come for 25 seconds. With two servers everybody gets an answer in the end, but look at the line. Make it hold for people who don't like to wait, and leave some room for a busier evening",
          world: {
            seconds: 60,
            crowd: [
              [0, 60],
              [10, 260],
              [35, 60],
            ],
            server: 100,
            db: 600,
            patience: 10,
          },
          start: { servers: 2 },
          knobs: { servers: [1, 2, 3, 4, 5, 6] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "wait", most: 1 },
            { metric: "full", most: 80 },
            { metric: "parts", most: 6 },
          ],
          solution: { servers: 4 },
          hints: [
            "The line only grows while more come than your servers do together",
            "Two servers do 200 a second and 260 come, so 60 more are waiting after every second",
            "Three servers do 300, but then they're about 90% busy. With four there's room when a few more come",
          ],
        },
        {
          kind: "quiz",
          title: "Used so well",
          question:
            'At the busiest moment the servers are 95% busy, and most people still get their answer quickly. "Perfect," says the boss, "we pay for nothing we don\'t use." What do you say?',
          options: [
            "Right, every server you don't fill is money for nothing",
            "With 10% more people the line starts to grow, so leave room",
            "Wrong, a server that's over 50% busy is about to break",
          ],
          answer: 1,
          why: "5% of room is gone when one stall gets popular. People also come in bursts, so waits usually get longer before you reach 100%. How much room is right depends on how quickly you can add a server, and on what it costs you when people leave",
        },
      ],
    },
    {
      slug: "the-slowest-part",
      title: "The slowest part",
      summary: "Why more servers sometimes change nothing",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Four clerks and one book",
          body: "The line at the fair is long, so four booths open instead of one. The line stays just as long. All four clerks stand at the back, waiting for one turtle. She's the only one who looks things up in the big book. An app can handle only as many people as its fullest part can. That part is called the bottleneck.",
          figure: "one-book",
        },
        {
          kind: "write",
          title: "Which one is full first",
          prompt:
            "Each part has a `name` and a `speed`: how many requests a second it can do. Every request goes through all of them. Write what comes inside the loop, so `first` ends up as the part that's full first",
          lang: "js",
          before:
            'const parts = [\n  { name: "servers", speed: 800 },\n  { name: "database", speed: 250 },\n  { name: "photos", speed: 5000 },\n]\nlet first = parts[0]\nfor (const part of parts) {',
          after: "}\nconsole.log(first.name, first.speed)",
          solution: "  if (part.speed < first.speed) first = part",
          expected: "database 250",
          cases: [
            {
              when: "the last part is the fullest",
              before:
                'const parts = [\n  { name: "servers", speed: 300 },\n  { name: "database", speed: 400 },\n  { name: "payments", speed: 50 },\n]\nlet first = parts[0]\nfor (const part of parts) {',
              expected: "payments 50",
            },
            {
              when: "the first part is the fullest",
              before:
                'const parts = [\n  { name: "servers", speed: 100 },\n  { name: "database", speed: 200 },\n]\nlet first = parts[0]\nfor (const part of parts) {',
              expected: "servers 100",
            },
          ],
          hints: [
            "Which part gives up first: the one that can do a lot, or the one that can do little?",
            "Compare this part with the one you have so far. Both have a speed",
            "If part.speed is less than first.speed, make first this part",
          ],
        },
        {
          kind: "load",
          title: "Eight servers don't help",
          prompt:
            "The page with all shows is slow, and there are three servers. A teammate says: add more. Try that first, and watch which part is full. Every page asks the database four questions now, one after the other, but a `JOIN` can get it all in fewer. In this fair every question is as much work",
          world: {
            seconds: 60,
            crowd: [
              [0, 80],
              [10, 220],
              [45, 40],
            ],
            server: 100,
            db: 400,
            patience: 8,
          },
          start: { servers: 3, asks: 4 },
          knobs: { servers: [1, 2, 3, 4, 6, 8], asks: [1, 2, 4] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "full", most: 80 },
            { metric: "parts", most: 5 },
          ],
          solution: { servers: 3, asks: 1 },
          hints: [
            "Look at how busy each part is after a run. Which one is at 100%?",
            "220 pages a second with four questions each is 880 questions. The database answers 400",
            "One question a page is 220 a second, and that fits. Then three servers are enough for 220 people",
          ],
        },
        {
          kind: "quiz",
          title: "And now",
          question:
            "Now every page asks one question, and the app holds. The servers are 77% busy, the database 58%. The fair gets twice as many visitors next year. What's full first?",
          options: [
            "The database, because it was the bottleneck before",
            "Nothing, because the bottleneck is fixed",
            "The servers, and soon after them the database",
          ],
          answer: 2,
          why: "Take one bottleneck away and the next one shows up. Twice as many people is 154% for the servers and 116% for the database, so now more servers do help, and after that the database is next. Measure again after every change, also because one big question can be more work than you thought",
        },
        {
          kind: "essay",
          title: "Double the servers",
          question:
            "Loket is slow every evening. The graphs say: servers 40% busy, database 100% busy. A teammate wants to go from four servers to eight tonight. What do you tell them, and what would you do instead?",
          points: [
            "The servers have room left and the database is the part that's full, so the database is the bottleneck",
            "More servers won't make it quicker, because they all wait for the same database",
            "Give the database less to do, for example with fewer or quicker questions per page, or keeping answers, or make the database itself able to do more",
          ],
          sample:
            "The servers aren't the problem, they're not even half busy. They're all waiting for the database, and that one is full. With eight servers there are eight waiting instead of four, and it's just as slow. I'd look at what we ask the database. If a page asks ten questions, we can get that in one or two, or find the slow one and make it quicker. Then I'd measure again to see what's full next.",
        },
      ],
    },
    {
      slug: "start-small",
      title: "Start small",
      summary: "When one server and one database is the right answer",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "What the big ones have",
          body: "Big sites run thousands of servers, so a serious app needs a lot too? Loket gets 5 requests a second on a normal evening, and its server can do a hundred. Every part you add has to be paid for, updated and watched, and can break at night. Begin with one server and one database, and add a part when a number says so.",
        },
        {
          kind: "write",
          title: "All of them at once",
          prompt:
            "A part that works 9 days out of 10 has a chance of `0.9`. If the app needs two of those, both have to work: 0.9 times 0.9, so 0.81. Write what comes in the loop, so `all` is the chance that every part works",
          lang: "js",
          before:
            "function works(parts) {\n  let all = 1\n  for (const chance of parts) {",
          after:
            '  }\n  return Math.round(all * 100)\n}\n\nconsole.log(works([0.9, 0.9]) + "%")',
          solution: "    all = all * chance",
          expected: "81%",
          cases: [
            {
              when: "there are ten parts that work 99 days out of 100",
              after:
                '  }\n  return Math.round(all * 100)\n}\n\nconsole.log(works([0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99, 0.99]) + "%")',
              expected: "90%",
            },
            {
              when: "there's only one part",
              after:
                '  }\n  return Math.round(all * 100)\n}\n\nconsole.log(works([0.95]) + "%")',
              expected: "95%",
            },
          ],
          hints: [
            "Before the loop all is 1, so 100%. Every part you need makes it a bit less",
            "It's the same as adding up a list, only with times instead of plus",
            "Make all the old all times chance",
          ],
        },
        {
          kind: "load",
          title: "Take something away",
          prompt:
            "Somebody built Loket for a million visitors, with five servers and a cache, a part that keeps answers ready. This is a busy evening for the real Loket. How much can you take away before anybody notices?",
          world: {
            seconds: 60,
            crowd: [
              [0, 10],
              [20, 60],
              [40, 10],
            ],
            server: 100,
            db: 400,
            patience: 8,
          },
          start: { servers: 5, cache: 60 },
          knobs: { servers: [1, 2, 3, 4, 5], cache: [0, 60] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "full", most: 80 },
            { metric: "parts", most: 2 },
          ],
          solution: { servers: 1, cache: 0 },
          hints: [
            "See how busy the servers are at the busiest moment",
            "60 people a second come at most, and one server does 100. With one server there's no balancer to look after either",
            "One server and no cache. The database is the second part, and it has little to do",
          ],
        },
        {
          kind: "sort",
          title: "Is it time",
          question:
            "Each of these runs on one server and one database. Leave it, or is there a reason to add something?",
          groups: ["Leave it", "Add something"],
          items: [
            {
              text: "A school's sign-up form, for 800 parents in one week, with a place for everybody",
              group: 0,
              why: "Even if half of them come on the last evening, that's less than one request a second",
            },
            {
              text: "A shop where the server is full every evening, though its pages are as light as they get",
              group: 1,
              why: "There's a number that says it: at the busiest there's no room left, and the pages are already light",
            },
            {
              text: "A new app with 200 users that hopes for a million next year",
              group: 0,
              why: "That's a plan, not something you can measure. When it grows you'll see it coming, and you'll know much better what's slow",
            },
            {
              text: "A video site that needs three hours to get the videos of one hour ready",
              group: 1,
              why: "Three times as much comes in as gets done, so that line never ends",
            },
            {
              text: "A blog that got slow because one page asks 400 questions",
              group: 0,
              why: "That page is the problem. Fix the page, and one machine has plenty of room again",
            },
          ],
          hint: "Is there a number that says one machine can't do it, now?",
        },
        {
          kind: "quiz",
          title: "Eight small ones",
          question:
            'Three people build Loket. One of them wants to cut it into eight small services, called microservices, "because that\'s how grown-up companies do it." What do you think of that?',
          options: [
            "Good plan, small programs are quicker, so every page gets faster too",
            "Good plan, when one of them crashes the other seven never notice it",
            "Not now, it's eight things to run with a network in between that can fail",
          ],
          answer: 2,
          why: "A call inside one program can't get lost, a call over the network can. Big companies split their app because hundreds of people work on it and get in each other's way. Three people don't have that problem, but would pay the price",
        },
      ],
    },
    {
      slug: "remember-the-answer",
      title: "Remember the answer",
      summary: "A cache is quick, and sometimes out of date",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "The board at the booth",
          body: '"What time is the magic show?" The clerk walks to the big book for it, 200 times an evening. So she writes it on a board for everybody. That\'s a cache: a copy of an answer, close by. But when the show moves to 9, the board still says 8, until she writes a new one. Quick, but it can be out of date.',
          figure: "board",
        },
        {
          kind: "sort",
          title: "How old may it be",
          question: "Is it all right if this answer is a minute old?",
          groups: ["A minute is fine", "Has to be right"],
          items: [
            {
              text: "The list of tomorrow's shows",
              group: 0,
              why: "It changes a few times a week. Nobody is hurt when they see it 60 seconds later",
            },
            {
              text: "If seat 14 is still free, at the moment you pay for it",
              group: 1,
              why: "In those 60 seconds somebody else bought it, and now two people have one seat",
            },
            {
              text: "How many hearts a photo has",
              group: 0,
              why: "Nobody can tell if it's 1,204 or 1,209, and nothing depends on it",
            },
            {
              text: "If the ticket at the gate was used already",
              group: 1,
              why: "Two friends with the same ticket walk in right after each other",
            },
            {
              text: "How many seats are left, on the page where you look around",
              group: 0,
              why: "You're only looking. It gets checked again when you pay, and that's when it counts",
            },
            {
              text: "What you still have on your fair card, when you buy a drink",
              group: 1,
              why: "With an old amount you could spend the same money twice",
            },
          ],
          hint: "What's the worst that happens if it changed ten seconds ago?",
        },
        {
          kind: "write",
          title: "Look on the board first",
          prompt:
            "`board` is a `Map`, with `has`, `get` and `set`. Write the inside of `answer`. When the board has the `question`, give back what's there. When it doesn't, ask `book(question)`, which is slow, put its answer on the board and give it back. We count how often the book is opened",
          lang: "js",
          before:
            'let opened = 0\nfunction book(question) {\n  opened = opened + 1\n  return "page " + question.length\n}\n\nconst board = new Map()\n\nfunction answer(question) {',
          after:
            '}\n\nconsole.log(answer("magic"), answer("magic"), answer("fire"))\nconsole.log("opened:", opened)',
          solution:
            "  if (board.has(question)) return board.get(question)\n  const found = book(question)\n  board.set(question, found)\n  return found",
          expected: "page 5 page 5 page 4\nopened: 2",
          cases: [
            {
              when: "everybody asks the same",
              after:
                '}\n\nconsole.log(answer("map"), answer("map"), answer("map"), answer("map"))\nconsole.log("opened:", opened)',
              expected: "page 3 page 3 page 3 page 3\nopened: 1",
            },
          ],
          hints: [
            "The book is slow, so look at the board first. When may you skip the book?",
            "The board is a Map, so it has has, get and set. And call book only once for each question, because every call counts",
            "If board.has(question), return board.get(question). If not, keep what book(question) gives, set it on the board and return it",
          ],
        },
        {
          kind: "load",
          title: "How long to keep it",
          prompt:
            "200 people a second look at 3,000 photo pages, a few of them much more than the rest, and the database can't keep up. A cache keeps a page for some time, and then asks again. Pick a design where nobody reads something older than a minute",
          world: {
            seconds: 120,
            crowd: [
              [0, 60],
              [15, 200],
              [95, 40],
            ],
            server: 100,
            db: 80,
            patience: 8,
            pages: 3000,
          },
          start: { servers: 3 },
          knobs: { servers: [2, 3, 4, 5], cache: [0, 5, 45, 600] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "full", most: 80 },
            { metric: "old", most: 60 },
            { metric: "parts", most: 6 },
          ],
          solution: { servers: 3, cache: 45 },
          hints: [
            "Which part is full? More servers send it even more questions",
            "While the cache keeps a page, nobody asks the database for it. Pages that few people open run out before the next one comes, so 5 seconds is short",
            "Keep three servers, and let the cache keep pages for 45 seconds. With 10 minutes people read old ones",
          ],
        },
        {
          kind: "quiz",
          title: "A cache for My tickets",
          question:
            "The cache worked so well that a teammate wants one for My tickets too, for a minute. 10,000 visitors each open their own page about once an evening. What will it do?",
          options: [
            "Almost nothing. Nobody asks for the same page twice within the minute",
            "It saves the database 10,000 questions a night",
            "Every visitor sees their page quicker than before",
          ],
          answer: 0,
          why: "A cache only helps when the same answer is asked for again while the copy is there. Here every visitor is the first one. So the database still does it all. And it's risky: one mistake in the cache, and Ana's tickets are on Budi's screen",
        },
      ],
    },
    {
      slug: "what-breaks-first",
      title: "What breaks first",
      summary: "Take every part away once, and see who notices",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Something always breaks",
          body: "Disks die, cables get pulled out and updates go wrong. So don't ask if a part will fail, ask what people see when it does. Take one part out of your drawing at a time. If the whole app is gone without it, that part is a single point of failure. You can't get rid of all of them, but know which ones you have.",
        },
        {
          kind: "load",
          title: "One of them dies",
          prompt:
            "150 people a second, all evening long. At second 20 one server stops. It takes the balancer 5 seconds to notice and send nobody there anymore. People who go there in those seconds get no answer. Make sure that's all that goes wrong",
          world: {
            seconds: 60,
            crowd: [[0, 150]],
            server: 100,
            db: 400,
            patience: 8,
            dies: { part: "server", at: 20, seconds: 60 },
          },
          start: { servers: 2, check: 5 },
          knobs: { servers: [1, 2, 3, 4, 5, 6] },
          goals: [
            { metric: "failed", most: 3 },
            { metric: "parts", most: 5 },
          ],
          solution: { servers: 3 },
          hints: [
            "Two servers are enough for 150 a second. How many are left after second 20?",
            "What's left has to do all the work alone. One server does 100, and 150 come",
            "With three servers there are two left, and those do 200. That's five parts with the balancer and the database",
          ],
        },
        {
          kind: "quiz",
          title: "Still alone",
          question:
            "Three servers, a balancer and one database. A server can go now, and nobody really notices. Which single part still takes the whole app down?",
          options: [
            "None of them, now that there are five parts",
            "The database, and the balancer too",
            "The server that was there first",
          ],
          answer: 1,
          why: "There's one of each, and nobody gets around them. A part you can't do without adds a risk, and a spare one takes a risk away. The usual next step is a second database, ready to take over. For many apps one is a risk you can take, if you know how long it takes to get it back",
        },
        {
          kind: "sort",
          title: "All of it, or only a bit",
          question: "This part of Loket stops. How much of the app is gone?",
          groups: ["The whole app", "One thing"],
          items: [
            {
              text: "The company that sends your emails has a bad day",
              group: 1,
              why: "People can still look around, buy and get in, as long as buying doesn't wait for the email",
            },
            {
              text: "Nobody paid for the domain name, so the address stops working",
              group: 0,
              why: "All servers run fine, and nobody can find them",
            },
            {
              text: "File storage with the photos can't be reached",
              group: 1,
              why: "The wall is empty, but selling tickets doesn't need any of that",
            },
            {
              text: "The only database has a broken disk",
              group: 0,
              why: "Nearly every page needs it, and nobody can buy or get in without it",
            },
            {
              text: "The bank that handles card payments is down",
              group: 1,
              why: "Nobody can buy now. Whoever has a ticket still gets in, and the list of shows still works",
            },
          ],
          hint: "Could somebody who already has a ticket still get in tonight?",
        },
      ],
    },
    {
      slug: "a-copy-you-tried",
      title: "A copy you've tried",
      summary: "A backup counts once you've brought one back",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "The page that got torn out",
          body: "Say somebody runs the wrong command, and all orders are gone. A second database doesn't help here: it copies everything the first one does, so a moment later they're gone there too. You need a copy from before it happened, kept somewhere else. That's a backup. And until you've brought one back to life, you only hope that you have one.",
          figure: "two-books",
        },
        {
          kind: "sort",
          title: "Which one gets it back",
          question:
            "Loket has a second database that copies every change right away, and a backup from last night. Which one saves you here?",
          groups: ["Second database", "Backup"],
          items: [
            {
              text: "At noon the machine with the database catches fire",
              group: 0,
              why: "The data was fine, only the machine is gone. The other one has everything up to noon",
            },
            {
              text: "A teammate deletes every order, and only wanted to delete one",
              group: 1,
              why: "That was copied right away. Look up the lost orders in the copy from last night, and put them back next to the new ones",
            },
            {
              text: "Since this morning a bug writes a 0 into every price",
              group: 1,
              why: "The zeros were copied too. Get only the old prices back, so today's orders stay",
            },
            {
              text: "A disk dies in the middle of the ticket sale",
              group: 0,
              why: "You want to go on within minutes, without losing the sales of today",
            },
            {
              text: "Somebody broke in and emptied every table",
              group: 1,
              why: "Empty tables get copied as well. Only what they couldn't reach is still good",
            },
          ],
          hint: "Did a machine break, or was the data itself changed the wrong way?",
        },
        {
          kind: "write",
          title: "Closed until when",
          prompt:
            "Bringing a backup back takes time, because every MB has to be copied. Write the inside of `minutes`: how long does it take at least for `gb` GB, when `speed` MB are copied in a second? 1 GB is 1,000 MB",
          lang: "js",
          before: "function minutes(gb, speed) {",
          after: "}\n\nconsole.log(minutes(600, 100))",
          solution: "  return (gb * 1000) / speed / 60",
          expected: "100",
          cases: [
            {
              when: "the disk is slow",
              after: "}\n\nconsole.log(minutes(600, 10))",
              expected: "1000",
            },
            {
              when: "there isn't much",
              after: "}\n\nconsole.log(minutes(3, 50))",
              expected: "1",
            },
          ],
          hints: [
            "First: how many MB is that?",
            "MB divided by MB a second gives seconds. And how many of those are in a minute?",
            "Return gb times 1000, divided by speed, divided by 60",
          ],
        },
        {
          kind: "quiz",
          title: "It says done",
          question:
            'Every night for a year the backup said "done". What do you know now?',
          options: [
            "That a program ran, not that its copies are any good",
            "That there are 365 good copies to choose from",
            "That you lose nothing when the database breaks",
          ],
          answer: 0,
          why: "The file can be empty, half done, or only readable with a password nobody has. In 2017 GitLab found out during an outage that its nightly backups had been failing, and that the warnings about it never arrived. And whatever came in after last night is lost anyway",
        },
        {
          kind: "essay",
          title: "We have backups",
          question:
            '"We\'re safe," says the boss. "We make a backup every night, on the same machine as the database." You\'d like to be sure. What do you do, and what do you tell the boss?',
          points: [
            "Actually bring a backup back, for example on another machine, and check that the data is there and right",
            "Keep the backup somewhere else, because whatever hits this machine takes the backup with it",
            "Say what it costs when it happens: how long it takes to bring it back, or that everything since last night is lost",
          ],
          sample:
            "I'd take last night's backup and restore it on an empty machine, and then look if the orders of yesterday are really in it. I'd time that too, so we know how long we'd be closed. I'd tell the boss two things. If this machine burns down, the backup is gone as well, so it has to live somewhere else. And even when it all works, we lose everything sold since last night, so if that's too much we need one more often.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The photo wall",
      summary: "Design it, put it under load and defend it",
      minutes: 14,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "What the fair wants",
          body: "Tonight the night fair opens a photo wall in its app. The organizers expect 20,000 visitors. Each one adds 2 photos of 3 MB, and opens the wall about 15 times. Most of that happens in the hour after the fireworks. The wall shows the newest photos, and it doesn't have to be exact to the second. You have one evening to design it.",
        },
        {
          kind: "write",
          title: "The two numbers",
          prompt:
            "Work out two rough numbers and print them after each other with one `console.log`. First how many times a second the wall is opened in the busy hour, when a `share` of all the opening happens in those 3,600 seconds. Then how many GB of photos there are after tonight",
          lang: "js",
          before:
            "const visitors = 20000\nconst opens = 15\nconst share = 0.6\nconst photos = 2\nconst mb = 3",
          solution:
            "console.log((visitors * opens * share) / 3600, (visitors * photos * mb) / 1000)",
          expected: "50 120",
          cases: [
            {
              when: "it's a bigger fair",
              before:
                "const visitors = 90000\nconst opens = 20\nconst share = 0.5\nconst photos = 1\nconst mb = 4",
              expected: "250 360",
            },
          ],
          hints: [
            "One is about a second, the other one adds up the whole evening",
            "All the opening is visitors times opens, and a share of that comes in the busy hour. The photos are visitors times photos, each mb big",
            "The first is visitors * opens * share / 3600. The second is visitors * photos * mb / 1000",
          ],
        },
        {
          kind: "sort",
          title: "What goes where",
          question:
            "Your design has a database, file storage and a cache. Where does each one belong?",
          groups: ["Database", "File storage", "Cache"],
          items: [
            {
              text: "Who took a photo, and when",
              group: 0,
              why: "A small fact that has to stay, and that you search and sort by",
            },
            {
              text: "The 40,000 pictures of tonight, 3 MB each",
              group: 1,
              why: "Big lumps that never change. Only their address has to be findable",
            },
            {
              text: "The finished first page of the wall, which everybody opens and is soon outdated",
              group: 2,
              why: "Everybody asks for the same thing, and a few seconds late is fine. If it's lost, you make it again",
            },
            {
              text: "A version of 100 KB of each picture, for phones",
              group: 1,
              why: "It's a picture too, only a smaller one, and it never changes",
            },
            {
              text: "Who is allowed to take a photo off the wall",
              group: 0,
              why: "A small fact that has to be right at once, also after somebody lost that right",
            },
          ],
          hint: "Is it small or big, and what happens when it's lost?",
        },
        {
          kind: "load",
          title: "The hour after the fireworks",
          prompt:
            "Right after the fireworks it's worse than you expected: 140 people a second, all over the wall. Phones get the pictures straight from file storage, so your servers only make the pages. At second 50 one server stops, and the balancer notices after 5 seconds. Make a design that holds, and where nobody sees a page older than half a minute",
          world: {
            seconds: 120,
            crowd: [
              [0, 40],
              [20, 140],
              [95, 40],
            ],
            server: 100,
            db: 80,
            patience: 8,
            pages: 1500,
            files: true,
            dies: { part: "server", at: 50, seconds: 70 },
          },
          start: { servers: 1, cache: 0, asks: 3, check: 5 },
          knobs: {
            servers: [1, 2, 3, 4, 5],
            cache: [0, 20, 600],
            asks: [1, 2, 3],
          },
          goals: [
            { metric: "failed", most: 3 },
            { metric: "full", most: 85 },
            { metric: "old", most: 30 },
            { metric: "parts", most: 7 },
          ],
          solution: { servers: 3, cache: 20, asks: 1 },
          hints: [
            "Open the doors and see which part is full first. Fix that one, and look again",
            "Count the servers that are left after second 50. The database can't answer 140 people a second itself, and a cache alone isn't enough when every page asks three questions",
            "Three servers, so two are left, a cache that keeps pages for 20 seconds, and one question a page",
          ],
        },
        {
          kind: "essay",
          title: "Defend it",
          question:
            "The organizers can't read your drawing. Explain in a few sentences what the photo wall is made of and what goes where. Then say which part takes the whole wall down when it breaks, and what you've done about it or why you accept it.",
          points: [
            "The parts and what goes where: phones ask servers, facts are in a database, and the photos are in file storage (a cache is a bonus)",
            "Names a part there's only one of, like the database, the balancer or the file storage, as what takes the whole wall down",
            "Says what they do about that, like a second one or a backup that was tried, or gives a reason to accept it",
          ],
          sample:
            "Phones talk to one of three servers. The servers write who took which photo in a database, and put the photos themselves in file storage, where phones get the small ones. The pages of the wall are kept in a cache for twenty seconds, so the database isn't asked the same thing all the time. If one server stops, two are left, and that's enough. If the database stops, the whole wall is gone. For one evening I accept that, because it's only photos, but we make a backup and I've already restored one to be sure it works.",
        },
      ],
    },
  ],
})
