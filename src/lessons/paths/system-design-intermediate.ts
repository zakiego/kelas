import { defineLevel } from "../types"

// The seats of the magic show, for the lesson about the last one.
const SEATS = `CREATE TABLE seats (id INTEGER PRIMARY KEY, show TEXT NOT NULL, buyer TEXT);
INSERT INTO seats VALUES (13, 'Magic', 'Siti'), (14, 'Magic', NULL), (15, 'Magic', NULL)`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "turn a design with one server into one with many, and decide what may be late, out of date or refused",
  needs: "System design Basic and JavaScript Intermediate",
  lessons: [
    {
      slug: "servers-that-forget",
      title: "Stateless servers",
      summary: "Keep nothing on one server that the others need too",
      blocks: [
        {
          kind: "read",
          title: "Any server has to be able to answer",
          body: "Loket has two servers now, and visitors complain: they log in, press a button, and have to log in again. The load balancer sends every request to one of the two servers, and that isn't always the same one. The first server kept the login in its own memory, so the second one doesn't know the visitor.\n\nThe solution is to keep nothing on a server that another server needs. The login goes in a place that all of them share, like the database. A server like that is called stateless. Any server can answer any request, so you can add or lose one without a problem.\n\nIn the drawing, each clerk is a server. Her own notebook is its memory, and the big book is the shared database.",
          figure: "notebooks",
        },
        {
          kind: "sort",
          title: "Decide what can stay on one server",
          question:
            "All of these are only in the memory or on the disk of one server. Which ones cause a problem when the next request goes to another server?",
          groups: ["Move it out", "Can stay"],
          items: [
            {
              text: "Which visitor is logged in",
              group: 0,
              why: "The other server doesn't know this visitor, so it asks for the password again",
            },
            {
              text: "A copy of the list of shows, which is thrown away after 30 seconds",
              group: 1,
              why: "Each server makes its own copy from the database, and when it's gone, the server just makes a new one",
            },
            {
              text: "The cart of a visitor who's still choosing seats",
              group: 0,
              why: "On the other server the cart is empty, so the seats seem to disappear and come back",
            },
            {
              text: "A photo that was just uploaded, saved on the server's own disk",
              group: 0,
              why: "The other servers don't have that file, and a new server starts with an empty disk",
            },
            {
              text: "The connection to the database, which the server opens when it starts",
              group: 1,
              why: "Every server opens its own, and a visitor never notices which one is used",
            },
            {
              text: "How many times this visitor typed a wrong password",
              group: 0,
              why: "If four servers each allow five tries, an attacker gets twenty",
            },
          ],
          hint: "Imagine this server is switched off right now. Is anything lost that a visitor needs?",
        },
        {
          kind: "write",
          title: "Give each server a turn",
          prompt:
            "The simplest load balancer gives every request to the next server, and after the last one it starts again with the first. This is called round robin. Write the inside of `pick`: return the server whose turn it is, and make sure the next call returns the one after it. `turn` counts the requests so far. `%` gives what's left after dividing, so with 3 servers `turn % servers.length` goes 0, 1, 2, 0, 1, 2",
          lang: "js",
          before:
            'const servers = ["red", "blue", "gold"]\nlet turn = 0\n\nfunction pick() {',
          after: "}\n\nconsole.log(pick(), pick(), pick(), pick(), pick())",
          solution:
            "  const server = servers[turn % servers.length]\n  turn = turn + 1\n  return server",
          expected: "red blue gold red blue",
          cases: [
            {
              when: "there are two servers",
              before:
                'const servers = ["left", "right"]\nlet turn = 0\n\nfunction pick() {',
              expected: "left right left right left",
            },
            {
              when: "there's only one server",
              before:
                'const servers = ["alone"]\nlet turn = 0\n\nfunction pick() {',
              expected: "alone alone alone alone alone",
            },
          ],
          hints: [
            "When pick is called again, it has to return another server. Which variable makes that happen?",
            "turn % servers.length is the slot of the server in the array. After you've used it, turn has to go up by 1",
            "Keep servers[turn % servers.length] in a variable, add 1 to turn, and return the variable",
          ],
        },
        {
          kind: "quiz",
          title: "Always send a visitor to the same server",
          question:
            "A teammate has another idea: the load balancer always sends a visitor to the same server. Then that server can keep the login in its memory. It works. What's the downside?",
          options: [
            "There is none, because every load balancer can do this",
            "Every request gets slower, because the balancer has to look up the visitor",
            "When that server stops or gets an update, its visitors have to log in again",
          ],
          answer: 2,
          why: "This is called sticky sessions. The login is still on one server only, so it's lost when that server goes away. And with every new version of the app, all servers restart one by one. It can also happen that one server gets most of the busy visitors. A shared place doesn't have these problems, but it's one extra question for every request",
        },
        {
          kind: "quiz",
          title: "Go from two servers to ten",
          question:
            "The servers of Loket are stateless now. Before a big sale you go from two servers to ten. What's the first thing to check?",
          options: [
            "Whether every server has the same amount of memory",
            "Whether the database can handle the questions of ten servers",
            "Whether the balancer sends each visitor to the same server",
          ],
          answer: 1,
          why: "Stateless servers are easy to add, but they all use the same database. Ten servers can send it five times as many questions as two, and each server opens its own connections to it. So the database becomes the bottleneck, and more servers don't help then",
        },
      ],
    },
    {
      slug: "when-one-goes-quiet",
      title: "Health checks",
      summary: "Find out how a load balancer notices that a server is broken",
      blocks: [
        {
          kind: "read",
          title: "A health check asks if a server still answers",
          body: "When a server breaks, it doesn't tell anybody. It just stops answering. So the load balancer has to find out by itself. Every few seconds it sends each server a small request, and that's called a health check. When a server doesn't answer a few times in a row, the balancer stops sending visitors to it.\n\nTwo things follow from that. Until the balancer notices, some visitors are still sent to the broken server, and they get no answer. With three servers that's one in three.\n\nAnd after that, the other servers get all the work. If three servers were 80% busy and one breaks, the two that are left have to do 120%, which they can't. So you need enough room to lose one server.",
        },
        {
          kind: "write",
          title: "Keep only the servers that answer",
          prompt:
            "Each server has a `name`, and `seen`, the second at which it last answered a health check. `now` is the current second. Write the inside of `healthy`: return an array with the servers that last answered 6 seconds ago or less",
          lang: "js",
          before: "function healthy(servers, now) {",
          after:
            '}\n\nconst servers = [\n  { name: "red", seen: 98 },\n  { name: "blue", seen: 80 },\n  { name: "gold", seen: 94 },\n]\nfor (const server of healthy(servers, 100)) console.log(server.name)',
          solution:
            "  return servers.filter((server) => now - server.seen <= 6)",
          expected: "red\ngold",
          cases: [
            {
              when: "one server is a second too late",
              after:
                '}\n\nconst servers = [\n  { name: "red", seen: 43 },\n  { name: "blue", seen: 44 },\n]\nfor (const server of healthy(servers, 50)) console.log(server.name)',
              expected: "blue",
            },
          ],
          hints: [
            "How many seconds ago did a server last answer? You need now and seen for that",
            "That's now - server.seen. An array has a method that keeps only the items for which your function returns true",
            "Return servers.filter with a function that takes a server and returns whether now - server.seen is 6 or less",
          ],
        },
        {
          kind: "load",
          title: "Survive a broken server with 230 people a second",
          prompt:
            "230 people a second come, and three servers of 100 requests a second can handle that. At second 20 one server breaks, and at the start the balancer never checks. Choose how soon the balancer notices, and how many servers there are, until every goal is reached",
          world: {
            seconds: 90,
            crowd: [[0, 230]],
            server: 100,
            db: 600,
            patience: 8,
            dies: { part: "server", at: 20, seconds: 70 },
          },
          start: { servers: 3, check: 0 },
          knobs: { servers: [2, 3, 4, 5, 6], check: [0, 2, 10, 30] },
          goals: [
            { metric: "failed", most: 2 },
            { metric: "parts", most: 6 },
          ],
          solution: { servers: 4, check: 2 },
          hints: [
            "First make sure that the balancer notices the broken server. Then look at how busy the other servers are",
            "As long as nobody notices, one in three people is sent to a server that doesn't answer. After that, two servers have to do 230 requests a second",
            "After one breaks, the servers that are left have to do at least 230 a second together. And the sooner the balancer notices, the fewer people get no answer",
          ],
        },
        {
          kind: "quiz",
          title: "A health check that's too strict",
          question:
            "A teammate wants broken servers to be noticed quickly. So one answer that takes longer than a second is already enough to stop using a server. On the busiest evening, all the servers get slow. What happens?",
          options: [
            "The slowest server goes out, the others get its work, and then they go out too",
            "The slow servers get a rest, and come back faster than before",
            "The balancer starts new servers to replace the slow ones",
          ],
          answer: 0,
          why: "A slow server isn't broken, it's busy. When it goes out, the others have even more to do, so the next one gets too slow as well. That goes on until there's no server left. So a health check should fail a few times in a row before a server goes out. And when nearly all servers seem broken, the check itself is probably wrong",
        },
        {
          kind: "quiz",
          title: "Update the servers during the sale",
          question:
            "You have four servers, and in the evening you need three. You want to put a new version of the app on them while people are buying tickets. How do you do that?",
          options: [
            "All four at the same time, so it's over in ten seconds",
            "The two busiest servers first, because they matter most",
            "One at a time, and check each one before it gets visitors again",
          ],
          answer: 2,
          why: "This is called a rolling update. You take one server out, let it finish its last requests, update it, check it and put it back. The other three can do the work in the meantime. For a while, the old and the new version run at the same time, so both have to work with the same database",
        },
      ],
    },
    {
      slug: "do-it-later",
      title: "Queues and workers",
      summary: "Answer the visitor first, and do the slow work after that",
      blocks: [
        {
          kind: "read",
          title: "A queue keeps jobs until a worker does them",
          body: "When Budi presses Pay, Loket makes a PDF of his ticket and sends an email. That takes seconds, and Budi waits for all of it, although he only needs to know that the ticket is his.\n\nSo the server puts the slow work in a queue, as a small message like \"make the PDF of ticket 7\". That's called a job. Then it answers Budi right away. A worker is a separate program that takes jobs from the queue, one by one. You can run several at once.\n\nIn the drawing, the clerk is the server, the line with slips is the queue, and the cook is a worker. The work doesn't disappear, it's done later. When jobs come in faster than they get done, the queue keeps growing.",
          figure: "slips-line",
        },
        {
          kind: "sort",
          title: "Decide what goes in the queue",
          question:
            'Budi pressed Pay. What has to be done before the page says "Seat 14 is yours", and what can go in the queue?',
          groups: ["Before the answer", "In the queue"],
          items: [
            {
              text: "Saving his name for seat 14 in the database",
              group: 0,
              why: "As long as that isn't saved, somebody else can still get the seat, and then the page isn't true",
            },
            {
              text: "Sending him the email with his ticket",
              group: 1,
              why: "He already knows that he has the ticket, so nobody minds when the email comes ten seconds later",
            },
            {
              text: "Asking the bank if the payment went through",
              group: 0,
              why: "If the bank says no, the seat isn't his, and the page has promised something wrong",
            },
            {
              text: "Making a small copy of his profile photo",
              group: 1,
              why: "The app can show the big photo until the small one is ready",
            },
            {
              text: "Adding this sale to the report for the organizers",
              group: 1,
              why: "The organizers only read that report tomorrow morning",
            },
          ],
          hint: "If this fails a minute later, is the sentence on the page still true?",
        },
        {
          kind: "load",
          title: "Move the PDFs to workers",
          prompt:
            "70 people a second come at the busiest moment, and half of them buy a ticket. Making the PDF of a ticket is ten times as much work as a page. Now the servers make the PDF before they answer. Give that work to workers with a queue, and change the design until every goal is reached. One goal says how long the last PDF may take",
          world: {
            seconds: 90,
            crowd: [
              [0, 20],
              [20, 70],
              [50, 20],
            ],
            server: 100,
            db: 400,
            patience: 8,
            writes: 0.5,
            job: 10,
          },
          start: { servers: 2, workers: 0 },
          knobs: { servers: [1, 2, 3, 4], workers: [0, 1, 2, 3, 4, 5] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "wait", most: 1 },
            { metric: "late", most: 30 },
            { metric: "parts", most: 5 },
          ],
          solution: { servers: 1, workers: 2 },
          hints: [
            "With a queue, the servers only make pages. How many servers do you need for 70 pages a second?",
            "One worker does 10 jobs a second, and at the busiest moment 35 come in. The workers don't have to keep up all the time, because the jobs may be a bit late",
            "Remove the servers you don't need anymore. Then add workers one by one, until the last PDF is ready in time",
          ],
        },
        {
          kind: "write",
          title: "Work out when the queue is empty",
          prompt:
            'There are `waiting` jobs in the queue, at least one. Every second, `come` new jobs come in, and the workers finish `done` jobs. Write the inside of `emptyAfter`: return how many seconds it takes until the queue is empty. If it never gets empty, return `"never"`',
          lang: "js",
          before: "function emptyAfter(waiting, come, done) {",
          after:
            "}\n\nconsole.log(emptyAfter(600, 20, 30))\nconsole.log(emptyAfter(600, 30, 30))",
          solution:
            '  if (done <= come) return "never"\n  return waiting / (done - come)',
          expected: "60\nnever",
          cases: [
            {
              when: "more come in than get done",
              after:
                "}\n\nconsole.log(emptyAfter(10, 50, 40))\nconsole.log(emptyAfter(100, 0, 50))",
              expected: "never\n2",
            },
          ],
          hints: [
            "Look at one second. How many jobs does the queue have less after that?",
            "Every second, the queue gets done - come jobs shorter. What does it mean when that number is 0 or less?",
            'If done is less than or equal to come, return "never". Otherwise, return waiting divided by (done - come)',
          ],
        },
        {
          kind: "quiz",
          title: "A queue that keeps growing",
          question:
            "All evening, 50 jobs a second come in, and the workers do 40 a second. The website is fast, and nobody complains. What's going on after an hour?",
          options: [
            "Nothing special, because the queue takes care of the rest",
            "36,000 jobs are waiting, and a new job is only done after 15 minutes",
            "The website has been getting slower, so you'd have noticed it",
          ],
          answer: 1,
          why: "Every second 10 jobs are left over. In an hour that's 10 × 3,600 = 36,000. The workers do 40 a second, so a new job waits 36,000 / 40 = 900 seconds, or 15 minutes. The website stays fast because it doesn't wait for the jobs. That's why nobody notices, so measure how old the oldest job in the queue is",
        },
        {
          kind: "essay",
          title: "Explain what doesn't belong in a queue",
          question:
            'The queue works so well that a teammate wants to put the payment and the seat in it too. "Then every page is fast." What do you tell them? Say what a visitor would see then, and what you would and wouldn\'t put in the queue.',
          points: [
            "With the payment or the seat in the queue, you don't know yet if it worked. So the page promises something that can turn out wrong, or the visitor has to be told later",
            "The work doesn't disappear. It has to be done later, and when too much comes in, the queue gets longer",
            "Says where the border is: what decides the answer is done first, and what may be late, like the email or the PDF, goes in the queue",
          ],
          sample:
            "If the seat is in the queue, the page says \"it's yours\" before we know if that's true. A minute later it can turn out that somebody else has the seat, and then we have to take it back. We could say \"we're working on it\" and tell people later, but for one seat that's a worse page. The queue also doesn't make the work disappear. On a busy evening it only gets longer. So saving the seat and the payment have to be done before we answer, because the answer depends on them. The email, the PDF and the report can go in the queue, because nobody minds when they're a bit late.",
        },
      ],
    },
    {
      slug: "twice-is-normal",
      title: "Jobs that can run twice",
      summary: "Make sure that a repeated message does no harm",
      blocks: [
        {
          kind: "read",
          title: "A queue can deliver a message twice",
          body: "A worker takes the job \"charge Budi 20 for order 7\", and charges his card. Then the power goes out, before the worker can tell the queue that the job is done. The queue only sees a job that was never finished, so it gives it to another worker. That's better than losing jobs. But now Budi pays twice.\n\nSo a job has to be idempotent: doing it twice gives the same result as doing it once. One way is to give every order its own id. The worker saves the ids that are done, and skips a message with an id that's already in there.\n\nIn the drawing, the slip is the message, and the list on the wall has the ids that are done.",
          figure: "slip-twice",
        },
        {
          kind: "sort",
          title: "Decide which jobs are safe to repeat",
          question:
            "The same message arrives twice, and the worker does the whole job both times. Is the result still right?",
          groups: ["Still right", "Goes wrong"],
          items: [
            {
              text: "Set the status of order 7 to paid",
              group: 0,
              why: "After the second time, the status is still paid, the same as after the first",
            },
            {
              text: "Subtract 1 from the number of free seats",
              group: 1,
              why: "Every run subtracts another seat, so one seat disappears that nobody bought",
            },
            {
              text: "Send Budi an email with his ticket",
              group: 1,
              why: "He gets the same email two times, and he'll wonder if he also paid two times",
            },
            {
              text: "Make the PDF of ticket 7 and save it as ticket-7.pdf",
              group: 0,
              why: "The second run replaces the file with an equal one, so only a bit of work is wasted",
            },
            {
              text: "Add 5 dollars to the balance of Ana's fair card",
              group: 1,
              why: "The second run adds 5 dollars more, so she gets 10",
            },
            {
              text: "Save Siti as the owner of seat 15",
              group: 0,
              why: "Her name is already there after the first run, and the second one saves the same name",
            },
          ],
          hint: "Compare the data after one run and after two runs. Is there a difference?",
        },
        {
          kind: "write",
          title: "Charge every order only once",
          prompt:
            "The app gives every order its own `id`, so a repeated message has the same `id` as the first one. Write the inside of `handle`: add the `amount` of the message to `charged`, but only the first time that its `id` comes in. `done` is a `Set` for the ids you've handled. In a real app that list is in the database, so that all workers can see it",
          lang: "js",
          before:
            "const done = new Set()\nlet charged = 0\n\nfunction handle(message) {",
          after:
            '}\n\nhandle({ id: "a1", amount: 20 })\nhandle({ id: "b2", amount: 20 })\nhandle({ id: "a1", amount: 20 })\nconsole.log("charged", charged)',
          solution:
            "  if (done.has(message.id)) return\n  charged = charged + message.amount\n  done.add(message.id)",
          expected: "charged 40",
          cases: [
            {
              when: "one message comes four times",
              after:
                '}\n\nfor (const i of [1, 2, 3, 4]) handle({ id: "x9", amount: 7 })\nconsole.log("charged", charged)',
              expected: "charged 7",
            },
            {
              when: "somebody buys the same thing twice on purpose",
              after:
                '}\n\nhandle({ id: "c1", amount: 15 })\nhandle({ id: "c2", amount: 15 })\nconsole.log("charged", charged)',
              expected: "charged 30",
            },
          ],
          hints: [
            "Two people can pay the same amount. Which part of the message tells you that it's a repeat?",
            "First check if message.id is in done. If it is, there's nothing left to do",
            "If done.has(message.id), return. After that, add message.amount to charged, and add message.id to done",
          ],
        },
        {
          kind: "quiz",
          title: "Crash between the charge and the list",
          question:
            "Now `done` and the charge are both in a database, and the worker saves them in two separate steps. First it charges Budi, then it saves that the job is done. The power goes out exactly between those steps. What happens?",
          options: [
            "The message comes again, and Budi pays twice",
            "Nothing, because the list stops the second message",
            "The charge is lost, so Budi pays nothing",
          ],
          answer: 0,
          why: "The id wasn't saved yet, so the second worker thinks the job is new. When you turn the steps around, a crash loses the charge instead. In your own database, put both changes in one transaction, so they happen together or not at all. Also make the id unique in the list, so two workers can't handle it at the same moment. When the charge is at a bank, send the bank the same id each time, so the bank can recognize the repeat",
        },
        {
          kind: "quiz",
          title: 'A queue that promises "exactly once"',
          question:
            'A company sells a queue that promises "exactly once". Your worker takes a message, sends an email through another company, and crashes. Can you stop thinking about repeats?',
          options: [
            "Yes, because that's exactly what you pay for",
            "Yes, if the setting is on for both the queue and the worker",
            "No, because the queue can't know if the email was sent before the crash",
          ],
          answer: 2,
          why: "Such a promise is only about what happens inside the queue. When a job does something outside of it, like sending an email or charging a card, there's always a moment in which nobody knows if it happened. So count on every message coming at least once, and make the job idempotent",
        },
      ],
    },
    {
      slug: "the-last-seat",
      title: "Race conditions",
      summary: "Stop two people from buying the same seat at the same moment",
      blocks: [
        {
          kind: "read",
          title: "Two servers can sell the same seat",
          body: "Ana and Budi both want seat 14, and they press Buy at the same moment. Ana's request goes to one server, and Budi's to another. Both servers ask the database if the seat is free, and both get a yes. Then both save a name. The last one replaces the first, so the seat is Budi's now, but Ana has paid for it too.\n\nThis is called a race condition: the result depends on who happens to be first. It goes wrong because checking and saving are two separate steps, and something else can happen between them. More servers aren't even needed for it. One server that handles two requests at the same time can do this too.",
        },
        {
          kind: "quiz",
          title: "Find the moment it goes wrong",
          question:
            "The table shows what two servers, red and blue, did after each other. After which line do both of them think that they can give the seat away?",
          table: {
            caption: "What the two servers did, in this order",
            head: ["Line", "Server", "What it does"],
            rows: [
              ["1", "red", "asks if seat 14 is free, and gets a yes"],
              ["2", "blue", "asks if seat 14 is free, and gets a yes"],
              ["3", "red", "saves seat 14 for Ana"],
              ["4", "blue", "saves seat 14 for Budi"],
            ],
          },
          options: [
            "After line 1, because red has checked the seat",
            "After line 2, because both got a yes",
            "After line 3, because red has saved a name",
          ],
          answer: 1,
          why: "After line 2 both servers have their yes, and neither of them checks again. Blue doesn't notice that red saved a name in line 3, so in line 4 it simply saves Budi. An answer about something that can change may be out of date right after you get it. So the check has to be part of the step that saves",
        },
        {
          kind: "write",
          title: "Check and save in one step",
          prompt:
            "Write one `UPDATE` that saves 'Ana' as the buyer of seat 14, but only when nobody has the seat yet. A free seat has `NULL` as its `buyer`. When two of these come in at the same moment, the database changes the row for one of them first, and checks the row again for the other",
          lang: "sql",
          db: SEATS,
          show: ["seats"],
          solution:
            "UPDATE seats SET buyer = 'Ana' WHERE id = 14 AND buyer IS NULL",
          sim: "SELECT id, buyer FROM seats ORDER BY id",
          expected: "id | buyer\n13 | Siti\n14 | Ana\n15 | NULL",
          cases: [
            {
              when: "Budi was just before her",
              add: "UPDATE seats SET buyer = 'Budi' WHERE id = 14",
              expected: "id | buyer\n13 | Siti\n14 | Budi\n15 | NULL",
            },
          ],
          hints: [
            "The row you change has to pass two checks: it's seat 14, and it's free",
            "Both checks go in the WHERE. To find NULL you use IS, and not an equals sign",
            "UPDATE seats, SET the buyer to 'Ana', WHERE id = 14 AND buyer IS NULL",
          ],
        },
        {
          kind: "quiz",
          title: "Find out who got the seat",
          question:
            "Both servers send an `UPDATE` like that. How does Budi's server know what to show on his screen?",
          options: [
            "It looks at how many rows were changed, and 0 means that the seat was taken",
            "It first asks if the seat is free, and then sends the UPDATE",
            "It waits for an error, because without an error the seat must be his",
          ],
          answer: 0,
          why: "After an `UPDATE`, the database tells you how many rows it changed. 1 means that the seat is his. 0 means that somebody had it already, and that isn't an error. So a server that only looks for errors tells both buyers that they have the seat. When it's 0, look up whose name is there, because it can be his own from a request just before",
        },
        {
          kind: "write",
          title: "Hold a seat while somebody pays",
          prompt:
            "While somebody is paying, the seat is held for them until the second `heldUntil`. From that second on, others can take it again. Write the inside of `isFree`, which decides the color of a seat on the map: return `true` when the seat has no `buyer` (then it's `null`), and nobody is holding it at the second `now`. Otherwise return `false`. Really buying the seat is still one `UPDATE`, with the same two checks in it",
          lang: "js",
          before: "function isFree(seat, now) {",
          after:
            '}\n\nconsole.log(isFree({ buyer: null, heldUntil: 600 }, 700))\nconsole.log(isFree({ buyer: null, heldUntil: 600 }, 300))\nconsole.log(isFree({ buyer: "Siti", heldUntil: 0 }, 700))',
          solution: "  return seat.buyer === null && seat.heldUntil <= now",
          expected: "true\nfalse\nfalse",
          cases: [
            {
              when: "nobody ever held the seat",
              after:
                '}\n\nconsole.log(isFree({ buyer: null, heldUntil: 0 }, 5))\nconsole.log(isFree({ buyer: "Ana", heldUntil: 900 }, 5))',
              expected: "true\nfalse",
            },
          ],
          hints: [
            'Two things have to be true at the same time, so think of an operator for "and"',
            "One check is about seat.buyer. The other compares seat.heldUntil with now",
            "Return seat.buyer === null && seat.heldUntil <= now",
          ],
        },
      ],
    },
    {
      slug: "slow-them-down",
      title: "Rate limits",
      summary: "Refuse some requests, so the app keeps working for the rest",
      blocks: [
        {
          kind: "read",
          title: "A rate limiter refuses requests above a limit",
          body: "A rate limiter decides how many requests may come in. When there are too many, it refuses the rest right away, so the servers have time for the ones that got in.\n\nOne way to do it is a token bucket. Picture a bowl with tokens. Every request takes one token, and without a token it's refused. New tokens come in at a fixed speed, and the bowl can only hold so many. The size of the bowl says how many requests can come at once. The speed says how many can come in the long run.\n\nIn the drawing, the bowl holds 3 tokens, and every 5 seconds a new one drops in. So 3 rabbits can go in together, and after that one every 5 seconds.",
          figure: "tokens",
        },
        {
          kind: "write",
          title: "Write a token bucket",
          prompt:
            "`allow` gets the current second, `now`, and decides if a request can come in. You don't need a timer that adds tokens. Work out at each request how many came in since the last call, which was at second `last`: `RATE` tokens for every second. The bowl never holds more than `SIZE`. After that, take one token and return `true`. With less than one token, take nothing and return `false`. `Math.min(a, b)` gives the smaller of two numbers",
          lang: "js",
          before:
            "const SIZE = 3\nconst RATE = 0.5\nlet tokens = SIZE\nlet last = 0\n\nfunction allow(now) {",
          after:
            "}\n\nfor (const now of [0, 0, 0, 0, 1, 2, 60, 60, 60, 60]) {\n  console.log(now, allow(now))\n}",
          solution:
            "  tokens = Math.min(SIZE, tokens + (now - last) * RATE)\n  last = now\n  if (tokens < 1) return false\n  tokens = tokens - 1\n  return true",
          expected:
            "0 true\n0 true\n0 true\n0 false\n1 false\n2 true\n60 true\n60 true\n60 true\n60 false",
          cases: [
            {
              when: "somebody tries again every second",
              after:
                "}\n\nlet yes = 0\nfor (let now = 0; now < 60; now++) if (allow(now)) yes = yes + 1\nconsole.log(yes)",
              expected: "32",
            },
          ],
          hints: [
            "Do three things in this order: add the tokens for the time that went by, save now as the last call, and check if there's a token",
            "The new tokens are (now - last) * RATE. Also save now when the answer is no, or the same seconds get counted twice",
            "Set tokens to Math.min(SIZE, tokens + (now - last) * RATE), and last to now. If tokens is less than 1, return false. Otherwise subtract 1 and return true",
          ],
        },
        {
          kind: "load",
          title: "Choose how many people to let in",
          prompt:
            "A band posts a link, and 400 people a second come. The database can answer 180 questions a second, and every page asks one. First try it without a limit, and look at how many people get an answer. Then choose a limit so that everybody who gets in also gets an answer. In this exercise, people who are refused don't come back. Real people do try again, so tell them when",
          world: {
            seconds: 60,
            crowd: [
              [0, 80],
              [15, 400],
              [45, 80],
            ],
            server: 100,
            db: 180,
            patience: 6,
          },
          start: { servers: 4, limit: 0 },
          knobs: { limit: [0, 50, 100, 170, 300], servers: [2, 3, 4, 6] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "turned", most: 50 },
            { metric: "parts", most: 4 },
          ],
          solution: { limit: 170, servers: 2 },
          hints: [
            "Without a limit, all requests wait for the same database. By the time it answers, most people have already left",
            "Let in a bit less than the bottleneck can do. More servers don't make the database faster",
            "Choose the highest limit that's still under what the database can answer. Then remove the servers you don't need for that",
          ],
        },
        {
          kind: "quiz",
          title: "Choose who shares a limit",
          question:
            "Somebody's script asks for a thousand pages a second. You want to give each visitor their own limit, instead of one limit for everybody. How do you recognize a visitor?",
          options: [
            "By IP address, because every visitor has their own",
            "By account, plus a higher limit for each IP address",
            "By the name of the browser, because a script doesn't have one",
          ],
          answer: 1,
          why: "A whole school or mobile network can share one IP address, so a low limit there blocks people who did nothing wrong. An account usually belongs to one person. The higher limit for each IP address stops a script that isn't logged in. A script can send any browser name it wants. And with ten servers, count in a shared place, or everybody gets the limit ten times",
        },
        {
          kind: "quiz",
          title: "Choose the answer for a refused request",
          question:
            "A visitor is over their limit. What does the server send back?",
          options: [
            "Nothing at all, so they give up and leave",
            "200 with an empty page, so it doesn't look broken",
            "429 Too Many Requests, with how long they have to wait",
          ],
          answer: 2,
          why: "A quick refusal costs the server almost nothing, and the visitor knows what to do. The header `Retry-After` says how many seconds to wait. Without an answer, people keep waiting and press the button again, and that's even more work. 200 would say that everything went fine. When the whole site is full, instead of one visitor being over the limit, send 503",
        },
      ],
    },
    {
      slug: "copies-of-the-data",
      title: "Read replicas",
      summary:
        "Spread the reading over copies of the database that can be a bit behind",
      blocks: [
        {
          kind: "read",
          title: "A replica can be a moment behind",
          body: "Most requests only read. So when one database can't answer them all, you can add copies to read from. These are called replicas. Every change goes to the main database first, and the main one sends it on to the replicas. That usually takes less than a second.\n\nIn that second, a replica still has the old data. Ana changes her name to Anita, and the page loads again. If that page reads from a replica that's behind, she sees her old name. Her change is saved, but to her it looks like it failed. So let people read their own changes from the main database for a few seconds.\n\nIn the drawing, the main book is the main database, and the copy is a replica.",
          figure: "behind",
        },
        {
          kind: "load",
          title: "Add copies without losing sight of tickets",
          prompt:
            "260 people a second come at the busiest moment, and one database can answer 120 questions a second. Add copies to read from. Also look at people who just bought a ticket: do they see it on the next page? They open that page half a second later, and a copy is about a second behind. Change the design until every goal is reached",
          world: {
            seconds: 60,
            crowd: [
              [0, 100],
              [15, 260],
            ],
            server: 100,
            db: 120,
            patience: 8,
            writes: 0.1,
            lag: 1,
          },
          start: { servers: 3, copies: 0, own: 0 },
          knobs: { copies: [0, 1, 2, 3, 4], own: [0, 1] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "wait", most: 1 },
            { metric: "missing", most: 0 },
            { metric: "parts", most: 8 },
          ],
          solution: { copies: 3, own: 1 },
          hints: [
            "First add enough copies, so nobody has to wait in a queue. After that, look at how many people don't see their own change",
            "The main database is never behind. Who has to read from there, and who can read from a copy?",
            "Divide 260 by what one database can answer, and leave some room. Then change where people read their own change from",
          ],
        },
        {
          kind: "write",
          title: "Choose the main database or a copy",
          prompt:
            '`changed` is a `Map` with the second at which each visitor last changed something. Write the inside of `readFrom`. For the visitor `who`, at the second `now`, return `"main"` when their last change was less than `BEHIND` seconds ago, and `"copy"` in all other cases. A visitor who never changed anything isn\'t in the `Map`. With more servers you\'d keep this in a shared place or a cookie, just like a login',
          lang: "js",
          before:
            'const BEHIND = 5\nconst changed = new Map()\nchanged.set("Ana", 100)\nchanged.set("Budi", 40)\n\nfunction readFrom(who, now) {',
          after:
            '}\n\nconsole.log(readFrom("Ana", 102))\nconsole.log(readFrom("Budi", 102))\nconsole.log(readFrom("Siti", 102))',
          solution:
            '  if (changed.has(who) && now - changed.get(who) < BEHIND) return "main"\n  return "copy"',
          expected: "main\ncopy\ncopy",
          cases: [
            {
              when: "the change was exactly 5 seconds ago",
              after:
                '}\n\nconsole.log(readFrom("Ana", 105))\nconsole.log(readFrom("Ana", 104))',
              expected: "copy\nmain",
            },
            {
              when: "the change was in the first few seconds",
              after:
                '}\n\nconsole.log(readFrom("Siti", 2))\nchanged.set("Siti", 2)\nconsole.log(readFrom("Siti", 3))',
              expected: "copy\nmain",
            },
          ],
          hints: [
            "Siti never changed anything, so first check if the visitor is in changed at all",
            "How many seconds ago was the change? Subtract the second in changed from now",
            'When changed.has(who) and now - changed.get(who) is less than BEHIND, return "main". Otherwise return "copy"',
          ],
        },
        {
          kind: "sort",
          title: "Decide where each page reads from",
          question:
            "The copies can be a few seconds behind. For which of these is a copy good enough?",
          groups: ["A copy is fine", "The main one"],
          items: [
            {
              text: "The list of all shows of this week",
              group: 0,
              why: "It doesn't matter to a visitor if the list is two seconds old",
            },
            {
              text: "Whether this ticket was already used at the gate",
              group: 1,
              why: "Two friends could use one ticket right after each other. Checking a ticket and marking it as used also has to be one step",
            },
            {
              text: "Your own profile, right after you saved it",
              group: 1,
              why: "If you see the old profile, you'll think that saving failed, and you save it again",
            },
            {
              text: "The number of visitors on the organizers' dashboard",
              group: 0,
              why: "They want to see if it goes up or down, and a few seconds don't change that",
            },
            {
              text: "How much money is on a fair card, just before you take some off",
              group: 1,
              why: "With an old amount, somebody could spend the same money twice. Checking it and taking it off also has to be one step",
            },
            {
              text: "A photo from yesterday that somebody opens from a link",
              group: 0,
              why: "It hasn't changed since yesterday, so all the databases have the same one",
            },
          ],
          hint: "Is something decided with this answer? Or would somebody think that saving failed?",
        },
        {
          kind: "essay",
          title: "Explain why a change seemed to fail",
          question:
            'A visitor writes: "I changed my name three times, and it only worked the third time." In the main database you see three changes, and all of them were saved. There are two copies to read from. What happened, and what would you change?',
          points: [
            "All three changes were saved in the main database, but the page read from a copy that was still behind, so the visitor saw the old name",
            "Let people read their own change from the main database for a short time after they changed something, or show them what they just typed",
            "Don't let everybody read from the main one, because then the copies have no use. For others it's fine to see the change a moment later",
          ],
          sample:
            "The change worked every time. It was saved in the main database, but the next page read from a copy that was about a second behind. So the visitor saw the old name and tried again. The third time, the page happened to read from a copy that was up to date. I'd let people who just changed something read from the main database for a few seconds. Everybody else can keep reading from the copies, or the main one gets too much work again. It's no problem when other people see the new name a second later.",
        },
      ],
    },
    {
      slug: "when-the-copy-is-gone",
      title: "Cache stampedes",
      summary: "Protect the database when the copies in a cache run out",
      blocks: [
        {
          kind: "read",
          title: "An empty cache sends everybody to the database",
          body: "A cache throws its copy away after some time, so nobody gets an answer that's too old. The next request finds nothing, asks the database, and saves the new answer.\n\nOn a quiet evening that's one question. But say 280 people a second open the same page, and the database needs 2 seconds to make it. Then about 560 requests come in while there's no copy, and all of them ask the database the same thing. That's called a cache stampede. The database gets far more than it can handle.\n\nIt helps when one request asks, and the others wait for its answer. In the drawing, the board is the cache, the clerks are requests, and the turtle is the database.",
          figure: "wiped",
        },
        {
          kind: "load",
          title: "Handle a cache that runs out every 10 seconds",
          prompt:
            "280 people a second open three pages, and the database needs 2 seconds to make one page. The cache keeps each page for 10 seconds. Run it, and look at what happens every time the copies run out. You can change how long the cache keeps a page, and what happens when a copy is missing: every request asks the database, or one request asks while the others wait. Change the design until every goal is reached",
          world: {
            seconds: 90,
            crowd: [
              [0, 60],
              [15, 280],
            ],
            server: 100,
            db: 60,
            patience: 8,
            think: 2,
            pages: 3,
          },
          start: { servers: 3, cache: 10, together: 0 },
          knobs: { cache: [10, 30, 60], together: [0, 1] },
          goals: [
            { metric: "failed", most: 0 },
            { metric: "wait", most: 2 },
            { metric: "old", most: 30 },
          ],
          solution: { cache: 10, together: 1 },
          hints: [
            "Look at the graph with the waiting requests. When does it go up, and what happens in the cache at that moment?",
            "In the 2 seconds without a copy, hundreds of people ask for the same page. How often does the database really have to make it?",
            "Keeping pages longer only makes it happen less often. Change what happens when a copy is missing, and check that the pages don't get too old",
          ],
        },
        {
          kind: "write",
          title: "Let one request ask for all",
          prompt:
            "`database(page)` returns a promise, and takes 2 seconds. Write the inside of `load`: return the answer for `page`. When somebody else has already asked for the same page and is still waiting, use that same promise, and don't ask the database again.\n\n`coming` is a `Map` for the promises that aren't done yet, with the page as the key. Remove a promise when it's done, also when the database failed, because the next request has to be able to ask again. `coming.delete(page)` removes one, and `promise.finally(go)` calls the function `go` in both cases",
          lang: "js",
          before:
            'let asked = 0\nasync function database(page) {\n  asked = asked + 1\n  await new Promise((done) => setTimeout(done, 2000))\n  return page + " " + asked\n}\n\nconst coming = new Map()\n\nasync function load(page) {',
          after:
            '}\n\nconst answers = await Promise.all([load("shows"), load("shows"), load("shows")])\nconsole.log(answers.join(", "))\nconsole.log("asked", asked)',
          solution:
            "  if (!coming.has(page)) {\n    const answer = database(page).finally(() => coming.delete(page))\n    coming.set(page, answer)\n  }\n  return coming.get(page)",
          expected: "shows 1, shows 1, shows 1\nasked 1",
          cases: [
            {
              when: "visitors want different pages",
              after:
                '}\n\nawait Promise.all([load("shows"), load("map"), load("map")])\nconsole.log("asked", asked)',
              expected: "asked 2",
            },
            {
              when: "the database fails the first time",
              before:
                'let asked = 0\nasync function database(page) {\n  asked = asked + 1\n  await new Promise((done) => setTimeout(done, 2000))\n  if (asked === 1) throw new Error("no answer")\n  return page + " " + asked\n}\n\nconst coming = new Map()\n\nasync function load(page) {',
              after:
                '}\n\ntry {\n  await load("map")\n} catch (error) {\n  console.log(error.message)\n}\nconsole.log(await load("map"))',
              expected: "no answer\nmap 2",
            },
            {
              when: "somebody asks again later",
              after:
                '}\n\nawait load("shows")\nawait load("shows")\nconsole.log("asked", asked)',
              expected: "asked 2",
            },
          ],
          hints: [
            "A promise can go in a Map before it's done, and many requests can wait for the same promise",
            "Put the promise of database(page) in coming without await. If you wait first, the second visitor finds an empty Map",
            "If coming doesn't have the page, set it to database(page).finally(() => coming.delete(page)). After that, return coming.get(page)",
          ],
        },
        {
          kind: "quiz",
          title: "5,000 copies that run out together",
          question:
            "At 8:00 you fill the cache with 5,000 popular pages, and it keeps each of them for exactly 10 minutes. For each page, only one request can go to the database. What happens at 8:10?",
          options: [
            "Nothing special, because only one request for each page goes through",
            "All copies run out at once, so the database can get 5,000 questions",
            "The cache notices that it's busy, and keeps the pages a bit longer",
          ],
          answer: 1,
          why: "One question for each page is still 5,000 questions for 5,000 pages, and they all come at about the same moment. So give every page a slightly different time, for example 10 minutes plus or minus a random part. Then they run out one after the other. Many sites also keep showing the old copy while one request gets the new one, so nobody has to wait",
        },
        {
          kind: "quiz",
          title: "The cache restarts and is empty",
          question:
            "A cache has 500,000 different pages, and answers 95 of every 100 questions. The database answers the other 5, and that keeps it 50% busy. Then the cache restarts, and it's empty. How much work does the database get?",
          options: [
            "20 times as much, and that's 10 times what it can do",
            "A bit more for a second, until the cache is full again",
            "As much as before, because a cache only makes things faster",
          ],
          answer: 0,
          why: "First it got 5 of every 100 questions, and now it gets all 100, so 20 times as many. 5 was already 50% of what it can do, so 100 is 1,000%. It can't answer, so the cache doesn't fill up either. The app can't work without this cache anymore, so plan for a restart. For example, let people in slowly until the cache has filled up again",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The big ticket sale",
      summary: "Change a design so it survives 50,000 people at ten o'clock",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Last year the sale went wrong",
          body: "The most famous band in the country is going to play at the night fair. There are 8,000 tickets, and the sale starts tomorrow at 10:00. About 50,000 people will open the site at that moment.\n\nLast year the site was down for an hour. Some people paid twice, and one seat was sold to three families.\n\nYou have one day to change the design. In this checkpoint you write the code that sells a seat, and test the design with a busy crowd and a server that breaks. Then you look at what happens during the sale, and explain to the band's manager why some fans have to try again later.",
        },
        {
          kind: "write",
          title: "Sell each seat only once",
          prompt:
            'Write the inside of `sell`. A request has an `id`, a `seat` and a `buyer`. The first one who asks for a seat gets it: save the buyer in `sold`, with the seat as the key, and return `"yours"`. For a seat that\'s sold already, return `"taken"`.\n\nThe same request can also arrive twice, with the same `id`. Then change nothing, and return the same answer as the first time. Keep the answers in `answers`, with the `id` as the key',
          lang: "js",
          before:
            "const sold = new Map()\nconst answers = new Map()\n\nfunction sell({ id, seat, buyer }) {",
          after:
            '}\n\nconsole.log(sell({ id: "a1", seat: 14, buyer: "Ana" }))\nconsole.log(sell({ id: "b1", seat: 14, buyer: "Budi" }))\nconsole.log(sell({ id: "a1", seat: 14, buyer: "Ana" }))\nconsole.log(sold.get(14))',
          solution:
            '  if (answers.has(id)) return answers.get(id)\n  let answer = "taken"\n  if (!sold.has(seat)) {\n    sold.set(seat, buyer)\n    answer = "yours"\n  }\n  answers.set(id, answer)\n  return answer',
          expected: "yours\ntaken\nyours\nAna",
          cases: [
            {
              when: "a refused request arrives twice, and the seat became free in between",
              after:
                '}\n\nsell({ id: "a1", seat: 3, buyer: "Ana" })\nconsole.log(sell({ id: "b1", seat: 3, buyer: "Budi" }))\nsold.delete(3)\nconsole.log(sell({ id: "b1", seat: 3, buyer: "Budi" }), sold.size)',
              expected: "taken\ntaken 0",
            },
            {
              when: "the same person makes a second, new request",
              after:
                '}\n\nconsole.log(sell({ id: "c1", seat: 5, buyer: "Siti" }))\nconsole.log(sell({ id: "c2", seat: 5, buyer: "Siti" }))',
              expected: "yours\ntaken",
            },
          ],
          hints: [
            "What do you have to check before anything else? The same request can come in again",
            "When the id is new, check if the seat is sold. Whatever the answer is, save it under the id before you return it",
            "If answers.has(id), return answers.get(id). If sold doesn't have the seat, save the buyer, and the answer is yours. Otherwise it's taken. Save the answer in answers and return it",
          ],
        },
        {
          kind: "load",
          title: "Test the design before the sale",
          prompt:
            "You test with a small part of the crowd: 500 people a second at the busiest moment. 15 out of 100 buy a ticket, and every ticket is a slow job. At second 30 a server breaks, and the balancer notices after 5 seconds. Change the design until every goal is reached. Everybody who gets in has to be helped quickly, but don't refuse more people than you have to. In the real sale there's also a waiting room in front of the site",
          world: {
            seconds: 120,
            crowd: [
              [0, 40],
              [10, 500],
              [50, 150],
              [90, 60],
            ],
            server: 100,
            db: 150,
            patience: 8,
            writes: 0.15,
            job: 12,
            pages: 4,
            think: 0.5,
            dies: { part: "server", at: 30, seconds: 90 },
          },
          start: {
            servers: 2,
            limit: 0,
            cache: 0,
            workers: 0,
            check: 5,
          },
          knobs: {
            limit: [0, 100, 250, 400],
            servers: [2, 3, 4, 5, 6],
            cache: [0, 2, 30],
            workers: [0, 1, 2, 3, 4],
          },
          goals: [
            { metric: "failed", most: 3 },
            { metric: "turned", most: 40 },
            { metric: "wait", most: 1 },
            { metric: "late", most: 90 },
            { metric: "old", most: 5 },
            { metric: "parts", most: 10 },
          ],
          solution: { limit: 250, servers: 4, cache: 2, workers: 2 },
          hints: [
            "There are three problems at once: too many people, slow jobs, and a database that gets full. Change one thing at a time, and look at which part is full after each run",
            "Don't let in more than the servers can do after one of them breaks. The pages are the same for everybody, so even a cache that keeps them for a very short time takes most of the work away from the database",
            "Choose the limit first. Then work out how many servers it takes, and add one that may break. After that, choose the shortest cache time, and add workers until the last ticket is ready in time",
          ],
        },
        {
          kind: "sort",
          title: "Decide what needs attention",
          question:
            "It's 11:00, an hour into the sale, and you see these things. Which ones belong to the design, and which ones are a real problem?",
          groups: ["Works as designed", "Fix it now"],
          items: [
            {
              text: "One in three visitors reads: it's busy, try again in 20 seconds",
              group: 0,
              why: "That's the rate limit. The people who do get in are helped quickly because of it",
            },
            {
              text: "The oldest email in the queue is 40 minutes old, and at 10:45 it was 25",
              group: 1,
              why: "In 15 minutes it got 15 minutes older, so the workers don't keep up. People could arrive without their ticket",
            },
            {
              text: "The number of free seats on the first page is 3 seconds old",
              group: 0,
              why: "That number comes from a cache. The seat itself is checked when somebody buys it",
            },
            {
              text: "A payment message came in twice, and the second one changed nothing",
              group: 0,
              why: "A queue can deliver a message twice, and thanks to the id nobody pays twice",
            },
            {
              text: "There are two tickets for seat 212, one for Siti and one for Dodi",
              group: 1,
              why: "Somewhere, checking the seat and saving it are still two steps, so it can happen again",
            },
          ],
          hint: "Did you choose this when you made the design, or would you have to apologize for it to a visitor?",
        },
        {
          kind: "essay",
          title: "Explain the sale to the band's manager",
          question:
            "The band's manager asks: \"Why do some fans get 'try again later', when we pay you for a site that works?\" Explain it in words that somebody without a computer background understands. Also say what you do so that nobody pays twice, and no seat is sold twice.",
          points: [
            "If everybody gets in at once, nearly nobody gets an answer. So some people are asked to come back, and the others can really buy",
            "Nobody pays twice, because every order has its own id, and a repeat with the same id does nothing",
            "No seat is sold twice, because the database checks that the seat is free and saves the name in one step",
          ],
          sample:
            "At ten o'clock, far more people come than the site can help in one second. If we let them all in, everybody has to wait so long that they give up, and then nobody buys anything. That's what happened last year. So we let in as many people as we can really help, and we tell the others right away to try again in a moment. All the tickets still get sold. Nobody pays twice, because every order gets its own number before the fan presses Pay. If the same order comes in again, we recognize the number and don't charge again. And no seat is sold twice, because the site checks that a seat is free and saves the name in one step. So the second fan always hears that the seat is gone.",
        },
      ],
    },
  ],
})
