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
  goal: "build an app that loads data from a server and always shows what's true right now, also when the server is slow or fails",
  needs: "React Basic, JavaScript Intermediate",
  lessons: [
    {
      slug: "work-it-out",
      title: "Calculate a value instead of storing it",
      summary: "Keep in state only what you can't get from something else",
      blocks: [
        {
          kind: "read",
          title: "Don't keep in state what you can calculate",
          body: "Sometimes a value follows from other state. When `chairs` is an array in state, the number of chairs is `chairs.length`. You could keep that number in state too, but then every change to `chairs` has to update both. Forget it once, and the page shows a wrong number.\n\nSo calculate the value in the component, each time it renders. When `chairs` changes, React renders again and the line runs again, so `count` is always right. This is called derived state.\n\nThe code shows both ways, and you'd write only one of them. The first `count` is a second piece of state. The second is a plain `const`. For a list of a few hundred items, this calculation is so quick that nobody notices it.",
          code: {
            lang: "jsx",
            src: "const [chairs, setChairs] = useState([])\n\n// Stored: every change to chairs has to update it too\nconst [count, setCount] = useState(0)\n\n// Calculated: always right\nconst count = chairs.length",
          },
        },
        {
          kind: "write",
          title: "Show how many tasks are left",
          prompt:
            "The page shows how many tasks aren't done yet. Make `left`, the number of tasks in `tasks` with `done` set to `false`. It has to stay right when someone ticks a task, without changing `toggle`",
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
            "You can find the number from tasks, so you don't need another piece of state",
            "First keep only the tasks that aren't done, and then look at how many there are",
            "Make a const left. Use tasks.filter to keep the tasks where done is false, and then .length",
          ],
        },
        {
          kind: "quiz",
          title: "A full name in state",
          question:
            "The first name is Ana and the last name is Putri. Someone changes the last name to Dewi, so `onLast` runs. What's in `full` after that?",
          code: {
            lang: "jsx",
            src: 'const [first, setFirst] = useState("Ana")\nconst [last, setLast] = useState("Putri")\nconst [full, setFull] = useState("Ana Putri")\n\nconst onFirst = (e) => {\n  setFirst(e.target.value)\n  setFull(e.target.value + " " + last)\n}\nconst onLast = (e) => setLast(e.target.value)',
          },
          options: ["Ana Dewi", "Ana Putri", "Only Dewi"],
          answer: 1,
          why: "`onLast` changes `last`, but it doesn't call `setFull`. So `full` keeps the old text, Ana Putri. This happens easily when the same information is in state twice. With `const full = first + \" \" + last` the full name is calculated in every render, and there's nothing to forget",
        },
        {
          kind: "write",
          title: "Find the note that's open",
          prompt:
            "The page used to keep a copy of the open note in state, so after a rename it still showed the old name. Now it only keeps the id, in `openId`. Make `open`: the note in `notes` that has this `id`. The array method `find` works like filter, but it returns only the first item for which your function returns `true`",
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
            "The array notes always has the newest version of every note. You only need the right one",
            "Call find on notes. How does your function recognize the open note?",
            "Make a const open, with notes.find and a function that checks if the id of the note is openId",
          ],
        },
        {
          kind: "sort",
          title: "Decide what needs state",
          question:
            "A page has a list of products and a search field. Which of these do you keep in state, and which do you calculate?",
          groups: ["State", "Calculate"],
          items: [
            {
              text: "What someone typed in the search field",
              group: 0,
              why: "Nothing else on the page tells you what they typed, so you have to remember it",
            },
            {
              text: "The products that match the search",
              group: 1,
              why: "You get these by filtering all products with the typed text",
            },
            {
              text: "The number in the line that says 14 results",
              group: 1,
              why: "It's the length of an array you already have",
            },
            {
              text: "The id of the product that someone opened",
              group: 0,
              why: "Only the person decides which product to open, so you can't find it from other values",
            },
            {
              text: "Whether the Next button is off, because it's the last page",
              group: 1,
              why: "Compare the page number with the number of pages, and you know it",
            },
            {
              text: "The page number that someone is on",
              group: 0,
              why: "It changes when someone presses Next, and no other value tells you which page they're on",
            },
          ],
          hint: "Imagine that this value is gone. Could you find it again from the other values?",
        },
      ],
    },
    {
      slug: "refs",
      title: "Reach an element with a ref",
      summary:
        "Move the cursor to a field, and remember things without rendering",
      blocks: [
        {
          kind: "read",
          title: "A ref keeps a value without rendering",
          body: "Usually React changes the page for you. But sometimes you need the real element, for example to put the cursor in a field. For that you use a ref.\n\n`useRef(null)` returns an object with one field, `current`, which starts as `null`. When you give it to an element with `ref={field}`, React puts that element in `field.current` after rendering. In the code, a press on Edit calls `focus()` on the real input, and that puts the cursor in it.\n\nYou can keep other values in a ref too, like the number of a timer. React remembers it between renders, just like state. The difference: when you change a ref, React doesn't render again. So use state for what's on the screen, and a ref for what nobody sees.",
          code: {
            lang: "jsx",
            src: 'import { useRef } from "react"\n\nfunction Phone() {\n  const field = useRef(null)\n  return (\n    <>\n      <input ref={field} aria-label="Phone" />\n      <button onClick={() => field.current.focus()}>\n        Edit\n      </button>\n    </>\n  )\n}',
          },
        },
        {
          kind: "write",
          title: "Put the cursor back in the field",
          prompt:
            "After a press on Clear, people want to type again right away. Without a mouse, they'd first have to go back to the field with the Tab key. Write the rest of `clear`, so the cursor is in the Search field again",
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
            "The input got field as its ref, so you can already reach the real element",
            "The element is in the current of the ref. In the reading step, one method puts the cursor in it",
            "Call focus() on field.current",
          ],
        },
        {
          kind: "quiz",
          title: "A counter that's kept in a ref",
          question:
            "Someone presses this button three times. What does the button say?",
          code: {
            lang: "jsx",
            src: "function Counter() {\n  const count = useRef(0)\n  return (\n    <button onClick={() => { count.current = count.current + 1 }}>\n      {count.current}\n    </button>\n  )\n}",
          },
          options: [
            "3",
            "An error, because a ref can only hold an element",
            "0",
          ],
          answer: 2,
          why: "After three presses `count.current` is 3, but changing a ref doesn't make React render again. So the button still shows the 0 from the first render. A value that's on the screen belongs in state",
        },
        {
          kind: "write",
          title: "Save when someone stops typing",
          prompt:
            "Now every letter saves the text, and that's too much work for the server. Write the rest of `onType`, so `save` is called with the text only when nobody has typed for one second. You give `setTimeout` a function and a number of milliseconds, here 1,000. It calls the function after that time, and returns the number of the timer. `clearTimeout` with that number stops the timer. Keep the number in `timer`",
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
            "Every letter starts a new timer. What has to happen to the timer of the letter before?",
            "The next call of onType needs the number of the timer, but it's never on the screen. That's why it's in a ref",
            "First call clearTimeout with timer.current. Then call setTimeout with a function that saves next, and put what it returns in timer.current",
          ],
        },
        {
          kind: "sort",
          title: "Choose between state and a ref",
          question: "Where do you keep each of these?",
          groups: ["State", "Ref"],
          items: [
            {
              text: "Whether the menu is open",
              group: 0,
              why: "An open menu looks different on the screen, so React has to render when this changes",
            },
            {
              text: "The number of a running timer, to stop it later",
              group: 1,
              why: "The number is never on the screen, but you need it again after the next render",
            },
            {
              text: "The video on the page, so a button can call its `play()`",
              group: 1,
              why: "You need the real element here, and not a value that shows on the page",
            },
            {
              text: "How many seconds of the song are left, shown next to the title",
              group: 0,
              why: "People see this number, so React has to render each time it changes",
            },
            {
              text: "Which of the ten photos is shown",
              group: 0,
              why: "When this changes, there has to be another photo on the screen",
            },
          ],
          hint: "When this changes, does something on the screen have to change too?",
        },
      ],
    },
    {
      slug: "effects",
      title: "Connect to something outside React",
      summary: "Start a connection with an effect, and stop it with a cleanup",
      blocks: [
        {
          kind: "read",
          title: "An effect starts something and cleans it up",
          body: "Some things aren't part of what React renders, like a connection to a chat, a timer, or the title of the browser tab. To keep one of them in sync with your component, you use an effect.\n\n`useEffect` gets a function, and React runs it after rendering. That function can return another function, the cleanup, which stops what the effect started. The array at the end holds the dependencies: the values the effect uses. When one of them changes, React runs the cleanup first, and then the effect again. It also runs the cleanup when the component leaves.\n\nIn the code, the effect connects to `room`, and the cleanup leaves it. In the drawing, the phone is the component, a socket is a room, and the plug is the connection.",
          figure: "cord",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  const chat = connect(room) // start the connection\n  return () => chat.leave() // the cleanup: stop it\n}, [room]) // run again when room changes",
          },
        },
        {
          kind: "write",
          title: "Show unread messages in the tab title",
          prompt:
            "Write an effect that puts the number of unread messages in the title of the browser tab. With 3 unread messages, `document.title` has to be `3 unread`. When `unread` changes, the title changes too",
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
            "React doesn't render the title of the tab, so you have to set it yourself, in an effect",
            "There's nothing to stop here, so you don't need a cleanup. What does the effect do, and which value does it use?",
            "Call useEffect with a function that sets document.title to unread and the word unread. After that function comes an array with unread in it",
          ],
        },
        {
          kind: "write",
          title: "Join and leave a chat room",
          prompt:
            "Write an effect that joins the chat of `room` with `connect` from `chat.js`. When someone switches to another room, it leaves the old one before it joins the new one. When someone closes the chat, it leaves too",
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
            "An effect has three parts: what it starts, how to stop that, and which values it uses",
            "connect returns an object with a leave function. The effect has to return a function that calls leave later, and not call it right away",
            "In useEffect, keep connect(room) in a const, and return a function that calls its leave. The array has room in it",
          ],
        },
        {
          kind: "quiz",
          title: "An effect that runs twice while you build",
          question:
            "On your own computer, opening the chat prints join, leave, join. On the live site it's only one join. New projects wrap the app in `<StrictMode>`, which helps you find mistakes while you're building. Why does the chat join twice?",
          options: [
            "The array at the end is wrong, so the effect runs twice",
            "React tests the cleanup: it runs the effect, the cleanup, and the effect again",
            "The component is on the page twice",
          ],
          answer: 1,
          why: "Strict Mode does this only while you're building, and not on the live site. When the cleanup stops everything the effect started, the extra round changes nothing for the user. If the second join does cause a problem, the cleanup is missing or not complete. So fix the cleanup, and don't turn Strict Mode off to hide the problem",
        },
        {
          kind: "write",
          title: "Close a hint with the Escape key",
          prompt:
            'While `Hint` is on the page, pressing Escape anywhere has to call `onClose`. Other keys do nothing. You listen with `window.addEventListener`, which gets the name of the event, `"keydown"`, and a function. It calls that function with an event `e` on every key press, and `e.key` is the name of the key. `window.removeEventListener` stops it, but only when you pass the same name and the same function. After `Hint` is gone, nothing listens anymore',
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
            "React doesn't render the window, so listening to it is something you start and stop in an effect",
            "Adding and removing need the same function, so keep it in a const first. In that function, check e.key",
            'In useEffect, make a const with a function that calls onClose when e.key is "Escape". Add it to window for "keydown", and return a function that removes it. The array has onClose in it',
          ],
        },
      ],
    },
    {
      slug: "dependencies",
      title: "The dependency array of an effect",
      summary: "List every value an effect reads, so it never uses an old one",
      blocks: [
        {
          kind: "read",
          title: "The array lists what the effect reads",
          body: "The array at the end of an effect is called the dependency array. It isn't a way to choose when the effect runs. It has to list every value from the component that the effect reads, like props and state. When one of them changes, React runs the effect again.\n\nIf you leave a value out, the effect isn't run again when it changes, and it keeps using the old value. Without an array, the effect runs after every render. With an empty one, it runs once, because nothing in it can change.\n\nReact compares the values like it does with state: a new object counts as a change, even with the same content. You can leave out set functions and refs, because they're the same in every render.",
          code: {
            lang: "jsx",
            src: "useEffect(() => { … }) // after every render\nuseEffect(() => { … }, []) // reads nothing that can change\nuseEffect(() => { … }, [room]) // reads room",
          },
        },
        {
          kind: "quiz",
          title: "A clock with an empty dependency array",
          question:
            "`setInterval` calls its function every 1,000 milliseconds. What does this clock show after five seconds?",
          code: {
            lang: "jsx",
            src: "const [seconds, setSeconds] = useState(0)\n\nuseEffect(() => {\n  const id = setInterval(() => {\n    setSeconds(seconds + 1)\n  }, 1000)\n  return () => clearInterval(id)\n}, [])",
          },
          options: ["1", "5", "0"],
          answer: 0,
          why: "The array is empty, so the effect ran only once, in the render where `seconds` is 0. The function in the timer keeps that 0, so every second it calls `setSeconds(0 + 1)`. That's why the clock stops at 1. The effect reads `seconds`, so an empty array isn't right here",
        },
        {
          kind: "write",
          title: "Make the clock count on",
          prompt:
            "Write the line inside the timer, so the clock goes up by one every second. The effect has to start one timer and never a second one, so the array stays empty",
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
            "If the effect reads seconds, then seconds has to be in the array, and every change would start a new timer",
            "In React Basic, the Add 3 button had the same problem. How did you get the newest value there, without reading it yourself?",
            "Call setSeconds with a function that gets the newest value and returns one more",
          ],
        },
        {
          kind: "quiz",
          title: "An object in the dependency array",
          question:
            "This component has a chat, and a text field that shows `text`. What happens when someone types hello in the field?",
          code: {
            lang: "jsx",
            src: 'const [text, setText] = useState("")\nconst options = { room: room }\n\nuseEffect(() => {\n  const chat = connect(options)\n  return () => chat.leave()\n}, [options])',
          },
          options: [
            "The chat stays connected, because room is still the same",
            "The chat leaves and joins once, after the last letter",
            "The chat leaves and joins again at every letter",
          ],
          answer: 2,
          why: "Every letter changes `text`, so the component renders again and makes a new `options` object. Its content is the same, but for React it's another object, so the effect runs again. Make the object inside the effect, and put `room` in the array. The React Compiler, a tool that saves work between renders, may keep `options` the same. But don't count on that to decide when an effect runs",
        },
        {
          kind: "write",
          title: "Stay connected while someone types",
          prompt:
            "Now fix that chat. Write the effect: it calls `connect` with an object that has the room in its field `room`, and leaves when the room changes. Typing in the field may not leave or join the chat",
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
            "In the last exercise, the array had an object that was new in every render. Which value does the effect really need?",
            "When you make the object inside the effect, it isn't a value from the component anymore, so it doesn't go in the array",
            "In useEffect, call connect with an object you make right there, and return a function that calls leave. The array has only room in it",
          ],
        },
        {
          kind: "write",
          title: "Read a value without running the effect again",
          prompt:
            "The chat plays a sound for every message, unless `muted` is `true`. If `muted` were in the array, pressing Mute would leave and join the chat again. `useEffectEvent` takes a function and returns one that always sees the newest props and state, and that doesn't go in the array. Only call it from an effect, never pass it to a component, and don't use it to hide a value the effect has to react to.\n\nMake `onMessage` with it: it gets the `text`, and calls `play(text)` when the chat isn't muted",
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
            "onMessage is a function with a check in it, and useEffectEvent goes around that function",
            "The chat gives the text to your function. It may read muted, because it always sees the newest value",
            "Make a const onMessage with useEffectEvent, and give that a function. The function gets text, and calls play(text) when muted is false",
          ],
        },
      ],
    },
    {
      slug: "not-an-effect",
      title: "When you don't need an effect",
      summary: "Choose between an event handler, a calculation and an effect",
      blocks: [
        {
          kind: "read",
          title: "Ask why the code has to run",
          table: {
            caption: "Where code goes, depending on why it runs",
            head: ["Why it runs", "Where it goes", "Example"],
            rows: [
              [
                "Someone did something",
                "Event handler",
                "Save a photo after a press on Save",
              ],
              [
                "It follows from props or state",
                "In the component, while rendering",
                "The age, from the year of birth",
              ],
              [
                "Something outside React has to keep up",
                "Effect",
                "Start and stop a timer",
              ],
            ],
          },
          body: "Many effects aren't needed, and they cause bugs. An effect runs after rendering, so setting state in it makes React render once more. It also runs when a value in its array changes, whatever the reason was.\n\nSo before you write one, ask why the code has to run. If it's because someone pressed or typed something, put the code in the event handler, like the function in `onClick`. If a value follows from props or state, calculate it while rendering.\n\nUse an effect only for the third case: something outside React has to stay in sync, as long as the component is on the screen. The table shows an example of each.",
        },
        {
          kind: "sort",
          title: "Choose the right place for the code",
          question: "Where does the code for each of these go?",
          groups: ["Event handler", "While rendering", "Effect"],
          items: [
            {
              text: "Send the order to the server when someone pays",
              group: 0,
              why: "The order is sent because someone pressed Pay. Opening the page again may not send it again",
            },
            {
              text: "The total price of everything in the cart",
              group: 1,
              why: "The cart is in state, and you get the total by adding up its prices",
            },
            {
              text: "Keep a map from another library at the chosen city",
              group: 2,
              why: "The map isn't made by React, and it has to follow the city for as long as it's on the page",
            },
            {
              text: "Say thank you after someone sends a form",
              group: 0,
              why: "The reason is what a person just did, and not what's on the screen",
            },
            {
              text: "Show only the tasks that aren't done",
              group: 1,
              why: "You get these by filtering the tasks that are already in state",
            },
            {
              text: "Stay connected to a chat as long as the room is open",
              group: 2,
              why: "The connection is outside React, and it has to stop when the room closes",
            },
          ],
          hint: "Why does this code run? Because a person did something, because of data you already have, or because the component is on the screen?",
        },
        {
          kind: "write",
          title: "Filter names without an effect",
          prompt:
            "The old version kept `shown` in state and filled it in an effect. So after every letter the page rendered twice, and the first time it still had the old list. Make `shown` without state and without an effect: the names in `names` that have `text` in them. For a string, `name.includes(text)` tells you if the text is in it",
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
            "While the component renders, you have both names and text",
            "Which array method keeps only some of the items?",
            "Make a const shown, with names.filter for the names that include text",
          ],
        },
        {
          kind: "write",
          title: "Show a message after adding a product",
          prompt:
            "In the old version, an effect showed the message Added whenever `cart` wasn't empty. So people also got it when they opened the page with a full cart. Write the inside of `add` without an effect: put `name` at the end of the cart, and call `say` with Added and the name, like Added Tea",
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
            "This function runs because someone pressed a button, so here you know which product was added",
            "There are two things to do: change the cart, and show the message",
            "Call setCart with a new array that has name at the end. Then call say with Added and the name",
          ],
        },
        {
          kind: "quiz",
          title: "Effects that set off other effects",
          question:
            "An address form is filled in with Indonesia, Solo and a street, and `ready` is `true`. Someone picks another country, once. How many times does React render the form?",
          code: {
            lang: "jsx",
            src: 'useEffect(() => {\n  setCity("")\n}, [country])\n\nuseEffect(() => {\n  setStreet("")\n}, [city])\n\nuseEffect(() => {\n  setReady(false)\n}, [street])',
          },
          options: ["Once", "Twice", "Four times"],
          answer: 2,
          why: "The new country is the first render. After it, the first effect empties the city, which is the second render. Then the street is emptied, and that's the third. Setting `ready` to `false` gives the fourth. In between, the page shows the new country with the old city. Set all four in the function that handles the choice, and React renders once. (While you're building, Strict Mode calls the component twice for each render)",
        },
        {
          kind: "essay",
          title: "Explain why customers get two orders",
          question:
            "A teammate's Pay button sets `paid` to `true`, and an effect sends the order when `paid` is `true`. Some customers paid once but got two orders, because they changed something in the cart while the thank you page was still loading. Your teammate wants to add a second state, `sent`, to stop that. What do you tell them?",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  if (paid) sendOrder(cart)\n}, [paid, cart])",
          },
          points: [
            "The order is sent because someone pressed Pay, so sendOrder belongs in the event handler of that button and not in an effect",
            "The effect runs again when any value in its array changes, so changing the cart sends the order again. An extra state only works around that",
          ],
          sample:
            "The effect doesn't run because someone paid. It runs because a value in its array changed, and cart is in that array. So when the cart changes after paying, the order is sent again. A state called sent fixes only this one case, and it's one more value you have to keep right. Send the order in the function of the Pay button. Then every press sends one order, and you don't need the effect.",
        },
      ],
    },
    {
      slug: "loading",
      title: "Show whether data is loading or failed",
      summary: "Keep one state that says how far loading is",
      blocks: [
        {
          kind: "read",
          title: "Loading data gives four different screens",
          body: 'A page that loads data from a server goes through different situations. At first the data is still on its way. Then it arrives, or loading fails. And when it arrives, there can also be nothing in it. People need to see which of the four it is, because "no orders" doesn\'t mean the same as "we couldn\'t load your orders".\n\nKeep this in one state: an object with a field that names the situation. In the code that field is `is`, and `done` also has the `orders`.\n\nYou could use three separate states, like `loading`, `error` and `orders`. But then the page can end up with an error and a list at the same time. With one state, a new situation always replaces the old one.',
          code: {
            lang: "jsx",
            src: '{ is: "loading" }\n{ is: "failed", error }\n{ is: "done", orders: [] } // loaded, but there are none\n{ is: "done", orders: [tea, cake] }',
          },
        },
        {
          kind: "write",
          title: "Load the orders when the page opens",
          prompt:
            "Write the effect. It calls `loadOrders` once, when the page opens, and that returns a promise. When the promise gives you the `orders`, set `state` to the done object from the reading step. When it fails, set it to the failed object with the `error`",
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
            "Nobody presses a button here. The data has to be loaded because the component is on the screen",
            "You can give .then two functions: one for the result, and one for when the promise fails. An async function with try and catch inside the effect works too",
            'Call useEffect with an empty array. In it, call loadOrders().then with a function that sets { is: "done", orders }, and one that sets { is: "failed", error }',
          ],
        },
        {
          kind: "write",
          title: "Show the right screen for each state",
          prompt:
            "`Orders` gets the `state`, and the list is already there. Write what comes above it. Each of these returns a `p`: Loading while the orders are loading, Couldn't load your orders when loading failed, and No orders yet when there are none. `Page` puts a `section` with `aria-live` around it, so a screen reader reads out what changes in there",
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
            "Each screen is an if with its own return, like the order that wasn't there yet in React Basic",
            "Only one of the objects has orders in it. So first check for the other two, and then look at the length",
            "Write three ifs: when state.is is loading, when it's failed, and when state.orders.length is 0. Each returns its own p",
          ],
        },
        {
          kind: "quiz",
          title: "Three separate states for loading",
          question:
            "This page has three states: `loading`, `error` and `orders`. The first time, loading failed. Someone presses Try again, `load` runs again, and now it works. What does the page show?",
          code: {
            lang: "jsx",
            src: "const load = async () => {\n  setLoading(true)\n  try {\n    setOrders(await loadOrders())\n  } catch (e) {\n    setError(e)\n  }\n  setLoading(false)\n}\n\n// …\n{error && <p>Couldn't load</p>}\n{orders && <List orders={orders} />}",
          },
          options: [
            "Only the list",
            "The list, and Couldn't load above it",
            "Only Couldn't load",
          ],
          answer: 1,
          why: "The first time, `setError(e)` stored the error. The second time `setOrders` is called, but nothing sets `error` back to empty, so both show. With one state, done replaces failed, so an old error can't stay",
        },
        {
          kind: "write",
          title: "Write a Try again button",
          prompt:
            "The effect has `round` in its array, so it runs again when `round` changes. Write the function `retry` for the Try again button. A press loads the orders again, and Loading shows right away, so people see that something is happening",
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
            "A press changes two things: what people see, and the number in the array of the effect",
            "React handles both changes in one render, so it doesn't matter which one you write first",
            'Write a function retry that calls setState with { is: "loading" }, and setRound with round plus 1',
          ],
        },
      ],
    },
    {
      slug: "late-answer",
      title: "Ignore an answer that comes too late",
      summary: "Make sure an old answer never replaces a newer one",
      blocks: [
        {
          kind: "read",
          title: "Answers can arrive in another order",
          body: "When someone types te and then tea, the page asks the server twice. Nothing guarantees that the answers come back in the same order. If the one for te arrives last, it replaces the right results. This is called a race condition.\n\nTo prevent it, each run of the effect has its own variable, here `old`. When `id` changes, the cleanup of the previous run sets its `old` to `true`. When that answer still arrives, `if (!old)` skips it.\n\nIn the drawing, the snails are the two answers, and the duck with the flag is this check. In a real app, a framework or a library like TanStack Query does this for you.",
          figure: "late",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  let old = false\n  loadUser(id).then((user) => {\n    if (!old) setUser(user)\n  })\n  return () => {\n    old = true\n  }\n}, [id])",
          },
        },
        {
          kind: "quiz",
          title: "A search without a check for old answers",
          question:
            "Someone types te, and 0.1 seconds later tea. The answer for te takes 0.8 seconds, and the one for tea 0.3. This effect has no cleanup. What's on the screen after two seconds?",
          code: {
            lang: "jsx",
            src: "useEffect(() => {\n  search(text).then(setResults)\n}, [text])",
          },
          options: [
            "The results for tea, because that's in the field",
            "Both lists, one below the other",
            "The results for te",
          ],
          answer: 2,
          why: "The answer for tea arrives after 0.1 + 0.3 = 0.4 seconds, and shows for a moment. The answer for te arrives after 0.8 seconds and replaces it. On your own computer with a fast connection this almost never happens, so it's easy to miss",
        },
        {
          kind: "write",
          title: "Show only the newest results",
          prompt:
            "Write the effect. It calls `search` with the `text`, and puts the books that come back in `results`. When the text has changed in the meantime, the answer for the older text is ignored",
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
            "When the text changes, React runs the cleanup of the effect for the older text. That's where you can note that its answer is out of date",
            "The effect has the same shape as in the reading step. A variable you make inside the effect belongs to that one run only",
            "In useEffect, start with let old = false. Call search(text).then, and check old before setResults. Return a function that sets old to true. The array has text in it",
          ],
        },
        {
          kind: "quiz",
          title: "An effect with async in front",
          question:
            "Someone puts `async` in front of the function of the effect. React prints an error about it. Why?",
          code: {
            lang: "jsx",
            src: "useEffect(async () => {\n  const user = await loadUser(id)\n  setUser(user)\n}, [id])",
          },
          options: [
            "An async function returns a promise, but React expects a cleanup function there",
            "await doesn't work inside a component",
            "An effect can't change state after an await",
          ],
          answer: 0,
          why: "React uses what the effect returns as the cleanup, so it has to be a function or nothing at all. An `async` function always returns a promise, and React can't call that. Make an `async` function inside the effect, and call it there",
        },
        {
          kind: "write",
          title: "Search when someone pauses",
          prompt:
            "Now every letter asks the server something. Write the effect so it calls `search` only when nobody has typed for 300 milliseconds. An answer for an older text still never shows, also when that search had already started. You know `setTimeout`, which returns the number of its timer, and `clearTimeout`, which stops the timer with that number",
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
            "Put the call of search inside a timer. What has to happen to that timer when the next letter comes?",
            "The cleanup runs at every new letter. Now it has two things to do",
            "Put the search in const id = setTimeout(…, 300). In the cleanup, set old to true and call clearTimeout(id)",
          ],
        },
      ],
    },
    {
      slug: "own-hook",
      title: "Write your own hook",
      summary: "Use the same state and effects in more than one component",
      blocks: [
        {
          kind: "read",
          title: "A custom hook is a function that uses hooks",
          body: "Functions like `useState` and `useEffect` are called hooks. When two components need the same state and effects, you can put that code in a function of your own, a custom hook. Its name starts with `use`, and other hooks can be called inside it. When there's a mistake in it, you fix it in one place.\n\nIn the code, `useCount` keeps a number in state. It returns an array with that number and a function that adds one. `Likes` takes both out, under names of its own.\n\nA hook shares code, and not state. Each component that calls `useCount` gets its own number. You can compare it with a recipe: two people can cook from the same recipe, but each of them has their own meal.",
          code: {
            lang: "jsx",
            src: "function useCount(start) {\n  const [count, setCount] = useState(start)\n  const add = () => setCount((c) => c + 1)\n  return [count, add]\n}\n\nfunction Likes() {\n  const [likes, like] = useCount(0)\n  return <button onClick={like}>Like ({likes})</button>\n}",
          },
        },
        {
          kind: "write",
          title: "Write a hook that switches between two values",
          prompt:
            "`Menu` and `Lamp` both use `useToggle`, but nobody has written it yet. It gets the value to start with, `true` or `false`. It returns an array with two things: the value now, and a function that changes `true` to `false` and `false` to `true`",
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
            "It's a normal function that calls useState and returns something",
            "useCount in the reading step has the same shape. What does the function in your array have to do?",
            "Write a function useToggle that gets start. Call useState(start), make a function that sets the opposite, and return [on, toggle]",
          ],
        },
        {
          kind: "quiz",
          title: "Two components with the same hook",
          question:
            "`Header` and `Shop` both call `useCart()`, a hook with `useState([])` in it. A press in `Shop` adds a tea to the cart. What does `Header` show?",
          options: [
            "One tea",
            "One tea, after the next render",
            "An empty cart",
          ],
          answer: 2,
          why: "Each call of `useCart` makes its own state, so `Shop` has a cart with a tea and `Header` still has an empty one. A hook shares code and not state. To show the same cart in both, keep it in their closest parent and pass it down",
        },
        {
          kind: "write",
          title: "Save state in the browser",
          prompt:
            "Write `useSaved`. It works like `useState` for a text, and also keeps the text in `localStorage`, which is still there after a reload. `localStorage.setItem(key, value)` saves a text. `localStorage.getItem(key)` returns the saved text, or `null` when there's none, and then `useSaved` uses `start`. The operator `??` helps with that: when the value on its left is `null`, you get the one on its right. If you give `useState` a function, React only calls it in the first render",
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
            "There are two moments: read the saved text at the start, and save it when it changes. (When a server renders the page first, reading has to wait. That's in React Advanced)",
            "localStorage is outside React, so saving the text there is a job for an effect. Which values does that effect read?",
            "Give useState a function that returns localStorage.getItem(key) ?? start. Add an effect that calls setItem with key and value, with both in the array. Return [value, setValue]",
          ],
        },
        {
          kind: "quiz",
          title: "A hook below an if",
          question:
            "This component works until someone signs out and `user` is empty. Then React stops with an error. Why?",
          code: {
            lang: "jsx",
            src: "function Profile({ user }) {\n  const [open, setOpen] = useState(false)\n  if (!user) return <p>Sign in first</p>\n  const [name, setName] = useState(user.name)\n  // …\n}",
          },
          options: [
            "user.name doesn't exist anymore",
            "In this render, React gets fewer hooks than in the last one",
            "A component can only have one useState",
          ],
          answer: 1,
          why: "React recognizes hooks by the order in which you call them: first, second, third. With a user there are two `useState` calls. Without one, the function returns after the first, so the second call is missing. Every render has to call the same hooks in the same order. Put them all above the first `return`, or split this into two components",
        },
        {
          kind: "write",
          title: "Write a hook that waits for a pause",
          prompt:
            "Write `useLater`. It gets a `value` and a number of milliseconds, `ms`. At first it returns the value it starts with. When `value` changes, it keeps returning the old one until the new one has stayed the same for `ms` milliseconds",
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
            "In the last lesson, a search waited until someone paused. This is the same idea, without the search",
            "Keep the value you return in state, and change it with a timer in an effect. When a new value comes, the old timer has to stop",
            "Start with useState(value). Write an effect with setTimeout that calls setLate(value), and a cleanup with clearTimeout. Put value and ms in the array, and return late",
          ],
        },
      ],
    },
    {
      slug: "context",
      title: "Share a value with context",
      summary: "Give a value to components far below without passing props",
      blocks: [
        {
          kind: "read",
          title: "Context skips the components in between",
          body: 'Sometimes a component deep in the page needs a value from the top, like the theme. With props, every component in between has to pass it on, even when it doesn\'t use it. With context, those can be skipped.\n\n`createContext("light")` makes a context with a default value. `<Theme value="dark">` gives a value to everything inside it, however deep. A component reads it with `useContext(Theme)`. Without a `Theme` around it, it gets the default, light. When the value changes, React renders every component that reads it again.\n\nIn the drawing, the duck sends the value, and the bear reads it. With context you can\'t see in the props where a value comes from. So try props first, and use context when many components need the same value.',
          figure: "radio",
          code: {
            lang: "jsx",
            src: 'import { createContext, useContext } from "react"\n\nconst Theme = createContext("light")\n\nfunction Page() {\n  return (\n    <Theme value="dark">\n      <Menu />\n    </Theme>\n  )\n}\n\n// Anywhere inside Menu\nconst theme = useContext(Theme)',
          },
        },
        {
          kind: "write",
          title: "Greet the person who's signed in",
          prompt:
            "`User` is a context that holds the person who's signed in. Write `Avatar`: it returns a `p` that says Hi, and then their `name`. `Header` and `Bar` don't pass any props, and that stays that way",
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
              when: "there's no User around it",
              app: "<Header />",
              expected: "Hi, guest",
            },
          ],
          hints: [
            "Avatar doesn't get props, so it has to read the user itself",
            "Give useContext the context you want to read, and it returns the value",
            "In Avatar, make a const user with useContext(User). Return a p with Hi, and user.name",
          ],
        },
        {
          kind: "write",
          title: "Change the language of the whole page",
          prompt:
            "`Text` gets a text in English, `en`, and in Indonesian, `id`, and shows the one for the language in the context `Lang`. Put a `Text` that says Hello or Halo on the page, and below it the `Footer`. Both have to use the language in the state `lang`, also after the button is pressed",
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
            "Text reads the language from Lang. So the value of Lang has to be what's in the state lang",
            "You use a context as a tag with a value, around the components that have to read it. Text gets two props",
            'Write a Lang with value={lang}. Inside it, put a Text with en="Hello" and id="Halo", and then the Footer',
          ],
        },
        {
          kind: "quiz",
          title: "One context inside another",
          question:
            "This page uses `Theme` twice. What does `Label` get from `useContext(Theme)`?",
          code: {
            lang: "jsx",
            src: '<Theme value="dark">\n  <Menu />\n  <Theme value="light">\n    <Label />\n  </Theme>\n</Theme>',
          },
          options: [
            "light, because that's the closest one above it",
            "dark, because the outer one comes first",
            "An error, because there are two values",
          ],
          answer: 0,
          why: "`useContext` looks upwards from the component, and uses the first `Theme` it finds. For `Label` that's the one with light, and for `Menu` it's the one with dark. That way, one part of a page can have another theme than the rest",
        },
        {
          kind: "write",
          title: "Skip a component without context",
          prompt:
            "Often you don't need context. `Page` has the `user`, and only `Menu` needs it. Until now, `Page` gave the user to `Layout`, which only passed it on. Write what `Page` returns: a `Layout` with the `Menu` between its tags, so `Layout` doesn't get the user at all. `Layout` prints a message when it gets any other prop than `children`",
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
            "Page has the user, and Page can also write the Menu itself",
            "Layout shows whatever is between its tags, like Box did in React Basic",
            "Return a Layout, and put a Menu with user={user} between its tags",
          ],
        },
        {
          kind: "sort",
          title: "Choose between context and props",
          question:
            "How do you give each of these values to the components that need it?",
          groups: ["Context", "Props"],
          items: [
            {
              text: "The language, for nearly every text in the app",
              group: 0,
              why: "Hundreds of components need the language, in every part of the app",
            },
            {
              text: "The title of one card",
              group: 1,
              why: "The component that puts the card on the page knows the title, so it goes down one level",
            },
            {
              text: "What's typed in a search field, for the list right under it",
              group: 1,
              why: "The field and the list have the same parent. It can keep the text and give it to both",
            },
            {
              text: "Who's signed in, for the menu, the comments and the settings",
              group: 0,
              why: "These are far apart, and all the components in between would have to pass it on",
            },
            {
              text: "What a button does when it's pressed",
              group: 1,
              why: "This is different for each button, so you want to see it right where the button is written",
            },
          ],
          hint: "How many components need this value, and how many levels are between them and the value?",
        },
      ],
    },
    {
      slug: "reducer",
      title: "Change state with a reducer",
      summary: "Put every way to change the state in one function",
      blocks: [
        {
          kind: "read",
          title: "A reducer works out the next state",
          body: "When state can change in many ways, the code for it ends up in many event handlers. A reducer puts it all in one function.\n\nThe event handler only says what happened. It calls `dispatch` with an action: an object with a `type`, and the other values that are needed. React then calls your reducer with the state now and that action, and the reducer returns the next state.\n\nIn the code, `balance` starts at 0. The action has the type `paid in` and an `amount` of 50, so the reducer returns a new object with a `balance` of 50. For an unknown action, it returns the state as it is. It's like a bank: you hand in a slip that says what happened, and the clerk changes the balance.",
          code: {
            lang: "jsx",
            src: 'function reducer(state, action) {\n  if (action.type === "paid in")\n    return { ...state, balance: state.balance + action.amount }\n  return state\n}\n\nconst [state, dispatch] = useReducer(reducer, { balance: 0 })\n\ndispatch({ type: "paid in", amount: 50 })',
          },
        },
        {
          kind: "write",
          title: "Add a product to the cart",
          prompt:
            "Write the part of the reducer for actions with the type `added`. Such an action has the `name` of a product. When a product with that name is already in the cart, its `count` goes up by one. When it isn't, it's added at the end with `count` 1. The old cart may not change",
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
            "There are two cases: the cart already has a product with this name, or it doesn't",
            "cart.some works like find, but returns true or false: is there an item for which your function returns true? After that you change one item, or add one, like you did with arrays in React Basic",
            "When action.type is added, check with some if an item has action.name. If so, return cart.map, with count + 1 for that item. If not, return [...cart, { name: action.name, count: 1 }]",
          ],
        },
        {
          kind: "write",
          title: "Send actions from two buttons",
          prompt:
            "The reducer of this music player is ready. Write two buttons. Play sends an action with the type `played` and the `song` Bintang. Stop sends an action with the type `stopped`",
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
            "The buttons don't change the state themselves. They only tell the reducer what happened",
            "dispatch gets one object. Look at the reducer to see which fields it reads for each type",
            'Write two buttons with an arrow function in onClick. One calls dispatch with { type: "played", song: "Bintang" }, and the other with { type: "stopped" }',
          ],
        },
        {
          kind: "quiz",
          title: "A reducer that uses push",
          question:
            "Someone presses Add, and the button dispatches an `added` action. But the page doesn't change. What's wrong with this reducer?",
          code: {
            lang: "jsx",
            src: 'function reducer(items, action) {\n  if (action.type === "added") {\n    items.push(action.item)\n    return items\n  }\n  return items\n}',
          },
          options: [
            "dispatch should get the item, not an object with a type",
            "The last line returns the old items, so the push is lost",
            "It returns the same array, so React sees no change",
          ],
          answer: 2,
          why: "`push` changes the array that's already in state, and then the reducer returns that same array. React compares it with the old one, sees that it's the same, and changes nothing on the page. A reducer has to return a new array and leave the old one alone: `return [...items, action.item]`",
        },
        {
          kind: "write",
          title: "Write a reducer for loading data",
          prompt:
            "Write a `reducer` for a page that loads data. For `started`, the next state has `is` set to `loading`. For `failed`, `is` is `failed`, together with the `error` from the action. For `loaded`, `is` is `done`, together with the `items` from the action. Nothing from the old state may stay behind. For an action it doesn't know, the state stays as it is",
          lang: "jsx",
          after:
            '\nconst log = [\n  { type: "started" },\n  { type: "failed", error: "Server is busy" },\n  { type: "started" },\n  { type: "loaded", items: ["Tea"] },\n  { type: "moved the mouse" },\n]',
          solution:
            'function reducer(state, action) {\n  if (action.type === "started") return { is: "loading" }\n  if (action.type === "failed")\n    return { is: "failed", error: action.error }\n  if (action.type === "loaded")\n    return { is: "done", items: action.items }\n  return state\n}',
          expected:
            'started: {"is":"loading"}\nfailed: {"is":"failed","error":"Server is busy"}\nstarted: {"is":"loading"}\nloaded: {"is":"done","items":["Tea"]}\nmoved the mouse: {"is":"done","items":["Tea"]}',
          sim: 'let state = { is: "idle" }\nfor (const action of log) {\n  state = reducer(state, action)\n  const { is, ...rest } = state ?? {}\n  console.log(action.type + ": " + JSON.stringify(state && { is, ...rest }))\n}',
          hints: [
            "Three of the actions give a new state. What do you return for an action you don't know?",
            "Return a completely new object each time. If you start with ...state, an old error stays in it",
            "Write a function reducer(state, action) with three ifs on action.type. Each of them returns its own object, and the last line returns state",
          ],
        },
        {
          kind: "quiz",
          title: "Choose a hook for a menu",
          question:
            "A page has to remember one thing: whether the menu is open. One button opens and closes it. Which hook fits best?",
          options: [
            "useReducer, so more actions can be added later",
            "useState",
            "useRef, so the page doesn't render when it doesn't have to",
          ],
          answer: 1,
          why: "There's one value and one way to change it, so `useState(false)` is enough. A reducer is worth the extra code when the same state changes in many ways, or when several values change together. With `useRef` React wouldn't render, so nobody would see the menu open",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "A search page for a library",
      summary: "Build a search that stays right on a slow server",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "The library needs a search page",
          body: "The library in town wants a page where people can search for books. Its server is slow, and sometimes it's down. Short words take the longest to answer. People type fast and change their mind, so answers can arrive in the wrong order.\n\nThe page has to show what's true right now: still searching, failed, nothing found, or the books for exactly this text. Some visitors use a screen reader.\n\nYou first write the hook that searches, and then the component that shows each situation. After that you write the reducer for a list of books that people want to pick up. At the end you explain what's wrong with two effects that a colleague added.",
        },
        {
          kind: "write",
          title: "Write the hook that searches",
          prompt:
            'Write the inside of `useSearch`, which returns the state of the search. When `text` is empty, that\'s `{ is: "idle" }`, and the server isn\'t asked. Otherwise it\'s `{ is: "loading" }` until the answer for exactly this text is there. Then it\'s `{ is: "done", books }`, or `{ is: "failed" }` when the search fails. An answer or an error for an older text never shows',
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
            "You only have to remember the answer. Whether the state is idle or loading, you can work out from the text while rendering",
            "Store with every answer for which text it was. When that isn't the text you have now, you're still waiting. An error can come too late as well",
            "Keep the answer in state. The effect stops for an empty text. Otherwise it searches, checks a variable like old in both functions, and stores the text with the answer. Below it come three returns: idle, loading, or the answer",
          ],
        },
        {
          kind: "write",
          title: "Show the results of the search",
          prompt:
            "Write `Results`, which gets the `state` of the search. For idle, it shows nothing. For loading, it's a `p` that says Searching. For failed, a `p` that says The library doesn't answer. For done without any books, a `p` that says Nothing found, and otherwise a `ul` with an `li` for every title in `books`. `Page` already makes sure that a screen reader reads out the changes",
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
            "There are five situations, and only one of them has books to show",
            "Write an if with a return for each situation. Only look at the length of books when the state has books",
            "Write a component that returns null, one of three p's, or a ul with map and a key for each li",
          ],
        },
        {
          kind: "write",
          title: "Keep a list of books to pick up",
          prompt:
            "Write the `reducer` for an array of titles. For `saved`, the `title` of the action goes at the end, but a title that's already there isn't added again. For `removed`, that `title` is taken out. The old array never changes, and an action it doesn't know changes nothing",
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
            "There are two actions to handle, and the third one in the log is unknown",
            "What do you return when the title is already in the array?",
            "Write a function reducer(titles, action). For saved, return titles when it includes the title, and otherwise a new array with the title at the end. For removed, use filter. The last line returns titles",
          ],
        },
        {
          kind: "essay",
          title: "Explain what's wrong with two effects",
          question:
            "A colleague adds this to the page. `titles` is the list of saved books. What goes wrong with each of the two effects, and what should they write instead?",
          code: {
            lang: "jsx",
            src: 'const [count, setCount] = useState(0)\n\nuseEffect(() => {\n  setCount(titles.length)\n}, [titles])\n\nuseEffect(() => {\n  if (titles.length > 0) say("Saved for you")\n}, [titles])',
          },
          points: [
            "count follows from titles, so it should be calculated while rendering. With the effect, the page first shows an old number and then renders again",
            "The message is about a press on Save, so it belongs in the event handler of that button. The effect also shows it when the page opens with a full list, or when a title is removed",
          ],
          sample:
            "The first effect stores a number you can calculate. With const count = titles.length you don't need the state or the effect. Now there's always one render with the old number. The second effect runs every time the list changes. So people also see Saved for you after they remove a book, or when they open the page with a list from yesterday. The message belongs to the press on Save, so call say in the function of that button.",
        },
      ],
    },
  ],
})
