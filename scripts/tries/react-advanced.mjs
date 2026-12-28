// Other answers to the steps of React Advanced. Every right one has to pass and
// every wrong one has to be refused.
export default {
  "react/what-a-draw-is step 3": {
    right: [
      "<li key={song.title}>{song.title}</li>",
      "<li key={`song-${song.id}`}>\n  {song.title}\n</li>",
    ],
    wrong: [
      "<li key={Math.random()}>{song.title}</li>",
      "<li>{song.title}</li>",
      "<li key={song.id + likes}>{song.title}</li>",
      "<li key={song}>{song.title} {likes}</li>",
    ],
  },
  "react/move-it-down step 2": {
    right: [
      'const Note = () => {\n  const [note, setNote] = useState("")\n  return (\n    <>\n      <label htmlFor="note">Note</label>\n      <input id="note" value={note} onChange={(e) => setNote(e.target.value)} />\n    </>\n  )\n}',
      "function Note() {\n  return <label>Note <input /></label>\n}",
    ],
    wrong: [
      'function Note() {\n  const [text, setText] = useState("")\n  return (\n    <>\n      <label>Note <input value={text} onChange={(e) => setText(e.target.value)} /></label>\n      {text && <Chart />}\n    </>\n  )\n}',
      'function Note() {\n  return <label>Note <input value="" onChange={() => {}} /></label>\n}',
      "function Note({ text, setText }) {\n  return <label>Note <input value={text} onChange={(e) => setText(e.target.value)} /></label>\n}",
      'function Note() {\n  const [text, setText] = useState("")\n  return <input placeholder="Text" value={text} onChange={(e) => setText(e.target.value)} />\n}',
    ],
  },
  "react/move-it-down step 3": {
    right: [
      'const Frame = (props) => {\n  const [theme, setTheme] = useState("light")\n  const other = theme === "dark" ? "Light" : "Dark"\n  return (\n    <section className={theme}>\n      <button onClick={() => setTheme(other.toLowerCase())}>{other}</button>\n      {props.children}\n    </section>\n  )\n}',
      ,
      'function Frame({ children }) {\n  const [dark, setDark] = useState(false)\n  return (\n    <section className={dark ? "dark" : "light"}>\n      {dark ? <button onClick={() => setDark(false)}>Light</button> : <button onClick={() => setDark(true)}>Dark</button>}\n      {children}\n    </section>\n  )\n}',
    ].filter(Boolean),
    wrong: [
      'function Frame() {\n  const [dark, setDark] = useState(false)\n  return (\n    <section className={dark ? "dark" : "light"}>\n      <button onClick={() => setDark(!dark)}>{dark ? "Light" : "Dark"}</button>\n      <Chart />\n    </section>\n  )\n}',
      'function Frame({ children }) {\n  const [dark, setDark] = useState(false)\n  return (\n    <section className="light">\n      <button onClick={() => setDark(!dark)}>{dark ? "Light" : "Dark"}</button>\n      {children}\n    </section>\n  )\n}',
      'function Frame({ children }) {\n  const [dark, setDark] = useState(false)\n  return (\n    <section className={dark ? "dark" : "light"}>\n      <button onClick={() => setDark(!dark)}>Dark</button>\n      {children}\n    </section>\n  )\n}',
    ],
  },
  "react/memo step 2": {
    right: [
      'function Page() {\n  const [likes, setLikes] = useState(0)\n  const options = useMemo(() => ({ sort: "price" }), [])\n  return <><button onClick={() => setLikes(likes + 1)}>Like ({likes})</button><Table options={options} /></>\n}',
      'function Page() {\n  const [likes, setLikes] = useState(0)\n  const [options] = useState({ sort: "price" })\n  return <><button onClick={() => setLikes(likes + 1)}>Like ({likes})</button><Table options={options} /></>\n}',
      'const byPrice = { sort: "price" }\nconst Page = () => {\n  const [n, setN] = useState(0)\n  return (\n    <>\n      <button onClick={() => setN((n) => n + 1)}>Like ({n})</button>\n      <Table options={byPrice} />\n    </>\n  )\n}',
      'function Like() {\n  const [likes, setLikes] = useState(0)\n  return <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>\n}\nfunction Page() {\n  return <><Like /><Table options={{ sort: "price" }} /></>\n}',
    ],
    wrong: [
      'function Page() {\n  const [likes, setLikes] = useState(0)\n  return <><button onClick={() => setLikes(likes + 1)}>Like ({likes})</button><Table options={{ sort: "price" }} /></>\n}',
      'function Page() {\n  const [likes, setLikes] = useState(0)\n  const options = { sort: "price" }\n  return <><button onClick={() => setLikes(likes + 1)}>Like ({likes})</button><Table options={options} /></>\n}',
      'const options = { sort: "price" }\nfunction Page() {\n  const [likes, setLikes] = useState(0)\n  return <><button onClick={() => setLikes(likes + 1)}>Like ({likes})</button><Table options={{ ...options }} /></>\n}',
    ],
  },
  "react/memo step 3": {
    right: [
      "const words = useMemo(() => {\n  return countWords(text)\n}, [text])",
      ,
      "const count = useMemo(() => countWords(text), [text])\nconst words = count",
    ].filter(Boolean),
    wrong: [
      "const words = countWords(text)",
      "const words = useMemo(() => countWords(text), [])",
      "const words = useMemo(() => countWords(text))",
      "const words = useMemo(() => countWords(text), [text, likes])",
      "const words = useMemo(countWords(text), [text])",
      "const words = useMemo(() => { countWords(text) }, [text])",
      "const words = useMemo(() => countWords(text), [text.length])",
    ],
  },
  "react/compiler step 3": {
    right: [
      "const sorted = songs.toSorted((a, b) => a.title.localeCompare(b.title))",
      "const sorted = songs.slice()\nsorted.sort((a, b) => a.title.localeCompare(b.title))",
    ],
    wrong: [
      "const sorted = songs.sort((a, b) => a.title.localeCompare(b.title))",
      "songs.sort((a, b) => a.title.localeCompare(b.title))\nconst sorted = songs",
      "const sorted = [...songs]",
      "const sorted = [...songs].sort((a, b) => b.title.localeCompare(a.title))",
      "const sorted = [...songs].sort()",
    ],
  },
  "react/draw-less step 2": {
    right: [
      "const end = from + 20\nconst shown = orders.slice(from, end)",
      "const shown = orders.filter((o, i) => i >= from && i < from + 20)",
    ],
    wrong: [
      "const shown = orders",
      "const shown = orders.slice(from)",
      "const shown = orders.slice(from, 20)",
      "const shown = orders.slice(0, from + 20)",
      "const shown = orders.splice(from, 20)",
      "const shown = orders.slice(from, from + 21)",
    ],
  },
  "react/typing-first step 2": {
    right: [
      "let late = useDeferredValue(text, text)",
      "const slowText = useDeferredValue(text)\nconst late = slowText",
    ],
    wrong: [
      "const late = text",
      "const [late] = useState(text)",
      "const late = useDeferredValue(() => text)",
      'const late = useDeferredValue("text")',
    ],
  },
  "react/typing-first step 4": {
    right: [
      'if (next === "Photos") startTransition(() => setTab(next))\nelse setTab(next)',
      "startTransition(() => setTab(next))",
      "startTransition(function () {\n  setTab(next)\n})",
    ],
    wrong: [
      "setTab(next)",
      "startTransition(setTab(next))",
      "startTransition(() => {})\nsetTab(next)",
      "startTransition(() => setTab)",
      "startTransition(next)",
    ],
  },
  "react/suspense step 2": {
    right: [
      '<Suspense fallback="Loading reviews">\n  <Reviews promise={reviews} />\n</Suspense>',
      "<Suspense fallback={<p>Loading reviews</p>}><Reviews promise={reviews} /></Suspense>",
    ],
    wrong: [
      "<Reviews promise={reviews} />",
      "<Suspense><Reviews promise={reviews} /></Suspense>",
      "<Suspense fallback={<p>Loading reviews</p>}></Suspense>\n<Reviews promise={reviews} />",
      "<Suspense fallback={<p>Loading reviews</p>}><Reviews /></Suspense>",
      '<Suspense fallback={<p>Loading reviews</p>}>\n  <Reviews promise={new Promise((done) => setTimeout(() => done(["Nice", "Too hot"]), 1000))} />\n</Suspense>',
    ],
  },
  "react/suspense step 3": {
    right: [
      "const name = loadName(id)\nconst photos = loadPhotos(id)\nsetPerson({ name, photos })",
      ,
      "setPerson(() => ({ photos: loadPhotos(id), name: loadName(id) }))",
    ].filter(Boolean),
    wrong: [
      "const name = loadName(id)\nsetPerson({ name, photos: name.then(() => loadPhotos(id)) })",
      "setPerson({ name: loadName, photos: loadPhotos })",
      "setPerson({ name: loadName(id) })",
      "loadName(id)\nloadPhotos(id)",
    ],
  },
  "react/hydration step 3": {
    right: [
      'const theme = useSyncExternalStore(\n  () => () => {},\n  () => localStorage.getItem("theme") ?? "light",\n  () => "light"\n)',
      'const [theme, setTheme] = useState("light")\nuseEffect(() => {\n  const saved = localStorage.getItem("theme")\n  if (saved) setTheme(saved)\n}, [])',
      'const [saved, setSaved] = useState(null)\nuseEffect(() => { setSaved(localStorage.getItem("theme")) }, [])\nconst theme = saved ?? "light"',
    ],
    wrong: [
      'const [theme] = useState(localStorage.getItem("theme") ?? "light")',
      'const theme = typeof window === "undefined" ? "light" : localStorage.getItem("theme") ?? "light"',
      'const [theme] = useState(() => typeof localStorage === "undefined" ? "light" : localStorage.getItem("theme") ?? "light")',
      'const [theme, setTheme] = useState("light")',
      'const theme = "dark"',
    ],
  },
  "react/hydration step 4": {
    right: [
      "const Field = ({ text }) => {\n  const field = useId()\n  return <><label htmlFor={field}>{text}</label> <input id={field} /></>\n}",
      'function Field({ text }) {\n  const id = useId() + "-field"\n  return (\n    <div>\n      <label htmlFor={id}>{text}</label>\n      <input type="text" id={id} />\n    </div>\n  )\n}',
    ],
    wrong: [
      'function Field({ text }) {\n  const id = "f" + Math.random()\n  return <><label htmlFor={id}>{text}</label><input id={id} /></>\n}',
      'function Field({ text }) {\n  return <><label htmlFor="field">{text}</label><input id="field" /></>\n}',
      "function Field({ text }) {\n  const id = useId()\n  return <><label>{text}</label><input id={id} /></>\n}",
      "function Field({ text }) {\n  return <><label htmlFor={useId()}>{text}</label><input id={useId()} /></>\n}",
      "const id = useId()\nfunction Field({ text }) {\n  return <><label htmlFor={id}>{text}</label><input id={id} /></>\n}",
    ],
  },
  "react/checkpoint-advanced step 3": {
    right: [
      'const Notes = () => {\n  const [notes, setNotes] = useState("")\n  return (\n    <label>\n      Notes <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />\n    </label>\n  )\n}',
      ,
      "function Notes() {\n  return <label>Notes <textarea /></label>\n}",
    ].filter(Boolean),
    wrong: [
      "function Notes({ text, setText }) {\n  return <label>Notes <input value={text} onChange={(e) => setText(e.target.value)} /></label>\n}",
      'function Notes() {\n  const [text, setText] = useState("")\n  return <><Chart /><label>Notes <input value={text} onChange={(e) => setText(e.target.value)} /></label></>\n}',
      'function Notes() {\n  const [text, setText] = useState("")\n  return <label>Notes <input value={text} /></label>\n}',
      'function Notes() {\n  let text = ""\n  return <label>Notes <input value={text} onChange={(e) => { text = e.target.value }} /></label>\n}',
    ],
  },
  "react/checkpoint-advanced step 4": {
    right: [
      'const paid = useMemo(() => {\n  return orders.filter((o) => o.paid)\n}, [orders])\nconst open = useCallback(function (id) {\n  console.log("open " + id)\n}, [])',
      "const paid = useMemo(() => orders.filter((o) => o.paid === true), [orders])\nconst open = useMemo(() => (id) => console.log(`open ${id}`), [])",
    ],
    wrong: [
      'const paid = orders.filter((o) => o.paid)\nconst open = (id) => console.log("open " + id)',
      'const paid = useMemo(() => orders.filter((o) => o.paid), [orders])\nconst open = (id) => console.log("open " + id)',
      'const paid = orders.filter((o) => o.paid)\nconst open = useCallback((id) => console.log("open " + id), [])',
      'const paid = useMemo(() => orders.filter((o) => o.paid), [])\nconst open = useCallback((id) => console.log("open " + id), [])',
      'const paid = useMemo(() => orders, [orders])\nconst open = useCallback((id) => console.log("open " + id), [])',
      'const paid = useMemo(() => orders.filter((o) => o.paid), [orders, likes])\nconst open = useCallback((id) => console.log("open " + id), [])',
    ],
  },
  "react/checkpoint-advanced step 5": {
    right: [
      'const late = useDeferredValue(text)\nreturn (\n  <>\n    <label htmlFor="search">Search</label>\n    <input id="search" value={text} onChange={(e) => setText(e.target.value)} />\n    <Rows text={late} />\n  </>\n)',
      'const later = useDeferredValue(text)\nreturn <section><input aria-label="Search" type="search" value={text} onChange={(e) => { setText(e.target.value) }} /><Rows text={later} /></section>',
    ],
    wrong: [
      "return <><label>Search <input value={text} onChange={(e) => setText(e.target.value)} /></label><Rows text={text} /></>",
      "const late = useDeferredValue(text)\nreturn <><label>Search <input value={late} onChange={(e) => setText(e.target.value)} /></label><Rows text={late} /></>",
      "const late = useDeferredValue(text)\nreturn <><input value={text} onChange={(e) => setText(e.target.value)} /><Rows text={late} /></>",
      "const late = useDeferredValue(text)\nreturn <><label>Search <input value={text} onChange={(e) => setText(e.target.value)} /></label><Rows text={text} /></>",
    ],
  },
}
