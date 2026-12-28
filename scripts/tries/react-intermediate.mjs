// Other answers to the steps of React Intermediate. Every right one has to pass
// and every wrong one has to be refused.
export default {
  "react/work-it-out step 2": {
    right: [
      "const left = tasks.filter((t) => t.done === false).length",
      "let left = 0\nfor (const t of tasks) {\n  if (!t.done) left = left + 1\n}",
    ],
    wrong: [
      "const [left] = useState(tasks.filter((t) => !t.done).length)",
      "const left = 2",
      "const left = tasks.length",
      "const left = tasks.filter((t) => t.done).length",
      "const left = tasks.filter((t) => !t.done)",
    ],
  },
  "react/work-it-out step 4": {
    right: [
      "const [open] = notes.filter((n) => n.id === openId)",
      "const open = notes.find(({ id }) => id === openId)",
    ],
    wrong: [
      "const [open, setOpen] = useState(notes[0])",
      "const open = notes[openId]",
      "const open = notes[0]",
      "const open = notes.find((n) => (n.id = openId))",
      "const open = notes.filter((n) => n.id === openId)",
    ],
  },
  "react/refs step 2": {
    right: [
      "const input = field.current\ninput.focus()",
      "field.current?.focus()",
    ],
    wrong: [
      "field.focus()",
      "field.current.focus",
      'setText("")',
      "field.current = true",
      "field.current.blur()",
    ],
  },
  "react/refs step 4": {
    right: [
      "if (timer.current) clearTimeout(timer.current)\ntimer.current = setTimeout(() => {\n  save(next)\n}, 1000)",
      "clearTimeout(timer.current)\nconst id = setTimeout(save, 1000, next)\ntimer.current = id",
    ],
    wrong: [
      "setTimeout(() => save(next), 1000)",
      "timer.current = setTimeout(() => save(next), 1000)",
      "clearTimeout(timer.current)\ntimer.current = setTimeout(() => save(text), 1000)",
      "clearTimeout(timer)\ntimer.current = setTimeout(() => save(next), 1000)",
      "clearTimeout(timer.current)\ntimer.current = setTimeout(save(next), 1000)",
      "save(next)",
    ],
  },
  "react/effects step 2": {
    right: [
      'useEffect(() => { document.title = unread + " unread" })',
      "useEffect(function () {\n  document.title = `${unread} unread`\n}, [unread])",
      'useEffect(() => {\n  window.document.title = `${unread} unread`\n  return () => { document.title = "" }\n}, [unread])',
    ],
    wrong: [
      "useEffect(() => { document.title = `${unread} unread` }, [])",
      "useEffect(() => { document.title = unread }, [unread])",
      "useEffect(() => { document.title = `3 unread` }, [unread])",
      "useEffect(() => `${unread} unread`, [unread])",
    ],
  },
  "react/effects step 3": {
    right: [
      "useEffect(() => {\n  const { leave } = connect(room)\n  return leave\n}, [room])",
      "useEffect(() => {\n  const chat = connect(room)\n  return () => { chat.leave() }\n}, [room])",
    ],
    wrong: [
      "useEffect(() => {\n  connect(room)\n}, [room])",
      "useEffect(() => {\n  const chat = connect(room)\n  return () => chat.leave()\n}, [])",
      "useEffect(() => {\n  const chat = connect(room)\n  return chat.leave()\n}, [room])",
      "useEffect(() => {\n  const chat = connect(room)\n  chat.leave()\n}, [room])",
      "const chat = connect(room)",
    ],
  },
  "react/effects step 5": {
    right: [
      'useEffect(() => {\n  function onKey({ key }) {\n    if (key === "Escape") onClose()\n  }\n  window.addEventListener("keydown", onKey)\n  return () => {\n    window.removeEventListener("keydown", onKey)\n  }\n})',
      'useEffect(() => {\n  const onKey = (e) => e.key === "Escape" && onClose()\n  window.addEventListener("keyup", onKey)\n  return () => window.removeEventListener("keyup", onKey)\n}, [onClose])',
    ],
    wrong: [
      'useEffect(() => {\n  window.addEventListener("keydown", (e) => { if (e.key === "Escape") onClose() })\n}, [onClose])',
      'useEffect(() => {\n  window.addEventListener("keydown", (e) => { if (e.key === "Escape") onClose() })\n  return () => window.removeEventListener("keydown", (e) => { if (e.key === "Escape") onClose() })\n}, [onClose])',
      'useEffect(() => {\n  window.addEventListener("keydown", onClose)\n  return () => window.removeEventListener("keydown", onClose)\n}, [onClose])',
      'useEffect(() => {\n  const onKey = (e) => { if (e === "Escape") onClose() }\n  window.addEventListener("keydown", onKey)\n  return () => window.removeEventListener("keydown", onKey)\n}, [onClose])',
    ],
  },
  "react/dependencies step 3": {
    right: [
      "setSeconds((old) => {\n  return old + 1\n})",
      "setSeconds((seconds) => seconds + 1)",
    ],
    wrong: [
      "setSeconds(seconds + 1)",
      "seconds = seconds + 1",
      "setSeconds((s) => seconds + 1)",
      "setSeconds((s) => { s + 1 })",
    ],
  },
  "react/dependencies step 5": {
    right: [
      "useEffect(() => {\n  const options = { room }\n  const chat = connect(options)\n  return () => chat.leave()\n}, [room])",
      "useEffect(() => {\n  const { leave } = connect({ room })\n  return leave\n}, [room])",
    ],
    wrong: [
      "const options = { room: room }\nuseEffect(() => {\n  const chat = connect(options)\n  return () => chat.leave()\n}, [options])",
      "useEffect(() => {\n  const chat = connect({ room: room })\n  return () => chat.leave()\n})",
      "useEffect(() => {\n  const chat = connect({ room: room })\n  return () => chat.leave()\n}, [])",
      "useEffect(() => {\n  const chat = connect(room)\n  return () => chat.leave()\n}, [room])",
      "useEffect(() => {\n  const chat = connect({ room: room })\n  return () => chat.leave()\n}, [room, text])",
    ],
  },
  "react/dependencies step 6": {
    right: [
      "const onMessage = useEffectEvent(function (text) {\n  if (muted) return\n  play(text)\n})",
      "const onMessage = useEffectEvent((text) => muted || play(text))",
    ],
    wrong: [
      "const onMessage = (text) => {\n  if (!muted) play(text)\n}",
      "const onMessage = useEffectEvent((text) => {\n  play(text)\n})",
      "const onMessage = useEffectEvent((text) => {\n  if (muted) play(text)\n})",
      "const onMessage = useEffectEvent(() => {\n  if (!muted) play()\n})",
    ],
  },
  "react/not-an-effect step 3": {
    right: [
      "const shown = names.filter((n) => {\n  return n.includes(text)\n})",
      "const shown = []\nfor (const n of names) {\n  if (n.includes(text)) shown.push(n)\n}",
    ],
    wrong: [
      "const [shown] = useState(names.filter((n) => n.includes(text)))",
      "const [shown, setShown] = React.useState(names)\nReact.useEffect(() => {\n  setShown(names.filter((n) => n.includes(text)))\n}, [text])",
      "const shown = names",
      "const shown = names.filter((n) => text.includes(n))",
    ],
  },
  "react/not-an-effect step 4": {
    right: [
      'say("Added " + name)\nsetCart([...cart, name])',
      "setCart((c) => [...c, name])\nsay(`Added ${name}`)",
    ],
    wrong: [
      "setCart([...cart, name])",
      "say(`Added ${name}`)",
      "cart.push(name)\nsay(`Added ${name}`)",
      'setCart([...cart, name])\nsay("Added")',
      "setCart([...cart, name])\nif (cart.length > 1) say(`Added ${name}`)",
    ],
  },
  "react/loading step 2": {
    right: [
      'useEffect(() => {\n  const load = async () => {\n    try {\n      const orders = await loadOrders()\n      setState({ is: "done", orders })\n    } catch (error) {\n      setState({ is: "failed", error })\n    }\n  }\n  load()\n}, [])',
      'useEffect(() => {\n  loadOrders()\n    .then((orders) => setState({ is: "done", orders }))\n    .catch((error) => setState({ is: "failed", error }))\n}, [])',
    ],
    wrong: [
      'loadOrders().then((orders) => setState({ is: "done", orders }))',
      'useEffect(() => {\n  loadOrders().then((orders) => setState({ is: "done", orders }))\n}, [])',
      'useEffect(() => {\n  setState({ is: "done", orders: loadOrders() })\n}, [])',
      'useEffect(() => {\n  loadOrders().then((orders) => setState({ is: "done" }))\n}, [])',
      "useEffect(() => {\n  loadOrders().then((orders) => setState(orders))\n}, [])",
      'useEffect(() => {\n  loadOrders().then(\n    (orders) => setState({ is: "done", orders }),\n    (error) => setState({ is: "failed", error })\n  )\n})',
      'useEffect(async () => {\n  try {\n    setState({ is: "done", orders: await loadOrders() })\n  } catch (error) {\n    setState({ is: "failed", error })\n  }\n}, [])',
    ],
  },
  "react/loading step 3": {
    right: [
      'const { is, orders } = state\nif (is === "loading") return <p>Loading</p>\nif (is === "failed") return <p>Couldn\'t load your orders</p>\nif (!orders.length) return <p>No orders yet</p>',
      'if (state.is === "failed") {\n  return <div>Couldn\'t load your orders</div>\n}\nif (state.is === "loading") {\n  return <div>Loading</div>\n}\nif (state.orders.length < 1) return <p>No orders yet</p>',
    ],
    wrong: [
      'if (state.orders.length === 0) return <p>No orders yet</p>\nif (state.is === "loading") return <p>Loading</p>\nif (state.is === "failed") return <p>Couldn\'t load your orders</p>',
      'if (state.is === "loading") return <p>Loading</p>\nif (state.is === "failed") return <p>Couldn\'t load your orders</p>',
      'if (state.is === "loading") return <p>Loading</p>\nif (state.is === "failed") return <p>{state.error.message}</p>\nif (state.orders.length === 0) return <p>No orders yet</p>',
    ],
  },
  "react/loading step 5": {
    right: [
      'function retry() {\n  setRound((r) => r + 1)\n  setState({ is: "loading" })\n}',
      'const retry = () => {\n  setRound(round + 1)\n  setState({ is: "loading" })\n}',
    ],
    wrong: [
      "const retry = () => setRound(round + 1)",
      'const retry = () => setState({ is: "loading" })',
      'const retry = () => {\n  setState({ is: "loading" })\n  setRound(1)\n}',
      'const retry = () => {\n  state.is = "loading"\n  setRound(round)\n}',
    ],
  },
  "react/late-answer step 3": {
    right: [
      "useEffect(() => {\n  let wanted = true\n  const load = async () => {\n    const books = await search(text)\n    if (wanted) setResults(books)\n  }\n  load()\n  return () => { wanted = false }\n}, [text])",
      "useEffect(() => {\n  const run = { old: false }\n  search(text).then((b) => run.old || setResults(b))\n  return () => void (run.old = true)\n}, [text])",
    ],
    wrong: [
      "useEffect(() => {\n  search(text).then(setResults)\n}, [text])",
      "useEffect(() => {\n  let old = false\n  search(text).then((books) => {\n    if (!old) setResults(books)\n  })\n  old = true\n}, [text])",
      "useEffect(() => {\n  let old = false\n  search(text).then((books) => {\n    if (!old) setResults(books)\n  })\n  return () => {\n    old = true\n  }\n}, [])",
      "useEffect(() => {\n  let old = false\n  search(text).then((books) => {\n    if (old) setResults(books)\n  })\n  return () => {\n    old = true\n  }\n}, [text])",
    ],
  },
  "react/late-answer step 5": {
    right: [
      "useEffect(() => {\n  let old = false\n  const wait = setTimeout(async () => {\n    const books = await search(text)\n    if (!old) setResults(books)\n  }, 300)\n  return () => {\n    clearTimeout(wait)\n    old = true\n  }\n}, [text])",
      ,
      "useEffect(() => {\n  const run = {}\n  run.id = setTimeout(() => {\n    search(text).then((b) => { if (!run.old) setResults(b) })\n  }, 300)\n  return () => {\n    clearTimeout(run.id)\n    run.old = true\n  }\n}, [text])",
    ].filter(Boolean),
    wrong: [
      "useEffect(() => {\n  let old = false\n  search(text).then((books) => {\n    if (!old) setResults(books)\n  })\n  return () => { old = true }\n}, [text])",
      "useEffect(() => {\n  setTimeout(() => {\n    search(text).then(setResults)\n  }, 300)\n}, [text])",
      "useEffect(() => {\n  const id = setTimeout(() => {\n    search(text)\n  }, 300)\n  return () => clearTimeout(id)\n}, [text])",
      "useEffect(() => {\n  let old = false\n  const id = setTimeout(() => {\n    if (!old) search(text).then(setResults)\n  }, 3000)\n  return () => {\n    old = true\n    clearTimeout(id)\n  }\n}, [text])",
      "useEffect(() => {\n  const id = setTimeout(() => {\n    search(text).then(setResults)\n  }, 300)\n  return () => clearTimeout(id)\n}, [text])",
    ],
  },
  "react/own-hook step 2": {
    right: [
      "function useToggle(start) {\n  const [on, setOn] = useState(start)\n  return [on, () => setOn((o) => !o)]\n}",
      "const useToggle = (first) => {\n  const [value, setValue] = useState(first)\n  function flip() {\n    setValue(!value)\n  }\n  return [value, flip]\n}",
    ],
    wrong: [
      "function useToggle(start) {\n  let on = start\n  const toggle = () => { on = !on }\n  return [on, toggle]\n}",
      "function useToggle(start) {\n  return useState(start)\n}",
      "function useToggle(start) {\n  const [on, setOn] = useState(start)\n  return { on, toggle: () => setOn(!on) }\n}",
      "function useToggle(start) {\n  const [on, setOn] = useState(false)\n  return [on, () => setOn(!on)]\n}",
      "function useToggle(start) {\n  const [on, setOn] = useState(start)\n  return [on, setOn(!on)]\n}",
    ],
  },
  "react/own-hook step 4": {
    right: [
      "function useSaved(key, start) {\n  const [value, setValue] = useState(() => localStorage.getItem(key) || start)\n  const save = (next) => {\n    setValue(next)\n    localStorage.setItem(key, next)\n  }\n  return [value, save]\n}",
      "function useSaved(key, start) {\n  const [value, setValue] = useState(() => {\n    const saved = localStorage.getItem(key)\n    return saved === null ? start : saved\n  })\n  useEffect(() => localStorage.setItem(key, value), [key, value])\n  return [value, setValue]\n}",
    ],
    wrong: [
      "function useSaved(key, start) {\n  return useState(start)\n}",
      "function useSaved(key, start) {\n  const [value, setValue] = useState(start)\n  useEffect(() => {\n    localStorage.setItem(key, value)\n  }, [key, value])\n  return [value, setValue]\n}",
      "function useSaved(key, start) {\n  const [value, setValue] = useState(localStorage.getItem(key))\n  useEffect(() => {\n    localStorage.setItem(key, value)\n  }, [key, value])\n  return [value, setValue]\n}",
      "function useSaved(key, start) {\n  const [value, setValue] = useState(() => localStorage.getItem(key) ?? start)\n  useEffect(() => {\n    localStorage.setItem(key, value)\n  }, [])\n  return [value, setValue]\n}",
    ],
  },
  "react/own-hook step 6": {
    right: [
      "function useLater(value, ms) {\n  const [late, setLate] = useState(value)\n  useEffect(() => {\n    const id = setTimeout(setLate, ms, value)\n    return () => clearTimeout(id)\n  }, [value, ms])\n  return late\n}",
      ,
      "const useLater = (now, wait) => {\n  const [old, setOld] = useState(now)\n  useEffect(() => {\n    const timer = setTimeout(() => { setOld(now) }, wait)\n    return () => { clearTimeout(timer) }\n  }, [now, wait])\n  return old\n}",
    ].filter(Boolean),
    wrong: [
      "function useLater(value, ms) {\n  return value\n}",
      "function useLater(value, ms) {\n  const [late, setLate] = useState(value)\n  useEffect(() => {\n    setTimeout(() => setLate(value), ms)\n  }, [value, ms])\n  return late\n}",
      "function useLater(value, ms) {\n  const [late, setLate] = useState(value)\n  setTimeout(() => setLate(value), ms)\n  return late\n}",
      "function useLater(value, ms) {\n  const [late, setLate] = useState(value)\n  useEffect(() => {\n    const id = setTimeout(() => setLate(value), ms)\n    return () => clearTimeout(id)\n  }, [])\n  return late\n}",
    ],
  },
  "react/context step 2": {
    right: [
      "const Avatar = () => {\n  const { name } = useContext(User)\n  return <p>Hi, {name}</p>\n}",
      "function Avatar() {\n  return <p>Hi, {useContext(User).name}</p>\n}",
    ],
    wrong: [
      "function Avatar({ user }) {\n  return <p>Hi, {user.name}</p>\n}",
      "function Avatar() {\n  return <p>Hi, {User.name}</p>\n}",
      "function Avatar() {\n  return <p>Hi, Ana</p>\n}",
      "function Avatar() {\n  const user = useContext(User)\n  return <p>Hi, {user}</p>\n}",
      "function Avatar() {\n  const user = useContext()\n  return <p>Hi, {user.name}</p>\n}",
    ],
  },
  "react/context step 3": {
    right: [
      '<Lang.Provider value={lang}>\n  <Text en="Hello" id="Halo" />\n  <Footer />\n</Lang.Provider>',
      '<Lang value={lang}>\n  <>\n    <Text id="Halo" en="Hello" />\n    <Footer />\n  </>\n</Lang>',
    ],
    wrong: [
      '<Text en="Hello" id="Halo" />\n<Footer />',
      '<Lang value={lang}>\n  <Text en="Hello" id="Halo" />\n</Lang>\n<Footer />',
      '<Lang value="lang">\n  <Text en="Hello" id="Halo" />\n  <Footer />\n</Lang>',
      '<Lang lang={lang}>\n  <Text en="Hello" id="Halo" />\n  <Footer />\n</Lang>',
      '<Text lang={lang} en="Hello" id="Halo" />\n<Footer lang={lang} />',
    ],
  },
  "react/context step 5": {
    right: [
      "return <Layout><Menu user={user} /></Layout>",
      "const menu = <Menu user={user} />\nreturn <Layout>{menu}</Layout>",
      "return <Layout children={<Menu user={user} />} />",
    ],
    wrong: [
      "return <Layout user={user}><Menu user={user} /></Layout>",
      "return <Layout user={user} />",
      "return <Layout><Menu /></Layout>",
      "return <><Layout /><Menu user={user} /></>",
      "return <Menu user={user} />",
    ],
  },
  "react/reducer step 2": {
    right: [
      'if (action.type === "added") {\n  const known = cart.find((i) => i.name === action.name)\n  if (!known) return cart.concat({ name: action.name, count: 1 })\n  return cart.map((i) => (i === known ? { ...i, count: i.count + 1 } : i))\n}',
      'if (action.type === "added") {\n  const { name } = action\n  const has = cart.filter((i) => i.name === name).length > 0\n  return has\n    ? cart.map((i) => (i.name === name ? { name, count: i.count + 1 } : i))\n    : [...cart, { name, count: 1 }]\n}',
    ],
    wrong: [
      'if (action.type === "added") return [...cart, { name: action.name, count: 1 }]',
      'if (action.type === "added") {\n  const known = cart.find((i) => i.name === action.name)\n  if (known) {\n    known.count = known.count + 1\n    return [...cart]\n  }\n  return [...cart, { name: action.name, count: 1 }]\n}',
      'if (action.type === "added") {\n  cart.push({ name: action.name, count: 1 })\n  return cart\n}',
      'if (action.type === "added") {\n  return cart.map((i) => i.name === action.name ? { ...i, count: i.count + 1 } : i)\n}',
    ],
  },
  "react/reducer step 3": {
    right: [
      '<button onClick={() => { dispatch({ song: "Bintang", type: "played" }) }}>Play</button>\n<button onClick={() => { dispatch({ type: "stopped" }) }}>Stop</button>',
      '<button type="button" onClick={() => dispatch({ type: "played", song: "Bintang" })}>Play</button><button type="button" onClick={() => dispatch({ type: "stopped" })}>Stop</button>',
    ],
    wrong: [
      '<button onClick={dispatch({ type: "played", song: "Bintang" })}>Play</button>\n<button onClick={dispatch({ type: "stopped" })}>Stop</button>',
      '<button onClick={() => dispatch("played")}>Play</button>\n<button onClick={() => dispatch("stopped")}>Stop</button>',
      '<button onClick={() => dispatch({ type: "played" })}>Play</button>\n<button onClick={() => dispatch({ type: "stopped" })}>Stop</button>',
      '<button onClick={() => dispatch({ type: "play", song: "Bintang" })}>Play</button>\n<button onClick={() => dispatch({ type: "stop" })}>Stop</button>',
    ],
  },
  "react/reducer step 5": {
    right: [
      'function reducer(state, { type, error, items }) {\n  switch (type) {\n    case "started":\n      return { is: "loading" }\n    case "failed":\n      return { is: "failed", error }\n    case "loaded":\n      return { is: "done", items }\n    default:\n      return state\n  }\n}',
      'const reducer = (state, action) => {\n  if (action.type === "started") {\n    return { is: "loading" }\n  } else if (action.type === "failed") {\n    return { error: action.error, is: "failed" }\n  } else if (action.type === "loaded") {\n    return { items: action.items, is: "done" }\n  }\n  return state\n}',
    ],
    wrong: [
      'function reducer(state, action) {\n  if (action.type === "started") return { ...state, is: "loading" }\n  if (action.type === "failed") return { ...state, is: "failed", error: action.error }\n  if (action.type === "loaded") return { ...state, is: "done", items: action.items }\n  return state\n}',
      'function reducer(state, action) {\n  if (action.type === "started") return { is: "loading" }\n  if (action.type === "failed") return { is: "failed", error: action.error }\n  if (action.type === "loaded") return { is: "done", items: action.items }\n}',
      'function reducer(state, action) {\n  if (action.type === "started") return { is: "loading" }\n  if (action.type === "failed") return { is: "failed" }\n  if (action.type === "loaded") return { is: "done" }\n  return state\n}',
    ],
  },
  "react/checkpoint-intermediate step 2": {
    right: [
      'const [state, setState] = useState({ is: "idle" })\nuseEffect(() => {\n  if (text === "") {\n    setState({ is: "idle" })\n    return\n  }\n  let old = false\n  setState({ is: "loading" })\n  search(text).then(\n    (books) => { if (!old) setState({ is: "done", books }) },\n    () => { if (!old) setState({ is: "failed" }) }\n  )\n  return () => { old = true }\n}, [text])\nreturn state',
      'const [done, setDone] = useState({})\nuseEffect(() => {\n  if (!text) return\n  let wanted = true\n  const run = async () => {\n    let next\n    try {\n      next = { is: "done", books: await search(text) }\n    } catch {\n      next = { is: "failed" }\n    }\n    if (wanted) setDone({ text, next })\n  }\n  run()\n  return () => { wanted = false }\n}, [text])\nif (!text) return { is: "idle" }\nreturn done.text === text ? done.next : { is: "loading" }',
    ],
    wrong: [
      'const [state, setState] = useState({ is: "idle" })\nuseEffect(() => {\n  if (text === "") {\n    setState({ is: "idle" })\n    return\n  }\n  setState({ is: "loading" })\n  search(text).then(\n    (books) => { setState({ is: "done", books }) },\n    () => { setState({ is: "failed" }) }\n  )\n}, [text])\nreturn state',
      'const [state, setState] = useState({ is: "idle" })\nuseEffect(() => {\n  let old = false\n  setState({ is: "loading" })\n  search(text).then(\n    (books) => { if (!old) setState({ is: "done", books }) },\n    () => { if (!old) setState({ is: "failed" }) }\n  )\n  return () => { old = true }\n}, [text])\nreturn state',
      'const [state, setState] = useState({ is: "idle" })\nuseEffect(() => {\n  if (text === "") return\n  let old = false\n  setState({ is: "loading" })\n  search(text).then(\n    (books) => { if (!old) setState({ is: "done", books }) },\n    () => { if (!old) setState({ is: "failed" }) }\n  )\n  return () => { old = true }\n}, [text])\nreturn state',
      'const [state, setState] = useState({ is: "idle" })\nuseEffect(() => {\n  if (text === "") {\n    setState({ is: "idle" })\n    return\n  }\n  let old = false\n  search(text).then(\n    (books) => { if (!old) setState({ is: "done", books }) },\n    () => { if (!old) setState({ is: "failed" }) }\n  )\n  return () => { old = true }\n}, [text])\nreturn state',
      'const [state, setState] = useState({ is: "idle" })\nuseEffect(() => {\n  if (text === "") {\n    setState({ is: "idle" })\n    return\n  }\n  let old = false\n  setState({ is: "loading" })\n  search(text).then(\n    (books) => { if (!old) setState({ is: "done", books }) },\n    () => { setState({ is: "failed" }) }\n  )\n  return () => { old = true }\n}, [text])\nreturn state',
    ],
  },
  "react/checkpoint-intermediate step 3": {
    right: [
      'const Results = ({ state: { is, books } }) => {\n  if (is === "loading") return <p>Searching</p>\n  if (is === "failed") return <p>The library doesn\'t answer</p>\n  if (is === "done")\n    return books.length ? (\n      <ul>{books.map((b) => <li key={b}>{b}</li>)}</ul>\n    ) : (\n      <p>Nothing found</p>\n    )\n  return null\n}',
      'function Results({ state }) {\n  return (\n    <>\n      {state.is === "loading" && <p>Searching</p>}\n      {state.is === "failed" && <p>The library doesn\'t answer</p>}\n      {state.is === "done" && state.books.length === 0 && <p>Nothing found</p>}\n      {state.is === "done" && state.books.length > 0 && (\n        <ul>{state.books.map((t, i) => <li key={i}>{t}</li>)}</ul>\n      )}\n    </>\n  )\n}',
    ],
    wrong: [
      'function Results({ state }) {\n  if (state.books.length === 0) return <p>Nothing found</p>\n  if (state.is === "loading") return <p>Searching</p>\n  return <ul>{state.books.map((t) => <li key={t}>{t}</li>)}</ul>\n}',
      'function Results({ state }) {\n  if (state.is === "idle") return null\n  if (state.is === "loading") return <p>Searching</p>\n  if (state.is === "failed") return <p>The library doesn\'t answer</p>\n  return <ul>{state.books.map((t) => <li key={t}>{t}</li>)}</ul>\n}',
      'function Results({ state }) {\n  if (state.is === "idle") return null\n  if (state.is === "loading") return <p>Searching</p>\n  if (state.is === "failed") return <p>The library doesn\'t answer</p>\n  if (state.books.length === 0) return <p>Nothing found</p>\n  return <ul>{state.books.map((t) => <li>{t}</li>)}</ul>\n}',
    ],
  },
  "react/checkpoint-intermediate step 4": {
    right: [
      'function reducer(titles, { type, title }) {\n  const rest = titles.filter((t) => t !== title)\n  if (type === "saved") return rest.length === titles.length ? [...titles, title] : titles\n  if (type === "removed") return rest\n  return titles\n}',
      'function reducer(state, action) {\n  switch (action.type) {\n    case "saved":\n      return state.includes(action.title) ? state : [...state, action.title]\n    case "removed":\n      return state.filter((t) => t !== action.title)\n    default:\n      return state\n  }\n}',
    ],
    wrong: [
      `function reducer(titles, action) {
  if (action.type === "saved") return titles.includes(action.title) ? titles : [...titles, action.title]
  if (action.type === "removed") return titles.slice(1)
  return titles
}`,
      'function reducer(titles, action) {\n  if (action.type === "saved") return [...titles, action.title]\n  if (action.type === "removed") return titles.filter((t) => t !== action.title)\n  return titles\n}',
      'function reducer(titles, action) {\n  if (action.type === "saved" && !titles.includes(action.title)) titles.push(action.title)\n  if (action.type === "removed") return titles.filter((t) => t !== action.title)\n  return titles\n}',
      'function reducer(titles, action) {\n  if (action.type === "saved") {\n    if (titles.includes(action.title)) return titles\n    return [...titles, action.title]\n  }\n  return titles.filter((t) => t !== action.title)\n}',
      'function reducer(titles, action) {\n  if (action.type === "saved") {\n    if (titles.includes(action.title)) return titles\n    return [...titles, action.title]\n  }\n  if (action.type === "removed") return titles.filter((t) => t === action.title)\n  return titles\n}',
    ],
  },
}
