// Other answers to the steps of Learn React. Every right one has to pass and every
// wrong one has to be refused.
export default {
  "react/components step 2": {
    right: [
      "return (<h1>Welcome to {shop}</h1>)",
      "return <h1>{`Welcome to ${shop}`}</h1>",
      'return <h1>{"Welcome to " + shop}</h1>',
      'return <h1 className="big">\n  Welcome to {shop}\n</h1>',
    ],
    wrong: [
      "<h1>Welcome to {shop}</h1>",
      "return <h1>Welcome to shop</h1>",
      "return <h1>Welcome to Warung Rina</h1>",
      "return <p>Welcome to {shop}</p>",
      'return "Welcome to " + shop',
      "return\n  <h1>Welcome to {shop}</h1>",
    ],
  },
  "react/components step 3": {
    right: [
      "const total = price * count\nreturn <p>Total: {total}</p>",
      "return <p>{`Total: ${count * price}`}</p>",
    ],
    wrong: [
      "return <p>Total: 24</p>",
      "return <p>Total: price * count</p>",
      "return <p>Total: {price} * {count}</p>",
      "return <p>Total: {price + count}</p>",
    ],
  },
  "react/components step 5": {
    right: [
      'return <><h2>{"Order " + number}</h2><p>{status}</p></>',
      "const title = <h2>Order {number}</h2>\nreturn <>\n{title}\n<p>{status}</p></>",
    ],
    wrong: [
      "return <h2>Order {number}</h2><p>{status}</p>",
      "return <div><h2>Order {number}</h2><p>{status}</p></div>",
      "return <><h2>Order {number}</h2></>\nreturn <p>{status}</p>",
      "return (\n<h2>Order {number}</h2>\n<p>{status}</p>\n)",
    ],
  },
  "react/props step 2": {
    right: [
      "function Person(props) {\n  return <article><h2>{props.name}</h2><p>{props.job}</p></article>\n}",
      "const Person = ({ job, name }) => (\n  <article>\n    <h2>{name}</h2>\n    <p>{job}</p>\n  </article>\n)",
    ],
    wrong: [
      "function Person(name, job) {\n  return <article><h2>{name}</h2><p>{job}</p></article>\n}",
      "function Person({ name, job }) {\n  return <article><p>{name}</p><p>{job}</p></article>\n}",
      "function Person({ name, job }) {\n  <article><h2>{name}</h2><p>{job}</p></article>\n}",
      "function Person() {\n  return <article><h2>Ana</h2><p>Nurse</p></article>\n}",
      "function person({ name, job }) {\n  return <article><h2>{name}</h2><p>{job}</p></article>\n}",
    ],
  },
  "react/props step 4": {
    right: [
      "return (\n  <Price sale={tea.onSale} amount={tea.cost} />\n)",
      "const { cost, onSale } = tea\nreturn <Price amount={cost} sale={onSale}></Price>",
    ],
    wrong: [
      "return <Price cost={tea.cost} onSale={tea.onSale} />",
      'return <Price amount="tea.cost" sale="tea.onSale" />',
      "return <Price tea={tea} />",
      "return <Price amount={8} sale={true} />",
      "return <Price {...tea} />",
    ],
  },
  "react/props step 5": {
    right: [
      "function Box(props) {\n  return <section><h2>{props.title}</h2>{props.children}</section>\n}",
      "const Box = ({ children, title }) => <section>\n<h2>{title}</h2>\n{children}\n</section>",
    ],
    wrong: [
      "function Box({ title }) {\n  return <section><h2>{title}</h2></section>\n}",
      "function Box({ title, children }) {\n  return <section>{children}<h2>{title}</h2></section>\n}",
      "function Box({ title, children }) {\n  return <section><h2>{title}</h2>children</section>\n}",
      "function Box({ title, child }) {\n  return <section><h2>{title}</h2>{child}</section>\n}",
    ],
  },
  "react/show-or-not step 2": {
    right: [
      "{stock === 0 ? <p>Sold out</p> : null}",
      "{!stock && <p>Sold out</p>}",
      '{stock < 1 && (\n  <p className="gone">Sold out</p>\n)}',
    ],
    wrong: [
      "<p>Sold out</p>",
      "{stock > 0 && <p>Sold out</p>}",
      "{stock && <p>Sold out</p>}",
      "stock === 0 && <p>Sold out</p>",
      '<p>{stock === 0 ? "Sold out" : ""}</p>\n<p>x</p>',
    ],
  },
  "react/show-or-not step 4": {
    right: [
      "if (count === 0) return <p>Be the first to write one</p>\nreturn <p>{count} reviews</p>",
      "return count ? <p>{count} reviews</p> : <p>Be the first to write one</p>",
      "return <p>{count === 0 ? 'Be the first to write one' : count + ' reviews'}</p>",
    ],
    wrong: [
      "return <p>{count} reviews</p>",
      "return <p>{count && `${count} reviews`}</p>",
      'return <p>{count > 0 ? "Be the first to write one" : `${count} reviews`}</p>',
      'return <p>{count > 0 ? "12 reviews" : "Be the first to write one"}</p>',
    ],
  },
  "react/show-or-not step 5": {
    right: [
      "if (order === undefined) {\n  return <p>Loading</p>\n}",
      "if (!order) return (<p>Loading</p>)",
    ],
    wrong: [
      "return <p>Loading</p>",
      "if (order) return <p>Loading</p>",
      "{!order && <p>Loading</p>}",
      "if (!order) <p>Loading</p>",
    ],
  },
  "react/press step 2": {
    right: [
      "return <button onClick={() => ring()}>Ring</button>",
      'return (\n  <button type="button" onClick={ring}>\n    Ring\n  </button>\n)',
    ],
    wrong: [
      "return <button onClick={ring()}>Ring</button>",
      "return <button>Ring</button>",
      "return <button onclick={ring}>Ring</button>",
      "return <div onClick={ring}>Ring</div>",
      "return <button onClick={() => ring}>Ring</button>",
      'return <button onClick="ring">Ring</button>',
    ],
  },
  "react/press step 5": {
    right: [
      '<button onClick={() => { onRemove(id) }}>{"Remove " + name}</button>',
      "<button aria-label={`Remove ${name}`} onClick={() => onRemove(id)}>Remove</button>",
      "<button onClick={function () { onRemove(id) }}>Remove {name}</button>",
    ],
    wrong: [
      "<button onClick={onRemove(id)}>Remove {name}</button>",
      "<button onClick={onRemove}>Remove {name}</button>",
      "<button onClick={() => onRemove(id)}>Remove</button>",
      "<button onClick={() => onRemove(name)}>Remove {name}</button>",
      "<button onClick={() => onRemove}>Remove {name}</button>",
      '<div role="button" onClick={() => onRemove(id)}>Remove {name}</div>',
    ],
  },
  "react/state step 3": {
    right: [
      "let [likes, setLikes] = useState(0)",
      "const pair = useState(0)\nconst likes = pair[0]\nconst setLikes = pair[1]",
    ],
    wrong: [
      "let likes = 0\nconst setLikes = (n) => { likes = n }",
      "const { likes, setLikes } = useState(0)",
      "const [setLikes, likes] = useState(0)",
      "const [likes, setLikes] = useState()",
      "const likes = useState(0)",
    ],
  },
  "react/state step 4": {
    right: [
      "{open ? <button onClick={() => setOpen(false)}>Hide answer</button> : <button onClick={() => setOpen(true)}>Show answer</button>}",
      '<button aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? "Hide" : "Show"} answer</button>',
      '<button onClick={() => { setOpen(!open) }}>{open && "Hide answer"}{!open && "Show answer"}</button>',
    ],
    wrong: [
      '<button onClick={() => setOpen(true)}>{open ? "Hide answer" : "Show answer"}</button>',
      "<button onClick={() => setOpen(!open)}>Show answer</button>",
      '<button onClick={setOpen(!open)}>{open ? "Hide answer" : "Show answer"}</button>',
      '<button onClick={() => { open = !open }}>{open ? "Hide answer" : "Show answer"}</button>',
      '<button onClick={() => setOpen(!open)}>{open ? "Show answer" : "Hide answer"}</button>',
      '<div role="button" onClick={() => setOpen(!open)}>{open ? "Hide answer" : "Show answer"}</div>',
    ],
  },
  "react/state step 6": {
    right: [
      "<button onClick={() => setSeats(seats + 1)} disabled={seats >= 4}>Add</button>",
      "<button disabled={!(seats < 4)} onClick={() => setSeats((s) => s + 1)}>Add</button>",
    ],
    wrong: [
      "<button onClick={() => setSeats(seats + 1)}>Add</button>",
      "<button disabled onClick={() => setSeats(seats + 1)}>Add</button>",
      "<button disabled={seats > 4} onClick={() => setSeats(seats + 1)}>Add</button>",
      "<button disabled={seats === 3} onClick={() => setSeats(seats + 1)}>Add</button>",
      "<button onClick={() => { if (seats < 4) setSeats(seats + 1) }}>Add</button>",
    ],
  },
  "react/snapshot step 3": {
    right: [
      "setCount((count) => count + 1)",
      "setCount((n) => {\n  return n + 1\n})",
    ],
    wrong: [
      "setCount(count + 1)",
      "setCount(count++)",
      "setCount((c) => { c + 1 })",
      "setCount((c) => count + 1)",
      "setCount(1)",
    ],
  },
  "react/snapshot step 5": {
    right: [
      "setCount(count + 1)\nsave(count + 1)",
      "save(count + 1)\nsetCount((c) => c + 1)",
    ],
    wrong: [
      "setCount(count + 1)\nsave(count)",
      "save(count + 1)",
      "setCount((c) => c + 1)\nsave(count)",
      "count = count + 1\nsetCount(count)\nsave(count)",
      "setCount((c) => {\n  save(c + 1)\n  return c + 1\n})",
    ],
  },
  "react/new-not-changed step 2": {
    right: [
      "setGuests((g) => [...g, name])",
      "setGuests(guests.concat(name))",
      "const next = [...guests]\nnext.push(name)\nsetGuests(next)",
    ],
    wrong: [
      "guests.push(name)\nsetGuests(guests)",
      "guests.push(name)",
      "setGuests([guests, name])",
      "setGuests([...guests, guests.push(name)])",
      "setGuests([name, ...guests])",
      "setGuests(guests.push(name))",
      "guests.push(name)\nsetGuests([...guests])",
    ],
  },
  "react/new-not-changed step 4": {
    right: [
      "setProfile({ ...profile, city })",
      "setProfile((p) => ({ ...p, city: city }))",
      "setProfile({ name: profile.name, city: city, phone: profile.phone })",
    ],
    wrong: [
      "profile.city = city\nsetProfile(profile)",
      "setProfile({ city: city })",
      "setProfile({ city: city, ...profile })",
      "setProfile(city)",
      "setProfile({ profile, city: city })",
      "profile.city = city\nsetProfile({ ...profile })",
    ],
  },
  "react/new-not-changed step 5": {
    right: [
      "setItems((all) => all.filter((x) => x.id !== id))",
      "const rest = items.filter((item) => {\n  return item.id !== id\n})\nsetItems(rest)",
    ],
    wrong: [
      "setItems(items.filter((item) => item.id === id))",
      "items.filter((item) => item.id !== id)",
      "items.splice(id, 1)\nsetItems(items)",
      "setItems(items.filter((item) => item !== id))",
      "items.splice(items.findIndex((i) => i.id === id), 1)\nsetItems([...items])",
    ],
  },
  "react/new-not-changed step 6": {
    right: [
      "setItems(items.map((i) => i.id !== id ? i : { ...i, done: !i.done }))",
      "const next = items.map((item) => {\n  if (item.id === id) return { ...item, done: !item.done }\n  return item\n})\nsetItems(next)",
    ],
    wrong: [
      "const item = items.find((i) => i.id === id)\nitem.done = !item.done\nsetItems([...items])",
      "setItems(items.map((item) => { if (item.id === id) item.done = !item.done\nreturn item }))",
      "setItems(items.map((item) => ({ ...item, done: !item.done })))",
      "setItems(items.map((item) => item.id === id ? { ...item, done: true } : item))",
      "setItems(items.filter((item) => item.id === id))",
      "setItems(items.map((item) => { if (item.id === id) return { ...item, done: !item.done } }))",
    ],
  },
  "react/fields step 2": {
    right: [
      '<label htmlFor="n">Name</label>\n<input id="n" value={name} onChange={(e) => setName(e.target.value)} />',
      '<input aria-label="Name" value={name} onChange={(e) => { setName(e.target.value) }} />',
      '<label>\n  Name <input type="text" value={name} onInput={(e) => setName(e.target.value)} />\n</label>',
    ],
    wrong: [
      `<label>
  Name
  <input onChange={(e) => setName(e.target.value)} />
</label>`,
      "<label>Name <input value={name} /></label>",
      "Name <input value={name} onChange={(e) => setName(e.target.value)} />",
      "<label>Name <input value={name} onChange={(e) => setName(e)} /></label>",
      "<label>Name <input value={name} onChange={setName(name)} /></label>",
      "<label>Name</label><input value={name} onChange={(e) => setName(e.target.value)} />",
      '<label>Name <input value="name" onChange={(e) => setName(e.target.value)} /></label>',
    ],
  },
  "react/fields step 4": {
    right: [
      '<p role="status">{text.length < 8 ? `${8 - text.length} to go` : ""}</p>',
      '<p role="status">\n  {text.length < 8 && <>{8 - text.length} to go</>}\n</p>',
      '<div role="status">{8 - text.length > 0 && 8 - text.length + " to go"}</div>',
    ],
    wrong: [
      '{text.length < 8 && <p role="status">{8 - text.length} to go</p>}',
      '<p role="status">{8 - text.length} to go</p>',
      "<p>{text.length < 8 && `${8 - text.length} to go`}</p>",
      '<p role="status">{text.length < 8 && `${text.length} to go`}</p>',
      '<p role="status">{text.length <= 8 && `${8 - text.length} to go`}</p>',
    ],
  },
  "react/fields step 5": {
    right: [
      'onAdd(text)\nsetText("")\ne.preventDefault()',
      "e.preventDefault()\nsetText('')\nonAdd(text)",
    ],
    wrong: [
      'onAdd(text)\nsetText("")',
      "e.preventDefault()\nonAdd(text)",
      'e.preventDefault()\nsetText("")',
      'e.preventDefault\nonAdd(text)\nsetText("")',
      'e.preventDefault()\nonAdd(text)\ntext = ""',
    ],
  },
  "react/keys step 2": {
    right: [
      "{guests.map(({ id, name }) => <li key={id}>{name}</li>)}",
      "{guests.map((guest) => {\n  return <li key={`guest-${guest.id}`}>{guest.name}</li>\n})}",
    ],
    wrong: [
      "{guests.map((guest) => <li>{guest.name}</li>)}",
      "{guests.map((guest) => { <li key={guest.id}>{guest.name}</li> })}",
      "{guests.map((guest) => <li key={guest.name}>{guest.name}</li>)}",
      "guests.map((guest) => <li key={guest.id}>{guest.name}</li>)",
      "{guests.map((guest) => <li key={guest.id}>{guest}</li>)}",
      "{guests.map((guest, index) => <li key={index}>{guest.name}</li>)}",
      "{guests.map((guest) => <li key={Math.random()}>{guest.name}</li>)}",
    ],
  },
  "react/keys step 4": {
    right: [
      "<li key={guest.id}>{guest.name}<NoteField name={guest.name} /></li>",
      "<li key={`g${guest.id}`}>\n  {guest.name}\n  <NoteField name={guest.name} />\n</li>",
    ],
    wrong: [
      "<li key={guests.indexOf(guest)}>{guest.name}<NoteField name={guest.name} /></li>",
      "<li>{guest.name}<NoteField name={guest.name} /></li>",
      "<li key={Math.random()}>{guest.name}<NoteField name={guest.name} /></li>",
      "<li>{guest.name}<NoteField key={guest.id} name={guest.name} /></li>",
      "<li key={guest.id}>{guest.name}<NoteField /></li>",
    ],
  },
  "react/keys step 6": {
    right: [
      "<MessageBox name={person.name} key={person.name} />",
      '{person.id === 1 ? <MessageBox key="a" name="Ana" /> : <MessageBox key="b" name="Budi" />}',
    ],
    wrong: [
      "<MessageBox name={person.name} />",
      '<MessageBox key="box" name={person.name} />',
      "<MessageBox id={person.id} name={person.name} />",
      "<MessageBox key={person} name={person.name} />",
      "<MessageBox key={Math.random()} name={person.name} />",
    ],
  },
  "react/lift-it-up step 2": {
    right: [
      "<Search onChange={(t) => setText(t)} value={text} />\n<Results text={text} />",
      "<Search value={text} onChange={setText}></Search><Results text={text}></Results>",
    ],
    wrong: [
      "<Search />\n<Results />",
      "<Search value={text} />\n<Results text={text} />",
      "<Search text={text} setText={setText} />\n<Results text={text} />",
      "<Search value={text} onChange={setText(text)} />\n<Results text={text} />",
      "<Search value={text} onChange={(e) => setText(e.target.value)} />\n<Results text={text} />",
      "<Results text={text} />\n<Search value={text} onChange={setText} />",
    ],
  },
  "react/lift-it-up step 4": {
    right: [
      '\nfunction Toggle({ label, on, onChange }) {\n  return <label><input type="checkbox" checked={on} onChange={() => onChange(!on)} /> {label}</label>\n}',
      'function Toggle(props) {\n  return <label>{props.label}<input type="checkbox" checked={props.on} onChange={(e) => props.onChange(e.target.checked)} /></label>\n}',
    ],
    wrong: [
      'function Toggle({ label, on, onChange }) {\n  return <label><input type="checkbox" checked={on} onChange={onChange} /> {label}</label>\n}',
      'function Toggle({ label, on, onChange }) {\n  return <label><input type="checkbox" checked={on} onChange={(e) => onChange(e.target.value)} /> {label}</label>\n}',
      'function Toggle({ label, on, onChange }) {\n  return <div><input type="checkbox" checked={on} onChange={() => onChange(!on)} /> {label}</div>\n}',
      'function Toggle({ label }) {\n  const [on, setOn] = useState(false)\n  return <label><input type="checkbox" checked={on} onChange={() => setOn(!on)} /> {label}</label>\n}',
      'function Toggle({ label, on, onChange }) {\n  return <label><input type="checkbox" checked={on} onChange={() => onChange(true)} /> {label}</label>\n}',
      'function Toggle({ label, on, onChange }) {\n  return <><input type="checkbox" checked={on} onChange={() => onChange(!on)} /> {label}</>\n}',
    ],
  },
  "react/checkpoint-basic step 2": {
    right: [
      'function Thing({ thing: { id, name, packed }, onToggle }) {\n  return <li><label><input type="checkbox" checked={packed} onChange={() => onToggle(id)} />{name}</label></li>\n}',
      'const Thing = (props) => <li>\n<input type="checkbox" aria-label={props.thing.name} checked={props.thing.packed} onChange={() => props.onToggle(props.thing.id)} /> {props.thing.name}\n</li>',
    ],
    wrong: [
      `import { useState } from "react"
function Thing({ thing, onToggle }) {
  const [on, setOn] = useState(thing.packed)
  return (
    <li>
      <label>
        <input type="checkbox" checked={on} onChange={() => { setOn(!on); onToggle(thing.id) }} />
        {thing.name}
      </label>
    </li>
  )
}`,
      `function Thing({ thing, onToggle }) {
  return (
    <li>
      <label>
        <input type="checkbox" defaultChecked={thing.packed} onChange={() => onToggle(thing.id)} />
        {thing.name}
      </label>
    </li>
  )
}`,
      'function Thing({ thing, onToggle }) {\n  return <li><label><input type="checkbox" checked={thing.packed} onChange={onToggle(thing.id)} />{thing.name}</label></li>\n}',
      'function Thing({ thing, onToggle }) {\n  return <li><label><input type="checkbox" checked={thing.packed} onChange={onToggle} />{thing.name}</label></li>\n}',
      'function Thing({ thing, onToggle }) {\n  return <li><input type="checkbox" checked={thing.packed} onChange={() => onToggle(thing.id)} />{thing.name}</li>\n}',
      'function Thing({ thing, onToggle }) {\n  return <li><label><input type="checkbox" onChange={() => onToggle(thing.id)} />{thing.name}</label></li>\n}',
      "function Thing({ thing, onToggle }) {\n  return <li onClick={() => onToggle(thing.id)}>{thing.name}</li>\n}",
    ],
  },
  "react/checkpoint-basic step 3": {
    right: [
      'e.preventDefault()\nif (name) {\n  onAdd(name)\n  setName("")\n}',
      'e.preventDefault()\nif (name.trim() === "") return\nsetName("")\nonAdd(name.trim())',
    ],
    wrong: [
      'e.preventDefault()\nonAdd(name)\nsetName("")',
      'if (name === "") return\ne.preventDefault()\nonAdd(name)\nsetName("")',
      'e.preventDefault()\nif (name === "") return\nonAdd(name)',
      'if (name !== "") {\n  onAdd(name)\n  setName("")\n}',
    ],
  },
  "react/checkpoint-basic step 4": {
    right: [
      "function add(name) {\n  setThings((all) => [...all, { id: newId(), name, packed: false }])\n}\nfunction toggle(id) {\n  setThings((all) => all.map((t) => (t.id === id ? { ...t, packed: !t.packed } : t)))\n}",
      "const add = (name) => setThings(things.concat({ id: newId(), name, packed: false }))\nconst toggle = (id) => {\n  const next = things.map((t) => {\n    if (t.id !== id) return t\n    return { ...t, packed: !t.packed }\n  })\n  setThings(next)\n}",
    ],
    wrong: [
      `const add = (name) => setThings([...things, { id: things.length + 1, name, packed: false }])
const toggle = (id) => setThings(things.map((t) => (t.id === id ? { ...t, packed: !t.packed } : t)))`,
      "const add = (name) => {\n  things.push({ id: newId(), name, packed: false })\n  setThings(things)\n}\nconst toggle = (id) => {\n  setThings(things.map((t) => (t.id === id ? { ...t, packed: !t.packed } : t)))\n}",
      "const add = (name) => {\n  setThings([...things, name])\n}\nconst toggle = (id) => {\n  setThings(things.map((t) => (t.id === id ? { ...t, packed: !t.packed } : t)))\n}",
      "const add = (name) => {\n  setThings([...things, { id: newId(), name, packed: false }])\n}\nconst toggle = (id) => {\n  setThings(things.map((t) => (t.id === id ? { ...t, packed: true } : t)))\n}",
      "const add = (name) => {\n  setThings([...things, { id: newId, name, packed: false }])\n}\nconst toggle = (id) => {\n  things[id - 1].packed = !things[id - 1].packed\n  setThings(things)\n}",
      "const add = (name) => {\n  setThings([...things, { id: newId(), name, packed: false }])\n}\nconst toggle = (id) => {\n  const t = things.find((t) => t.id === id)\n  t.packed = !t.packed\n  setThings([...things])\n}",
    ],
  },
  "react/checkpoint-basic step 5": {
    right: [
      "return (\n  <ul>\n    {things.map((t) => (hide && t.packed ? null : <Thing key={t.id} thing={t} onToggle={onToggle} />))}\n    {things.filter((t) => !hide || !t.packed).length === 0 && <li>Nothing to show</li>}\n  </ul>\n)",
      "const shown = hide ? things.filter((t) => !t.packed) : things\nif (shown.length === 0) return <ul><li>Nothing to show</li></ul>\nreturn <ul>{shown.map((t) => <Thing key={t.id} thing={t} onToggle={onToggle} />)}</ul>",
    ],
    wrong: [
      "return <ul>{things.map((t) => <Thing key={t.id} thing={t} onToggle={onToggle} />)}</ul>",
      "const shown = things.filter((t) => !t.packed)\nreturn <ul>{shown.map((t) => <Thing key={t.id} thing={t} onToggle={onToggle} />)}{shown.length === 0 && <li>Nothing to show</li>}</ul>",
      "const shown = things.filter((t) => !hide || !t.packed)\nreturn <ul>{shown.map((t) => <Thing key={t.id} thing={t} onToggle={onToggle} />)}</ul>",
      "const shown = things.filter((t) => !hide || !t.packed)\nreturn <ul>{shown.map((t, i) => <Thing key={i} thing={t} onToggle={onToggle} />)}{shown.length === 0 && <li>Nothing to show</li>}</ul>",
      "const [shown] = useState(things)\nreturn <ul>{shown.map((t) => <Thing key={t.id} thing={t} onToggle={onToggle} />)}{shown.length === 0 && <li>Nothing to show</li>}</ul>",
    ],
  },
}
