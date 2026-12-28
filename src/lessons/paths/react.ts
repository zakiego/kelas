import { defineLevel, definePath } from "../types"
import { advanced } from "./react-advanced"
import { intermediate } from "./react-intermediate"

const STATE = 'import { useState } from "react"\n\n'

// What a step prints about the buttons, fields and text of a page is written here as
// code, because it's the same few lines again and again.
const cards = `console.log(app.all("article").map(app.text).join("\\n"))
console.log("Headings: " + (app.all("heading").map(app.text).join(", ") || "none"))`

const THING = `${STATE}function Thing({ thing, onToggle }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={thing.packed}
          onChange={() => onToggle(thing.id)}
        />
        {thing.name}
      </label>
    </li>
  )
}`

const basic = defineLevel({
  id: "basic",
  goal: "build a small list app that adds, ticks and filters, and works with a keyboard",
  needs:
    "JavaScript Intermediate up to Take it apart, HTML and CSS Basic up to Every field has a label",
  lessons: [
    {
      slug: "components",
      title: "A screen is a function",
      summary: "Give back what should be on the page",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Same ink, same print",
          body: "A React component is a function that gives back what should be on the screen. It's like a rubber stamp: the same ink gives the same print, every time. What it gives back looks like HTML and is called JSX. Curly braces are a window to JavaScript, for a name, a number or a whole calculation.",
          code: {
            lang: "jsx",
            src: 'function Welcome() {\n  const name = "Ana"\n  return <h1>Hi, {name}</h1>\n}\n\n// On the page, <Welcome /> is now a heading: Hi, Ana',
          },
        },
        {
          kind: "write",
          title: "The sign outside",
          prompt:
            "Every page of the shop starts with `<Sign />`. Make it give back an `h1` that says Welcome to, and then the name in `shop`",
          lang: "jsx",
          before: 'function Sign() {\n  const shop = "Warung Rina"',
          after: "}",
          solution: "  return <h1>Welcome to {shop}</h1>",
          expected: "Heading: Welcome to Warung Rina",
          app: "<Sign />",
          sim: 'const h = app.get("heading")\nconsole.log(h ? "Heading: " + app.text(h) : "No heading. On screen: " + (app.line() || "nothing"))',
          cases: [
            {
              when: "the shop is called Toko Budi",
              before: 'function Sign() {\n  const shop = "Toko Budi"',
              expected: "Heading: Welcome to Toko Budi",
            },
          ],
          hints: [
            "The function runs, but it doesn't give anything back yet",
            "Welcome in the reading step has the same shape. The words go between the tags, and the name comes from a variable",
            "return an h1 with the words Welcome to in it, and then shop in curly braces",
          ],
        },
        {
          kind: "write",
          title: "Let it do the math",
          prompt:
            "Give back a paragraph, a `p`, that says Total: and then what all the tea costs together. The price and the count can change, so let the component work it out",
          lang: "jsx",
          before: "function Cart() {\n  const price = 8\n  const count = 3",
          after: "}",
          solution: "  return <p>Total: {price * count}</p>",
          expected: "Total: 24",
          app: "<Cart />",
          sim: 'console.log(app.line() || "Nothing on screen")',
          cases: [
            {
              when: "someone buys 4 for 5 each",
              before: "function Cart() {\n  const price = 5\n  const count = 4",
              expected: "Total: 20",
            },
          ],
          hints: [
            "Outside curly braces everything is just text, also a calculation",
            "A whole calculation fits in the braces, not only a name",
            "return a p with Total: in it, and then price times count in curly braces",
          ],
        },
        {
          kind: "quiz",
          title: "Two at once",
          question: "What does this component put on the page?",
          code: {
            lang: "jsx",
            src: "function Order() {\n  return (\n    <h2>Order 7</h2>\n    <p>Ready</p>\n  )\n}",
          },
          options: [
            "Both, one under the other",
            "Only Ready, because it's last",
            "Nothing. The code doesn't even run",
          ],
          answer: 2,
          why: "return hands back one thing, and these are two next to each other. Put them in one parent, or between <> and </>. That's a fragment: it holds things together and adds nothing to the page",
        },
        {
          kind: "write",
          title: "Hold them together",
          prompt:
            "Give back an `h2` that says Order and the number, and under it a `p` with the status. Don't put a `div` around them, because the page doesn't need that box",
          lang: "jsx",
          before:
            'function Order() {\n  const number = 7\n  const status = "Ready"',
          after: "}",
          solution:
            "  return (\n    <>\n      <h2>Order {number}</h2>\n      <p>{status}</p>\n    </>\n  )",
          expected: "Order 7\nReady\nOn the page: h2, p",
          app: "<Order />",
          sim: 'console.log(app.screen() || "Nothing on screen")\nconsole.log("On the page: " + app.query("#root > *").map((n) => n.localName).join(", "))',
          cases: [
            {
              when: "order 12 is on its way",
              before:
                'function Order() {\n  const number = 12\n  const status = "On its way"',
              expected: "Order 12\nOn its way\nOn the page: h2, p",
            },
          ],
          hints: [
            "You need two tags, and return takes one thing",
            "The answer of the last question says what holds things together without a box",
            "return ( then <>, the h2, the p, </> and )",
          ],
        },
        {
          kind: "quiz",
          title: "A small letter",
          question:
            "Someone writes `<sign />` instead of `<Sign />`. What do they see?",
          options: [
            "The same sign, because letter case doesn't matter in tags",
            "Nothing. React puts an empty tag called sign on the page",
            "An error that sign isn't defined",
          ],
          answer: 1,
          why: "The first letter tells React what it is. A small one is a tag for the browser, like p. A capital one is a component of yours. The browser knows no sign tag, so it shows an empty one",
        },
      ],
    },
    {
      slug: "props",
      title: "Handing things down",
      summary: "One component for ten people",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A form with blanks",
          body: "Copy a card ten times, and one change means ten edits. Make one component instead, like a form with blanks, and hand it what's different. Those inputs are called props. You write them like attributes, and they arrive as one object that you can take apart right away. Text goes in quotes, everything else in curly braces.",
          code: {
            lang: "jsx",
            src: 'function Seat({ name, row }) {\n  return <p>{name} sits in row {row}</p>\n}\n\nfunction Bus() {\n  return (\n    <>\n      <Seat name="Ana" row={4} />\n      <Seat name="Budi" row={12} />\n    </>\n  )\n}',
          },
        },
        {
          kind: "write",
          title: "One card for everyone",
          prompt:
            "`Team` uses a component called `Person`, and nobody wrote it yet. It gets a `name` and a `job`, and gives back an `article` with the name in an `h2` and the job in a `p`",
          lang: "jsx",
          after:
            'function Team() {\n  return (\n    <>\n      <Person name="Ana" job="Nurse" />\n      <Person name="Budi" job="Cook" />\n    </>\n  )\n}',
          solution:
            "function Person({ name, job }) {\n  return (\n    <article>\n      <h2>{name}</h2>\n      <p>{job}</p>\n    </article>\n  )\n}",
          expected: "Ana Nurse\nBudi Cook\nHeadings: Ana, Budi",
          app: "<Team />",
          sim: cards,
          cases: [
            {
              when: "Citra the pilot is the only one",
              after:
                'function Team() {\n  return <Person name="Citra" job="Pilot" />\n}',
              expected: "Citra Pilot\nHeadings: Citra",
            },
          ],
          hints: [
            "It's a function like any other. What comes in, and what goes back?",
            "Seat in the reading step takes its props apart between the parentheses. Yours gives back one article with two tags in it",
            "function Person with { name, job } between the parentheses. It returns an article, with name in an h2 and job in a p",
          ],
        },
        {
          kind: "quiz",
          title: "Quotes or braces",
          question: "What does this show?",
          code: {
            lang: "jsx",
            src: 'function Shipping({ price }) {\n  return <p>{price + 5}</p>\n}\n\n<Shipping price="20" />',
          },
          options: ["25", "205", "An error, because price has to be a number"],
          answer: 1,
          why: 'Between quotes it\'s always text, and "20" + 5 glues the two together. A number goes in braces: price={20}',
        },
        {
          kind: "write",
          title: "Hand it over",
          prompt:
            "`Shelf` knows everything about the `tea`. Give back a `Price` for it, so it shows the right amount and says when it's on sale",
          lang: "jsx",
          before:
            'function Price({ amount, sale }) {\n  return <p>{amount} {sale ? "(sale)" : ""}</p>\n}\n\nfunction Shelf() {\n  const tea = { cost: 8, onSale: true }',
          after: "}",
          solution: "  return <Price amount={tea.cost} sale={tea.onSale} />",
          expected: "8 (sale)",
          app: "<Shelf />",
          sim: 'console.log(app.line() || "Nothing on screen")',
          cases: [
            {
              when: "the tea costs 20 and isn't on sale",
              before:
                'function Price({ amount, sale }) {\n  return <p>{amount} {sale ? "(sale)" : ""}</p>\n}\n\nfunction Shelf() {\n  const tea = { cost: 20, onSale: false }',
              expected: "20",
            },
          ],
          hints: [
            "Price only knows what you hand it, and it has its own names for the two things",
            "Look between the parentheses of Price for the names, and in tea for the values. Values from a variable need braces",
            "return a Price with amount set to tea.cost and sale set to tea.onSale, both in curly braces",
          ],
        },
        {
          kind: "write",
          title: "Whatever goes inside",
          prompt:
            "What you put between a component's own tags arrives as a prop called `children`. Write `Box`: a `section` with the `title` in an `h2`, and under it whatever somebody put inside",
          lang: "jsx",
          after:
            'function Page() {\n  return (\n    <>\n      <Box title="Today">\n        <p>Closes at 5</p>\n      </Box>\n      <Box title="Menu">\n        <p>Tea</p>\n        <p>Cake</p>\n      </Box>\n    </>\n  )\n}',
          solution:
            "function Box({ title, children }) {\n  return (\n    <section>\n      <h2>{title}</h2>\n      {children}\n    </section>\n  )\n}",
          expected: "Today: Closes at 5\nMenu: Tea, Cake",
          app: "<Page />",
          sim: 'for (const box of app.query("section")) {\n  const [top, ...rest] = box.children\n  console.log(top?.localName === "h2" ? app.text(top) + ": " + (rest.map(app.text).join(", ") || "nothing") : "No h2 at the top")\n}\nif (!app.query("section").length) console.log("No section on screen")',
          cases: [
            {
              when: "the box holds a button",
              after:
                'function Page() {\n  return (\n    <Box title="Help">\n      <button>Call us</button>\n    </Box>\n  )\n}',
              expected: "Help: Call us",
            },
          ],
          hints: [
            "Box doesn't know what will be inside it, and it doesn't have to",
            "children is a prop like title. Take it out in the same place, and put it where the content belongs",
            "function Box with { title, children }. It returns a section with the h2, and then children in curly braces",
          ],
        },
        {
          kind: "quiz",
          title: "Shouting names",
          question:
            "Two components on the page get the same `user`. One of them does this before it draws. What's the trouble?",
          code: {
            lang: "jsx",
            src: "function Badge({ user }) {\n  user.name = user.name.toUpperCase()\n  return <p>{user.name}</p>\n}",
          },
          options: [
            "The other one can show capitals too, depending on who draws first",
            "None, because every component gets its own copy",
            "React stops with an error",
          ],
          answer: 0,
          why: "Props hand over the same object, not a copy. So never change them. Work out a new value: const loud = user.name.toUpperCase()",
        },
      ],
    },
    {
      slug: "show-or-not",
      title: "Show it or not",
      summary: "Tags that only show sometimes",
      minutes: 8,
      blocks: [
        {
          kind: "read",
          title: "On stage or not",
          body: "Think of a stage manager with a list of rules. `sick && <p>…</p>` sends the tag on stage when `sick` is true, and leaves the stage empty when it's false. `sick ? a : b` always sends one of the two. And an `if` with its own `return` ends the show early. `false`, `null` and `undefined` show nothing at all.",
          code: {
            lang: "jsx",
            src: 'function Mail({ online, unread }) {\n  return (\n    <>\n      <p>{online ? "Online" : "Offline"}</p>\n      {unread > 0 && <p>{unread} new</p>}\n    </>\n  )\n}',
          },
        },
        {
          kind: "write",
          title: "Sold out",
          prompt:
            "Under the name of the product, show a `p` that says Sold out, but only when `stock` is 0",
          lang: "jsx",
          before:
            "function Product({ name, stock }) {\n  return (\n    <article>\n      <h2>{name}</h2>",
          after: "    </article>\n  )\n}",
          solution: "      {stock === 0 && <p>Sold out</p>}",
          expected: "Tea · Sold out\nCake",
          app: '<><Product name="Tea" stock={0} /><Product name="Cake" stock={5} /></>',
          sim: 'for (const card of app.query("article")) console.log(card.children.map(app.text).join(" · "))',
          cases: [
            {
              when: "there's one cup of tea left",
              app: '<Product name="Tea" stock={1} />',
              expected: "Tea",
            },
          ],
          hints: [
            "It's there in one case, and not at all in the other",
            "In the reading step, the line about unread mail does this. What has to be true here?",
            "In curly braces: stock === 0, then &&, then the p",
          ],
        },
        {
          kind: "quiz",
          title: "The lonely sign",
          question:
            "Nobody wrote to you, so `messages` is an empty list. What does this show?",
          code: {
            lang: "jsx",
            src: "function Inbox({ messages }) {\n  return <div>{messages.length && <p>You have mail</p>}</div>\n}",
          },
          options: ["Nothing", "You have mail", "0"],
          answer: 2,
          why: "&& gives back its left side when that counts as false. That's the number 0, and React shows numbers. Ask a real yes or no question: messages.length > 0",
        },
        {
          kind: "write",
          title: "Be the first",
          prompt:
            "Give back a `p` that says how many reviews there are, like 12 reviews. When there are none yet, it says Be the first to write one",
          lang: "jsx",
          before: "function Reviews({ count }) {",
          after: "}",
          solution:
            '  return <p>{count > 0 ? `${count} reviews` : "Be the first to write one"}</p>',
          expected: "12 reviews\nBe the first to write one",
          app: "<><Reviews count={12} /><Reviews count={0} /></>",
          sim: 'console.log(app.screen() || "Nothing on screen")',
          cases: [
            {
              when: "there are 3 reviews",
              app: "<Reviews count={3} />",
              expected: "3 reviews",
            },
          ],
          hints: [
            "There's always a sentence, and which one depends on count",
            "One of two is what the question mark and the colon are for. An if with two returns works too",
            "return a p. In its braces: is count over 0? Then the count with reviews behind it, and after the colon the other sentence",
          ],
        },
        {
          kind: "write",
          title: "Not here yet",
          prompt:
            "When this page opens, `order` is still `undefined`, and that crashes all of it. Until there is one, show a `p` that says Loading",
          lang: "jsx",
          before: "function Order({ order }) {",
          after:
            "  return (\n    <p>\n      {order.name}: {order.total}\n    </p>\n  )\n}",
          solution: "  if (!order) return <p>Loading</p>",
          expected: "When it opens: Loading\nA second later: Ana: 40",
          app: "<Order />",
          sim: 'console.log("When it opens: " + (app.line() || "nothing"))\nawait app.draw(<Order order={{ name: "Ana", total: 40 }} />)\nconsole.log("A second later: " + (app.line() || "nothing"))',
          hints: [
            "The last lines ask for order.name. They must not run without an order",
            "A function stops at its first return. So what has to happen above the one that's there?",
            "if there's no order, return the p that says Loading",
          ],
        },
      ],
    },
    {
      slug: "press",
      title: "Do something on a press",
      summary: "Hand over a function, don't call it",
      minutes: 7,
      blocks: [
        {
          kind: "read",
          title: "Leave your number",
          body: "At a busy counter you leave your phone number, and they call when it's ready. A button works like that. You hand it a function, and React calls it when somebody presses. `onClick={save}` leaves the number. `onClick={save()}` makes the call yourself, while the page is still being drawn.",
          code: {
            lang: "jsx",
            src: 'function Save() {\n  const save = () => console.log("Saved")\n  return <button onClick={save}>Save</button>\n}',
          },
        },
        {
          kind: "write",
          title: "Ring the bell",
          prompt:
            "Give back a button that says Ring, and calls `ring` every time somebody presses it",
          lang: "jsx",
          before: 'function Bell() {\n  const ring = () => console.log("Ding")',
          after: "}",
          solution: "  return <button onClick={ring}>Ring</button>",
          expected: "The page is open\nDing\nDing",
          app: "<Bell />",
          sim: 'console.log("The page is open")\nawait app.press("Ring")\nawait app.press("Ring")',
          hints: [
            "The bell must stay quiet until the first press",
            "Hand over ring itself. What do parentheses behind it do?",
            "return a button with onClick set to ring in curly braces, and Ring between its tags",
          ],
        },
        {
          kind: "quiz",
          title: "Too soon",
          question: "What happens with this button?",
          code: {
            lang: "jsx",
            src: '<button onClick={console.log("Bought")}>Buy</button>',
          },
          options: [
            "It prints Bought on every press",
            "It prints Bought when the page is drawn, and a press does nothing",
            "It prints Bought on the first press only",
          ],
          answer: 1,
          why: "The braces run what's inside them during the draw. console.log gives back undefined, and that's what the button gets. Wrap it in a function: () => console.log(\"Bought\")",
        },
        {
          kind: "quiz",
          title: "It looks like one",
          question:
            "A teammate made this and gave it the looks of a button. A click on it works. Who can't pay?",
          code: {
            lang: "jsx",
            src: "<div onClick={pay}>Pay</div>",
          },
          options: [
            "People who use a keyboard or a screen reader",
            "People on a phone",
            "Nobody. A click is a click",
          ],
          answer: 0,
          why: "Tab skips a div, Enter does nothing on it, and a screen reader reads it as plain text. A real button does all of that by itself, and you can still style it",
        },
        {
          kind: "write",
          title: "Which one",
          prompt:
            "Every row gets the same `onRemove`, and it wants the `id` of the row that has to go. Write the button. It says Remove and then the name, so a screen reader can tell the rows apart",
          lang: "jsx",
          before:
            "function Row({ id, name, onRemove }) {\n  return (\n    <li>\n      {name}",
          after: "    </li>\n  )\n}",
          solution:
            "      <button onClick={() => onRemove(id)}>Remove {name}</button>",
          expected: "The page is open\nremove 2\nremove 1",
          app: '<ul><Row id={1} name="Tea" onRemove={(id) => console.log("remove " + id)} /><Row id={2} name="Cake" onRemove={(id) => console.log("remove " + id)} /></ul>',
          sim: 'console.log("The page is open")\nawait app.press("Remove Cake")\nawait app.press("Remove Tea")',
          hints: [
            "The button needs a function that waits for the press and only then calls onRemove",
            "You can't write onRemove(id) right away, because that's a call. What can you put around it?",
            "onClick gets an arrow function without inputs, and that one calls onRemove with id",
          ],
        },
      ],
    },
    {
      slug: "state",
      title: "What React remembers",
      summary: "The number that never moved",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A notebook per component",
          body: "React calls your function again for every draw, and then its variables start over. To remember something, a component needs state: a page in a notebook that React keeps. `useState(0)` gives you what's written there now, and a function that writes something new. Writing asks React for a new draw, and that draw reads the new page.",
          figure: "notebook",
          code: {
            lang: "jsx",
            src: 'import { useState } from "react"\n\nfunction Counter() {\n  const [count, setCount] = useState(0)\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Pressed {count} times\n    </button>\n  )\n}',
          },
        },
        {
          kind: "quiz",
          title: "The number that never moved",
          question:
            "You press this button five times, and it keeps saying 0. Why?",
          code: {
            lang: "jsx",
            src: "function Counter() {\n  let count = 0\n  return (\n    <button onClick={() => { count = count + 1 }}>\n      {count}\n    </button>\n  )\n}",
          },
          options: [
            "Nothing tells React to draw again",
            "count has to be a const",
            "A button can't change a variable outside its own function",
          ],
          answer: 0,
          why: "The presses do change count, and it really is 5 now. Nobody sees it, because the screen is still the first draw. And a new draw would start at let count = 0 again",
        },
        {
          kind: "write",
          title: "Count the likes",
          prompt:
            "The button uses `likes` and `setLikes`, but they don't exist yet. Make them, starting at 0",
          lang: "jsx",
          before: `${STATE}function Photo() {`,
          after:
            "  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      Like ({likes})\n    </button>\n  )\n}",
          solution: "  const [likes, setLikes] = useState(0)",
          expected: "Open: Like (0)\nPress: Like (1)\nPress: Like (2)",
          app: "<Photo />",
          sim: 'const says = () => app.all("button").map(app.text).join()\nconsole.log("Open: " + says())\nfor (let i = 0; i < 2; i++) {\n  await app.press(app.get("button"))\n  console.log("Press: " + says())\n}',
          hints: [
            "The component has to remember this between two draws",
            "useState gives back a list of two things. The reading step takes it apart in one line",
            "const, then [likes, setLikes], and on the other side useState with 0 in it",
          ],
        },
        {
          kind: "write",
          title: "Show the answer",
          prompt:
            "Write the button of this question. It says Show answer, and Hide answer once the answer is there. Every press goes from one to the other",
          lang: "jsx",
          before: `${STATE}function Question() {\n  const [open, setOpen] = useState(false)\n  return (\n    <section>\n      <h2>Do you deliver?</h2>`,
          after:
            "      {open && <p>Yes, on weekdays</p>}\n    </section>\n  )\n}",
          solution:
            '      <button onClick={() => setOpen(!open)}>\n        {open ? "Hide answer" : "Show answer"}\n      </button>',
          expected:
            "Do you deliver? · [Show answer]\nDo you deliver? · [Hide answer] · Yes, on weekdays\nDo you deliver? · [Show answer]",
          app: "<Question />",
          sim: 'const line = () => console.log(app.line())\nline()\nawait app.press("Show answer")\nline()\nawait app.press("Hide answer")\nline()',
          hints: [
            "open already decides if the answer shows. The button has to change it, and read it too",
            "The new value is always the other one. And the words are one of two, like in Show it or not",
            "onClick gets a function that calls setOpen with !open. Between the tags, open picks one of the two texts",
          ],
        },
        {
          kind: "quiz",
          title: "Two on one page",
          question:
            "The page has two of the Photo from before: `<Photo />` and `<Photo />`. You press the first one three times. What does the second one say?",
          options: [
            "Like (3), because it's the same component",
            "Like (0), because each one has its own notebook",
            "Like (1), because it draws once more",
          ],
          answer: 1,
          why: "State belongs to one spot on the page, not to the function. Two of the same component never know about each other. That's also why useState always goes at the top of a component, never in an if or below a return: React finds each page by its place in the row",
        },
        {
          kind: "write",
          title: "Four at most",
          prompt:
            "Write the button under the number. It says Add and takes one more seat, but it can't be pressed anymore when there are 4. A button with `disabled={true}` can't be pressed",
          lang: "jsx",
          before: `${STATE}function Tickets() {\n  const [seats, setSeats] = useState(2)\n  return (\n    <>\n      <p>{seats} seats</p>`,
          after: "    </>\n  )\n}",
          solution:
            "      <button disabled={seats >= 4} onClick={() => setSeats(seats + 1)}>\n        Add\n      </button>",
          expected:
            "2 seats, press Add\n3 seats, press Add\n4 seats, Add is off",
          app: "<Tickets />",
          sim: 'for (let i = 0; i < 4; i++) {\n  const add = app.get("button", "Add")\n  if (!add) __fail("noButton", "Add")\n  const seats = app.text(app.query("p")[0])\n  if (add.disabled) { console.log(seats + ", Add is off"); break }\n  console.log(seats + ", press Add")\n  await app.press("Add")\n}',
          hints: [
            "Two things: what a press does, and when the button is off",
            "disabled takes a yes or no, so it can be a question about seats. It doesn't need state of its own",
            "A button with disabled set to seats >= 4, and an onClick that calls setSeats with seats + 1",
          ],
        },
      ],
    },
    {
      slug: "snapshot",
      title: "State is a snapshot",
      summary: "The count that's one behind",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "A picture of one moment",
          body: "Every draw is a picture of one moment. A function made in that draw only knows its own numbers, also when it runs much later. `setCount` doesn't change the picture, it asks for a new one. When the next number builds on the last one, give `setCount` a function. React calls it with the newest number. Only do math in there, nothing else.",
          figure: "snapshot",
          code: {
            lang: "jsx",
            src: "// In this picture, count is 0\nsetCount(count + 1) // asks for 1\nsetCount(count + 1) // asks for 1 again\n\nsetCount((c) => c + 1) // whatever it is by now, plus 1",
          },
        },
        {
          kind: "quiz",
          title: "Right after",
          question: "`count` is 0, and somebody presses. What's printed?",
          code: {
            lang: "jsx",
            src: "const onPress = () => {\n  setCount(count + 1)\n  console.log(count)\n}",
          },
          options: ["1", "undefined, because React is still busy", "0"],
          answer: 2,
          why: "count is a const in this draw, so it can't change. setCount only asks for the next draw, and there it's 1",
        },
        {
          kind: "write",
          title: "Three at once",
          prompt:
            "Add 1 works, but Add 3 also adds only 1. Write the inside of `addOne`, so it's right however often it's called",
          lang: "jsx",
          before: `${STATE}function Boxes() {\n  const [count, setCount] = useState(0)\n  const addOne = () => {`,
          after:
            "  }\n  const addThree = () => {\n    addOne()\n    addOne()\n    addOne()\n  }\n  return (\n    <>\n      <p>{count} in total</p>\n      <button onClick={addOne}>Add 1</button>\n      <button onClick={addThree}>Add 3</button>\n    </>\n  )\n}",
          solution: "    setCount((c) => c + 1)",
          expected: "Add 1: 1 in total\nAdd 3: 4 in total\nAdd 3: 7 in total",
          app: "<Boxes />",
          sim: 'for (const name of ["Add 1", "Add 3", "Add 3"]) {\n  await app.press(name)\n  console.log(name + ": " + app.text(app.query("p")[0]))\n}',
          hints: [
            "All three calls happen in the same picture, so count is the same number in each of them",
            "The last line of the reading step doesn't use count at all. Who hands it the number?",
            "Call setCount with a small function: it gets the newest number and gives back one more",
          ],
        },
        {
          kind: "quiz",
          title: "Three seconds later",
          question:
            "You're writing to Ana, you press Send, and within three seconds you switch to Budi. What does it print?",
          code: {
            lang: "jsx",
            src: 'function Chat() {\n  const [to, setTo] = useState("Ana")\n\n  const send = () => {\n    setTimeout(() => {\n      console.log("Sent to " + to)\n    }, 3000)\n  }\n  // …\n}',
          },
          options: ["Sent to Budi", "Sent to Ana", "Both, one after the other"],
          answer: 1,
          why: "send was made in the picture where to is Ana, and it keeps that. Here you're glad it does: the message goes to whoever you were writing to",
        },
        {
          kind: "write",
          title: "One behind",
          prompt:
            "Every press adds one and calls `save` with the new number. The old version always saved one too few. Write the inside of `add`",
          lang: "jsx",
          before: `${STATE}const save = (n) => console.log("Saved " + n)\n\nfunction Steps() {\n  const [count, setCount] = useState(0)\n  const add = () => {`,
          after:
            "  }\n  return <button onClick={add}>{count} steps</button>\n}",
          solution:
            "    const next = count + 1\n    setCount(next)\n    save(next)",
          expected: "Saved 1\nOn screen: 1 steps\nSaved 2\nOn screen: 2 steps",
          app: "<Steps />",
          sim: 'for (let i = 0; i < 2; i++) {\n  await app.press(app.get("button"))\n  console.log("On screen: " + app.text(app.get("button")))\n}',
          hints: [
            "After setCount, count is still the old number",
            "You know the new number before React does. Where can you keep it for a moment?",
            "Put count + 1 in a const, and give that same const to setCount and to save",
          ],
        },
      ],
    },
    {
      slug: "new-not-changed",
      title: "Hand React a new one",
      summary: "The list that changed and never showed it",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "The same envelope",
          body: "Hand React an envelope, and it only checks one thing: is this the same envelope as last time? Then nothing happened, and it won't open it. Putting something extra in the old envelope doesn't count. So never change the list or the object in state. Make a new one with the change in it, like you learned with the three dots.",
          code: {
            lang: "jsx",
            src: 'items.push("Tea")\nsetItems(items) // the same list, so no new draw\n\nsetItems([...items, "Tea"]) // a new list',
          },
        },
        {
          kind: "write",
          title: "One more guest",
          prompt:
            "Write the inside of `add`. It puts the `name` at the end of the list, and the page shows it right away",
          lang: "jsx",
          before: `${STATE}function Guests() {\n  const [guests, setGuests] = useState(["Ana"])\n  const add = (name) => {`,
          after:
            '  }\n  return (\n    <>\n      <p>{guests.join(", ")}</p>\n      <button onClick={() => add("Budi")}>Budi</button>\n      <button onClick={() => add("Citra")}>Citra</button>\n    </>\n  )\n}',
          solution: "    setGuests([...guests, name])",
          expected: "Press Citra: Ana, Citra\nPress Budi: Ana, Citra, Budi",
          app: "<Guests />",
          sim: 'for (const name of ["Citra", "Budi"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + app.text(app.query("p")[0]))\n}',
          hints: [
            "push changes the old list, and React won't look at that one again",
            "Start a new list with everything of the old one in it. What goes behind that?",
            "Call setGuests with square brackets: first ...guests, then name",
          ],
        },
        {
          kind: "quiz",
          title: "A to Z",
          question:
            "This button should put the names in order. Nothing happens on the screen. Why?",
          code: {
            lang: "jsx",
            src: "const sortNames = () => {\n  const sorted = names.sort()\n  setNames(sorted)\n}",
          },
          options: [
            "sort needs a function that compares two names",
            "setNames has to be called before sort",
            "sort changes names itself and gives that same list back",
          ],
          answer: 2,
          why: "A new variable isn't a new list. sort and reverse work on the list you have. toSorted gives you a new one, and so does [...names].sort()",
        },
        {
          kind: "write",
          title: "A new city",
          prompt:
            "Ana moved. Write the inside of `move`, so the page shows the new `city` and nothing else of the `profile` changes",
          lang: "jsx",
          before: `${STATE}function Profile() {\n  const [profile, setProfile] = useState({\n    name: "Ana",\n    city: "Solo",\n    phone: "0812",\n  })\n  const move = (city) => {`,
          after:
            '  }\n  return (\n    <>\n      <p>{profile.name}, {profile.city}, {profile.phone}</p>\n      <button onClick={() => move("Malang")}>Malang</button>\n      <button onClick={() => move("Medan")}>Medan</button>\n    </>\n  )\n}',
          solution: "    setProfile({ ...profile, city: city })",
          expected:
            "Press Malang: Ana, Malang, 0812\nPress Medan: Ana, Medan, 0812",
          app: "<Profile />",
          sim: 'for (const name of ["Malang", "Medan"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + app.text(app.query("p")[0]))\n}',
          hints: [
            "setProfile replaces everything. What you leave out is gone",
            "First everything the profile had, then what's different. The last one of the same name wins",
            "Call setProfile with a new object: ...profile first, and then city",
          ],
        },
        {
          kind: "write",
          title: "Off the list",
          prompt:
            "Write the inside of `remove`. The thing with this `id` disappears, and the rest stays",
          lang: "jsx",
          before: `${STATE}function Cart() {\n  const [items, setItems] = useState([\n    { id: 1, name: "Tea" },\n    { id: 2, name: "Cake" },\n    { id: 3, name: "Rice" },\n  ])\n  const remove = (id) => {`,
          after:
            "  }\n  return items.map((item) => (\n    <button key={item.id} onClick={() => remove(item.id)}>\n      Remove {item.name}\n    </button>\n  ))\n}",
          solution: "    setItems(items.filter((item) => item.id !== id))",
          expected:
            "Press Remove Cake: Remove Tea, Remove Rice\nPress Remove Tea: Remove Rice",
          app: "<Cart />",
          sim: 'for (const name of ["Remove Cake", "Remove Tea"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + (app.all("button").map(app.text).join(", ") || "nothing left"))\n}',
          hints: [
            "You need a new list with everything except one",
            "filter keeps what you say yes to. Which ones do you want to keep?",
            "Call setItems with items.filter, and keep every item whose id isn't this id",
          ],
        },
        {
          kind: "write",
          title: "Tick, and undo",
          prompt:
            "Write the rest of `toggle`. It turns `done` around for the thing with this `id`. Undo puts the old list back, so the old list has to stay the way it was",
          lang: "jsx",
          before: `${STATE}function Todo() {\n  const [items, setItems] = useState([\n    { id: 1, name: "Tea", done: false },\n    { id: 2, name: "Cake", done: true },\n  ])\n  const [old, setOld] = useState(items)\n  const toggle = (id) => {\n    setOld(items)`,
          after:
            '  }\n  return (\n    <>\n      {items.map((item) => (\n        <label key={item.id}>\n          <input\n            type="checkbox"\n            checked={item.done}\n            onChange={() => toggle(item.id)}\n          />\n          {item.name}\n        </label>\n      ))}\n      <button onClick={() => setItems(old)}>Undo</button>\n    </>\n  )\n}',
          solution:
            "    setItems(\n      items.map((item) =>\n        item.id === id ? { ...item, done: !item.done } : item\n      )\n    )",
          expected:
            "Press Tea: Tea yes, Cake yes\nPress Undo: Tea no, Cake yes\nPress Cake: Tea no, Cake no\nPress Undo: Tea no, Cake yes",
          app: "<Todo />",
          sim: 'for (const name of ["Tea", "Undo", "Cake", "Undo"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + app.all("checkbox").map((b) => app.name(b) + (app.ticked(b) ? " yes" : " no")).join(", "))\n}',
          hints: [
            "One item changes and the others stay, so you get a list of the same length",
            "map can give back the same item, or a new one with done turned around. If you write item.done = …, the old list changes with it",
            "In map: when item.id is this id, give back { ...item, done: !item.done }, and otherwise item. Hand the result to setItems",
          ],
        },
      ],
    },
    {
      slug: "fields",
      title: "Who holds the text",
      summary: "The field that refused to be typed in",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "It has to ask first",
          body: "A plain field keeps its own text. Give it a `value`, and your state holds the text instead, like a guard at the door. Every letter has to ask: `onChange` gets the new text in `e.target.value`, and only when you put it in state does the letter come in. So your code always knows what's typed.",
          code: {
            lang: "jsx",
            src: 'const [city, setCity] = useState("")\n\n<label>\n  City\n  <input\n    value={city}\n    onChange={(e) => setCity(e.target.value)}\n  />\n</label>',
          },
        },
        {
          kind: "write",
          title: "The name tag",
          prompt:
            "Write a field with the label Name that always shows what's in `name`. What somebody types goes into `name`, so the tag under it follows along",
          lang: "jsx",
          before: `${STATE}function NameTag() {\n  const [name, setName] = useState("")\n  return (\n    <>`,
          after: "      <p>Hello, {name}</p>\n    </>\n  )\n}",
          solution:
            "      <label>\n        Name\n        <input\n          value={name}\n          onChange={(e) => setName(e.target.value)}\n        />\n      </label>",
          expected:
            "Type An: the field says An, the tag says Hello, An\nType a: the field says Ana, the tag says Hello, Ana",
          app: "<NameTag />",
          sim: 'for (const text of ["An", "a"]) {\n  await app.type("Name", text)\n  console.log("Type " + text + ": the field says " + (app.value("Name") || "nothing") + ", the tag says " + app.text(app.query("p").at(-1)))\n}',
          cases: [
            {
              when: "the name starts as Ana",
              before: `${STATE}function NameTag() {\n  const [name, setName] = useState("Ana")\n  return (\n    <>`,
              expected:
                "Type An: the field says AnaAn, the tag says Hello, AnaAn\nType a: the field says AnaAna, the tag says Hello, AnaAna",
            },
          ],
          hints: [
            "The field shows what's in name, and tells you when somebody types",
            "Two props on the input, like in the reading step. And the word Name belongs in a label, with the input inside it",
            "A label with Name and an input in it. The input has value={name}, and an onChange that calls setName with e.target.value",
          ],
        },
        {
          kind: "quiz",
          title: "It won't type",
          question:
            "Somebody types their name here, and nothing appears. What's wrong?",
          code: {
            lang: "jsx",
            src: 'const [name, setName] = useState("")\n\n<input value={name} />',
          },
          options: [
            'The input needs type="text"',
            "name never changes, and the field shows name",
            "useState can't hold text",
          ],
          answer: 1,
          why: "You hold the text, and nobody lets the letters in. React even warns about it: a value needs an onChange. Do you only want a first text that people can change? Then use defaultValue",
        },
        {
          kind: "write",
          title: "How many to go",
          prompt:
            'A password needs 8 characters. Until it has them, say how many are missing, like 5 to go. Put it in a `p` with `role="status"`. A screen reader reads out what changes in there, but only when the `p` was on the page before. So it always stays, and it\'s empty when nothing is missing',
          lang: "jsx",
          before: `${STATE}function Password() {\n  const [text, setText] = useState("")\n  return (\n    <>\n      <label>\n        Password\n        <input\n          type="password"\n          value={text}\n          onChange={(e) => setText(e.target.value)}\n        />\n      </label>`,
          after: "    </>\n  )\n}",
          solution:
            '      <p role="status">\n        {text.length < 8 && `${8 - text.length} to go`}\n      </p>',
          expected: "0 typed: 8 to go\n3 typed: 5 to go\n8 typed: empty",
          app: "<Password />",
          sim: 'let typed = 0\nlet first\nfor (const text of ["", "abc", "defgh"]) {\n  await app.type("Password", text)\n  typed += text.length\n  const note = app.get("status")\n  first ??= note\n  console.log(typed + " typed: " + (!note ? "no p with that role" : note !== first ? "another p" : app.text(note) || "empty"))\n}',
          hints: [
            "You already know the text, so you can work this out. No extra state",
            "The p is always there. What's in it depends on text.length, and how many are missing is a small calculation",
            'A p with role="status". In it, in braces: text.length < 8, then &&, then a text with 8 - text.length and the words to go',
          ],
        },
        {
          kind: "write",
          title: "Send it",
          prompt:
            "A browser that sends a form loads a new page, and then all state is gone. `e.preventDefault()` stops that. Write the inside of `send`: stay on the page, give the text to `onAdd`, and empty the field for the next one",
          lang: "jsx",
          before: `${STATE}function NoteForm({ onAdd }) {\n  const [text, setText] = useState("")\n  const send = (e) => {`,
          after:
            "  }\n  return (\n    <form onSubmit={send}>\n      <label>\n        Note\n        <input\n          value={text}\n          onChange={(e) => setText(e.target.value)}\n        />\n      </label>\n      <button>Add</button>\n    </form>\n  )\n}",
          solution: '    e.preventDefault()\n    onAdd(text)\n    setText("")',
          expected:
            "Added: buy tea\nThe field is empty\nAdded: call Budi\nThe field is empty",
          app: '<NoteForm onAdd={(text) => console.log("Added: " + text)} />',
          sim: 'const field = () => console.log(app.value("Note") ? "The field says " + app.value("Note") : "The field is empty")\nawait app.type("Note", "buy tea")\nawait app.press("Add")\nfield()\nawait app.type("Note", "call Budi")\nawait app.key("Enter", "Note")\nfield()',
          hints: [
            "Three things happen, one after the other, and one of them is about the browser",
            "Who holds the text of the field? To empty the field, change that",
            "Call e.preventDefault(), then onAdd with text, then setText with an empty text",
          ],
        },
      ],
    },
    {
      slug: "keys",
      title: "Which one is which",
      summary: "The list that mixes up its notes",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Name tags, not places",
          body: "You make a list with `map`. For the next draw, React has to know which old row is which new one. Without a name tag it goes by place: first is first, second is second. Then somebody new comes in at the top, and gets the coat of whoever was first. A `key` is the name tag. Take it from your data.",
          figure: "name-tags",
          code: {
            lang: "jsx",
            src: "<ul>\n  {songs.map((song) => (\n    <li key={song.id}>{song.title}</li>\n  ))}\n</ul>",
          },
        },
        {
          kind: "write",
          title: "The guest list",
          prompt:
            "Fill the list with one `li` for every guest, with the name in it. React has to be able to tell them apart",
          lang: "jsx",
          before:
            'const guests = [\n  { id: 11, name: "Ana" },\n  { id: 12, name: "Budi" },\n]\n\nfunction Guests() {\n  return (\n    <ul>',
          after: "    </ul>\n  )\n}",
          solution:
            "      {guests.map((guest) => (\n        <li key={guest.id}>{guest.name}</li>\n      ))}",
          expected:
            "- Ana\n- Budi\nZul comes in at the top: everybody keeps their own row",
          app: "<Guests />",
          sim: 'console.log(app.screen() || "Nothing on screen")\nconst rows = app.query("li").map((row) => [row, row.textContent])\nguests.unshift({ id: 99, name: "Zul" })\nawait app.draw(<Guests />)\nconst same = rows.length && rows.every(([row, text]) => row.isConnected && row.textContent === text) && !app.warnings().length\nconsole.log("Zul comes in at the top: " + (same ? "everybody keeps their own row" : "the rows get mixed up"))',
          cases: [
            {
              when: "there are two guests called Dewi",
              before:
                'const guests = [\n  { id: 4, name: "Dewi" },\n  { id: 9, name: "Dewi" },\n]\n\nfunction Guests() {\n  return (\n    <ul>',
              expected:
                "- Dewi\n- Dewi\nZul comes in at the top: everybody keeps their own row",
            },
          ],
          hints: [
            "One guest goes in, one li comes out. You know a method for that",
            "It's JavaScript inside JSX, so it needs braces. And every li needs something no other guest has",
            "In braces: guests.map with a function that gives back an li, with key set to guest.id and the name inside",
          ],
        },
        {
          kind: "quiz",
          title: "The note that moved",
          question:
            "Every row has its own field. You type `nuts` next to Ana, who's first. Then Zul is added at the top. Where's your note now?",
          code: {
            lang: "jsx",
            src: '{guests.map((guest, index) => (\n  <li key={index}>\n    {guest.name} <input aria-label="Note" />\n  </li>\n))}',
          },
          options: [
            "Next to Zul",
            "Still next to Ana",
            "Gone, because the list is new",
          ],
          answer: 0,
          why: "The index says a place, not a person. Row 0 was Ana and is Zul now, so React keeps the field of row 0 and only changes the name next to it",
        },
        {
          kind: "write",
          title: "Keep the note",
          prompt:
            "Write the row: the guest's name and a `NoteField` for that guest, in an `li`. A note has to stay with its guest when somebody is added at the top",
          lang: "jsx",
          before: `${STATE}function NoteField({ name }) {\n  const [note, setNote] = useState("")\n  return (\n    <input\n      aria-label={"Note for " + name}\n      value={note}\n      onChange={(e) => setNote(e.target.value)}\n    />\n  )\n}\n\nfunction Guests() {\n  const [guests, setGuests] = useState([\n    { id: 11, name: "Ana" },\n    { id: 12, name: "Budi" },\n  ])\n  const add = () => setGuests([{ id: 13, name: "Zul" }, ...guests])\n  return (\n    <>\n      <button onClick={add}>Add Zul</button>\n      <ul>\n        {guests.map((guest) => (`,
          after: "        ))}\n      </ul>\n    </>\n  )\n}",
          solution:
            "          <li key={guest.id}>\n            {guest.name} <NoteField name={guest.name} />\n          </li>",
          expected:
            "Type nuts for Ana\nPress Add Zul\nZul: nothing\nAna: nuts\nBudi: nothing",
          app: "<Guests />",
          sim: 'await app.type("Note for Ana", "nuts")\nconsole.log("Type nuts for Ana")\nawait app.press("Add Zul")\nconsole.log("Press Add Zul")\nfor (const row of app.all("listitem")) {\n  const field = row.querySelector("input")\n  console.log(row.textContent.trim() + ": " + (field?.value || "nothing"))\n}',
          hints: [
            "The note is state inside NoteField. React decides which NoteField belongs to whom",
            "The key goes on the outermost tag you give back in map. What does every guest have that never changes?",
            "An li with key={guest.id}. Inside it guest.name in braces, and a NoteField with name={guest.name}",
          ],
        },
        {
          kind: "sort",
          title: "A good name tag",
          question: "Which keys keep every row's state with the right row?",
          groups: ["Keeps it right", "Mixes it up"],
          items: [
            {
              text: "The id the database gave each order",
              group: 0,
              why: "It belongs to one order and stays the same, wherever that order stands",
            },
            {
              text: "The index, in a list people can drag into another order",
              group: 1,
              why: "After a drag, the same number belongs to another row",
            },
            {
              text: "`Math.random()`, so no two rows can be the same",
              group: 1,
              why: "Every draw makes new numbers, so every row looks like a stranger and starts over",
            },
            {
              text: "The number a school gives each child, for as long as it's there",
              group: 0,
              why: "Nobody else has it, and it never becomes another one",
            },
            {
              text: "The index, in a list of weekdays that never changes",
              group: 0,
              why: "Monday is always row 0. A place is only trouble when rows come, go or move",
            },
            {
              text: "The first name, in a school with 400 children",
              group: 1,
              why: "Two children can share it, and then they share one tag",
            },
          ],
          hint: "Add a row at the top or change the order. Does every row still have the same tag, and only that row?",
        },
        {
          kind: "write",
          title: "Start fresh",
          prompt:
            "You type a message for Ana, switch to Budi, and Ana's message is still in the box. React sees a `MessageBox` in the same place, so it keeps the state. A `key` helps outside a list too: with another key, it's another box to React, and that one starts fresh. Write the `MessageBox` for this `person`",
          lang: "jsx",
          before: `${STATE}function MessageBox({ name }) {\n  const [text, setText] = useState("")\n  return (\n    <label>\n      To {name}\n      <input\n        value={text}\n        onChange={(e) => setText(e.target.value)}\n      />\n    </label>\n  )\n}\n\nconst ana = { id: 1, name: "Ana" }\nconst budi = { id: 2, name: "Budi" }\n\nfunction Chat() {\n  const [person, setPerson] = useState(ana)\n  return (\n    <>\n      <button onClick={() => setPerson(ana)}>Ana</button>\n      <button onClick={() => setPerson(budi)}>Budi</button>`,
          after: "    </>\n  )\n}",
          solution: "      <MessageBox key={person.id} name={person.name} />",
          expected:
            "Type hi: To Ana [hi]\nThe page is drawn again: To Ana [hi]\nPress Budi: To Budi [_]",
          app: "<Chat />",
          sim: 'const box = () => app.lines().at(-1)\nawait app.type("To Ana", "hi")\nconsole.log("Type hi: " + box())\nawait app.draw(<Chat />)\nconsole.log("The page is drawn again: " + box())\nawait app.press("Budi")\nconsole.log("Press Budi: " + box())',
          hints: [
            "You want React to see another box, not the same one with another name",
            "When should it be another box, and when the same one? The key has to change at exactly that moment",
            "A MessageBox with name={person.name}, and a key that's different for every person",
          ],
        },
      ],
    },
    {
      slug: "lift-it-up",
      title: "Lift it up",
      summary: "Two parts of the page that don't agree",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "Two clocks never agree",
          body: "Hang two clocks in a house, and one day they differ. It's the same with state in two components. When both need it, keep it once, in the closest parent they share. The value goes down as a prop. A change goes up: the child calls a function that the parent handed it.",
          code: {
            lang: "jsx",
            src: "function Page() {\n  const [size, setSize] = useState(1)\n  return (\n    <>\n      <SizePicker value={size} onChange={setSize} />\n      <Price size={size} />\n    </>\n  )\n}",
          },
        },
        {
          kind: "write",
          title: "Search and list",
          prompt:
            "`Search` and `Results` are done, but they don't know about each other. Put both on the page, with Search on top, so the results follow what's typed",
          lang: "jsx",
          before: `${STATE}function Search({ value, onChange }) {\n  return (\n    <label>\n      Search\n      <input\n        value={value}\n        onChange={(e) => onChange(e.target.value)}\n      />\n    </label>\n  )\n}\n\nconst names = ["tea", "cake", "steak"]\n\nfunction Results({ text }) {\n  const found = names.filter((name) => name.includes(text))\n  return <p>{found.join(", ")}</p>\n}\n\nfunction Page() {\n  const [text, setText] = useState("")\n  return (\n    <>`,
          after: "    </>\n  )\n}",
          solution:
            "      <Search value={text} onChange={setText} />\n      <Results text={text} />",
          expected:
            "Search [_] · tea, cake, steak\nSearch [te] · tea, steak\nSearch [tea] · tea, steak",
          app: "<Page />",
          sim: 'console.log(app.line())\nawait app.type("Search", "te")\nconsole.log(app.line())\nawait app.type("Search", "a")\nconsole.log(app.line())',
          hints: [
            "Page holds the text already. Each of the two needs something from it",
            "Read the first line of both components: which props do they ask for? One of them also has to say when the text changes",
            "Search gets value={text} and onChange={setText}. Results gets text={text}",
          ],
        },
        {
          kind: "quiz",
          title: "A copy of a prop",
          question:
            "The page first shows `<Price amount={10} />`. Then the parent changes it to `amount={20}`. What does it say?",
          code: {
            lang: "jsx",
            src: "function Price({ amount }) {\n  const [price, setPrice] = useState(amount)\n  return <p>{price}</p>\n}",
          },
          options: ["20", "10", "10 first, and 20 one draw later"],
          answer: 1,
          why: "useState only reads its input on the first draw. From then on it's a second clock. Use the prop itself: <p>{amount}</p>",
        },
        {
          kind: "write",
          title: "Let the parent know",
          prompt:
            'Write `Toggle`. It gets a `label`, whether it\'s `on`, and `onChange`. It gives back a checkbox with that label: an `input` with `type="checkbox"`, that shows `checked` the way a text field shows `value`. It keeps nothing itself: on a press it calls `onChange` with the new value, `true` or `false`',
          lang: "jsx",
          before: 'import { useState } from "react"',
          after:
            '\nfunction Settings() {\n  const [mail, setMail] = useState(false)\n  return (\n    <>\n      <Toggle label="Email me" on={mail} onChange={setMail} />\n      <p>{mail ? "We\'ll write to you" : "We\'ll be quiet"}</p>\n    </>\n  )\n}',
          solution:
            'function Toggle({ label, on, onChange }) {\n  return (\n    <label>\n      <input\n        type="checkbox"\n        checked={on}\n        onChange={(e) => onChange(e.target.checked)}\n      />\n      {label}\n    </label>\n  )\n}',
          expected:
            "[ ] Email me · We'll be quiet\n[x] Email me · We'll write to you\n[ ] Email me · We'll be quiet",
          app: "<Settings />",
          sim: 'console.log(app.line())\nfor (let i = 0; i < 2; i++) {\n  await app.press("Email me")\n  console.log(app.line())\n}',
          hints: [
            "The value comes from above and the change goes back up, so there's no useState in Toggle",
            "A checkbox shows checked, not value. Its event has the new state in e.target.checked, or you can work it out from on",
            'A label with an input in it: type="checkbox", checked={on}, and an onChange that calls the onChange you got with !on. Then the label text',
          ],
        },
        {
          kind: "sort",
          title: "Where should it live",
          question: "Where do you keep each of these?",
          groups: ["Its own state", "In the parent"],
          items: [
            {
              text: "Whether this one menu is open. Nothing else on the page looks at it",
              group: 0,
              why: "Only one component reads it, so the rest doesn't have to know",
            },
            {
              text: "The chosen color, used by the photo, the price and the button",
              group: 1,
              why: "Three components need it, and they have to agree",
            },
            {
              text: "Which of the five questions is open. Opening one closes the others",
              group: 1,
              why: "Every question has to know about the other four",
            },
            {
              text: "The text in a comment box. The list hears about it after Send",
              group: 0,
              why: "Until it's sent, only the box needs the text",
            },
            {
              text: "The number of things in the cart, shown at the top and next to each product",
              group: 1,
              why: "It shows in two places that have to say the same",
            },
          ],
          hint: "Who has to read it? Count them",
        },
        {
          kind: "essay",
          title: "Three or two",
          question:
            "A page with photos says 3 selected at the top and 2 selected at the bottom. The top bar and the bottom bar each keep their own count, and each photo tells one of them. Explain to your teammate what goes wrong, and where the selection should live instead.",
          points: [
            "The same thing is kept twice, and a change only reaches one of the copies, so they stop agreeing",
            "It should be kept once, in the closest parent that both bars and the photos share",
            "The bars get it as a prop, and a photo changes it by calling a function it got from that parent",
          ],
          sample:
            "Both bars keep their own number, and a photo only tells one of them, so sooner or later they say something else. Keep the selected photos once, in the component that has the photos and both bars in it. The bars get the number as a prop, and each photo gets a function to call when it's pressed. Then there's one truth and they can't disagree.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "The packing list",
      summary: "Add, tick and hide what's in the bag",
      minutes: 14,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Rina leaves tomorrow",
          body: "Rina flies to Lombok in the morning, and she always forgets something. She wants a list on her phone: add a thing, tick it when it's in the bag, and hide what's packed. She taps with one thumb, and her brother uses the same list with a screen reader. Build it for both, piece by piece.",
        },
        {
          kind: "write",
          title: "One thing",
          prompt:
            "Write `Thing`. It gets a `thing` and `onToggle`, and gives back an `li` with a checkbox that's named after the thing and ticked when it's `packed`. It keeps nothing itself. On a press it calls `onToggle` with the thing's `id`",
          lang: "jsx",
          after:
            '\n// Try it: in the app, the list decides what happens on a press\nfunction Try() {\n  const tell = (id) => console.log("toggle " + id)\n  return (\n    <ul>\n      <Thing thing={{ id: 7, name: "Socks", packed: true }} onToggle={tell} />\n      <Thing thing={{ id: 8, name: "Charger", packed: false }} onToggle={tell} />\n    </ul>\n  )\n}',
          solution:
            'function Thing({ thing, onToggle }) {\n  return (\n    <li>\n      <label>\n        <input\n          type="checkbox"\n          checked={thing.packed}\n          onChange={() => onToggle(thing.id)}\n        />\n        {thing.name}\n      </label>\n    </li>\n  )\n}',
          expected:
            "- [x] Socks\n- [ ] Charger\ntoggle 8\ntoggle 7\nThe list said nothing back, so:\n- [x] Socks\n- [ ] Charger",
          app: "<Try />",
          sim: 'console.log(app.screen())\nawait app.press("Charger")\nawait app.press("Socks")\nconsole.log("The list said nothing back, so:\\n" + app.screen())',
          cases: [
            {
              when: "the things and the ticks are others",
              after:
                '\nfunction Try() {\n  return (\n    <ul>\n      <Thing\n        thing={{ id: 3, name: "Charger", packed: true }}\n        onToggle={(id) => console.log("toggle " + id)}\n      />\n      <Thing\n        thing={{ id: 4, name: "Socks", packed: false }}\n        onToggle={(id) => console.log("toggle " + id)}\n      />\n    </ul>\n  )\n}',
              expected:
                "- [x] Charger\n- [ ] Socks\ntoggle 3\ntoggle 4\nThe list said nothing back, so:\n- [x] Charger\n- [ ] Socks",
            },
          ],
          hints: [
            "Two props come in: the thing and what to call. The list above it holds the state",
            "A checkbox gets its name from the label around it. And onToggle needs an id, so something has to wait for the press",
            "function Thing with { thing, onToggle }. An li with a label in it, and in that the input with type, checked and onChange, and then the name",
          ],
        },
        {
          kind: "write",
          title: "Add a thing",
          prompt:
            "Write the inside of `add`. The page stays, an empty field adds nothing, and after adding, the field is empty for the next thing",
          lang: "jsx",
          before: `${STATE}function AddForm({ onAdd }) {\n  const [name, setName] = useState("")\n  const add = (e) => {`,
          after:
            "  }\n  return (\n    <form onSubmit={add}>\n      <label>\n        What to bring\n        <input\n          value={name}\n          onChange={(e) => setName(e.target.value)}\n        />\n      </label>\n      <button>Add</button>\n    </form>\n  )\n}",
          solution:
            '    e.preventDefault()\n    if (name === "") return\n    onAdd(name)\n    setName("")',
          expected: "Press Add with nothing typed\nadd Hat\nThe field is empty",
          app: '<AddForm onAdd={(name) => console.log("add " + name)} />',
          sim: 'console.log("Press Add with nothing typed")\nawait app.press("Add")\nawait app.type("What to bring", "Hat")\nawait app.press("Add")\nconsole.log(app.value("What to bring") ? "The field says " + app.value("What to bring") : "The field is empty")',
          hints: [
            "Four small things, and the order matters for one of them",
            "The browser wants to leave the page also when the field is empty. So what comes first?",
            "e.preventDefault(), then return when name is empty, then onAdd with name, then empty name",
          ],
        },
        {
          kind: "write",
          title: "Into the bag",
          prompt:
            "The list lives in `Packing`. Write `add` and `toggle`. `add` gets a name and puts a new thing at the end, with `newId()` as its `id` and not packed yet. `toggle` gets an `id` and turns `packed` around for that thing only",
          lang: "jsx",
          before: `${STATE}let last = 2
const newId = () => {
  last = last + 1
  return last
}

function Packing() {
  const [things, setThings] = useState([
    { id: 1, name: "Socks", packed: false },
    { id: 2, name: "Charger", packed: true },
  ])`,
          after: `
  return (
    <>
      {things.map((t) => (
        <p key={t.id}>
          {t.id} {t.name}: {t.packed ? "in the bag" : "not yet"}
        </p>
      ))}
      <button onClick={() => add("Hat")}>Add a hat</button>
      <button onClick={() => toggle(1)}>Toggle 1</button>
      <button onClick={() => toggle(2)}>Toggle 2</button>
    </>
  )
}`,
          solution:
            "  const add = (name) => {\n    setThings([\n      ...things,\n      { id: newId(), name: name, packed: false },\n    ])\n  }\n  const toggle = (id) => {\n    setThings(\n      things.map((t) =>\n        t.id === id ? { ...t, packed: !t.packed } : t\n      )\n    )\n  }",
          expected:
            "Add a hat: 1 Socks: not yet, 2 Charger: in the bag, 3 Hat: not yet\nToggle 1: 1 Socks: in the bag, 2 Charger: in the bag, 3 Hat: not yet\nToggle 2: 1 Socks: in the bag, 2 Charger: not yet, 3 Hat: not yet",
          app: "<Packing />",
          sim: 'for (const name of ["Add a hat", "Toggle 1", "Toggle 2"]) {\n  await app.press(name)\n  console.log(name + ": " + app.query("p").map(app.text).join(", "))\n}',
          cases: [
            {
              when: "a thing was taken off the list before",
              before: `${STATE}let last = 7
const newId = () => {
  last = last + 1
  return last
}

function Packing() {
  const [things, setThings] = useState([
    { id: 1, name: "Socks", packed: false },
    { id: 2, name: "Charger", packed: true },
    { id: 7, name: "Map", packed: true },
  ])`,
              expected:
                "Add a hat: 1 Socks: not yet, 2 Charger: in the bag, 7 Map: in the bag, 8 Hat: not yet\nToggle 1: 1 Socks: in the bag, 2 Charger: in the bag, 7 Map: in the bag, 8 Hat: not yet\nToggle 2: 1 Socks: in the bag, 2 Charger: not yet, 7 Map: in the bag, 8 Hat: not yet",
            },
          ],
          hints: [
            "Two functions, and both hand setThings a new list. One list is longer, the other just as long",
            "Three dots for the one that adds, map for the one that changes. Don't write to a thing that's already in the list",
            "add: setThings with [...things, a new object]. toggle: setThings with things.map, where the thing with this id becomes { ...t, packed: !t.packed }",
          ],
        },
        {
          kind: "write",
          title: "Hide what's packed",
          prompt:
            "Write what `Bag` gives back: a `ul` with a `Thing` for everything that should show. With `hide` on, packed things aren't there. And when there's nothing to show, the list has one `li` that says Nothing to show",
          lang: "jsx",
          before: `${THING}

function Bag({ things, onToggle, hide }) {`,
          fold: THING,
          after: `}

function Packing() {
  const [hide, setHide] = useState(false)
  const [things, setThings] = useState([
    { id: 1, name: "Socks", packed: true },
    { id: 2, name: "Hat", packed: false },
  ])
  const toggle = (id) =>
    setThings(
      things.map((t) => (t.id === id ? { ...t, packed: !t.packed } : t))
    )
  return (
    <>
      <button onClick={() => setHide(!hide)}>
        {hide ? "Show all" : "Hide packed"}
      </button>
      <Bag things={things} onToggle={toggle} hide={hide} />
    </>
  )
}`,
          solution:
            "  const shown = things.filter((t) => !hide || !t.packed)\n  return (\n    <ul>\n      {shown.map((t) => (\n        <Thing key={t.id} thing={t} onToggle={onToggle} />\n      ))}\n      {shown.length === 0 && <li>Nothing to show</li>}\n    </ul>\n  )",
          expected:
            "[Hide packed] · - [x] Socks · - [ ] Hat\nHide packed: [Show all] · - [ ] Hat\nHat: [Show all] · - Nothing to show\nShow all: [Hide packed] · - [x] Socks · - [x] Hat",
          app: "<Packing />",
          sim: 'console.log(app.line())\nconst hat = app.query("li").at(-1)\nfor (const name of app.get("button") ? ["Hide packed", "Hat", "Show all"] : []) {\n  await app.press(name)\n  console.log(name + ": " + app.line())\n  if (name === "Hide packed" && hat && !hat.isConnected) console.log("React took Hat for another thing")\n}',
          cases: [
            {
              when: "there's nothing in the list yet",
              app: "<Bag things={[]} onToggle={() => {}} hide={false} />",
              expected: "- Nothing to show",
            },
          ],
          hints: [
            "First decide which things show, and keep those in a const. Then turn them into tags",
            "A thing shows when hide is off, or when it isn't packed. And whether there's something to show, you can see from the length of that same list",
            "const shown with things.filter. Return a ul: shown.map to a Thing with a key, thing and onToggle, and then the li when shown.length is 0",
          ],
        },
        {
          kind: "essay",
          title: "The ticks that jump",
          question:
            "Rina's friend built the same list. In hers, every `Thing` remembers its own tick, the rows have `key={index}`, and new things go on top. She ticks Socks, adds Hat, and now Hat is ticked. Tell her why that happens, and what to change.",
          points: [
            "With the index as the key, React matches rows by place, so the new first row gets the state of the old first row",
            "Use something that belongs to the thing itself as the key, like its id",
          ],
          sample:
            "Your key is the place in the list. Socks was row 0 and had the tick, and now Hat is row 0, so React gives Hat the tick that belonged to row 0. Use the id of the thing as the key, because that moves along with it. And it's even better to keep packed in the list itself, next to the name, because then you can also count and hide them.",
        },
      ],
    },
  ],
})

export const react = definePath({
  slug: "react",
  title: "Learn React",
  summary: "Build screens that change when people use them",
  levels: [basic, intermediate, advanced],
})
