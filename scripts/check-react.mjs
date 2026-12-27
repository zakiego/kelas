// Checks how React steps run: the page React draws on acts like a browser's, the
// hands and eyes of a step work, and code that never ends is stopped.
// Run it with `pnpm check:react` after changing src/lib/react or src/lib/react-*.ts.
// With a word behind it, only the programs with that word in their name run.
import { load, loadReact, vite } from "./app.mjs"

const { runComponent } = await load("/src/lib/react-code.ts")
const { faultText } = await load("/src/lib/fault.ts")
const { en } = await load("/src/i18n/en.ts")
await loadReact()

const ALL =
  'import { createContext, memo, StrictMode, Suspense, use, useContext, useDeferredValue, useEffect, useId, useReducer, useRef, useState, useSyncExternalStore } from "react"\nimport { createPortal } from "react-dom"\n'

// Each one: the component, what a step does with it, and what that prints. A line that
// starts with ! is an error, and one with ? is what React says in the console.
const RUNS = {
  "a press draws once, and only the text changes": [
    `function App() { const [n, setN] = useState(0); return <><p>{n}</p><button onClick={() => setN(n + 1)}>Add</button></> }`,
    `await app.press("Add"); console.log(app.line(), app.draws(), app.changes())`,
    `1 · [Add] 1 ["focus on <button>","text \\"1\\""]`,
  ],
  "state is a snapshot": [
    `function App() { const [n, setN] = useState(0); return <><p>{n}</p><button onClick={() => { setN(n + 1); setN(n + 1); console.log(n) }}>Add</button><button onClick={() => { setN((c) => c + 1); setN((c) => c + 1) }}>Two</button></> }`,
    `await app.press("Add"); console.log(app.line()); await app.press("Two"); console.log(app.line())`,
    "0\n1 · [Add] [Two]\n3 · [Add] [Two]",
  ],
  "a timer keeps the state of its own draw": [
    `function App() { const [n, setN] = useState(0); return <><p>{n}</p><button onClick={() => { setN(n + 1); setTimeout(() => console.log("late", n), 1000) }}>Add</button></> }`,
    `await app.press("Add"); await app.press("Add"); await app.wait(1000)`,
    "late 0\nlate 1",
  ],
  "typing goes letter by letter through a controlled field": [
    `function App() { const [v, set] = useState(""); return <><label>Name <input value={v} onChange={(e) => set(e.target.value.toUpperCase().slice(0, 3))} /></label></> }`,
    `await app.type("Name", "abcd"); console.log(app.line()); await app.key("Backspace", "Name"); console.log(app.value("Name"))`,
    "Name [ABC]\nAB",
  ],
  "a value without onChange can't be typed over": [
    `function App() { return <label>Name <input value="Ana" /></label> }`,
    `await app.type("Name", "x"); console.log(app.value("Name"))`,
    "Ana\n? You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`.",
  ],
  "boxes, radios, selects and labels": [
    `function App() { const [on, setOn] = useState(false); const [size, setSize] = useState("s"); const [to, setTo] = useState("b"); return <><label><input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} /> Mail</label><label><input type="radio" name="size" checked={size === "s"} onChange={() => setSize("s")} /> Small</label><label><input type="radio" name="size" checked={size === "l"} onChange={() => setSize("l")} /> Large</label><label>To <select value={to} onChange={(e) => setTo(e.target.value)}><option value="a">Ana</option><option value="b">Budi</option></select></label></> }`,
    `console.log(app.line()); await app.press("Mail"); await app.press("Large"); await app.fill("To", "a"); console.log(app.line()); await app.press(app.query("label")[0]); console.log(app.ticked(app.get("checkbox", "Mail")))`,
    "[ ] Mail · [x] Small · [ ] Large · To [Budi]\n[x] Mail · [ ] Small · [x] Large · To [Ana]\nfalse",
  ],
  "a box that refuses goes back": [
    `function App() { return <label><input type="checkbox" checked={false} onChange={() => console.log("asked")} /> Mail</label> }`,
    `await app.press("Mail"); console.log(app.line())`,
    "asked\n[ ] Mail",
  ],
  "a form sends with its button and with Enter": [
    `function App() { const [v, set] = useState(""); return <form onSubmit={(e) => { e.preventDefault(); console.log("sent", v); set("") }}><label>Item <input value={v} onChange={(e) => set(e.target.value)} /></label><button disabled={!v}>Add</button><button type="button">Other</button></form> }`,
    `await app.press("Add"); await app.type("Item", "tea"); await app.press("Add"); await app.type("Item", "rice"); await app.press("Other"); await app.key("Enter", "Item"); console.log(app.line())`,
    "sent tea\nsent rice\nItem [_] · [Add] [Other]",
  ],
  "a form nobody stops loads a new page": [
    `function App() { return <form onSubmit={() => {}}><button>Add</button></form> }`,
    `await app.press("Add")`,
    "! The browser sent the form itself and loaded a new page, so everything typed is gone",
  ],
  "a form action gets the fields": [
    `function App() { const [s, set] = useState("-"); return <form action={async (data) => { await new Promise((r) => setTimeout(r, 50)); set(data.get("q")) }}><input name="q" aria-label="Q" /><button>Go</button><p>{s}</p></form> }`,
    `await app.type("Q", "hey"); await app.press("Go"); console.log(app.line()); await app.wait(50); console.log(app.line())`,
    "[hey] [Go] · -\n[_] [Go] · hey",
  ],
  "keys keep what was typed with its item": [
    `const Row = ({ name }) => <li>{name} <input aria-label={name} /></li>
     function App() { const [all, set] = useState(["A", "B"]); return <><ul>{all.map((x) => <Row key={x} name={x} />)}</ul><ul>{all.map((x, i) => <Row key={i} name={x + "2"} />)}</ul><button onClick={() => set(["C", ...all])}>Add</button></> }`,
    `await app.type("A", "hi"); await app.type("A2", "hi"); await app.press("Add"); console.log(app.line())`,
    "- C [_] · - A [hi] · - B [_] · - C2 [hi] · - A2 [_] · - B2 [_] · [Add]",
  ],
  "a list without keys gets React's own warning": [
    `function List() { return <ul>{["a", "b"].map((x) => <li>{x}</li>)}</ul> }\nfunction App() { return <List /> }`,
    `console.log(app.line())`,
    '- a · - b\n? Each child in a list should have a unique "key" prop. Check the render method of `List`.',
  ],
  "the same list again draws nothing": [
    `function App() { const [all, set] = useState(["a"]); return <><p>{all.join()}</p><button onClick={() => { all.push("b"); set(all) }}>Add</button></> }`,
    `await app.press("Add"); console.log(app.line(), app.draws())`,
    "a · [Add] 0",
  ],
  "an effect starts, cleans up and starts again": [
    `function App() { const [room, set] = useState("a"); useEffect(() => { console.log("join " + room); return () => console.log("leave " + room) }, [room]); return <button onClick={() => set("b")}>Move</button> }`,
    `await app.press("Move"); await app.leave()`,
    "join a\nleave a\njoin b\nleave b",
  ],
  "Strict Mode runs an effect twice": [
    `function Page() { useEffect(() => { console.log("on"); return () => console.log("off") }, []); return null }`,
    ``,
    "on\noff\non",
    "<StrictMode><Page /></StrictMode>",
  ],
  "an effect without an end is stopped": [
    `function App() { const [n, set] = useState(0); useEffect(() => { set(n + 1) }); return n }`,
    `console.log("never")`,
    "! It never stops drawing. Something changes state on every draw, and that asks for the next one\n? Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.",
  ],
  "a draw that sets state is stopped by React": [
    `function App() { const [n, set] = useState(0); return <button onClick={set(n + 1)}>Add</button> }`,
    ``,
    "! Too many re-renders. React limits the number of renders to prevent an infinite loop.",
  ],
  "a loop in a draw is stopped": [
    `function App() { while (true) {} }`,
    ``,
    "! Stopped after 1s. Infinite loop?",
  ],
  "an error in a draw empties the page": [
    `function App() { const [bad, set] = useState(false); if (bad) throw new Error("no"); return <button onClick={() => set(true)}>Break</button> }`,
    `await app.press("Break")`,
    "! no",
  ],
  "an error boundary keeps the rest": [
    `import { Component } from "react"
     class Catch extends Component { state = { bad: false }; static getDerivedStateFromError() { return { bad: true } } render() { return this.state.bad ? <p>Sorry</p> : this.props.children } }
     function Bad() { throw new Error("no") }
     function App() { return <><h1>Shop</h1><Catch><Bad /></Catch></> }`,
    `console.log(app.line())`,
    "Shop · Sorry",
  ],
  "Suspense waits for a promise": [
    `const kept = {}; const get = (id) => (kept[id] ??= new Promise((r) => setTimeout(() => r("User " + id), 1000)))
     function User({ id }) { return <p>{use(get(id))}</p> }
     function App() { return <Suspense fallback={<p>Loading</p>}><User id={1} /></Suspense> }`,
    `console.log(app.line()); await app.wait(900); console.log(app.line()); await app.wait(101); console.log(app.line())`,
    "Loading\nLoading\nUser 1",
  ],
  "memo skips a draw when props are the same": [
    `const Row = memo(function Row({ item }) { console.log("draw " + item.name); return <li>{item.name}</li> })
     const tea = { name: "tea" }
     function App() { const [n, set] = useState(0); return <><Row item={tea} /><Row item={{ name: "rice" }} /><button onClick={() => set(n + 1)}>Go</button></> }`,
    `await app.press("Go")`,
    "draw tea\ndraw rice\ndraw rice",
  ],
  "typing goes before a slow draw that can wait": [
    `const slow = (ms) => { const end = performance.now() + ms; while (performance.now() < end) {} }
     const Row = memo(function Row({ q, i }) { slow(1); return <li>{q + i}</li> })
     const Rows = memo(function Rows({ q }) { return <ul>{Array.from({ length: 100 }, (_, i) => <Row key={i} q={q} i={i} />)}</ul> })
     function App() { const [q, set] = useState(""); const late = useDeferredValue(q); return <><label>Find <input value={q} onChange={(e) => set(e.target.value)} /></label><Rows q={late} /></> }`,
    `const from = performance.now()
     app.watch(() => console.log(app.value("Find"), app.text(app.query("li")[0]), performance.now() - from < 50 ? "at once" : "later"))
     app.letter("Find", "a"); await app.settle()`,
    "a 0 at once\na a0 later",
  ],
  "context, reducer, id and a store outside React": [
    `const Theme = createContext("light")
     const Show = () => <p>{useContext(Theme)}</p>
     function App() { const [n, send] = useReducer((n, by) => n + by, 1); const id = useId(); const on = useSyncExternalStore((tell) => { window.addEventListener("online", tell); window.addEventListener("offline", tell); return () => { window.removeEventListener("online", tell); window.removeEventListener("offline", tell) } }, () => navigator.onLine); return <Theme value="dark"><Show /><p>{n} {on ? "on" : "off"}</p><label htmlFor={id}>Name</label><input id={id} /><button onClick={() => send(5)}>More</button></Theme> }`,
    `await app.press("More"); await app.type("Name", "x"); navigator.onLine = false; await app.tell("offline"); console.log(app.line())`,
    "dark · 6 off · Name · [x] [More]",
  ],
  "focus, Tab and Escape": [
    `function App() { const [open, set] = useState(false); const field = useRef(null); useEffect(() => { if (open) field.current.focus() }, [open]); return <div onKeyDown={(e) => { if (e.key === "Escape") set(false) }}><button onClick={() => set(true)}>Open</button>{open && <><input ref={field} aria-label="Note" /><button>Save</button></>}</div> }`,
    `await app.press("Open"); console.log(app.focused()); await app.key("Tab"); console.log(app.focused()); await app.key("Escape"); console.log(app.line())`,
    "Note\nSave\n[Open]",
  ],
  "a portal is on the page too": [
    `function App() { return <><p>Here</p>{createPortal(<p role="dialog" aria-label="Hi">There</p>, document.body)}</> }`,
    `console.log(app.line(), !!app.get("dialog", "Hi"))`,
    "Here · There true",
  ],
  "a div isn't a button": [
    `function App() { return <div onClick={() => console.log("pressed")}>Add</div> }`,
    `await app.press("Add")`,
    "! Add is on the screen, but it isn't a button, so a keyboard can't press it",
  ],
  "a field needs a name": [
    `function App() { return <>Name <input /></> }`,
    `await app.type("Name", "x")`,
    "! There's no field called Name. A field gets its name from a label",
  ],
  "tags have to fit": [
    `function App() { return <p>Hi</div> }`,
    ``,
    "! <p> ends with </div>, and it needs </p>",
  ],
  "smaller than isn't a tag": [
    `function App({ n = 3 }) { const few = n < 4; return <>{few && n > 2 ? <b>few</b> : n < 2 && <i>none</i>}<br /></> }`,
    `console.log(app.line())`,
    "few",
  ],
  "a name React doesn't have": [
    `import { useStat } from "react"\nfunction App() { return null }`,
    ``,
    "! react doesn't export useStat",
  ],
  "nothing of the app can be reached": [
    `function App() { return null }`,
    `const tries = { cookie: () => document.cookie || "empty", storage: () => localStorage.length, parent: () => typeof window.parent, database: () => typeof indexedDB, network: () => typeof fetch, socket: () => typeof WebSocket, place: () => location.origin }
     for (const [name, f] of Object.entries(tries)) console.log(name, f())`,
    "cookie empty\nstorage 0\nparent undefined\ndatabase undefined\nnetwork undefined\nsocket undefined\nplace https://example.com",
  ],
}

const only = process.argv[2]
const problems = []
let checked = 0
for (const [name, [src, sim, want, show = "<App />"]] of Object.entries(RUNS)) {
  if (only && !name.includes(only)) continue
  checked++
  const res = await runComponent(
    { src: ALL + src, block: { show, sim }, files: {} },
    1000
  )
  const got = [
    ...res.logs,
    ...(res.error ? [`! ${faultText(en, res.error)}`] : []),
    ...(res.warnings ?? []).map((w) => `? ${w}`),
  ].join("\n")
  if (got !== want) problems.push(`${name}\n  wanted ${want}\n  got    ${got}`)
}

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} of ${checked} are wrong`)
  process.exit(1)
}
console.log(`${checked} React programs run like in a browser`)
process.exit(0)
