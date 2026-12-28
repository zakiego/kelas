import { defineLevel } from "../types"

const file = (name: string, src: string, folded = true) => ({
  name,
  src,
  ...(folded && { folded: true as const }),
})

// A chat that says in the console when somebody joins or leaves.
const CHAT = file(
  "chat.js",
  `export function connect(room) {
  console.log("join " + room)
  return {
    leave: () => console.log("leave " + room),
  }
}`,
  false
)

// A slow server with orders. It fails when \`down\` is true.
const orders = (list: string, down = false) =>
  file(
    "api.js",
    `const orders = ${list}
let down = ${down}

globalThis.asked = 0

export const loadOrders = () =>
  new Promise((resolve, reject) => {
    globalThis.asked++
    setTimeout(() => {
      if (down) reject(new Error("Server is busy"))
      else resolve(orders)
      down = false
    }, 1000)
  })`
  )
const TWO = '[{ id: 1, name: "Tea" }, { id: 2, name: "Cake" }]'

// A search where short words take longer, like on a real server with more to look at.
const books = (...titles: string[]) =>
  file(
    "api.js",
    `const books = [
${titles.map((t) => `  "${t}",\n`).join("")}]

// The shorter the text, the more there is to look through
export const search = (text) =>
  new Promise((resolve, reject) => {
    console.log("ask for " + text)
    setTimeout(() => {
      if (text === "error") reject(new Error("Server is busy"))
      else resolve(books.filter((b) => b.toLowerCase().includes(text)))
    }, text === "error" ? 900 : Math.max(200, 1000 - text.length * 200))
  })`
  )
const BOOKS = books("Tea for two", "The team", "Ten birds")

const SEARCH_FIELD = `      <label>
        Search
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "load data and structure an app that never shows an old or impossible screen",
  needs: "React Basic, JavaScript Intermediate",
  lessons: [
    {
      slug: "work-it-out",
      title: "Work it out, don't store it",
      summary: "The total that forgot to change",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "The note on the door",
          body: "You count the chairs and write 12 on a note on the door. Somebody takes a chair away, and the note is wrong. State that you could work out from other state is a note like that. Work it out during the draw instead. Then it's right every time, and for a list a person can read it costs nothing you'd notice.",
          code: {
            lang: "jsx",
            src: "const [chairs, setChairs] = useState([])\n\n// A note: every change to chairs has to update it too\nconst [count, setCount] = useState(0)\n\n// Worked out: always right\nconst count = chairs.length",
          },
        },
        {
          kind: "write",
          title: "Still to do",
          prompt:
            "The page shows how many tasks are `left`, the ones that aren't done. Make `left`, so it can never be wrong",
          lang: "jsx",
          before:
            'import { useState } from "react"\n\nfunction Tasks() {\n  const [tasks, setTasks] = useState([\n    { id: 1, name: "Cook", done: false },\n    { id: 2, name: "Shop", done: true },\n    { id: 3, name: "Call", done: false },\n  ])\n  const toggle = (id) =>\n    setTasks(\n      tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))\n    )',
          after:
            '  return (\n    <>\n      <p>{left} left</p>\n      {tasks.map((t) => (\n        <label key={t.id}>\n          <input\n            type="checkbox"\n            checked={t.done}\n            onChange={() => toggle(t.id)}\n          />\n          {t.name}\n        </label>\n      ))}\n    </>\n  )\n}',
          solution: "  const left = tasks.filter((t) => !t.done).length",
          expected:
            "Open: 2 left\nPress Cook: 1 left\nPress Shop: 2 left\nPress Call: 1 left",
          app: "<Tasks />",
          sim: 'console.log("Open: " + app.text(app.query("p")[0]))\nfor (const name of ["Cook", "Shop", "Call"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + app.text(app.query("p")[0]))\n}',
          hints: [
            "tasks already knows the answer, so nothing else has to remember it",
            "Keep the tasks that aren't done, and see how many that are",
            "A const left, with tasks.filter for the ones where done is false, and then .length",
          ],
        },
        {
          kind: "quiz",
          title: "Half a name",
          question:
            "The first name is Ana and the last name is Putri. Somebody changes the last name to Dewi. What's in `full`?",
          code: {
            lang: "jsx",
            src: 'const [first, setFirst] = useState("Ana")\nconst [last, setLast] = useState("Putri")\nconst [full, setFull] = useState("Ana Putri")\n\nconst onFirst = (e) => {\n  setFirst(e.target.value)\n  setFull(e.target.value + " " + last)\n}\nconst onLast = (e) => setLast(e.target.value)',
          },
          options: ["Ana Dewi", "Ana Putri", "Only Dewi"],
          answer: 1,
          why: "Somebody forgot the note in onLast, and that's what always happens sooner or later. With const full = first + \" \" + last there's nothing to forget",
        },
        {
          kind: "write",
          title: "The open note",
          prompt:
            "The page used to keep a copy of the open note in state. After a rename it still showed the old name. Now it only keeps `openId`. Make `open`, the note with that `id`",
          lang: "jsx",
          before:
            'import { useState } from "react"\n\nfunction Notes() {\n  const [notes, setNotes] = useState([\n    { id: 1, name: "Shopping" },\n    { id: 2, name: "Trip" },\n  ])\n  const [openId, setOpenId] = useState(1)',
          after:
            '  const rename = () =>\n    setNotes(\n      notes.map((n) => (n.id === openId ? { ...n, name: n.name + "!" } : n))\n    )\n  return (\n    <>\n      <h2>{open.name}</h2>\n      <button onClick={() => setOpenId(2)}>Open the second</button>\n      <button onClick={rename}>Rename</button>\n    </>\n  )\n}',
          solution: "  const open = notes.find((n) => n.id === openId)",
          expected:
            "Open: Shopping\nPress Rename: Shopping!\nPress Open the second: Trip\nPress Rename: Trip!",
          app: "<Notes />",
          sim: 'const top = () => app.text(app.get("heading"))\nconsole.log("Open: " + top())\nfor (const name of ["Rename", "Open the second", "Rename"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + top())\n}',
          hints: [
            "The list has the newest version of every note. You only need the right one",
            "find gives back the first item you say yes to",
            "A const open, with notes.find for the one whose id is openId",
          ],
        },
        {
          kind: "sort",
          title: "Remember or work out",
          question:
            "A page has a list of products and a search field. What goes in state?",
          groups: ["State", "Work it out"],
          items: [
            {
              text: "What somebody typed in the search field",
              group: 0,
              why: "Nothing else on the page can tell you what they typed",
            },
            {
              text: "The products that match the search",
              group: 1,
              why: "All products and the typed text give you this",
            },
            {
              text: "The line that says 14 results",
              group: 1,
              why: "It's the length of a list you already have",
            },
            {
              text: "The id of the product they opened",
              group: 0,
              why: "Only the person knows which one they picked, so it has to be kept",
            },
            {
              text: "Whether the Next button is off, because it's the last page",
              group: 1,
              why: "The page number and the number of pages already say so",
            },
            {
              text: "The page number they're on",
              group: 0,
              why: "It changes by pressing, and nothing else follows from it backwards",
            },
          ],
          hint: "If you lost it, could you get it back from the rest?",
        },
      ],
    },
    {
      slug: "refs",
      title: "Reach the real tag",
      summary: "Put the cursor where people expect it",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "A pocket React doesn't look in",
          body: "Sometimes you need the real tag, to put the cursor in a field for example. `useRef(null)` gives you a pocket with one thing in it, `current`. Give it to a tag as `ref`, and after the draw the tag is in there. Other things fit too. React doesn't look in it, so a change never asks for a new draw.",
          code: {
            lang: "jsx",
            src: 'import { useRef } from "react"\n\nfunction Phone() {\n  const field = useRef(null)\n  return (\n    <>\n      <input ref={field} aria-label="Phone" />\n      <button onClick={() => field.current.focus()}>\n        Edit\n      </button>\n    </>\n  )\n}',
          },
        },
        {
          kind: "write",
          title: "Back to the field",
          prompt:
            "After Clear, people want to type again right away, and without a mouse that takes three presses on Tab. Write the rest of `clear`, so the cursor is back in the field",
          lang: "jsx",
          before:
            'import { useRef, useState } from "react"\n\nfunction Search() {\n  const [text, setText] = useState("")\n  const field = useRef(null)\n  const clear = () => {\n    setText("")',
          after:
            "  }\n  return (\n    <>\n      <label>\n        Search\n        <input\n          ref={field}\n          value={text}\n          onChange={(e) => setText(e.target.value)}\n        />\n      </label>\n      <button onClick={clear}>Clear</button>\n    </>\n  )\n}",
          solution: "    field.current.focus()",
          expected:
            "Press Clear: the cursor is in Search\nType te: Search [te]",
          app: "<Search />",
          sim: 'await app.type("Search", "abc")\nawait app.press("Clear")\nconsole.log("Press Clear: the cursor is in " + app.focused())\nfor (const letter of "te") await app.key(letter)\nconsole.log("Type te: " + app.lines()[0])',
          hints: [
            "The real field is in the pocket already, the input got it as its ref",
            "What's in a ref is in its current. And a field knows how to take the cursor",
            "Call focus() on field.current",
          ],
        },
        {
          kind: "quiz",
          title: "The counter in the pocket",
          question:
            "Somebody presses this button three times. What does it say?",
          code: {
            lang: "jsx",
            src: "function Counter() {\n  const count = useRef(0)\n  return (\n    <button onClick={() => { count.current = count.current + 1 }}>\n      {count.current}\n    </button>\n  )\n}",
          },
          options: ["3", "An error, because a ref only holds tags", "0"],
          answer: 2,
          why: "The pocket holds 3 by now, but nobody asked for a new draw. What shows on the screen belongs in state",
        },
        {
          kind: "write",
          title: "Save when they stop",
          prompt:
            "Every letter saves the text, and the server can't keep up. Save it one second, 1000, after the last letter instead. `setTimeout` gives back a number, and `clearTimeout` stops the timer with that number. Keep it in `timer` and write the rest of `onType`",
          lang: "jsx",
          before:
            'import { useRef, useState } from "react"\n\nconst save = (text) => console.log("save " + text)\n\nfunction Diary() {\n  const [text, setText] = useState("")\n  const timer = useRef(null)\n  const onType = (e) => {\n    const next = e.target.value\n    setText(next)',
          after:
            "  }\n  return (\n    <label>\n      Today\n      <input value={text} onChange={onType} />\n    </label>\n  )\n}",
          solution:
            "    clearTimeout(timer.current)\n    timer.current = setTimeout(() => save(next), 1000)",
          expected:
            "Type sun\nWait one second\nsave sun\nType ny\nWait one second\nsave sunny",
          app: "<Diary />",
          sim: 'for (const part of ["sun", "ny"]) {\n  console.log("Type " + part)\n  await app.type("Today", part)\n  await app.wait(500)\n  console.log("Wait one second")\n  await app.wait(600)\n}',
          hints: [
            "Every letter starts a new wait. What has to happen to the old one?",
            "The number of the timer has to survive the next draw, but nobody has to see it. That's what the pocket is for",
            "First clearTimeout with timer.current. Then put what setTimeout gives back in timer.current. The timer calls save with next",
          ],
        },
        {
          kind: "sort",
          title: "State or pocket",
          question: "Where does each of these go?",
          groups: ["State", "Ref"],
          items: [
            {
              text: "Whether the menu is open",
              group: 0,
              why: "People see the difference, so a change has to draw",
            },
            {
              text: "The number of a running timer, to stop it later",
              group: 1,
              why: "Nobody ever sees it, and it has to survive the next draw",
            },
            {
              text: "The video on the page, so a button can call its `play()`",
              group: 1,
              why: "You need the real thing on the page, not something to show",
            },
            {
              text: "How many seconds of the song are left, next to the bar",
              group: 0,
              why: "It's on the screen, and it has to move",
            },
            {
              text: "Which photo is shown, out of ten",
              group: 0,
              why: "Another photo is another picture on the screen",
            },
          ],
          hint: "If it changes, should the screen change?",
        },
      ],
    },
    {
      slug: "effects",
      title: "Stay in step with the outside",
      summary: "The chat that never hung up",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Plug it in, pull it out",
          body: "Some things live outside React: a chat, a timer, the title of the tab. An effect keeps one of them in step with your component. After the draw it plugs it in. The function it gives back pulls the plug. The list at the end says what it depends on. When that changes, React pulls the old plug first, then puts in the new one.",
          figure: "cord",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  const chat = connect(room) // plug in\n  return () => chat.leave() // pull out\n}, [room]) // again when room changes",
          },
        },
        {
          kind: "write",
          title: "The title of the tab",
          prompt:
            "Write an effect that keeps the title of the browser tab in step: with 3 unread messages, `document.title` is `3 unread`",
          lang: "jsx",
          before:
            'import { useEffect, useState } from "react"\n\nfunction Inbox() {\n  const [unread, setUnread] = useState(3)',
          after:
            "  return (\n    <button onClick={() => setUnread(unread - 1)}>\n      Read one\n    </button>\n  )\n}",
          solution:
            "  useEffect(() => {\n    document.title = `${unread} unread`\n  }, [unread])",
          expected: "The tab says 3 unread\nPress: the tab says 2 unread",
          app: "<Inbox />",
          sim: 'console.log("The tab says " + (document.title || "nothing"))\nawait app.press("Read one")\nconsole.log("Press: the tab says " + (document.title || "nothing"))',
          hints: [
            "The tab isn't part of what you draw, so it has to be told",
            "There's nothing to pull out here, so only two parts: what to do, and what it depends on",
            "useEffect with a function that sets document.title to unread and the word unread, and then a list with unread in it",
          ],
        },
        {
          kind: "write",
          title: "Switch rooms",
          prompt:
            "Write an effect that joins the `room` with `connect` from `chat.js`. When somebody switches to another room or closes the chat, it leaves the old one",
          lang: "jsx",
          loose: true,
          files: [CHAT],
          before:
            'import { useEffect, useState } from "react"\nimport { connect } from "./chat.js"\n\nfunction Chat({ room }) {',
          after:
            '  return <p>You\'re in {room}</p>\n}\n\nfunction App() {\n  const [room, setRoom] = useState("family")\n  return (\n    <>\n      <button onClick={() => setRoom("family")}>family</button>\n      <button onClick={() => setRoom("work")}>work</button>\n      <button onClick={() => setRoom(null)}>Close</button>\n      {room && <Chat room={room} />}\n    </>\n  )\n}',
          solution:
            "  useEffect(() => {\n    const chat = connect(room)\n    return () => chat.leave()\n  }, [room])",
          expected:
            "join family\nPress work\nleave family\njoin work\nPress Close\nleave work",
          app: "<App />",
          sim: 'for (const name of ["work", "Close"]) {\n  console.log("Press " + name)\n  await app.press(name)\n}',
          hints: [
            "Three things: plug in, how to pull out, and what it depends on",
            "What connect gives back knows how to leave. The effect has to give back a function that does that later, not do it right away",
            "In useEffect: keep connect(room) in a const, and return a function that calls its leave. The list has room in it",
          ],
        },
        {
          kind: "quiz",
          title: "Join, leave, join",
          question:
            "On your own computer, opening the chat prints join, leave, join. On the real site it's one join. New projects wrap the app in `<StrictMode>`, which looks for mistakes while you're building. What's going on?",
          options: [
            "The list at the end is wrong, so the effect runs twice",
            "React tries out your cleanup: it plugs in, pulls out and plugs in again",
            "The component is on the page two times",
          ],
          answer: 1,
          why: "Strict Mode does this only while you're building. If leave does its job, nobody notices. If the second join is a problem, the cleanup is what's missing. Don't turn Strict Mode off to hide it",
        },
        {
          kind: "write",
          title: "Escape closes it",
          prompt:
            "While `Hint` is on the page, pressing Escape anywhere calls `onClose`. Listen on `window` with `addEventListener`, and stop with `removeEventListener` and the same function. The pressed key is in `e.key`",
          lang: "jsx",
          before:
            'import { useEffect, useState } from "react"\n\nfunction Hint({ onClose }) {',
          after:
            '  return <p>Press Escape to close</p>\n}\n\nfunction App() {\n  const [open, setOpen] = useState(true)\n  const close = () => {\n    console.log("closing")\n    setOpen(false)\n  }\n  return open ? <Hint onClose={close} /> : <p>Closed</p>\n}',
          solution:
            '  useEffect(() => {\n    const onKey = (e) => {\n      if (e.key === "Escape") onClose()\n    }\n    window.addEventListener("keydown", onKey)\n    return () => window.removeEventListener("keydown", onKey)\n  }, [onClose])',
          expected:
            "Press a: Press Escape to close\nclosing\nPress Escape: Closed\nPress Escape again: Closed",
          app: "<App />",
          sim: 'for (const [name, key] of [["a", "a"], ["Escape", "Escape"], ["Escape again", "Escape"]]) {\n  await app.key(key)\n  console.log("Press " + name + ": " + app.line())\n}',
          hints: [
            "The window isn't something React draws, so listening to it is plugging something in",
            "Both calls need the very same function, so give it a name first. In it, look at e.key",
            'In useEffect: a const with a function that calls onClose when e.key is "Escape". Add it to window for "keydown", return a function that removes it, and put onClose in the list',
          ],
        },
      ],
    },
    {
      slug: "dependencies",
      title: "What an effect reads",
      summary: "The clock that stopped",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "It's not a schedule",
          body: "The list isn't when you'd like the effect to run. It's every prop, state and value from the draw that it reads. Leave one out, and it keeps an old value. Without a list, it runs after every draw. React compares like with the envelope: a new object counts as another one. A setter and a ref stay the same, so they can stay out.",
          code: {
            lang: "jsx",
            src: "useEffect(() => { … }) // after every draw\nuseEffect(() => { … }, []) // reads nothing that changes\nuseEffect(() => { … }, [room]) // reads room",
          },
        },
        {
          kind: "quiz",
          title: "The clock that stopped",
          question: "What does this clock show after five seconds?",
          code: {
            lang: "jsx",
            src: "const [seconds, setSeconds] = useState(0)\n\nuseEffect(() => {\n  const id = setInterval(() => {\n    setSeconds(seconds + 1)\n  }, 1000)\n  return () => clearInterval(id)\n}, [])",
          },
          options: ["1", "5", "0"],
          answer: 0,
          why: "The effect ran once, in the picture where seconds is 0. So every second it asks for 0 + 1. The empty list says it reads nothing, and that's not true",
        },
        {
          kind: "write",
          title: "Let it run",
          prompt:
            "Write the line in the timer, so the clock keeps going. The effect should start one timer and never a second one, so the list stays empty",
          lang: "jsx",
          loose: true,
          before:
            'import { useEffect, useState } from "react"\n\nfunction Clock() {\n  const [seconds, setSeconds] = useState(0)\n\n  useEffect(() => {\n    console.log("start a timer")\n    const id = setInterval(() => {',
          after:
            "    }, 1000)\n    return () => clearInterval(id)\n  }, [])\n\n  return <p>{seconds} seconds</p>\n}",
          solution: "      setSeconds((s) => s + 1)",
          expected:
            "start a timer\nAfter 1 second: 1 seconds\nAfter 5 seconds: 5 seconds",
          app: "<Clock />",
          sim: 'await app.wait(1010)\nconsole.log("After 1 second: " + app.line())\nawait app.wait(4000)\nconsole.log("After 5 seconds: " + app.line())',
          hints: [
            "The effect may not read seconds, because then it belongs in the list",
            "In State is a snapshot, Add 3 had the same trouble. Who can hand you the newest number?",
            "Call setSeconds with a function that takes the newest number and gives back one more",
          ],
        },
        {
          kind: "quiz",
          title: "A new one every time",
          question:
            "The page has a chat and a text field. What happens when somebody types hello in the field?",
          code: {
            lang: "jsx",
            src: 'const [text, setText] = useState("")\nconst options = { room: room }\n\nuseEffect(() => {\n  const chat = connect(options)\n  return () => chat.leave()\n}, [options])',
          },
          options: [
            "Nothing with the chat, because room stays the same",
            "The chat joins once more, after the last letter",
            "It leaves and joins again on every letter",
          ],
          answer: 2,
          why: "Every letter draws, and every draw makes a new options. It looks the same, but it's another object. Make it inside the effect, and put room in the list. React Compiler may keep options the same for you, but don't count on it for when an effect runs",
        },
        {
          kind: "write",
          title: "Type in peace",
          prompt:
            "Now fix it. Write the effect: it joins with an object that has the `room` in it, and typing leaves the chat alone",
          lang: "jsx",
          loose: true,
          files: [
            file(
              "chat.js",
              'export function connect(options) {\n  console.log("join " + options.room)\n  return {\n    leave: () => console.log("leave " + options.room),\n  }\n}',
              false
            ),
          ],
          before:
            'import { useEffect, useState } from "react"\nimport { connect } from "./chat.js"\n\nfunction Chat({ room }) {\n  const [text, setText] = useState("")',
          after:
            '  return (\n    <label>\n      Message to {room}\n      <input value={text} onChange={(e) => setText(e.target.value)} />\n    </label>\n  )\n}\n\nfunction App() {\n  const [room, setRoom] = useState("family")\n  return (\n    <>\n      <Chat room={room} />\n      <button onClick={() => setRoom("work")}>work</button>\n    </>\n  )\n}',
          solution:
            "  useEffect(() => {\n    const chat = connect({ room: room })\n    return () => chat.leave()\n  }, [room])",
          expected:
            "join family\nType hello\nPress work\nleave family\njoin work",
          app: "<App />",
          sim: 'console.log("Type hello")\nawait app.type("Message to family", "hello")\nconsole.log("Press work")\nawait app.press("work")',
          hints: [
            "Something in the list was new in every draw. What does the effect really read?",
            "Make the object where nobody else sees it. Then it doesn't have to be in the list",
            "In useEffect: connect with an object made right there, and a function that leaves. The list only has room",
          ],
        },
        {
          kind: "write",
          title: "Without joining again",
          prompt:
            "The chat plays a sound for every message, unless it's `muted`. With `muted` in the list, muting would leave and join again. `useEffectEvent` makes a function that an effect can call and that always sees the newest values, so it doesn't go in the list. It's only for effects to call, never to hand to a component, and not a way to leave out something the effect should react to. Make `onMessage` with it: it gets the `text`, and calls `play` with it when the chat isn't muted",
          lang: "jsx",
          loose: true,
          files: [
            file(
              "chat.js",
              'let hear\n\nexport function connect(room, onMessage) {\n  console.log("join " + room)\n  hear = onMessage\n  return {\n    leave: () => console.log("leave " + room),\n  }\n}\n\nexport const say = (text) => hear(text)\nexport const play = (text) => console.log("ding: " + text)'
            ),
          ],
          before:
            'import { useEffect, useEffectEvent, useState } from "react"\nimport { connect, play, say } from "./chat.js"\n\nfunction Chat({ room }) {\n  const [muted, setMuted] = useState(false)',
          after:
            '  useEffect(() => {\n    const chat = connect(room, (text) => onMessage(text))\n    return () => chat.leave()\n  }, [room])\n  return (\n    <button onClick={() => setMuted(!muted)}>\n      {muted ? "Sound on" : "Mute"}\n    </button>\n  )\n}',
          solution:
            "  const onMessage = useEffectEvent((text) => {\n    if (!muted) play(text)\n  })",
          expected:
            "join family\nding: hi\nPress Mute\nPress Sound on\nding: bye",
          app: '<Chat room="family" />',
          sim: 'say("hi")\nconsole.log("Press Mute")\nawait app.press("Mute")\nsay("are you there")\nconsole.log("Press Sound on")\nawait app.press("Sound on")\nsay("bye")',
          hints: [
            "It's a function with a check in it, wrapped in useEffectEvent",
            "It gets the text from the chat, and it may read muted, because it always sees the newest one",
            "const onMessage is useEffectEvent with a function in it. That function takes text, and calls play(text) when muted is false",
          ],
        },
      ],
    },
    {
      slug: "not-an-effect",
      title: "You may not need one",
      summary: "The message that came back after a reload",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Why does it have to run",
          body: "Before you write an effect, ask why the code has to run. Because somebody pressed something? Then it belongs in that press. Because it follows from what you have? Work it out during the draw. Only when something outside React has to follow along while the component is on the screen, it's an effect. Most effects people write are one of the first two.",
        },
        {
          kind: "sort",
          title: "Three places",
          question: "Where does each of these go?",
          groups: ["On the press", "In the draw", "Effect"],
          items: [
            {
              text: "Send the order to the server after somebody pays",
              group: 0,
              why: "Paying is the reason. Opening the page again must not send it again",
            },
            {
              text: "The total price of what's in the cart",
              group: 1,
              why: "The cart already has everything you need to know it",
            },
            {
              text: "Keep a map from another library at the city that's chosen",
              group: 2,
              why: "The map isn't React's, and it has to follow along while it's shown",
            },
            {
              text: "Say thank you after somebody sends a form",
              group: 0,
              why: "It's about what a person just did, not about what's on the screen",
            },
            {
              text: "Only show the tasks that aren't done",
              group: 1,
              why: "The list and the filter give you the answer right away",
            },
            {
              text: "Stay connected to a chat as long as the room is open",
              group: 2,
              why: "The connection lives outside, and has to end when the room closes",
            },
          ],
          hint: "What makes it run: a person, the data you have, or being on the screen?",
        },
        {
          kind: "write",
          title: "One draw is enough",
          prompt:
            "The old version kept `shown` in state and filled it in an effect. So after every letter the page was drawn twice, and the first time with the old list. Make `shown` without state and without an effect: the names with `text` in them",
          lang: "jsx",
          before:
            'import { useState } from "react"\n\nconst names = ["ana", "budi", "citra", "dian"]\n\nfunction People() {\n  const [text, setText] = useState("")',
          after: `  return (
    <>
${SEARCH_FIELD}
      <p>{shown.join(", ")}</p>
    </>
  )
}`,
          solution:
            "  const shown = names.filter((name) => name.includes(text))",
          expected:
            "Type a: ana, citra, dian, drawn once\nType n: ana, dian, drawn once",
          app: "<People />",
          sim: 'for (const letter of "an") {\n  app.draws()\n  await app.type("Search", letter)\n  const times = app.draws()\n  console.log("Type " + letter + ": " + app.text(app.query("p")[0]) + ", drawn " + (times === 1 ? "once" : times + " times"))\n}',
          hints: [
            "names and text are both there during the draw",
            "It's one line with filter",
            "A const shown, with names.filter for the names that include text",
          ],
        },
        {
          kind: "write",
          title: "Only after a press",
          prompt:
            "An effect used to say Added whenever `cart` wasn't empty. So it also said it when somebody opened the page with a full cart. Write the inside of `add` without an effect: the product goes in the cart, and `say` tells which one it was",
          lang: "jsx",
          before:
            'import { useState } from "react"\n\nconst say = (text) => console.log(text)\n\nfunction Shop({ saved }) {\n  const [cart, setCart] = useState(saved)\n  const add = (name) => {',
          after:
            '  }\n  return (\n    <>\n      <p>In the cart: {cart.join(", ")}</p>\n      <button onClick={() => add("Tea")}>Add tea</button>\n      <button onClick={() => add("Rice")}>Add rice</button>\n    </>\n  )\n}',
          solution: "    setCart([...cart, name])\n    say(`Added ${name}`)",
          expected:
            "Open with a cake in the cart\nPress Add tea\nAdded Tea\nIn the cart: Cake, Tea",
          app: '<Shop saved={["Cake"]} />',
          sim: 'console.log("Open with a cake in the cart")\nconsole.log("Press Add tea")\nawait app.press("Add tea")\nconsole.log(app.text(app.query("p")[0]))',
          cases: [
            {
              when: "the cart was empty",
              app: "<Shop saved={[]} />",
              expected:
                "Open with a cake in the cart\nPress Add tea\nAdded Tea\nIn the cart: Tea",
            },
          ],
          hints: [
            "Here you know exactly what happened, and which product it was",
            "Two lines: one for the cart, one for the message",
            "setCart with a new list that has name at the end, then say with Added and the name",
          ],
        },
        {
          kind: "quiz",
          title: "Dominoes",
          question:
            "The form says Indonesia, Solo and a street, and it's ready to send. Somebody picks another country, once. How many times does React draw the form?",
          code: {
            lang: "jsx",
            src: 'useEffect(() => {\n  setCity("")\n}, [country])\n\nuseEffect(() => {\n  setStreet("")\n}, [city])\n\nuseEffect(() => {\n  setReady(false)\n}, [street])',
          },
          options: ["Once", "Twice", "Four times"],
          answer: 2,
          why: "Each effect waits for a draw and then asks for the next one. In between, the page shows a new country with an old city. One function for the choice sets all four at once, in one draw. (Strict Mode calls your component twice for each of them, while you're building)",
        },
        {
          kind: "essay",
          title: "Two orders",
          question:
            "A teammate's Pay button sets `paid` to true, and an effect sends the order when `paid` is true. Some customers paid once and got two orders: they changed something in the cart while the thank you page was still loading. She wants to add a second state, `sent`, to stop that. What do you tell her?",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  if (paid) sendOrder(cart)\n}, [paid, cart])",
          },
          points: [
            "The order is sent because somebody pressed Pay, so sendOrder belongs in the function for that press and not in an effect",
            "The effect runs again when anything in its list changes, so a changed cart sends the order again without a new press. More state only works around that",
          ],
          sample:
            "The effect doesn't run because somebody paid. It runs because something in its list changed, and cart is in that list. So a change in the cart after paying sends the order once more. A state called sent patches that one case and gives you one more thing to keep right. Send the order in the function of the Pay button. Then one press is one order, and you don't need the effect at all.",
        },
      ],
    },
    {
      slug: "loading",
      title: "Waiting is a screen too",
      summary: "The shop that said it had nothing",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "What the waiter says",
          body: "You order in a restaurant. The waiter can say: it's on its way, the kitchen is closed, there's nothing left, or here you go. Four different answers. A page that loads data has the same four, and people see each of them. So keep one state that says which. Three separate ones can say on its way and closed at the same time.",
          code: {
            lang: "jsx",
            src: '{ is: "loading" }\n{ is: "failed", error }\n{ is: "done", orders: [] } // nothing left\n{ is: "done", orders: [tea, cake] }',
          },
        },
        {
          kind: "write",
          title: "Ask and remember",
          prompt:
            "Write the effect. It calls `loadOrders` once, when the page opens, and never again. Later that promise gives you the `orders`, or it fails with an `error`. Put either one in `state`, in the shapes from the reading step",
          lang: "jsx",
          loose: true,
          files: [orders(TWO)],
          before:
            'import { useEffect, useState } from "react"\nimport { loadOrders } from "./api.js"\n\nfunction Orders() {\n  const [state, setState] = useState({ is: "loading" })',
          after:
            '  if (state.is === "loading") return <p>Loading</p>\n  if (state.is === "failed") return <p>{state.error.message}</p>\n  return <p>{state.orders.map((o) => o.name).join(", ")}</p>\n}',
          solution:
            '  useEffect(() => {\n    loadOrders().then(\n      (orders) => setState({ is: "done", orders: orders }),\n      (error) => setState({ is: "failed", error: error })\n    )\n  }, [])',
          expected:
            "First: Loading\nAfter a second: Tea, Cake\nAsked the server 1 time",
          app: "<Orders />",
          sim: 'console.log("First: " + app.line())\nawait app.wait(1100)\nconsole.log("After a second: " + app.line())\nawait app.wait(3000)\nconst n = globalThis.asked\nconsole.log("Asked the server " + n + (n === 1 ? " time" : " times"))\nif (app.warnings().length) console.log("React has something to say about this effect")',
          cases: [
            {
              when: "the server is busy",
              files: [orders(TWO, true)],
              expected:
                "First: Loading\nAfter a second: Server is busy\nAsked the server 1 time",
            },
          ],
          hints: [
            "Loading a page isn't a press. The data has to come because the component is on the screen",
            "then takes two functions: one for the answer, and one for when it fails. An async function with try and catch inside the effect works too",
            'In useEffect with an empty list: loadOrders().then with a function that sets { is: "done", orders }, and one that sets { is: "failed", error }',
          ],
        },
        {
          kind: "write",
          title: "All four",
          prompt:
            "`Orders` gets the `state`. Write the screens above the list, each one a `p`: Loading while it's loading, Couldn't load your orders when it failed, and No orders yet when there are none. `Page` has a `section` with `aria-live` around it, so a screen reader reads out what changes in there",
          lang: "jsx",
          before: "function Orders({ state }) {",
          after:
            '  return (\n    <ul>\n      {state.orders.map((o) => (\n        <li key={o.id}>{o.name}</li>\n      ))}\n    </ul>\n  )\n}\n\nfunction Page({ state }) {\n  return (\n    <section aria-live="polite">\n      <Orders state={state} />\n    </section>\n  )\n}',
          solution:
            '  if (state.is === "loading") return <p>Loading</p>\n  if (state.is === "failed") return <p>Couldn\'t load your orders</p>\n  if (state.orders.length === 0) return <p>No orders yet</p>',
          expected:
            "loading: Loading\nfailed: Couldn't load your orders\nempty: No orders yet\nwith tea: - Tea",
          app: '<Page state={{ is: "loading" }} />',
          sim: 'const say = (name) => console.log(name + ": " + (app.line() || "nothing"))\nsay("loading")\nawait app.draw(<Page state={{ is: "failed", error: new Error("no") }} />)\nsay("failed")\nawait app.draw(<Page state={{ is: "done", orders: [] }} />)\nsay("empty")\nawait app.draw(<Page state={{ is: "done", orders: [{ id: 1, name: "Tea" }] }} />)\nsay("with tea")',
          hints: [
            "Each screen is an if with a return of its own, like Not here yet in Basic",
            "Which of the four has orders to count? Only ask for their length when it does",
            "Three ifs: state.is loading, state.is failed, and then state.orders.length is 0. Each returns its own p",
          ],
        },
        {
          kind: "quiz",
          title: "Three switches",
          question:
            "The first try failed. Somebody presses Try again, and now it works. What does this page show?",
          code: {
            lang: "jsx",
            src: "const load = async () => {\n  setLoading(true)\n  try {\n    setOrders(await loadOrders())\n  } catch (e) {\n    setError(e)\n  }\n  setLoading(false)\n}\n\n// …\n{error && <p>Couldn't load</p>}\n{orders && <List orders={orders} />}",
          },
          options: [
            "Only the list",
            "The list, and still Couldn't load",
            "Only Couldn't load",
          ],
          answer: 1,
          why: "Nobody turned error off again. With one state that can only be one thing, done takes the place of failed by itself",
        },
        {
          kind: "write",
          title: "Try again",
          prompt:
            "The effect runs again when `round` changes. Write `retry` with that, and people see right away that something is happening: Loading comes back",
          lang: "jsx",
          loose: true,
          files: [orders(TWO, true)],
          before:
            'import { useEffect, useState } from "react"\nimport { loadOrders } from "./api.js"\n\nfunction Orders() {\n  const [state, setState] = useState({ is: "loading" })\n  const [round, setRound] = useState(1)\n\n  useEffect(() => {\n    loadOrders().then(\n      (orders) => setState({ is: "done", orders: orders }),\n      (error) => setState({ is: "failed", error: error })\n    )\n  }, [round])\n',
          after:
            '\n  if (state.is === "loading") return <p>Loading</p>\n  if (state.is === "failed")\n    return (\n      <>\n        <p>Couldn\'t load your orders</p>\n        <button onClick={retry}>Try again</button>\n      </>\n    )\n  return <p>{state.orders.map((o) => o.name).join(", ")}</p>\n}',
          solution:
            '  const retry = () => {\n    setState({ is: "loading" })\n    setRound(round + 1)\n  }',
          expected:
            "After a second: Couldn't load your orders · [Try again]\nPress Try again: Loading\nAfter a second: Tea, Cake",
          app: "<Orders />",
          sim: 'await app.wait(1100)\nconsole.log("After a second: " + app.line())\nawait app.press("Try again")\nconsole.log("Press Try again: " + app.line())\nawait app.wait(1100)\nconsole.log("After a second: " + app.line())',
          hints: [
            "Two things change on this press: what people see, and the number the effect looks at",
            "React does both in one draw. The order doesn't matter",
            'A function retry that calls setState with { is: "loading" } and setRound with one more',
          ],
        },
      ],
    },
    {
      slug: "late-answer",
      title: "The answer that came too late",
      summary: "Two questions, and one screen",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Two on their way",
          body: "You type te, then tea. Two questions are on their way, and the answer for te can come last. Then it wins, and the list is wrong. So every effect gets a flag. The cleanup raises it, and a late answer sees that. In a real app a framework or a library like TanStack Query does this. Here you see what they solve.",
          figure: "late",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  let old = false\n  loadUser(id).then((user) => {\n    if (!old) setUser(user)\n  })\n  return () => {\n    old = true\n  }\n}, [id])",
          },
        },
        {
          kind: "quiz",
          title: "Who wins",
          question:
            "Somebody types te, and 0.1 seconds later tea. The answer for te takes 0.8 seconds, the one for tea 0.3. This effect has no flag. What's on the screen after two seconds?",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  search(text).then(setResults)\n}, [text])",
          },
          options: [
            "The results for tea, because that's in the field",
            "Both lists, one after the other",
            "The results for te",
          ],
          answer: 2,
          why: "tea came back first and was on the screen for a moment. Then te arrived and took its place. On your own fast connection you'd never see it",
        },
        {
          kind: "write",
          title: "Only the last one",
          prompt:
            "Write the effect: it asks `search` for the `text` and puts the answer in `results`, but an answer for an older text never shows",
          lang: "jsx",
          loose: true,
          files: [BOOKS],
          before:
            'import { useEffect, useState } from "react"\nimport { search } from "./api.js"\n\nfunction Books() {\n  const [text, setText] = useState("t")\n  const [results, setResults] = useState([])',
          after: `  return (
    <>
${SEARCH_FIELD}
      <p>{results.join(", ")}</p>
    </>
  )
}`,
          solution:
            "  useEffect(() => {\n    let old = false\n    search(text).then((books) => {\n      if (!old) setResults(books)\n    })\n    return () => {\n      old = true\n    }\n  }, [text])",
          expected:
            "ask for t\nask for te\nask for tea\nSoon after: Tea for two, The team\nAfter two seconds: Tea for two, The team",
          app: "<Books />",
          sim: 'await app.type("Search", "ea")\nawait app.wait(410)\nconsole.log("Soon after: " + app.text(app.query("p")[0]))\nawait app.wait(1600)\nconsole.log("After two seconds: " + app.text(app.query("p")[0]))',
          hints: [
            "The effect of an older text gets cleaned up when the text changes. That's the moment to tell it",
            "It's the same shape as in the reading step. A variable inside the effect belongs to that one run",
            "In useEffect: let old = false. search(text).then checks old before setResults. Return a function that sets old to true. The list has text",
          ],
        },
        {
          kind: "quiz",
          title: "Async in front",
          question:
            "Somebody makes the effect itself async. React complains. Why?",
          code: {
            lang: "jsx",
            src: "useEffect(async () => {\n  const user = await loadUser(id)\n  setUser(user)\n}, [id])",
          },
          options: [
            "An async function gives back a promise, and React expects a cleanup there",
            "await doesn't work inside a component",
            "Effects can't change state later",
          ],
          answer: 0,
          why: "What an effect gives back is how to pull the plug, and you can't call a promise. Make an async function inside the effect and call it there",
        },
        {
          kind: "write",
          title: "Wait for a pause",
          prompt:
            "Now every letter is a question for the server. Write the effect so it only asks when nobody typed for 300 milliseconds. An old answer still never shows, also when it was on its way already. `setTimeout` starts a wait and gives back its number, `clearTimeout` stops it",
          lang: "jsx",
          loose: true,
          files: [BOOKS],
          before:
            'import { useEffect, useState } from "react"\nimport { search } from "./api.js"\n\nfunction Books() {\n  const [text, setText] = useState("t")\n  const [results, setResults] = useState([])',
          after: `  return (
    <>
${SEARCH_FIELD}
      <p>{results.join(", ")}</p>
    </>
  )
}`,
          solution:
            "  useEffect(() => {\n    let old = false\n    const id = setTimeout(() => {\n      search(text).then((books) => {\n        if (!old) setResults(books)\n      })\n    }, 300)\n    return () => {\n      old = true\n      clearTimeout(id)\n    }\n  }, [text])",
          expected:
            "ask for t\nType ea\nask for tea\nAfter two seconds: Tea for two, The team\nPause at te, then type am\nask for te\nask for team\nAfter two seconds: The team",
          app: "<Books />",
          sim: 'await app.wait(400)\nconsole.log("Type ea")\nfor (const letter of "ea") {\n  await app.type("Search", letter)\n  await app.wait(100)\n}\nawait app.wait(1900)\nconst say = () => console.log("After two seconds: " + app.text(app.query("p")[0]))\nsay()\nconsole.log("Pause at te, then type am")\nawait app.fill("Search", "te")\nawait app.wait(350)\nawait app.fill("Search", "team")\nawait app.wait(2300)\nsay()',
          hints: [
            "The question itself moves into a timer. What happens to that timer when the next letter comes?",
            "The cleanup runs on every new letter. Now it has two jobs",
            "Around the search: const id = setTimeout(…, 300). In the cleanup: old = true and clearTimeout(id)",
          ],
        },
      ],
    },
    {
      slug: "own-hook",
      title: "Your own hook",
      summary: "Three copies of the same code, and one with the fix",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "A recipe, not a pan",
          body: "Two components need the same state and effect. Copy the code, and one day somebody fixes only one of the two. Put it in a function of your own instead. Its name starts with `use`, and it can use every other hook. It's a recipe, not a pan: everybody who follows it cooks their own. They share how it works, never what's in it.",
          code: {
            lang: "jsx",
            src: "function useCount(start) {\n  const [count, setCount] = useState(start)\n  const add = () => setCount((c) => c + 1)\n  return [count, add]\n}\n\nfunction Likes() {\n  const [likes, like] = useCount(0)\n  return <button onClick={like}>Like ({likes})</button>\n}",
          },
        },
        {
          kind: "write",
          title: "On and off",
          prompt:
            "Both components use `useToggle`, and nobody wrote it yet. It gets what to start with, and gives back a list of two: the value now, and a function that turns it around",
          lang: "jsx",
          before: 'import { useState } from "react"',
          after:
            '\nfunction Menu() {\n  const [open, toggle] = useToggle(false)\n  return <button onClick={toggle}>Menu {open ? "open" : "shut"}</button>\n}\n\nfunction Lamp() {\n  const [on, toggle] = useToggle(true)\n  return <button onClick={toggle}>Lamp {on ? "on" : "off"}</button>\n}',
          solution:
            "function useToggle(start) {\n  const [on, setOn] = useState(start)\n  const toggle = () => setOn(!on)\n  return [on, toggle]\n}",
          expected:
            "[Menu shut] [Lamp on]\nPress the lamp: [Menu shut] [Lamp off]\nPress it again: [Menu shut] [Lamp on]",
          app: "<><Menu /><Lamp /></>",
          sim: 'console.log(app.line())\nawait app.press("Lamp on")\nconsole.log("Press the lamp: " + app.line())\nawait app.press("Lamp off")\nconsole.log("Press it again: " + app.line())',
          hints: [
            "It's a normal function that uses useState and gives something back",
            "useCount in the reading step has the same shape. What does your second thing do?",
            "function useToggle(start): useState(start), a function that sets the opposite, and return [on, toggle]",
          ],
        },
        {
          kind: "quiz",
          title: "The same basket",
          question:
            "`Header` and `Shop` both call `useCart()`, and it has a `useState([])` in it. Shop adds a tea. What does Header show?",
          options: ["One tea", "One tea, after the next draw", "An empty cart"],
          answer: 2,
          why: "Each of them has a cart of its own. A hook shares code, not state. To share the cart, keep it in a parent they both have",
        },
        {
          kind: "write",
          title: "Still there tomorrow",
          prompt:
            "Write `useSaved`. It works like `useState` for a text, but keeps it in `localStorage` too, which is still there after a reload. `localStorage.getItem(key)` gives a saved text, or `null` when there's none, and `localStorage.setItem(key, value)` saves one. It starts with what's saved, or else with `start`. Give `useState` a function, and React only calls it for the first draw",
          lang: "jsx",
          before: 'import { useEffect, useState } from "react"',
          after:
            '\nfunction Settings() {\n  const [city, setCity] = useSaved("city", "Solo")\n  return (\n    <label>\n      City\n      <input value={city} onChange={(e) => setCity(e.target.value)} />\n    </label>\n  )\n}',
          solution:
            "function useSaved(key, start) {\n  const [value, setValue] = useState(\n    () => localStorage.getItem(key) ?? start\n  )\n  useEffect(() => {\n    localStorage.setItem(key, value)\n  }, [key, value])\n  return [value, setValue]\n}",
          expected:
            "First visit: City [Solo]\nType !: City [Solo!], saved Solo!\nOpen it again: City [Solo!]",
          app: "<Settings />",
          sim: 'console.log("First visit: " + app.line())\nawait app.type("City", "!")\nconsole.log("Type !: " + app.line() + ", saved " + localStorage.getItem("city"))\nawait app.leave()\nconst later = await $mount(<Settings />)\nconsole.log("Open it again: " + later.line())',
          hints: [
            "Two moments: reading what's saved at the start, and writing it down when it changes. (In a page that's drawn on a server first, reading has to wait. That's for Advanced)",
            "localStorage lives outside React, so keeping it in step is a job for an effect. getItem gives null when there's nothing",
            "useState with a function that gives back localStorage.getItem(key) ?? start. An effect that calls setItem with key and value, and both in the list. Return [value, setValue]",
          ],
        },
        {
          kind: "quiz",
          title: "A hook behind an if",
          question:
            "This works, until somebody signs out. Then React stops with an error. Why?",
          code: {
            lang: "jsx",
            src: "function Profile({ user }) {\n  const [open, setOpen] = useState(false)\n  if (!user) return <p>Sign in first</p>\n  const [name, setName] = useState(user.name)\n  // …\n}",
          },
          options: [
            "user.name doesn't exist anymore",
            "React counts hooks, and this draw has one less than the last",
            "A component can only have one useState",
          ],
          answer: 1,
          why: "Hooks have no names, so React goes by their place: first, second, third. Every draw has to call the same ones in the same order. Put them all above the first return, or split the component in two",
        },
        {
          kind: "write",
          title: "One step behind",
          prompt:
            "Write `useLater`. It gives back the `value` it got, but only once that value stayed the same for `ms` milliseconds. Until then it gives back the one before",
          lang: "jsx",
          before: 'import { useEffect, useState } from "react"',
          after:
            '\nfunction Search() {\n  const [text, setText] = useState("")\n  const late = useLater(text, 300)\n  return (\n    <>\n      <label>\n        Search\n        <input value={text} onChange={(e) => setText(e.target.value)} />\n      </label>\n      <p>Looking for: {late || "nothing"}</p>\n    </>\n  )\n}',
          solution:
            "function useLater(value, ms) {\n  const [late, setLate] = useState(value)\n  useEffect(() => {\n    const id = setTimeout(() => setLate(value), ms)\n    return () => clearTimeout(id)\n  }, [value, ms])\n  return late\n}",
          expected:
            "Type te: Looking for: nothing\nType a: Looking for: nothing\nWait: Looking for: tea",
          app: "<Search />",
          sim: 'const say = (what) => console.log(what + ": " + app.text(app.query("p")[0]))\nawait app.type("Search", "te")\nawait app.wait(200)\nsay("Type te")\nawait app.type("Search", "a")\nawait app.wait(200)\nsay("Type a")\nawait app.wait(150)\nsay("Wait")',
          hints: [
            "It's Wait for a pause from the last lesson, without the search in it",
            "It needs a state for the late value, and an effect that changes it after a while. A new value has to stop the old timer",
            "useState(value), an effect with setTimeout that calls setLate(value) and a cleanup with clearTimeout, value and ms in the list, and return late",
          ],
        },
      ],
    },
    {
      slug: "context",
      title: "Skip the middle",
      summary: "The prop that went through five hands",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A radio station",
          body: "The page knows who's signed in, and a small picture deep inside needs it. Everything in between has to pass it on. Context is a radio station instead: the page sends, and every component below can tune in with `useContext`. When the value changes, all listeners are drawn again. It hides where a value comes from, so try props first.",
          figure: "radio",
          code: {
            lang: "jsx",
            src: 'import { createContext, useContext } from "react"\n\nconst Theme = createContext("light")\n\nfunction Page() {\n  return (\n    <Theme value="dark">\n      <Menu />\n    </Theme>\n  )\n}\n\n// Anywhere inside Menu\nconst theme = useContext(Theme)',
          },
        },
        {
          kind: "write",
          title: "Tune in",
          prompt:
            "`User` is a context with the person who's signed in. Write `Avatar`: a `p` that says Hi, and their `name`. `Header` and `Bar` don't pass anything on, and that has to stay so",
          lang: "jsx",
          before:
            'import { createContext, useContext } from "react"\n\nconst User = createContext({ name: "guest" })',
          after:
            '\nfunction Bar() {\n  return <Avatar />\n}\nfunction Header() {\n  return <Bar />\n}\n\nfunction Page() {\n  return (\n    <User value={{ name: "Ana" }}>\n      <Header />\n    </User>\n  )\n}',
          solution:
            "function Avatar() {\n  const user = useContext(User)\n  return <p>Hi, {user.name}</p>\n}",
          expected: "Hi, Ana",
          app: "<Page />",
          sim: 'console.log(app.line() || "Nothing on screen")',
          cases: [
            {
              when: "nobody sends anything",
              app: "<Header />",
              expected: "Hi, guest",
            },
          ],
          hints: [
            "Avatar gets no props. It has to ask for the user itself",
            "useContext wants to know which station, and gives back what it sends",
            "In Avatar: const user = useContext(User). Then a p with Hi, and user.name",
          ],
        },
        {
          kind: "write",
          title: "On the air",
          prompt:
            "`Text` listens to `Lang`. Put both `Text` and `Footer` on the page, so they all get the language from the state `lang`, also after the button is pressed",
          lang: "jsx",
          before:
            'import { createContext, useContext, useState } from "react"\n\nconst Lang = createContext("en")\n\nfunction Text({ en, id }) {\n  return <p>{useContext(Lang) === "id" ? id : en}</p>\n}\n\nfunction Footer() {\n  return <Text en="Bye" id="Dadah" />\n}\n\nfunction Page() {\n  const [lang, setLang] = useState("en")\n  return (\n    <>\n      <button onClick={() => setLang("id")}>Bahasa Indonesia</button>',
          after: "    </>\n  )\n}",
          solution:
            '      <Lang value={lang}>\n        <Text en="Hello" id="Halo" />\n        <Footer />\n      </Lang>',
          expected: "Hello, Bye\nPress the button: Halo, Dadah",
          app: "<Page />",
          sim: 'const all = () => app.query("p").map(app.text).join(", ") || "nothing"\nconsole.log(all())\nawait app.press("Bahasa Indonesia")\nconsole.log("Press the button: " + all())',
          hints: [
            "Something has to send what's in lang to everything below it",
            "A context is used as a tag, with the value on it, around everybody who should hear it. Text wants two words",
            'A Lang with value={lang}. Inside it a Text with en="Hello" and id="Halo", and then the Footer',
          ],
        },
        {
          kind: "quiz",
          title: "Two stations",
          question: "What does `Label` get from `useContext(Theme)`?",
          code: {
            lang: "jsx",
            src: '<Theme value="dark">\n  <Menu />\n  <Theme value="light">\n    <Label />\n  </Theme>\n</Theme>',
          },
          options: [
            "light, because that's the closest one above it",
            "dark, because the outside one was first",
            "An error, because there are two",
          ],
          answer: 0,
          why: "useContext looks up from where it is, and stops at the first one. So a part of the page can have another theme than the rest",
        },
        {
          kind: "write",
          title: "Without a station",
          prompt:
            "Before you reach for context, look at who really needs it. `Layout` only passes `user` on to `Menu`. Write what `Page` gives back, so that `Layout` never hears about the user: put the `Menu` inside it",
          lang: "jsx",
          before:
            'function Menu({ user }) {\n  return <p>{user.name}\'s menu</p>\n}\n\nfunction Layout({ children, ...rest }) {\n  if (Object.keys(rest).length > 0) console.log("Layout got " + Object.keys(rest).join())\n  return <main>{children}</main>\n}\n\nfunction Page() {\n  const user = { name: "Ana" }',
          after: "}",
          solution:
            "  return (\n    <Layout>\n      <Menu user={user} />\n    </Layout>\n  )",
          expected: "Ana's menu, inside main",
          app: "<Page />",
          sim: 'const main = app.get("main")\nconsole.log((app.line() || "Nothing on screen") + (main?.querySelector("p") ? ", inside main" : ", not inside main"))',
          hints: [
            "Page has the user, and it can also make the Menu",
            "Layout shows whatever is between its tags. You did this with Box in Basic",
            "return a Layout, and between its tags a Menu with user={user}",
          ],
        },
        {
          kind: "sort",
          title: "Radio or by hand",
          question: "How do you get each of these to where it's needed?",
          groups: ["Context", "Props"],
          items: [
            {
              text: "The language, for nearly every text in the app",
              group: 0,
              why: "Hundreds of places need it, and nothing in between cares",
            },
            {
              text: "The title of one card",
              group: 1,
              why: "Whoever puts the card on the page knows the title. One step down",
            },
            {
              text: "What's typed in a search field, for the list right under it",
              group: 1,
              why: "Their parent can hold it and hand it to both",
            },
            {
              text: "Who's signed in, for the menu, the comments and the settings",
              group: 0,
              why: "Those are far apart, and everything between would only pass it on",
            },
            {
              text: "What a button should do when it's pressed",
              group: 1,
              why: "You want to read that next to the button, not search for it",
            },
          ],
          hint: "How many need it, and how far away are they?",
        },
      ],
    },
    {
      slug: "reducer",
      title: "Say what happened",
      summary: "Five states that all have to change together",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "The slip at the bank",
          body: "At the bank you don't walk behind the counter to change your balance. You hand in a slip that says what happened, and the clerk does the books. `useReducer` works like that. Buttons `dispatch` a slip, an action. One function, the reducer, gets the state and the slip and gives back the next state. So every way to change it is in one place.",
          code: {
            lang: "jsx",
            src: 'function reducer(state, action) {\n  if (action.type === "paid in")\n    return { ...state, balance: state.balance + action.amount }\n  return state\n}\n\nconst [state, dispatch] = useReducer(reducer, { balance: 0 })\n\ndispatch({ type: "paid in", amount: 50 })',
          },
        },
        {
          kind: "write",
          title: "One more of the same",
          prompt:
            "Write the rule for the action `added`. It has a `name`. Something that's in the cart already gets one more in `count`, and something new goes at the end with `count` 1",
          lang: "jsx",
          before: "function reducer(cart, action) {",
          after:
            '  if (action.type === "emptied") return []\n  return cart\n}\n\nconst show = (cart) =>\n  cart.map((item) => item.count + " " + item.name).join(", ")',
          solution:
            '  if (action.type === "added") {\n    if (cart.some((item) => item.name === action.name))\n      return cart.map((item) =>\n        item.name === action.name\n          ? { ...item, count: item.count + 1 }\n          : item\n      )\n    return [...cart, { name: action.name, count: 1 }]\n  }',
          expected:
            "Tea: 1 Tea\nCake: 1 Tea, 1 Cake\nTea: 2 Tea, 1 Cake\nThe first cart is still: 1 Tea",
          sim: 'let cart = []\nlet first\nfor (const name of ["Tea", "Cake", "Tea"]) {\n  cart = reducer(cart, { type: "added", name })\n  first ??= cart\n  console.log(name + ": " + show(cart))\n}\nconsole.log("The first cart is still: " + show(first))',
          hints: [
            "Two cases: is there already one with this name, or not?",
            "some tells you if it's there. Then it's the same as tick one, or add one, from Hand React a new one",
            "When action.type is added: if some item has action.name, return cart.map with count + 1 for that one. Otherwise return [...cart, { name: action.name, count: 1 }]",
          ],
        },
        {
          kind: "write",
          title: "Hand in the slip",
          prompt:
            "The reducer is ready. Write the two buttons: Play sends an action of type `played` with the `song` Bintang, and Stop sends one of type `stopped`",
          lang: "jsx",
          before:
            'import { useReducer } from "react"\n\nfunction reducer(state, action) {\n  if (action.type === "played") return { on: true, song: action.song }\n  if (action.type === "stopped") return { ...state, on: false }\n  return state\n}\n\nfunction Player() {\n  const [state, dispatch] = useReducer(reducer, { on: false, song: "nothing" })\n  return (\n    <>\n      <p>{state.song} is {state.on ? "playing" : "off"}</p>',
          after: "    </>\n  )\n}",
          solution:
            '      <button onClick={() => dispatch({ type: "played", song: "Bintang" })}>\n        Play\n      </button>\n      <button onClick={() => dispatch({ type: "stopped" })}>Stop</button>',
          expected:
            "nothing is off\nPress Play: Bintang is playing\nPress Stop: Bintang is off",
          app: "<Player />",
          sim: 'const p = () => app.text(app.query("p")[0])\nconsole.log(p())\nfor (const name of ["Play", "Stop"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + p())\n}',
          hints: [
            "The buttons don't change anything themselves. They say what happened",
            "dispatch takes one object. The reducer reads its type, and for one of them also its song",
            'Two buttons with an arrow function in onClick. One calls dispatch with { type: "played", song: "Bintang" }, the other with { type: "stopped" }',
          ],
        },
        {
          kind: "quiz",
          title: "The clerk who erased",
          question:
            "Somebody presses Add, and the page doesn't change. What's wrong with this reducer?",
          code: {
            lang: "jsx",
            src: 'function reducer(items, action) {\n  if (action.type === "added") {\n    items.push(action.item)\n    return items\n  }\n  return items\n}',
          },
          options: [
            "dispatch should get the item, not an object with a type",
            "The last line gives back the old items, so the push is lost",
            "It gives back the same list, so React sees no change",
          ],
          answer: 2,
          why: "It's the envelope again. The reducer has to give back a new state and leave the old one alone: [...items, action.item]",
        },
        {
          kind: "write",
          title: "Never two at once",
          prompt:
            "Write a reducer for a page that loads. `started` gives a state with `is` loading. `failed` gives failed, with the `error` of the action. `loaded` gives done, with the `items` of the action. Nothing of an old state stays behind, and an action it doesn't know changes nothing. Call it `reducer`",
          lang: "jsx",
          after:
            '\nconst log = [\n  { type: "started" },\n  { type: "failed", error: "Server is busy" },\n  { type: "started" },\n  { type: "loaded", items: ["Tea"] },\n  { type: "moved the mouse" },\n]',
          solution:
            'function reducer(state, action) {\n  if (action.type === "started") return { is: "loading" }\n  if (action.type === "failed")\n    return { is: "failed", error: action.error }\n  if (action.type === "loaded")\n    return { is: "done", items: action.items }\n  return state\n}',
          expected:
            'started: {"is":"loading"}\nfailed: {"is":"failed","error":"Server is busy"}\nstarted: {"is":"loading"}\nloaded: {"is":"done","items":["Tea"]}\nmoved the mouse: {"is":"done","items":["Tea"]}',
          sim: 'let state = { is: "idle" }\nfor (const action of log) {\n  state = reducer(state, action)\n  const { is, ...rest } = state ?? {}\n  console.log(action.type + ": " + JSON.stringify(state && { is, ...rest }))\n}',
          hints: [
            "Three slips, three new states. And what does it do with a slip it doesn't know?",
            "Give back a whole new object each time. Don't start with ...state here, or an old error comes along",
            "function reducer(state, action) with three ifs on action.type. Each returns its own object, and at the end return state",
          ],
        },
        {
          kind: "quiz",
          title: "Which one here",
          question:
            "A page has one thing to remember: is the menu open? One button turns it around. What do you use?",
          options: [
            "useReducer, so more actions can be added later",
            "useState",
            "useRef, so the page isn't drawn for nothing",
          ],
          answer: 1,
          why: "A reducer pays off when there are many ways to change the same thing, or when several values change together. For one switch it's only more to read. And a ref wouldn't draw, so nobody would see the menu open",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The library search",
      summary: "A search that never lies",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The library is open late",
          body: "The town library wants a search page. Its server is slow and sometimes down, and the short words take the longest. People type fast and change their mind. Some of them use a screen reader. Whatever happens, the page has to say what's true right now. And books they like go on a list, to pick up later.",
        },
        {
          kind: "write",
          title: "The search itself",
          prompt:
            'Write the inside of `useSearch`. It gives back the state of the search. With an empty `text` that\'s `{ is: "idle" }`, and nobody asks the server. Otherwise it\'s `{ is: "loading" }` until the answer for this very text is there, and then `{ is: "done", books }` or `{ is: "failed" }`. An answer to an older text never shows',
          lang: "jsx",
          loose: true,
          files: [BOOKS],
          before:
            'import { useEffect, useState } from "react"\nimport { search } from "./api.js"\n\nfunction useSearch(text) {',
          after: `}

function Page() {
  const [text, setText] = useState("")
  const state = useSearch(text)
  return (
    <>
${SEARCH_FIELD}
      <p>
        {state.is} {state.books?.join(", ")}
      </p>
    </>
  )
}`,
          solution:
            '  const [answer, setAnswer] = useState({ is: "idle" })\n  useEffect(() => {\n    if (text === "") return\n    let old = false\n    search(text).then(\n      (books) => {\n        if (!old) setAnswer({ is: "done", books: books, text: text })\n      },\n      () => {\n        if (!old) setAnswer({ is: "failed", text: text })\n      }\n    )\n    return () => {\n      old = true\n    }\n  }, [text])\n\n  if (text === "") return { is: "idle" }\n  if (answer.text !== text) return { is: "loading" }\n  return answer',
          expected:
            "Open: idle\nask for te\nask for tea\nTyped tea: loading\nSoon after: done Tea for two, The team\nMuch later: done Tea for two, The team\nask for error\nTyped error: loading\nMuch later: failed\nask for te\nEmpty again: idle\nMuch later: idle\nask for error\nask for tea\nThe error comes too late: done Tea for two, The team",
          app: "<Page />",
          sim: 'const say = (when) => console.log(when + ": " + app.text(app.query("p")[0]))\nsay("Open")\nawait app.fill("Search", "te")\nawait app.fill("Search", "tea")\nsay("Typed tea")\nawait app.wait(410)\nsay("Soon after")\nawait app.wait(1500)\nsay("Much later")\nawait app.fill("Search", "error")\nsay("Typed error")\nawait app.wait(1500)\nsay("Much later")\nawait app.fill("Search", "te")\nawait app.fill("Search", "")\nsay("Empty again")\nawait app.wait(1500)\nsay("Much later")\nawait app.fill("Search", "error")\nawait app.fill("Search", "tea")\nawait app.wait(1500)\nsay("The error comes too late")',
          hints: [
            "Only an answer has to be remembered. Whether it's idle or loading, you can work out from the text",
            "Keep with every answer which text it was for. If that isn't the text of now, you're still waiting. And a failure can come too late as well",
            "A state for the answer. An effect that stops for an empty text, and otherwise asks, checks a flag in both functions and keeps the text with the answer. Below it three returns: idle, loading, or the answer",
          ],
        },
        {
          kind: "write",
          title: "What people see",
          prompt:
            "Write `Results`. It gets the `state`. Idle shows nothing. Loading: a `p` that says Searching. Failed: a `p` that says The library doesn't answer. No books: a `p` that says Nothing found. Otherwise a `ul` with an `li` for every title. The page reads out what changes, that's in place already",
          lang: "jsx",
          after:
            '\nconst books = ["Tea for two", "The team"]\n\nfunction Page({ state }) {\n  return (\n    <section aria-live="polite">\n      <Results state={state} />\n    </section>\n  )\n}',
          solution:
            'function Results({ state }) {\n  if (state.is === "idle") return null\n  if (state.is === "loading") return <p>Searching</p>\n  if (state.is === "failed") return <p>The library doesn\'t answer</p>\n  if (state.books.length === 0) return <p>Nothing found</p>\n  return (\n    <ul>\n      {state.books.map((title) => (\n        <li key={title}>{title}</li>\n      ))}\n    </ul>\n  )\n}',
          expected:
            "idle: nothing\nloading: Searching\nfailed: The library doesn't answer\nno books: Nothing found\nbooks: - Tea for two · - The team",
          app: '<Page state={{ is: "idle" }} />',
          sim: 'const say = (name) => console.log(name + ": " + (app.line() || "nothing"))\nsay("idle")\nawait app.draw(<Page state={{ is: "loading" }} />)\nsay("loading")\nawait app.draw(<Page state={{ is: "failed" }} />)\nsay("failed")\nawait app.draw(<Page state={{ is: "done", books: [] }} />)\nsay("no books")\nawait app.draw(<Page state={{ is: "done", books }} />)\nsay("books")\nif (app.warnings().some((w) => w.includes("key"))) console.log("React can\'t tell the books apart")',
          hints: [
            "Five screens, and only one of them has books to show",
            "One if with a return for each. Ask for the length of books only when there are any to count",
            "A component that gives back null, one of three p's, or a ul with map and a key",
          ],
        },
        {
          kind: "write",
          title: "The list to pick up",
          prompt:
            "Write the reducer for the list of titles. `saved` puts the `title` at the end, but never the same one twice. `removed` takes the `title` out. The old list never changes, and neither does anything for an action it doesn't know. Call it `reducer`",
          lang: "jsx",
          after:
            '\nconst log = [\n  { type: "saved", title: "Tea for two" },\n  { type: "saved", title: "Ten birds" },\n  { type: "saved", title: "Tea for two" },\n  { type: "removed", title: "Tea for two" },\n  { type: "sneezed", title: "Ten birds" },\n]',
          solution:
            'function reducer(titles, action) {\n  if (action.type === "saved") {\n    if (titles.includes(action.title)) return titles\n    return [...titles, action.title]\n  }\n  if (action.type === "removed")\n    return titles.filter((title) => title !== action.title)\n  return titles\n}',
          expected:
            "saved: Tea for two\nsaved: Tea for two, Ten birds\nsaved: Tea for two, Ten birds\nremoved: Ten birds\nsneezed: Ten birds",
          sim: 'let titles = []\nfor (const action of log) {\n  const was = titles.join()\n  const next = reducer(titles, action)\n  if (titles.join() !== was) console.log("The old list changed")\n  titles = next\n  console.log(action.type + ": " + (titles?.join(", ") || "nothing"))\n}',
          cases: [
            {
              when: "the last title is taken out",
              after:
                '\nconst log = [\n  { type: "saved", title: "Tea for two" },\n  { type: "saved", title: "Ten birds" },\n  { type: "removed", title: "Ten birds" },\n]',
              expected:
                "saved: Tea for two\nsaved: Tea for two, Ten birds\nremoved: Tea for two",
            },
          ],
          hints: [
            "Two slips, and a third one it has never heard of",
            "What does it give back when the title is there already?",
            "function reducer(titles, action): for saved, the same list when it includes the title and otherwise a new one with it at the end. For removed, a filter. At the end, return titles",
          ],
        },
        {
          kind: "essay",
          title: "Two effects too many",
          question:
            "A colleague adds this to the page. What goes wrong with each of the two, and what should they write instead?",
          code: {
            lang: "jsx",
            src: 'const [count, setCount] = useState(0)\n\nuseEffect(() => {\n  setCount(titles.length)\n}, [titles])\n\nuseEffect(() => {\n  if (titles.length > 0) say("Saved for you")\n}, [titles])',
          },
          points: [
            "count follows from titles, so it should be worked out during the draw. With the effect the page first shows an old number and is drawn twice",
            "The message is about a press on Save, so it belongs in the function for that press. The effect also says it when the page opens with a full list, or when a title is removed",
          ],
          sample:
            "count is already in titles, so const count = titles.length is enough. With the effect there's always one draw with the old number. The message should come from pressing Save. This effect runs whenever the list changes, so it also says Saved for you after you remove a book, or when you open the page with a list from yesterday. Call say in the function of the Save button, and both effects can go.",
        },
      ],
    },
  ],
})
