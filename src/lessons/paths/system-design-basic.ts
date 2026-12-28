import { defineLevel } from "../types"

// The path is about one app, Loket. It sells the tickets of a night fair, and visitors
// share their photos in it. Every number in a text comes from the sum next to it or from
// running src/lib/load-sim.ts.
export const basic = defineLevel({
  id: "basic",
  goal: "choose the parts of a small app, estimate how many requests a second it gets, and say which part is full first",
  needs: "How the web works Basic, SQL Basic and Hash tables Basic",
  lessons: [
    {
      slug: "who-keeps-what",
      title: "Phone, server and database",
      summary: "See what each part of an app does, and what it remembers",
      blocks: [
        {
          kind: "read",
          title: "A shared app has three parts",
          body: "Loket is the app of a night fair. Visitors use it to buy tickets and share photos. An app that many people share needs three parts. The phone shows the app to one person. The server is a program on a computer of the fair, and it answers the requests of all the phones. The database stores what has to stay, like tickets and photos.\n\nA photo that's only on Ana's phone can't be seen by Budi. Her phone first has to send it to the server, and the server saves it in the database. When Budi opens the app, his phone asks the server for it.\n\nIn the drawing, the rabbits are the visitors, the clerk at the booth is the server, and the big book is the database.",
          figure: "booth",
        },
        {
          kind: "sort",
          title: "Decide what goes in the database",
          question:
            "Where does Loket keep each of these: only on the phone, or in the database?",
          groups: ["Only on the phone", "In the database"],
          items: [
            {
              text: "The ticket Budi paid for",
              group: 1,
              why: "He may open it on another phone tomorrow, and the gate has to be able to check it",
            },
            {
              text: "How far down Ana has scrolled",
              group: 0,
              why: "Nobody else needs to know, and it doesn't matter when it's lost",
            },
            {
              text: "The comment Ana is still typing",
              group: 0,
              why: "She hasn't sent it yet, so nobody else can read it",
            },
            {
              text: "How many seats the magic show has left",
              group: 1,
              why: "Everybody has to see the same number, so it has to come from one place",
            },
            {
              text: "A photo Ana just took, before it's uploaded",
              group: 0,
              why: "Before the upload there's only one copy, and that's the one she just made",
            },
            {
              text: "The comment Budi sent a minute ago",
              group: 1,
              why: "It has been sent, and other people want to read it",
            },
          ],
          hint: "Would it be a problem if this information was gone together with the phone?",
        },
        {
          kind: "quiz",
          title: "Why phones don't use the database directly",
          question:
            "Budi presses Buy. His phone sends a request to the server, and the server uses the database. Why doesn't his phone write to the database itself?",
          options: [
            "It's faster this way, because the server is closer to him",
            "A phone can't connect to a database",
            "Budi can change what his phone sends",
          ],
          answer: 2,
          why: "The owner of a phone can change everything on it, also what it sends. So a phone that writes to the database itself could save a ticket with a price of 0. The server is under your control, so that's where you check the price and the seat. A phone could connect to a database, but you shouldn't let it",
        },
        {
          kind: "quiz",
          title: "What a server forgets when it restarts",
          question:
            "The server crashes, and a minute later it's running again. The database kept running the whole time. What's lost?",
          options: [
            "Every ticket that was sold today",
            "Everything the server only had in its own memory",
            "Nothing, because the database kept running",
          ],
          answer: 1,
          why: "A program loses its variables when it stops. The tickets are safe, because they're in the database. That's why the server has to save a ticket in the database first, and only then tells the buyer that it worked",
        },
        {
          kind: "quiz",
          title: "Keep the seat count in a variable",
          question:
            "A teammate wants to ask the database less often, so they keep the number of free seats in a variable on the server. On their laptop it works. What goes wrong when the fair uses it?",
          options: [
            "The number is wrong after a restart, or when there's a second server",
            "Visitors can change the number on their phone",
            "The number takes up more and more memory",
          ],
          answer: 0,
          why: "After a restart, the variable starts again with its first value. And two servers each have their own variable, so both can sell the last seat. A number that everybody has to agree on belongs in one place, the database. Checking for a seat and taking it also has to be one step there, and the Intermediate level explains how",
        },
      ],
    },
    {
      slug: "how-many-a-second",
      title: "Requests per second",
      summary:
        "Turn a number of visitors into the number of requests your server has to answer",
      blocks: [
        {
          kind: "read",
          title: "Work out the requests per second",
          table: {
            caption:
              "Average requests a second, when you count a day as 100,000 seconds",
            head: ["Requests a day", "Requests a second"],
            rows: [
              ["100,000", "about 1"],
              ["10,000,000", "about 100"],
              ["1,000,000,000", "about 10,000"],
            ],
          },
          body: "Loket has 10,000 visitors a day, and each of them opens 10 pages. Every page is one request to the server. To know if that's a lot, work out how many requests come in one second, because that's how you say what a server can do.\n\n10,000 × 10 = 100,000 requests a day. A day has 86,400 seconds, and you can round that to 100,000. So it's about 1 request a second. One server can often do a hundred or more, so this is very quiet.\n\nA rough number is enough. You only want to know if you need to be ready for 1, 100 or 10,000 requests a second.",
        },
        {
          kind: "write",
          title: "Turn visitors a day into requests a second",
          prompt:
            "Write the inside of `perSecond`. In one day, `people` visitors come, and each of them opens `pages` pages. Every page is one request. Return the average number of requests in one second. Use the exact number of seconds in a day, 86,400. `/` divides",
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
            "First work out how many requests come in the whole day",
            "Multiply the people by the pages each one opens. Those requests are spread over all the seconds of a day",
            "Return people times pages, divided by 86400",
          ],
        },
        {
          kind: "quiz",
          title: "Plan for the busiest hour",
          question:
            "A bigger fair gets 864,000 requests a day, so 10 a second on average. But half of them come between 7 and 8 in the evening. How many requests a second does the app have to be ready for?",
          options: [
            "10 a second, because that's the average",
            "About 20 a second, twice the average to be safe",
            "At least 120 a second",
          ],
          answer: 2,
          why: "Half of 864,000 is 432,000 requests, and they come in one hour of 3,600 seconds. 432,000 / 3,600 = 120 a second, twelve times the average. Some minutes of that hour are even busier. If you plan for the average, the app fails exactly when most people use it",
        },
        {
          kind: "write",
          title: "Work out the busiest moment",
          prompt:
            "Tickets go on sale at 10:00. There are `buyers` buyers, and each of them sends `clicks` requests. A part of those requests comes in the first `seconds` seconds. That part is `share`, so 0.5 means half of them. Write the inside of `busiest`: return how many requests a second come in those first seconds, on average",
          lang: "js",
          before: "function busiest(buyers, clicks, share, seconds) {",
          after: "}\n\nconsole.log(busiest(6000, 4, 0.5, 60))",
          solution: "  return (buyers * clicks * share) / seconds",
          expected: "200",
          cases: [
            {
              when: "the requests come more spread out",
              after: "}\n\nconsole.log(busiest(6000, 4, 0.5, 600))",
              expected: "20",
            },
            {
              when: "all the requests come in one second",
              after: "}\n\nconsole.log(busiest(50, 2, 1, 1))",
              expected: "100",
            },
          ],
          hints: [
            "Only the first seconds matter here. How many requests come in that time?",
            "Buyers times clicks gives all requests. Only the share of them comes in the first seconds",
            "Return buyers times clicks times share, divided by seconds",
          ],
        },
        {
          kind: "load",
          title: "Choose enough servers for the evening",
          prompt:
            "This evening, 150 people a second come at the busiest moment. Each of them opens one page, and one server can do 100 requests a second. Press the button to see what happens with one server. Then change the design until every goal is reached. With more than one server you also get a load balancer, a part that sends each request to one of the servers. Here it's just called the balancer",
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
            "How many requests a second can your servers do together, and how many come at the busiest moment?",
            "Every server you add does 100 more a second. But each one is also a part you have to pay for and take care of, so don't add more than you need",
            "Look for the smallest number of servers that does at least 150 a second together. The balancer and the database count as parts too",
          ],
        },
      ],
    },
    {
      slug: "how-much-it-keeps",
      title: "Estimate the storage",
      summary: "Work out how much space your data needs, and where to keep it",
      blocks: [
        {
          kind: "read",
          title: "Photos take far more space than text",
          table: {
            caption: "Rough sizes, and how many fit in 1 GB",
            head: ["What you save", "Size of one", "How many in 1 GB"],
            rows: [
              ["A ticket, one line of text", "200 bytes", "5,000,000"],
              ["A photo from a phone", "3 MB", "about 330"],
              ["A short video", "10 MB", "100"],
            ],
          },
          body: "A request is over in a moment, but data that people save stays, and it adds up every day. So you also estimate how much space it needs: how big is one item, and how many come each day?\n\nThe size goes up in steps of a thousand. 1,000 bytes is 1 KB, 1,000 KB is 1 MB, 1,000 MB is 1 GB, and 1,000 GB is 1 TB. One letter of plain text is about 1 byte.\n\nA ticket in the database is a line of text of about 200 bytes. A photo from a phone is about 3 MB, so 3,000,000 bytes. That's as much as 15,000 tickets. The table shows how many of each fit in 1 GB.",
        },
        {
          kind: "write",
          title: "Work out the photos of one year",
          prompt:
            "Visitors add `photos` photos every day, and each photo is `mb` MB. Write the inside of `gbAYear`: return how many GB all the photos of one year take. Count a year as 365 days",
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
              when: "there are ten times as many photos",
              after: "}\n\nconsole.log(gbAYear(20000, 3))",
              expected: "21900",
            },
          ],
          hints: [
            "Start with one day. How many MB of photos come in?",
            "A year has 365 of those days. After that, turn MB into GB: how many MB are there in 1 GB?",
            "Return photos times mb times 365, divided by 1000",
          ],
        },
        {
          kind: "sort",
          title: "Find out what fills a disk of 500 GB",
          question:
            "A server has a disk of 500 GB. Estimate how much space each of these takes in one year. Does it fill the disk?",
          groups: ["Fills up fast", "Stays small"],
          items: [
            {
              text: "All tickets of the last ten years, 5,000 a day, 200 bytes each",
              group: 1,
              why: "That's about 18 million tickets of 200 bytes, so less than 4 GB, which isn't even 1% of the disk",
            },
            {
              text: "A video of 10 MB from every visitor, with 10,000 visitors a day",
              group: 0,
              why: "10,000 × 10 MB is 100 GB every day, so there's no room left after 5 days",
            },
            {
              text: "The names and email addresses of 500,000 visitors",
              group: 1,
              why: "With about 100 bytes each, that's 50 MB, as much as 17 photos",
            },
            {
              text: "A line of 200 bytes for every request, 100 requests a second, and nothing gets deleted",
              group: 0,
              why: "Lines like these are called a log. There are 8.6 million of them a day, and that's over 600 GB in a year",
            },
            {
              text: "One photo of the menu from each of the 200 food stalls",
              group: 1,
              why: "200 × 3 MB is only 600 MB, and no new ones come in every day",
            },
          ],
          hint: "Multiply the size of one item by how many come in a day, and then by 365",
        },
        {
          kind: "quiz",
          title: "Where to keep the photos",
          question:
            "Loket keeps its photos in the database, next to the tickets. The database is 2 TB now, and making a copy of it takes all night. The tickets are only 1 GB of that. What helps most?",
          options: [
            "Add a second server, so there's more room for the photos",
            "Keep the photos in a service made for files, and only their addresses in the database",
            "Delete old tickets every night, because they keep piling up",
          ],
          answer: 1,
          why: "A database is made for small facts that you search and change, and a photo is a big file that never changes. Services for files are called file storage. They're much cheaper per GB, and every server can reach them, which isn't true for a folder on one server. The row in the database only keeps the address of the photo, so the database goes back to about 1 GB",
        },
        {
          kind: "quiz",
          title: "Find out why the photo page is slow",
          question:
            "A page shows 20 photos of 3 MB each. The servers have little to do and there's enough storage, but visitors on a phone say the page is slow. Which number explains it, and what do you do?",
          options: [
            "Every visitor downloads 60 MB, so also keep a small copy of each photo and show that",
            "There's 2 TB in storage, so buy a bigger disk",
            "There are too many requests a second, so add a server",
          ],
          answer: 0,
          why: "20 × 3 MB = 60 MB, and that takes a phone a long time to download, however fast the servers are. With small copies of 100 KB the same page is 20 × 100 KB = 2 MB, so 30 times less. The storage and the servers weren't the problem, so more of those changes nothing",
        },
      ],
    },
    {
      slug: "when-the-line-grows",
      title: "More requests than a server can do",
      summary:
        "See why a server that gets a bit too much work keeps getting slower",
      blocks: [
        {
          kind: "read",
          title: "A server that gets too much keeps getting slower",
          body: "A clerk can help 100 visitors a minute, and 110 come. You'd think that everybody waits just a little longer. But the 10 she can't help stay in the line, and the next minute 10 more join them. After 10 minutes 100 people are waiting, and after 30 minutes it's 300. So the wait doesn't stay the same, it gets longer every minute.\n\nA server works like that too. Requests it can't do right away wait in a queue. As long as more come in than it can finish, that queue keeps growing, until people give up and leave.\n\nIn the drawing, the clerk is the server and the rabbits are the requests. The sign says how many come and how many get helped.",
          figure: "queue",
        },
        {
          kind: "write",
          title: "Work out how many requests are waiting",
          prompt:
            "Every second, `come` requests come in, and the server can finish `done` requests. Write the inside of `waiting`: return how many requests are in the queue after `seconds` seconds. The queue starts empty. When the server can finish as many as come in, or more, the answer is 0",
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
            "Look at one second first. How many requests come in, and how many of them get finished?",
            "Every second, the queue grows by come - done. That's only true when come is the bigger number",
            "If come is less than or equal to done, return 0. After that, return come minus done, times seconds",
          ],
        },
        {
          kind: "quiz",
          title: "How long a queue takes to empty",
          question:
            "There are 600 requests in the queue, and the rush is over. From now on, 90 requests a second come in, and the server can do 100. How long does it take until the queue is empty?",
          options: [
            "It's empty at once, because 90 is less than 100",
            "About 6 seconds, because 600 / 100 = 6",
            "About a minute",
          ],
          answer: 2,
          why: "New requests keep coming in. Of the 100 the server can do each second, 90 are needed for the new ones, so only 10 are left for the queue. 600 / 10 = 60 seconds. So when a server is nearly full, people still have to wait long after the rush is over",
        },
        {
          kind: "load",
          title: "Keep the queue short at the fireworks",
          prompt:
            "At the fireworks, 260 people a second come for 25 seconds, and one server does 100 requests a second. With two servers everybody gets an answer in the end, but many of them wait a long time. Change the design until every goal is reached. One goal is that no part is more than 80% busy, so there's room for a busier evening",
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
            "The queue only grows while more requests come in than your servers can do together",
            "Two servers do 200 a second and 260 come in, so the queue grows by 60 every second",
            "Three servers do 300 a second, but then they're about 90% busy. Compare that with the goal",
          ],
        },
        {
          kind: "quiz",
          title: "Are servers that are 95% busy a good thing",
          question:
            'At the busiest moment the servers are 95% busy, and most people still get their answer quickly. "Perfect," says the boss, "we don\'t pay for anything we don\'t use." What do you say?',
          options: [
            "That's right, a server that isn't full is a waste of money",
            "With 10% more people the queue starts to grow, so leave some room",
            "That's wrong, because a server that's more than 50% busy is about to crash",
          ],
          answer: 1,
          why: "10% more work makes it 95 × 1.1 = 104.5%, more than the servers can do, and then the queue grows. People also come in groups, so waits usually get longer well before 100%. How much room you need depends on how quickly you can add a server, and on how much it costs when people leave",
        },
      ],
    },
    {
      slug: "the-slowest-part",
      title: "The bottleneck",
      summary:
        "Find the part that holds everything up, before you add more servers",
      blocks: [
        {
          kind: "read",
          title: "The fullest part decides how many you can serve",
          body: "A request goes through several parts: a server, and usually the database too. An app can only serve as many people as the part that's full first. That part is called the bottleneck. Adding more of any other part doesn't help.\n\nFor example, four servers can do 400 requests a second together. But they all use one database, and that can only handle 250 requests a second. Then the whole app does 250, also with eight servers.\n\nIn the drawing, the windows are the servers and the turtle with the big book is the database. The fair opens three more windows, but all the clerks now wait for the same turtle. What does help is asking the database less for every visitor.",
          figure: "one-book",
        },
        {
          kind: "write",
          title: "Find the bottleneck in a list of parts",
          prompt:
            "Every request goes through all the `parts`. Each part has a `name`, and a `speed`, which is how many requests a second it can do. `first` starts as the first part of the list. Write the inside of the loop, so that `first` ends up as the part that's full first when more and more requests come in",
          lang: "js",
          before:
            'const parts = [\n  { name: "servers", speed: 800 },\n  { name: "database", speed: 250 },\n  { name: "photos", speed: 5000 },\n]\nlet first = parts[0]\nfor (const part of parts) {',
          after: "}\nconsole.log(first.name, first.speed)",
          solution: "  if (part.speed < first.speed) first = part",
          expected: "database 250",
          cases: [
            {
              when: "the last part is the bottleneck",
              before:
                'const parts = [\n  { name: "servers", speed: 300 },\n  { name: "database", speed: 400 },\n  { name: "payments", speed: 50 },\n]\nlet first = parts[0]\nfor (const part of parts) {',
              expected: "payments 50",
            },
            {
              when: "the first part is the bottleneck",
              before:
                'const parts = [\n  { name: "servers", speed: 100 },\n  { name: "database", speed: 200 },\n]\nlet first = parts[0]\nfor (const part of parts) {',
              expected: "servers 100",
            },
          ],
          hints: [
            "Which part is full first: one that can do many requests a second, or one that can do only a few?",
            "Compare the speed of this part with the speed of the one you've kept so far",
            "If part.speed is less than first.speed, set first to part",
          ],
        },
        {
          kind: "load",
          title: "Speed up the page with all shows",
          prompt:
            "The page with all shows is slow. 220 people a second open it, and there are three servers. A teammate says: add more servers. Try that first, and look at which part is full. For every page, the server now asks the database four questions. With a `JOIN` it can get the same rows in fewer questions. In this exercise, every question is the same amount of work. Change the design until every goal is reached",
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
            "After a run, look at how busy each part is. Which one is at 100%?",
            "220 pages a second with 4 questions each is 880 questions a second. The database can answer 400",
            "Work out 220 times the number of questions for each page, and choose a number that stays well below 400. After that, see how many servers you need for 220 pages",
          ],
        },
        {
          kind: "quiz",
          title: "What's full first next year",
          question:
            "Now each page asks the database one question, and the app is fast enough. At the busiest moment the servers are 77% busy, and the database 58%. Next year twice as many visitors come. What's full first?",
          options: [
            "The database, because it was the bottleneck before",
            "Nothing, because the bottleneck is gone",
            "The servers, and soon after them the database",
          ],
          answer: 2,
          why: "With twice as many people, the servers need 2 × 77 = 154%, and the database 2 × 58 = 116%. The servers get to 100% first, so first you add servers. But the database goes over 100% too, so after that it needs help as well. There's always a next bottleneck, so measure again after every change",
        },
        {
          kind: "essay",
          title: "Explain why more servers won't help",
          question:
            "Loket is slow every evening. The measurements say that the servers are 40% busy and the database is 100% busy. A teammate wants to go from four servers to eight tonight. What do you tell them, and what would you do instead?",
          points: [
            "The servers have room left and the database is full, so the database is the bottleneck",
            "More servers won't make it faster, because they all wait for the same database",
            "Give the database less work, for example with fewer or faster questions for each page or with saved answers, or make the database itself able to do more",
          ],
          sample:
            "The servers aren't the problem, because they're only 40% busy. The database is at 100%, so that's the bottleneck, and all four servers are waiting for it. With eight servers, eight of them would wait for the same database, and the app would be just as slow. I'd look at what we ask the database. If one page asks ten questions, we can probably get the same data in one or two. Or we find the slowest question and make it faster. After that I'd measure again, to see which part is full next.",
        },
      ],
    },
    {
      slug: "start-small",
      title: "Start with a simple design",
      summary: "Decide when one server and one database are enough",
      blocks: [
        {
          kind: "read",
          title: "Add a part only when a number asks for it",
          body: "Big sites run thousands of servers, so you might think a serious app needs many parts. But a part you add isn't free. You have to pay for it, update it and watch it, and it's one more thing that can break.\n\nSo start with one server and one database, and measure how busy they are. Loket gets 5 requests a second on a normal evening, and its server can do 100. That's 5% busy, so a second server would have almost nothing to do.\n\nAdd a part when a number shows that you need it. For example, when the server gets close to full at the busiest moment, or when a question to the database takes too long.",
        },
        {
          kind: "write",
          title: "Work out the chance that every part works",
          prompt:
            "A part that works 9 days out of 10 has a chance of 0.9. When an app needs two parts like that, both have to work at the same time, and the chance of that is 0.9 × 0.9 = 0.81. Here we act as if the parts fail independently of each other. `parts` is a list with the chance of each part.\n\nWrite the inside of the loop, so `all` becomes the chance that all of them work. The last line turns it into a percentage",
          lang: "js",
          before:
            "function works(parts) {\n  let all = 1\n  for (const chance of parts) {",
          after:
            '  }\n  return Math.round(all * 100)\n}\n\nconsole.log(works([0.9, 0.9]) + "%")',
          solution: "    all = all * chance",
          expected: "81%",
          cases: [
            {
              when: "there are ten parts, and each works 99 days out of 100",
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
            "Before the loop all is 1, and that means 100%. Every part you need makes it a bit lower",
            "It's like adding up a list, but here you multiply",
            "Set all to the old value of all, times chance",
          ],
        },
        {
          kind: "load",
          title: "Remove the parts you don't need",
          prompt:
            "Someone built Loket for a million visitors, with five servers and a cache. A cache is a part that keeps answers ready, so the database gets fewer questions. But this is what a busy evening looks like for the real Loket. Remove as many parts as you can, while every goal is still reached",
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
            "Look at how busy the servers are at the busiest moment",
            "At most 60 people a second come, and one server does 100. The balancer is only there when you have more than one server",
            "The database always counts as one part, and the goal is two parts at most. So how much room is left for the others?",
          ],
        },
        {
          kind: "sort",
          title: "Decide if an app needs more parts",
          question:
            "Each of these runs on one server and one database. Is that enough, or is there a reason to add a part?",
          groups: ["Leave it", "Add something"],
          items: [
            {
              text: "A school's sign-up form, for 800 parents in one week, with a place for everybody",
              group: 0,
              why: "Even when half of the parents come on the last evening, that's less than one request a second",
            },
            {
              text: "A shop where the server is full every evening, though its pages can't be made any lighter",
              group: 1,
              why: "The server is at its limit, that has been measured, and there's no more work to take away from it",
            },
            {
              text: "A new app with 200 users that hopes to have a million next year",
              group: 0,
              why: "A million is only a hope. When the app grows you can measure it, and then you know which part gets full",
            },
            {
              text: "A video site that needs three hours to prepare the videos that come in during one hour",
              group: 1,
              why: "Three times as much work comes in as gets done, so the queue only gets longer",
            },
            {
              text: "A blog that became slow because one page asks the database 400 questions",
              group: 0,
              why: "The page causes this. When it asks one or two questions, one server has plenty of room again",
            },
          ],
          hint: "Is there a number that shows the server can't do the work, even when the pages are as light as possible?",
        },
        {
          kind: "quiz",
          title: "Split a small app into microservices",
          question:
            'Three people build Loket together. One of them wants to split it into eight small programs that talk to each other over the network. Those are called microservices. "That\'s how big companies do it," they say. What do you think?',
          options: [
            "Good plan, because small programs are faster, so every page gets faster",
            "Good plan, because when one of them crashes, the other seven don't notice",
            "Not now, because it's eight programs to run, with a network between them that can fail",
          ],
          answer: 2,
          why: "A call inside one program can't get lost, but a call over the network can be slow or fail. When a page needs three of the eight programs and one is down, the page fails too. Big companies split their app because hundreds of people work on it and get in each other's way. A team of three doesn't have that problem",
        },
      ],
    },
    {
      slug: "remember-the-answer",
      title: "Caching",
      summary: "Keep a copy of an answer, and choose how old it may get",
      blocks: [
        {
          kind: "read",
          title: "A cache keeps a copy of an answer",
          body: "Many visitors ask the same question, like what time the magic show is. Without a cache, the server asks the database every time. A cache is a place where the server keeps a copy of an answer. The first time it asks the database and saves the answer. After that it gives everybody the copy, so the database has less to do.\n\nThe copy can be out of date. When the show moves from 8:00 to 9:00, the database knows, but the copy still says 8:00. So a cache only keeps a copy for a limited time, and then asks again. You choose how long that is.\n\nIn the drawing, the big book is the database, and the board is the cache.",
          figure: "board",
        },
        {
          kind: "sort",
          title: "Decide which answers can be a minute old",
          question:
            "A cache keeps an answer for one minute. For which of these is that all right?",
          groups: ["Can be a minute old", "Has to be exact"],
          items: [
            {
              text: "The list of tomorrow's shows",
              group: 0,
              why: "The list changes a few times a week, and nobody has a problem when they see the change 60 seconds later",
            },
            {
              text: "Whether seat 14 is still free, at the moment you pay for it",
              group: 1,
              why: "Somebody else can buy the seat in those 60 seconds, and then two people have paid for it",
            },
            {
              text: "How many likes a photo has",
              group: 0,
              why: "Nobody notices if it says 1,204 or 1,209, and nothing depends on it",
            },
            {
              text: "Whether the ticket at the gate was used already",
              group: 1,
              why: "Two friends could walk in with the same ticket, one right after the other",
            },
            {
              text: "How many seats are left, on the page where you look at all the shows",
              group: 0,
              why: "You're only looking around. The seat is checked again when you pay",
            },
            {
              text: "How much money is left on your fair card, when you buy a drink",
              group: 1,
              why: "With an old amount, you could spend the same money twice",
            },
          ],
          hint: "Imagine it changed ten seconds ago, and you see the old answer. What's the worst that can happen?",
        },
        {
          kind: "write",
          title: "Write a cache with a Map",
          prompt:
            "`book(question)` asks the database, and that's slow. `board` is the cache, a `Map` with the question as the key and the answer as the value. Its methods are `has`, `get` and `set`. Write the inside of `answer`: return the answer to `question`. Ask `book` only when the answer isn't in the cache yet, and save what it returns. We count how often `book` is called",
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
              when: "everybody asks the same question",
              after:
                '}\n\nconsole.log(answer("map"), answer("map"), answer("map"), answer("map"))\nconsole.log("opened:", opened)',
              expected: "page 3 page 3 page 3 page 3\nopened: 1",
            },
          ],
          hints: [
            "Look in the cache first. In which case don't you need the database at all?",
            "When the answer isn't there, you need it twice: to save it, and to return it. But call book only once, because every call counts",
            "If board.has(question), return board.get(question). Otherwise keep the result of book(question) in a const, set it on board, and return it",
          ],
        },
        {
          kind: "load",
          title: "Choose how long the cache keeps a page",
          prompt:
            "200 people a second look at 3,000 photo pages. Some of those pages are opened much more often than others. The database can't keep up. A cache keeps a copy of each page for the time you choose, and after that the next visitor's request goes to the database again. Change the design until every goal is reached. One goal is that nobody sees a page older than a minute",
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
            "Which part is full? With more servers, that part gets even more questions",
            "As long as the cache has a page, the database doesn't get a question for it. With only 5 seconds, most pages are gone from the cache before somebody opens them again",
            "The longer the cache keeps a page, the less the database has to do. So choose the longest time that still fits the goal for old pages",
          ],
        },
        {
          kind: "quiz",
          title: "Cache a page that's different for everyone",
          question:
            "The cache works so well that a teammate also wants one for the page My tickets, for one minute. Each of the 10,000 visitors opens their own page about once an evening. What does the cache do here?",
          options: [
            "Almost nothing, because nobody opens the same page twice within a minute",
            "It saves the database 10,000 questions an evening",
            "Every visitor sees their page faster than before",
          ],
          answer: 0,
          why: "A cache only helps when somebody asks for the same answer again while the copy is still there. My tickets is different for every visitor, and each opens it about once. So nearly every request still goes to the database. It's risky too: with one mistake in the cache, Budi sees Ana's tickets",
        },
      ],
    },
    {
      slug: "what-breaks-first",
      title: "Single points of failure",
      summary: "Find the parts that take the whole app down when they break",
      blocks: [
        {
          kind: "read",
          title: "Some parts take the whole app down",
          body: "Every part breaks at some point. A disk stops working, somebody pulls out a cable, or an update goes wrong. So when you design an app, plan for what happens then.\n\nGo through your design and remove one part at a time, in your head. What can visitors still do? If the whole app stops without that part, it's a single point of failure. With one server and one database, both are. When you have two servers and one stops, the other can go on. So one server isn't a single point of failure anymore.\n\nYou can't avoid all of them, because a second one of everything costs money and work. But know which ones you have, and decide which you accept.",
        },
        {
          kind: "load",
          title: "Survive a server that stops",
          prompt:
            "150 people a second come, all evening long, and one server does 100 requests a second. At second 20, one server stops. The balancer needs 5 seconds to notice that, and until then it keeps sending people there, who get no answer. Change the design so that hardly anybody else is left without an answer. The first goal says how many are allowed",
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
            "Two servers are enough for 150 a second. But how many do you have left after second 20?",
            "The servers that are left have to do all the work. One server does 100 a second, and 150 people come",
            "Work out how many servers you need for 150 a second, and have one more than that, because one is going to stop",
          ],
        },
        {
          kind: "quiz",
          title: "Find the parts there's only one of",
          question:
            "The design now has three servers, a balancer and one database. When one server stops, hardly anybody notices. Which part can still take the whole app down?",
          options: [
            "None, because there are five parts now",
            "The database, and the balancer too",
            "The first server, because the others were added later",
          ],
          answer: 1,
          why: "There's only one database and one balancer, and every request needs them. So both are a single point of failure. Having more parts doesn't help by itself, only having a spare one of the same kind does. The usual next step is a second database that can take over. Many small apps accept the risk of one database, when they know how long it takes to get it running again",
        },
        {
          kind: "sort",
          title: "Find out how much of the app stops",
          question:
            "One part of Loket stops working. Does the whole app stop, or only one thing in it?",
          groups: ["The whole app", "One thing"],
          items: [
            {
              text: "The company that sends your emails has a problem",
              group: 1,
              why: "Visitors can still look around, buy and get in, as long as buying doesn't wait for the email",
            },
            {
              text: "Nobody paid for the domain name, so the address of the site stops working",
              group: 0,
              why: "All the servers are running, but no phone can find them anymore",
            },
            {
              text: "The file storage with the photos can't be reached",
              group: 1,
              why: "The photos don't show, but selling and checking tickets doesn't need them",
            },
            {
              text: "The disk of the only database breaks",
              group: 0,
              why: "Nearly every page needs data from it, and without it nobody can buy a ticket or get in",
            },
            {
              text: "The company that handles card payments is down",
              group: 1,
              why: "Nobody can buy a ticket now. But visitors with a ticket can still get in, and the list of shows still works",
            },
          ],
          hint: "Can somebody who already has a ticket still look at the shows and get in?",
        },
      ],
    },
    {
      slug: "a-copy-you-tried",
      title: "Backups you've tested",
      summary:
        "Keep a copy from before the mistake, and check that you can use it",
      blocks: [
        {
          kind: "read",
          title: "A backup is a copy from an earlier moment",
          body: "Many apps have a second database that copies every change of the first one right away. When the first machine breaks, the second can take over. But it doesn't help against mistakes. When somebody deletes all orders by accident, the second database deletes them too, a moment later.\n\nFor that you need a backup: a copy from an earlier moment, kept in another place, that doesn't change anymore. Putting its data back is called restoring. You lose what was added after the backup. And test it, because you only know that a backup works when you've restored one.\n\nIn the drawing, the second book is the second database, and the box on the hill is last night's backup.",
          figure: "two-books",
        },
        {
          kind: "sort",
          title: "Choose the second database or the backup",
          question:
            "Loket has a second database that copies every change right away, and a backup from last night. Which one do you use to solve each problem?",
          groups: ["Second database", "Backup"],
          items: [
            {
              text: "At noon the machine with the database catches fire",
              group: 0,
              why: "The data itself was fine, and everything up to noon has already been copied",
            },
            {
              text: "A teammate wanted to delete one order, but deleted all of them",
              group: 1,
              why: "That mistake was copied right away. Look up the lost orders in the copy from last night, and add them to the new ones",
            },
            {
              text: "Since this morning, a bug has been writing a 0 into every price",
              group: 1,
              why: "The zeros were copied too. Take only the old prices from last night, so the orders of today stay",
            },
            {
              text: "A disk breaks in the middle of the ticket sale",
              group: 0,
              why: "You want to go on within minutes, and not lose any of the sales of today",
            },
            {
              text: "Somebody broke in and deleted all rows from every table",
              group: 1,
              why: "Empty tables get copied too. You need a copy from before that, in a place they couldn't get to",
            },
          ],
          hint: "Did a machine break, or was the data itself changed or deleted?",
        },
        {
          kind: "write",
          title: "Work out how long a restore takes",
          prompt:
            "To restore a backup, every MB of it has to be copied. Write the inside of `minutes`: return how many minutes it takes to copy a backup of `gb` GB, when `speed` MB are copied each second. 1 GB is 1,000 MB",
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
              when: "the backup is small",
              after: "}\n\nconsole.log(minutes(3, 50))",
              expected: "1",
            },
          ],
          hints: [
            "The speed is in MB, so first work out how many MB the backup is",
            "The number of MB divided by the MB a second gives you seconds. How many seconds are in a minute?",
            "Return gb times 1000, divided by speed, divided by 60",
          ],
        },
        {
          kind: "quiz",
          title: 'What "done" says about a backup',
          question:
            'Every night for a year, the backup program printed "done". What do you know for sure?',
          options: [
            "That a program ran, but not that its copies can be used",
            "That you have 365 good copies to choose from",
            "That you lose nothing when the database breaks",
          ],
          answer: 0,
          why: "The file can be empty or incomplete, or need a password that nobody has. In 2017, GitLab found out during an outage that its nightly backups had been failing, and that the warnings about it never arrived. You only know that a copy is good after you've restored it. And even with a good copy, everything since last night is lost",
        },
        {
          kind: "essay",
          title: "Check if the backups are safe",
          question:
            '"We\'re safe," says the boss. "We make a backup every night, on the same machine as the database." You want to be sure of that. What do you do, and what do you tell the boss?',
          points: [
            "Really restore a backup, for example on another machine, and check that the data is there and correct",
            "Keep the backup in another place, because when this machine breaks or burns, the backup is lost with it",
            "Say what you still lose: how long the restore takes, or that everything since last night is gone",
          ],
          sample:
            "I'd take last night's backup and restore it on an empty machine. Then I'd check if yesterday's orders are really in it. I'd also measure how long that takes, so we know how long we'd be closed. I'd tell the boss two things. The backup is on the same machine as the database, so if that machine burns down, we lose both. We have to keep it in another place. And even when the restore works, everything we sold since last night is gone. If that's too much to lose, we have to make a backup more often.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The photo wall",
      summary:
        "Design a photo wall for one busy evening, test it, and explain it",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The fair wants a photo wall",
          body: "Tonight, the night fair opens a photo wall in its app. Visitors add their own photos, and everybody can look at the newest ones. The organizers expect 20,000 visitors. Each of them adds 2 photos of 3 MB, and opens the wall about 15 times. Most of that happens in the hour after the fireworks.\n\nA photo doesn't have to show up in the same second. But the wall can't go down when everybody is looking at it.\n\nIn this checkpoint you design it. You work out how much it has to handle, decide where everything is kept, and test your design with a busy crowd. At the end you explain it to the organizers.",
        },
        {
          kind: "write",
          title: "Estimate the requests and the storage",
          prompt:
            "Work out two rough numbers, and print them in this order with one `console.log`. The first is how many times a second the wall is opened in the busy hour. `share` is the part of all the opening that happens in those 3,600 seconds. The second is how many GB all the photos of tonight take. Each visitor opens the wall `opens` times and adds `photos` photos of `mb` MB",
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
            "The first number is about one second in the busy hour. The second is about all the photos of the evening",
            "For the first, work out how often the wall is opened in total, and which part of that comes in the busy hour. For the second, work out how many photos there are, and how many MB that is",
            "The first is visitors * opens * share / 3600. The second is visitors * photos * mb / 1000",
          ],
        },
        {
          kind: "sort",
          title: "Decide where everything is kept",
          question:
            "Your design has a database, file storage and a cache. Where do you keep each of these?",
          groups: ["Database", "File storage", "Cache"],
          items: [
            {
              text: "Who took a photo, and when",
              group: 0,
              why: "It's a small fact that has to stay, and you search and sort by it",
            },
            {
              text: "The 40,000 photos of tonight, 3 MB each",
              group: 1,
              why: "These are big files that never change. You only have to search for their address",
            },
            {
              text: "The finished first page of the wall, which everybody opens and which is soon out of date",
              group: 2,
              why: "Everybody asks for the same page, and it can be a few seconds old. When it's lost, the server makes it again",
            },
            {
              text: "A small version of each photo, 100 KB, for phones",
              group: 1,
              why: "It's still a photo, only smaller, and it has to be there every time the wall is opened",
            },
            {
              text: "Who is allowed to remove a photo from the wall",
              group: 0,
              why: "It's a small fact, and it always has to be exact, also right after somebody loses that right",
            },
          ],
          hint: "Is it a small fact or a big one? And is it a problem when it's lost or a few seconds old?",
        },
        {
          kind: "load",
          title: "Test your design after the fireworks",
          prompt:
            "Right after the fireworks it's busier than you expected: 140 people a second open pages of the wall. Phones get the photos directly from file storage, so the servers only make the pages. At second 50 one server stops, and the balancer needs 5 seconds to notice. Change the design until every goal is reached. One goal is that nobody sees a page older than half a minute",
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
            "Run it and look at which part is full first. Change that one, and run it again",
            "Count how many servers are left after second 50, and what they can do together. The database can't answer 140 people a second by itself, and it gets even more to do when every page asks three questions",
            "You need three changes: enough servers for when one stops, a cache time that stays under half a minute, and as few questions for each page as possible",
          ],
        },
        {
          kind: "essay",
          title: "Explain your design to the organizers",
          question:
            "The organizers don't know anything about servers. Explain in a few sentences which parts the photo wall has, and what is kept where. Then say which part takes the whole wall down when it breaks, and what you've done about that, or why you accept it.",
          points: [
            "The parts and what is kept where: phones ask servers, facts are in a database, and the photos are in file storage (a cache is a bonus)",
            "Names a part there's only one of, like the database, the balancer or the file storage, as the one that takes the whole wall down",
            "Says what they do about that, like a second one or a backup that was tested, or gives a reason to accept it",
          ],
          sample:
            "Every phone talks to one of three servers. A server is a computer that answers questions, like which photos are new. Who took which photo is kept in a database. The photos themselves are in file storage, and phones download a small version from there. The servers keep each page of the wall for twenty seconds, so they don't have to ask the database the same thing all the time. If one server stops, the other two can do the work. If the database stops, the whole wall is gone, because there's only one. I accept that for this one evening, because it only has photos and no tickets. But we make a backup, and I've already restored one to be sure that it works.",
        },
      ],
    },
  ],
})
