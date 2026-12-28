import { defineLevel } from "../types"

// The seats of the magic show, for the lesson about the last one.
const SEATS = `CREATE TABLE seats (id INTEGER PRIMARY KEY, show TEXT NOT NULL, buyer TEXT);
INSERT INTO seats VALUES (13, 'Magic', 'Siti'), (14, 'Magic', NULL), (15, 'Magic', NULL)`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "take a design from one server to many, and say what may be late, old or refused",
  needs: "System design Basic and JavaScript Intermediate",
  lessons: [
    {
      slug: "servers-that-forget",
      title: "Servers that forget",
      summary: "Why every server has to be as good as any other",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Logged in, logged out",
          body: "Loket has a second server now, and people complain: they log in, press a button, and they're logged out. Every button can end up at another server, and only the first one remembered them. It's like a clerk who writes your name in her own notebook. Next time you get her colleague. What everybody needs goes in the shared book, so any clerk will do.",
          figure: "notebooks",
        },
        {
          kind: "sort",
          title: "Whose notebook",
          question:
            "This is only in the memory of one server. Does somebody get into trouble when their next request goes to another one?",
          groups: ["Move it out", "Can stay"],
          items: [
            {
              text: "Which visitor is logged in",
              group: 0,
              why: "The other server doesn't know them, so it asks for a password again",
            },
            {
              text: "A copy of the list of shows, kept for 30 seconds",
              group: 1,
              why: "Each server makes its own from the database. If it's gone, it's made again",
            },
            {
              text: "The cart of somebody who's still choosing seats",
              group: 0,
              why: "On the next page the cart would be empty, and then full again",
            },
            {
              text: "A photo that was just uploaded, on the server's own disk",
              group: 0,
              why: "Every other server says the photo doesn't exist, and a new server starts with an empty disk",
            },
            {
              text: "The way to the database, set up once when the server starts",
              group: 1,
              why: "Every server sets up its own, and a visitor never notices which one is used",
            },
            {
              text: "How often this visitor tried a wrong password",
              group: 0,
              why: "With four servers that each count to five, an attacker gets twenty tries",
            },
          ],
          hint: "What happens if this server is switched off right now?",
        },
        {
          kind: "write",
          title: "Take turns",
          prompt:
            "The simplest balancer gives every request to the next server, and after the last one it starts again. Write the inside of `pick`. `turn % servers.length` is what's left after dividing, so it goes 0, 1, 2, 0, 1, 2",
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
              when: "there's only one",
              before:
                'const servers = ["alone"]\nlet turn = 0\n\nfunction pick() {',
              expected: "alone alone alone alone alone",
            },
          ],
          hints: [
            "Something has to be different the next time pick is called",
            "Take the server in slot turn % servers.length, and make turn 1 bigger before you're done",
            "Keep servers[turn % servers.length] in a variable, add 1 to turn, and return the variable",
          ],
        },
        {
          kind: "quiz",
          title: "Always the same clerk",
          question:
            "A teammate has another idea: let the balancer send each visitor to the same server every time. Then sessions can stay in its memory. That works. What does it cost?",
          options: [
            "Nothing, because every balancer can do this for you",
            "Every request gets slower, because the balancer has to look up who it is",
            "When that server stops or is updated, its visitors are logged out",
          ],
          answer: 2,
          why: "These are called sticky sessions. It works until a server goes away, and with every new version they all do, one by one. One server can also end up with all the busy visitors. Something shared, like a database, doesn't have that problem, but it's one more trip for every request",
        },
        {
          kind: "quiz",
          title: "Now from two to ten",
          question:
            "The servers of Loket don't remember anything themselves anymore. Before the big sale you go from two to ten. What's the first thing you check?",
          options: [
            "If every server has the same amount of memory",
            "If the database can take what ten servers send it",
            "If the balancer sends each visitor to the same server",
          ],
          answer: 1,
          why: "Servers that forget are easy to add. But all ten send their questions to the same database, and each opens connections to it too. So the bottleneck moves to the one place that does remember",
        },
      ],
    },
    {
      slug: "when-one-goes-quiet",
      title: "When one goes quiet",
      summary: "How a balancer finds out, and how much room that takes",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Are you still there",
          body: "A server that breaks doesn't say goodbye. So the balancer asks every few seconds: are you there? That's a health check. No answer a few times in a row, and it sends nobody there. Until then, visitors who get that server get nothing. And everything it did lands on the others, so they need room for that.",
        },
        {
          kind: "write",
          title: "Who's still in",
          prompt:
            "Every server says when it was last `seen`, in seconds. Write the inside of `healthy`: give back only the servers that were seen 6 seconds ago or less",
          lang: "js",
          before: "function healthy(servers, now) {",
          after:
            '}\n\nconst servers = [\n  { name: "red", seen: 98 },\n  { name: "blue", seen: 80 },\n  { name: "gold", seen: 94 },\n]\nfor (const server of healthy(servers, 100)) console.log(server.name)',
          solution:
            "  return servers.filter((server) => now - server.seen <= 6)",
          expected: "red\ngold",
          cases: [
            {
              when: "one is just too late",
              after:
                '}\n\nconst servers = [\n  { name: "red", seen: 43 },\n  { name: "blue", seen: 44 },\n]\nfor (const server of healthy(servers, 50)) console.log(server.name)',
              expected: "blue",
            },
          ],
          hints: [
            "How long ago was a server seen? now is the time at this moment",
            "That's now - server.seen. And filter keeps the ones you say yes to",
            "Return servers.filter with a function that says if now - server.seen is 6 or less",
          ],
        },
        {
          kind: "load",
          title: "Three were enough",
          prompt:
            "230 people a second, and three servers do that easily. At second 20 one of them dies, and nobody checks. Pick how soon the balancer has to notice, and how many servers you need, so that hardly any visitor does",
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
            "Let it notice first, and then look at the servers that are left",
            "If it never notices, one in three people keeps going to a server that isn't there. If it does, two servers have to do 230 a second",
            "Four servers, so three are left, and a balancer that notices after 2 seconds",
          ],
        },
        {
          kind: "quiz",
          title: "Too quick to judge",
          question:
            "To be quick, a teammate sets the check so that one answer slower than a second is enough to take a server out. On the busiest evening all servers get slow. What happens?",
          options: [
            "The slowest goes out, the rest gets its work, and goes out too",
            "The slow ones get a rest, and come back quicker than before",
            "The balancer starts new servers to replace the slow ones",
          ],
          answer: 0,
          why: "A busy server isn't a dead one. Take it out and the rest gets more to do, so the next one is too slow as well, until nothing is left. So check a few times before you decide, and when nearly all of them look dead, doubt the check first",
        },
        {
          kind: "quiz",
          title: "A new version",
          question:
            "You have four servers, and in the evening you need three. How do you put a new version live while people are buying?",
          options: [
            "All four at the same time, so that it's over in ten seconds",
            "The two busiest first, because those matter most",
            "One at a time, each checked before it gets visitors again",
          ],
          answer: 2,
          why: "Take one out, let it finish its last requests, update it, check it, put it back. The spare one you have for a broken server is also the one you can miss for that. It does mean that old and new run next to each other for a while, so both have to work with the same database",
        },
      ],
    },
    {
      slug: "do-it-later",
      title: "Do it later",
      summary: "A queue takes the wait away, not the work",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A slip on the line",
          body: "After Pay, Loket draws the ticket as a PDF, sends an email and tells the band. Budi waits for all of it. At a food stall it goes another way: the clerk takes your order, hangs a slip on the line and helps the next one. The cook takes slips off when she can. That line is a queue, and the cook is a worker.",
          figure: "slips-line",
        },
        {
          kind: "sort",
          title: "What can wait",
          question:
            'Budi pressed Pay. What has to be done before he reads "It\'s yours"?',
          groups: ["Before the answer", "On the queue"],
          items: [
            {
              text: "Putting his name on seat 14",
              group: 0,
              why: "Until that's written down, somebody else can take the seat, and then the sentence isn't true",
            },
            {
              text: "Sending him the email with his ticket",
              group: 1,
              why: "He knows he has it. If the email comes ten seconds later, nobody minds",
            },
            {
              text: "Hearing from the bank that the money is there",
              group: 0,
              why: "If the bank says no, you've promised something you can't keep",
            },
            {
              text: "Making a small copy of his profile photo",
              group: 1,
              why: "Show the big one until it's ready",
            },
            {
              text: "Adding this sale to the report for the organizers",
              group: 1,
              why: "They read it tomorrow morning",
            },
          ],
          hint: "If this went wrong a minute later, would the sentence he read have been a lie?",
        },
        {
          kind: "load",
          title: "Get the PDFs out of the way",
          prompt:
            "Half of the visitors buy something, and drawing the ticket is ten times as much work as a page. Now the servers draw it before they answer. Give that job to workers on a queue, and see how long the last ticket takes",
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
            "With a queue the servers only answer. How many do you still need for 70 people a second?",
            "A worker does 10 jobs a second, and at the busiest 35 come in. A few seconds behind is fine",
            "One server with two workers. The work is still there, it's only done a bit later. For a server that breaks you'd want a second one, but that's the lesson before",
          ],
        },
        {
          kind: "write",
          title: "When is it empty",
          prompt:
            'Write the inside of `emptyAfter`: `waiting` jobs are on the queue, at least one, every second `come` new ones arrive and the workers get `done` of them done. How many seconds until the queue is empty? When it never gets empty, give back `"never"`',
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
            "It's the line at the booth again. How many fewer are there after one second?",
            "done - come is what really goes off the queue each second. What if that's 0 or less?",
            'If done is not more than come, return "never". Otherwise return waiting divided by done minus come',
          ],
        },
        {
          kind: "quiz",
          title: "A nice quiet graph",
          question:
            "All evening 50 jobs a second come in, and the workers do 40. The website is quick and nobody complains. What's going on after an hour?",
          options: [
            "Nothing special, the queue takes care of the rest by itself",
            "36,000 jobs are waiting, and a new one takes 15 minutes",
            "The website has got slower and slower, so you'd have noticed",
          ],
          answer: 1,
          why: "Ten a second too many is 36,000 in an hour, and at 40 a second those take 900 seconds. The queue hid the problem instead of solving it. So watch how old the oldest job is, and decide what happens when it gets too old",
        },
        {
          kind: "essay",
          title: "Put it all on the queue",
          question:
            'The queue is a success, so a teammate wants to put the payment and the seat on it too. "Then every page is quick." What do you tell them? Say what the visitor would see, and what you would and wouldn\'t put on the queue.',
          points: [
            "With the payment or the seat on the queue you can't yet say if it worked, so the visitor reads a promise that may turn out wrong, or has to be told later",
            "The work doesn't go away. It has to be done later, and when too much comes in the queue gets longer",
            "Says where the border is: what decides the answer happens first, what may be late, like email or a PDF, goes on the queue",
          ],
          sample:
            "If the seat is on the queue, we'd say \"it's yours\" before we know that. A minute later it turns out somebody else had it, and we have to take it back. We could say \"we're working on it\" and tell people later, but for one seat that's a worse page. The queue also doesn't make work disappear, on a busy evening it only gets longer. So the seat and the payment stay in front, because the answer depends on them. The email, the PDF and the report go on the queue.",
        },
      ],
    },
    {
      slug: "twice-is-normal",
      title: "Twice is normal",
      summary: "Messages come again, so make the job safe to repeat",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Did it get done or not",
          body: "A worker takes a slip, so one job, charges Budi's card, and then the power goes. Had she crossed off the slip? The queue can't know what she did, so it gives the same message to another worker. That's the safe way, because the other choice is to lose jobs. But now Budi pays twice, unless the second worker can see that it's been done.",
          figure: "slip-twice",
        },
        {
          kind: "sort",
          title: "What if it runs twice",
          question:
            "The same message arrives twice, right after each other, and the worker does exactly this each time. Is the result still right?",
          groups: ["Still right", "Goes wrong"],
          items: [
            {
              text: "Set the status of order 7 to paid",
              group: 0,
              why: "After the second time it says the same as after the first",
            },
            {
              text: "Take 1 off the number of free seats",
              group: 1,
              why: "Each run takes off another one, so a seat disappears that nobody bought",
            },
            {
              text: "Send Budi an email with his ticket",
              group: 1,
              why: "He gets two. Not a disaster, but he'll wonder if he paid twice too",
            },
            {
              text: "Draw the PDF of ticket 7 and save it as ticket-7.pdf",
              group: 0,
              why: "The same file gets written over with the same picture. Only a bit of work is lost",
            },
            {
              text: "Give Ana 5 dollars back on her fair card",
              group: 1,
              why: "Money that's added is added again, so she gets 10",
            },
            {
              text: "Put Siti's name on seat 15",
              group: 0,
              why: "Her name is there already, and stays there",
            },
          ],
          hint: "Compare how things are after one time and after two. Is there a difference?",
        },
        {
          kind: "write",
          title: "Look if it's been done",
          prompt:
            "The app makes an `id` once for every order, so it's the same when the message comes again. Write the inside of `handle`: charge the `amount` only the first time. `done` is a `Set`: `done.has(id)` says if it's in there, and `done.add(id)` puts it in. In real life that list is in the database, where every worker can see it",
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
            "Which part of the message tells you it's the same one again? Two people can pay the same amount",
            "First look if message.id is in done. If it is, there's nothing left to do",
            "If done.has(message.id), return. If not, add message.amount to charged and message.id to done",
          ],
        },
        {
          kind: "quiz",
          title: "Between two lines",
          question:
            "In real life `done` and the charge are in a database, as two separate steps: first charge, then write down that it's done. The power goes exactly in between. What happens?",
          options: [
            "The message comes again, and Budi pays twice",
            "Nothing, because the list stops it the second time",
            "The charge is lost, so Budi pays nothing at all",
          ],
          answer: 0,
          why: "The gap only got smaller. Turn the two around, and a crash loses the charge instead. In your own database you can make both changes in one transaction, so both happen or neither does, and let the id be in the list only once, so two workers at the same moment can't both do it. When the charge is at the bank, give the bank the same id every time, so they can see it's a repeat",
        },
        {
          kind: "quiz",
          title: "Exactly once",
          question:
            'A queue you can buy says "exactly once" on the box. Your worker takes a message, sends an email through another company, and crashes. Can you stop thinking about repeats?',
          options: [
            "Yes, because that's exactly what you pay for when you buy it",
            "Yes, if that setting is on for the queue and for the worker",
            "No, it can't know if the email went out before the crash",
          ],
          answer: 2,
          why: "Such a promise covers what happens inside the queue itself. As soon as a job does something outside, like an email or a payment, there's always a moment where nobody knows if it happened. What works is to deliver at least once and make sure that twice does the same as once",
        },
      ],
    },
    {
      slug: "the-last-seat",
      title: "The last seat",
      summary: "Two servers look at the same moment, and both see it's free",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "It was still free",
          body: "Ana and Budi both want seat 14. Two servers look in the database at the same moment, and both see it's free. Both write a name, and the last one wins. Now Ana has paid for a seat with Budi's name on it. Looking and then writing leaves a gap, and somebody is always in it. Even one busy server can do this.",
        },
        {
          kind: "quiz",
          title: "In what order",
          question:
            "This is what the two servers did. After which line do both believe that the seat is theirs to give away?",
          code: {
            lang: "text",
            src: "1  red:  is seat 14 free?   yes\n2  blue: is seat 14 free?   yes\n3  red:  seat 14 is Ana's\n4  blue: seat 14 is Budi's",
          },
          options: [
            "After line 1, because red has looked by then",
            "After line 2, because both have a yes",
            "After line 3, because red has written a name",
          ],
          answer: 1,
          why: "Blue never looks again after its yes, so line 3 changes nothing for it. An answer about something that can change is old the moment you have it. The check has to be part of the writing itself",
        },
        {
          kind: "write",
          title: "Check and write in one",
          prompt:
            "Write one `UPDATE` that gives seat 14 to Ana, but only when nobody has it yet. A free seat has `NULL` as its `buyer`. The database does one change to a row at a time, so nobody gets in between",
          lang: "sql",
          db: SEATS,
          show: ["seats"],
          solution:
            "UPDATE seats SET buyer = 'Ana' WHERE id = 14 AND buyer IS NULL",
          sim: "SELECT id, buyer FROM seats ORDER BY id",
          expected: "id | buyer\n13 | Siti\n14 | Ana\n15 | NULL",
          cases: [
            {
              when: "Budi was a moment earlier",
              add: "UPDATE seats SET buyer = 'Budi' WHERE id = 14",
              expected: "id | buyer\n13 | Siti\n14 | Budi\n15 | NULL",
            },
          ],
          hints: [
            "Two things have to be true for the row you change: it's seat 14, and it's free",
            "Both go in the WHERE. And you ask for NULL with IS",
            "UPDATE seats, SET the buyer to 'Ana', WHERE id = 14 AND buyer IS NULL",
          ],
        },
        {
          kind: "quiz",
          title: "What do you tell Budi",
          question:
            "Both servers send such an `UPDATE`. How does Budi's server know what to put on his screen?",
          options: [
            "From how many rows were changed, and 0 means it was taken",
            "From looking first if it's free, and then sending the UPDATE",
            "From the error, because without one the seat must be his",
          ],
          answer: 0,
          why: "The database says how many rows it changed. With 1 the seat is his. With 0 it was taken, and then you look whose name is there, because it can be his own from a moment ago. It's not an error, so without that number you'd tell both that they have it",
        },
        {
          kind: "write",
          title: "Ten minutes to pay",
          prompt:
            "While somebody pays, the seat is kept for them until `heldUntil`. If they walk away, it's free again from that moment on. Write the inside of `isFree`, for the colors on the map of seats: no `buyer` (it's `null`), and at `now` nobody is holding it anymore. Really taking the seat is one `UPDATE` again, with these same checks in it",
          lang: "js",
          before: "function isFree(seat, now) {",
          after:
            '}\n\nconsole.log(isFree({ buyer: null, heldUntil: 600 }, 700))\nconsole.log(isFree({ buyer: null, heldUntil: 600 }, 300))\nconsole.log(isFree({ buyer: "Siti", heldUntil: 0 }, 700))',
          solution: "  return seat.buyer === null && seat.heldUntil <= now",
          expected: "true\nfalse\nfalse",
          cases: [
            {
              when: "nobody ever held it",
              after:
                '}\n\nconsole.log(isFree({ buyer: null, heldUntil: 0 }, 5))\nconsole.log(isFree({ buyer: "Ana", heldUntil: 900 }, 5))',
              expected: "true\nfalse",
            },
          ],
          hints: [
            "Two things have to be true at the same time",
            "One is about seat.buyer. The other compares seat.heldUntil with now",
            "Return seat.buyer === null && seat.heldUntil <= now",
          ],
        },
      ],
    },
    {
      slug: "slow-them-down",
      title: "Slow them down",
      summary: "Saying no to a few keeps it working for the rest",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A bowl of tokens",
          body: "At the bumper cars there's a bowl of tokens. No token, no ride. Every few seconds a new one drops in, and a full bowl stays full. So a group of friends can go in together, but nobody rides all night. That's a rate limiter, and this kind is called a token bucket. Whoever gets a no hears it at once, and can come back.",
          figure: "tokens",
        },
        {
          kind: "write",
          title: "Fill it up first",
          prompt:
            "Nobody has to drop the tokens in one by one. When somebody comes, work out how many came in since `last`: `RATE` for every second, but never more than `SIZE` in the bowl. Then take one and give back `true`, or give back `false` when there's less than one. `Math.min(a, b)` is the smaller of two",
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
              when: "someone keeps trying every second",
              after:
                "}\n\nlet yes = 0\nfor (let now = 0; now < 60; now++) if (allow(now)) yes = yes + 1\nconsole.log(yes)",
              expected: "32",
            },
          ],
          hints: [
            "Three things in order: fill the bowl for the time that went by, remember now, and see if there's a token",
            "New tokens are (now - last) * RATE. The bowl holds the smaller of SIZE and what it would become. Do it for a no too, or time gets counted twice",
            "tokens = Math.min(SIZE, tokens + (now - last) * RATE), then last = now. With less than 1, return false. Otherwise take 1 off and return true",
          ],
        },
        {
          kind: "load",
          title: "Everybody or most of them",
          prompt:
            "The band posts a link and 400 people a second come. The database answers 180. Let everybody in and see who gets an answer. Then find how many you can let in, so that everybody who gets in also gets an answer. Whoever is told to come back stays away here. Real people try again, so tell them when",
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
            "Without a limit everybody waits for the same database, and nearly everybody leaves with nothing",
            "Let in a bit less than what the fullest part can do. More servers don't make the database quicker",
            "Let 170 in a second. Two servers are enough for that",
          ],
        },
        {
          kind: "quiz",
          title: "One bowl for whom",
          question:
            "Somebody's script asks for a thousand pages a second. You want a bowl for each visitor instead of one for all. What do you count by?",
          options: [
            "By IP address, because every visitor has one of their own",
            "By account, with a wider limit for each IP address on top",
            "By the name of the browser, because a script doesn't have one",
          ],
          answer: 1,
          why: "A whole school or a mobile network can share one IP address, so a tight limit there locks out people who did nothing. An account is one person, and the wide one stops a script that isn't logged in. Whatever a browser says about itself, a script can say too. And with ten servers the bowls have to be in a shared place, or everybody gets ten",
        },
        {
          kind: "quiz",
          title: "How to say no",
          question: "Somebody's bowl is empty. What do you send back?",
          options: [
            "Nothing at all, so that they give up and leave by themselves",
            "200 with an empty page, so that it doesn't look broken",
            "429 Too Many Requests, with how long to wait",
          ],
          answer: 2,
          why: "A quick no costs you almost nothing, and the other side knows what to do. The header `Retry-After` says how many seconds to wait. When it isn't them but the whole site that's full, 503 says that. Without an answer people keep waiting and press again, which is more work for you",
        },
      ],
    },
    {
      slug: "copies-of-the-data",
      title: "Copies of the data",
      summary: "A copy to read from can be a moment behind",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "I just changed that",
          body: "Most people only read. So Loket gets copies of the database to read from, called replicas. Every change goes to the main one, and the copies follow, usually within a second. Ana changes her name, the page loads again, and there's her old name. She looked in a copy that hadn't heard yet. Nothing is broken, but to her it looks like it didn't save.",
          figure: "behind",
        },
        {
          kind: "load",
          title: "Where's my ticket",
          prompt:
            "One database can't do it alone at 260 people a second. Add copies to read from, and watch the people who just bought something: do they see their ticket on the next page? They look half a second later, and a copy is about a second behind",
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
            "Get enough copies first, so nobody stands in line. Then look at who misses their own change",
            "There's one place that never is behind. Who has to read there, and who doesn't?",
            "Three copies, and let people read their own change from the main one",
          ],
        },
        {
          kind: "write",
          title: "Who reads where",
          prompt:
            'Somebody who changed something less than `BEHIND` seconds ago reads from the main database, and everybody else from a copy. `changed` is a `Map` with the last change of each visitor. Write the inside of `readFrom`, so it gives back `"main"` or `"copy"`. With more servers that time goes in a cookie or another shared place, just like a login',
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
              when: "it's exactly long enough ago",
              after:
                '}\n\nconsole.log(readFrom("Ana", 105))\nconsole.log(readFrom("Ana", 104))',
              expected: "copy\nmain",
            },
            {
              when: "the clock just started",
              after:
                '}\n\nconsole.log(readFrom("Siti", 2))\nchanged.set("Siti", 2)\nconsole.log(readFrom("Siti", 3))',
              expected: "copy\nmain",
            },
          ],
          hints: [
            "Siti never changed anything. So first look if there's something in changed at all",
            "How long ago was it? That's now minus what changed has for them",
            'When changed.has(who) and now - changed.get(who) is less than BEHIND, return "main". Otherwise return "copy"',
          ],
        },
        {
          kind: "sort",
          title: "Which one do you ask",
          question:
            "The copies can be a few seconds behind. Where does each of these read?",
          groups: ["A copy is fine", "The main one"],
          items: [
            {
              text: "The list of all shows of this week",
              group: 0,
              why: "A visitor can't tell that it's two seconds old",
            },
            {
              text: "If this ticket was used at the gate already",
              group: 1,
              why: "Two friends with one ticket walk in within a second of each other. And checking and using it has to be one step there",
            },
            {
              text: "Your own profile, right after you saved it",
              group: 1,
              why: "Seeing the old one, you'd think it didn't work and save again",
            },
            {
              text: "The number of visitors on the organizers' dashboard",
              group: 0,
              why: "They look at the trend. A few seconds don't change that",
            },
            {
              text: "What's left on a fair card, just before you take money off it",
              group: 1,
              why: "Deciding with an old amount lets somebody spend it twice. There too, checking and taking it off is one step",
            },
            {
              text: "A photo of yesterday that somebody opens from a link",
              group: 0,
              why: "It hasn't changed in a day, so every place has the same",
            },
          ],
          hint: "Is something decided with this answer, or would somebody think it went wrong?",
        },
        {
          kind: "essay",
          title: "It didn't save",
          question:
            'A visitor writes: "I changed my name three times, and it only worked the third time." In the database you see three changes, and all of them went well. There are two copies to read from. What happened, and what would you change?',
          points: [
            "All three changes were saved in the main database, but the page was read from a copy that was still behind, so they saw the old name",
            "Let people read their own change from the main database for a short time after they changed something, or show what they just typed",
            "Not everybody has to read from the main one, because then the copies are for nothing. For others it's fine to see the change a moment later",
          ],
          sample:
            "It worked every time. The change goes to the main database, and the page after it is read from a copy that's a second behind. So they saw the old name and tried again. The third time the copy happened to be up to date. I'd send people who just changed something to the main database for a few seconds. Everybody else keeps reading from the copies, or the main one gets too busy again. If they see the new name a second later, nobody minds.",
        },
      ],
    },
    {
      slug: "when-the-copy-is-gone",
      title: "When the copy is gone",
      summary: "Why a cache can bring the database down",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "The board gets wiped",
          body: "The board with the shows is wiped every 10 minutes, and written again. On a quiet evening one clerk walks to the big book for that. On a busy one, everybody asks while the board is empty, and all the clerks run for the same page. That's a cache stampede. The database was fine while the cache did the work, so nobody saw it coming.",
          figure: "wiped",
        },
        {
          kind: "load",
          title: "Every ten seconds",
          prompt:
            "Three pages, 280 people a second, and the database needs 2 seconds to work one out. The cache keeps them for 10 seconds. Look at what happens every time it's empty. When a copy is missing, you can also send one request to the database and let the others wait for that answer",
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
            "Look at the line. When does it grow, and what's that the same as?",
            "In the 2 seconds without a copy hundreds of people ask the same thing. How many of them does the database really have to answer?",
            "Let one ask for all. Then the cache can keep pages for 10 or 30 seconds",
          ],
        },
        {
          kind: "write",
          title: "One asks for all",
          prompt:
            "`database(page)` takes 2 seconds. When somebody asks for a `page` that's already on its way, let them wait for that same answer. Write the inside of `load`. `coming` is a `Map` of promises. When it's over, take the page out again with `coming.delete(page)`, also when the database failed, or that error stays forever. `promise.finally(go)` calls `go` in both cases",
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
              when: "they want different pages",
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
            "You can keep a promise in a Map before it's done, and many can await the same one",
            "Put database(page) in coming without await. If you await first, the second visitor finds an empty Map",
            "If coming doesn't have the page, put database(page).finally(() => coming.delete(page)) in it. Then return coming.get(page)",
          ],
        },
        {
          kind: "quiz",
          title: "All at the same second",
          question:
            "At 8 o'clock you fill the cache with 5,000 popular pages, and each is kept for exactly 10 minutes. Only one request for each page may go to the database. What happens at 8:10?",
          options: [
            "Nothing special, because only one request for each page gets through",
            "They all run out at once, so up to 5,000 questions",
            "The cache sees that it's busy, and keeps them a bit longer",
          ],
          answer: 1,
          why: "One per page is still 5,000 pages. Give each a slightly different time, like 10 minutes plus or minus a random bit, and they run out spread over a few minutes. Many sites also keep showing the old copy while one request gets the new one, so nobody has to wait",
        },
        {
          kind: "quiz",
          title: "After the restart",
          question:
            "The cache has 500,000 different pages, and answers 95 of 100 questions. The database does the other 5, and is 50% busy with that. Then the cache restarts, and it's empty. What does the database get?",
          options: [
            "Twenty times as much, which is ten times what it can do",
            "A bit more for a second, and then the cache is full again",
            "The same as before, because a cache only makes things quicker",
          ],
          answer: 0,
          why: "From 5 to 100 is twenty times as much, for a database that was at 50% already. It can't answer, and then the cache can't fill either. A cache you can't do without isn't an extra anymore. It's a part that can take everything down, so let people in slowly after a restart",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The ticket sale",
      summary: "50,000 people at ten o'clock for 8,000 tickets",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Ten o'clock sharp",
          body: "The most famous band in the country plays at the night fair. There are 8,000 tickets, and the sale starts tomorrow at 10:00. About 50,000 people will be there on the second. Last year the site went down for an hour, some people paid twice, and one seat was sold to three families. You get one day to change the design.",
        },
        {
          kind: "write",
          title: "Sell a seat",
          prompt:
            'Write the inside of `sell`. The same request can arrive twice, with the same `id`, and then the answer has to be the same as the first time. A seat goes to the first one who asks: give back `"yours"`, or `"taken"` for everybody after that. `sold` has the buyer of each seat, and `answers` is for what was said to each `id`',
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
              when: "a no arrives twice, and the seat came free in between",
              after:
                '}\n\nsell({ id: "a1", seat: 3, buyer: "Ana" })\nconsole.log(sell({ id: "b1", seat: 3, buyer: "Budi" }))\nsold.delete(3)\nconsole.log(sell({ id: "b1", seat: 3, buyer: "Budi" }), sold.size)',
              expected: "taken\ntaken 0",
            },
            {
              when: "the same person really asks a second time",
              after:
                '}\n\nconsole.log(sell({ id: "c1", seat: 5, buyer: "Siti" }))\nconsole.log(sell({ id: "c2", seat: 5, buyer: "Siti" }))',
              expected: "yours\ntaken",
            },
          ],
          hints: [
            "First: have you answered this request before?",
            "If not, look if the seat is sold. Whatever you answer, write it down under the id",
            "If answers.has(id), return that. If sold doesn't have the seat, put the buyer in and say yours, otherwise taken. Keep the answer in answers, and return it",
          ],
        },
        {
          kind: "load",
          title: "The dress rehearsal",
          prompt:
            "You rehearse with a small part of the crowd: 500 people a second. Fifteen in a hundred buy something, and every ticket is a slow job. At second 30 a server dies, and the balancer notices after 5 seconds. Make sure that whoever gets in is helped quickly, and don't send away more people than you have to. For the real sale there's also a waiting room in front",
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
            "Change one thing at a time, and look at what's full. There are three problems on top of each other: the crowd, the slow jobs and the database",
            "Only let in what the servers can do after one of them died. And the pages are the same for everybody, so even a cache of 2 seconds helps the database a lot",
            "Let 250 in, with four servers, a cache of 2 seconds and two workers",
          ],
        },
        {
          kind: "sort",
          title: "An hour later",
          question:
            "It's 11:00, and you see these things. Which ones are part of the plan?",
          groups: ["Part of the plan", "Wake somebody up"],
          items: [
            {
              text: "One in three visitors reads: it's busy, try again in 20 seconds",
              group: 0,
              why: "That's the limiter. Everybody behind it gets a quick answer",
            },
            {
              text: "The oldest email on the queue is 40 minutes old, and at 10:45 it was 25",
              group: 1,
              why: "The workers don't keep up. By tonight people stand at the gate without their ticket",
            },
            {
              text: "The number of free seats on the first page is 3 seconds behind",
              group: 0,
              why: "It's from a cache. What counts is checked when somebody really buys",
            },
            {
              text: "The same payment message came in twice, and the second one did nothing",
              group: 0,
              why: "Messages do come again sometimes, and the id did its job",
            },
            {
              text: "The names of Siti and Dodi are both on a ticket for seat 212",
              group: 1,
              why: "The check and the writing aren't one step somewhere. It'll happen again",
            },
          ],
          hint: "Did you choose this on purpose, or can't you explain it to a visitor?",
        },
        {
          kind: "essay",
          title: "Tell the band",
          question:
            "The band's manager asks: \"Why do some fans get a 'try again later' when we pay you for a site that works?\" Explain it so that somebody without a computer background gets it. And say what you do so nobody pays twice and no seat is sold twice.",
          points: [
            "Letting everybody in at once means nearly nobody gets an answer, so a part is asked to come back, and the rest can really buy",
            "Nobody pays twice, because every order has an id of its own and a repeat with the same id does nothing",
            "No seat is sold twice, because the database checks that the seat is free and writes down the name in one step",
          ],
          sample:
            "At ten o'clock far more people come than the site can help in one second. If we let them all in, everybody waits, everybody gives up and nobody buys, like last year. So we let in as many as we can really help, and tell the others right away to try again in a moment. All tickets still get sold. Every order gets its own number, before anybody presses Pay. If the same one arrives twice, we see that number and don't charge again. And the seat gets a name only if it's still empty at that very moment, in one step, so the second one always hears that it's gone.",
        },
      ],
    },
  ],
})
