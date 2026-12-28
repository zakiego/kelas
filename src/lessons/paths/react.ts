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
  goal: "build a small list app where people add, tick and filter items, also with only a keyboard",
  needs:
    "JavaScript Intermediate up to Take fields out of an object, HTML and CSS Basic up to Forms with a label on every field",
  lessons: [
    {
      slug: "components",
      title: "Components return what's on the screen",
      summary:
        "Write a function that returns JSX, with JavaScript values in it",
      blocks: [
        {
          kind: "read",
          title: "A component is a function that returns JSX",
          body: "React is a JavaScript library for building pages out of components. A component is a function that returns what should be on the screen. What it returns looks like HTML, but you write it right in your JavaScript. It's called JSX.\n\nText between the tags shows up as it is. Inside curly braces you can write a JavaScript value or a calculation, and its result goes on the page.\n\nIn the code, `Welcome` is a component. It returns an `h1` with the word Hi and the value of `name`, so the page shows: Hi, Ana. To use it, you write its name like a tag: `<Welcome />`. The slash means that nothing goes inside it. React then calls the function and puts the result on the page. That's called rendering.",
          code: {
            lang: "jsx",
            src: 'function Welcome() {\n  const name = "Ana"\n  return <h1>Hi, {name}</h1>\n}\n\n// On the page, <Welcome /> is now a heading: Hi, Ana',
          },
        },
        {
          kind: "write",
          title: "Show the name of the shop",
          prompt:
            "Every page of the shop starts with `<Sign />`, but `Sign` doesn't return anything yet. Make it return an `h1` that says Welcome to, and then the name in `shop`",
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
            "The function runs, but it doesn't return anything yet, so nothing shows up on the page",
            "Welcome in the reading step has the same shape. The words go between the tags, and the name comes from a variable",
            "Return an h1 with the words Welcome to in it, and then shop in curly braces",
          ],
        },
        {
          kind: "write",
          title: "Show what the tea costs together",
          prompt:
            "Someone buys tea. One tea costs `price`, and they buy `count` of them. Return a `p` that says Total: and then what they pay for all the tea. The price and the count can change, so let the component work it out",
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
            "Outside curly braces everything is plain text. A calculation written there shows up as text too",
            "Curly braces can hold a whole calculation, not only the name of a variable",
            "Return a p with Total: in it, and then price times count in curly braces",
          ],
        },
        {
          kind: "quiz",
          title: "Two elements after one return",
          question: "What does this component put on the page?",
          code: {
            lang: "jsx",
            src: "function Order() {\n  return (\n    <h2>Order 7</h2>\n    <p>Ready</p>\n  )\n}",
          },
          options: [
            "Both, one under the other",
            "Only Ready, because it's last",
            "Nothing, because the code doesn't even run",
          ],
          answer: 2,
          why: "`return` can only return one element, and here are two next to each other. So this is a syntax error, and nothing runs. Put both in one parent element, or between `<>` and `</>`. That's called a fragment: it groups elements, and adds no element of its own to the page",
        },
        {
          kind: "write",
          title: "Return two elements without a div",
          prompt:
            "Return an `h2` that says Order and then the `number`, and under it a `p` with the `status`. Don't put a `div` around them, because the page doesn't need that extra element",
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
            "You need two elements, but return only takes one",
            "The answer to the last question names something that groups elements without adding one to the page",
            "Write return and an opening parenthesis. Then <>, the h2, the p and </>, and close the parenthesis",
          ],
        },
        {
          kind: "quiz",
          title: "A component name with a small letter",
          question:
            "Someone writes `<sign />` instead of `<Sign />`. What do they see on the page?",
          options: [
            "The same sign, because capitals don't matter in tags",
            "Nothing, because React puts an empty element called sign on the page",
            "An error that sign isn't defined",
          ],
          answer: 1,
          why: "React looks at the first letter. With a small letter, `sign` is a tag for the browser, like `p`. With a capital letter, `Sign` is a component you wrote. The browser doesn't know a tag called sign, so there's an empty element on the page. That's why the name of a component always starts with a capital letter",
        },
      ],
    },
    {
      slug: "props",
      title: "Give a component values with props",
      summary: "Use one component for different people and products",
      blocks: [
        {
          kind: "read",
          title: "Props are the inputs of a component",
          body: 'A page often shows the same kind of thing many times, like a card for each person. Then you write one component and give it other values each time. Those values are called props.\n\nYou write props like HTML attributes: `<Seat name="Ana" row={4} />`. Text goes in quotes, and everything else goes in curly braces.\n\nReact puts all the props in one object and calls your function with it. In the code, `{ name, row }` between the parentheses takes `name` and `row` out of that object. That\'s destructuring. `Bus` uses `Seat` twice, so the page shows two lines: Ana sits in row 4, and Budi sits in row 12.\n\nWhen the text has to change, you only change it in `Seat`.',
          code: {
            lang: "jsx",
            src: 'function Seat({ name, row }) {\n  return <p>{name} sits in row {row}</p>\n}\n\nfunction Bus() {\n  return (\n    <>\n      <Seat name="Ana" row={4} />\n      <Seat name="Budi" row={12} />\n    </>\n  )\n}',
          },
        },
        {
          kind: "write",
          title: "Write a card for each person",
          prompt:
            "`Team` uses a component called `Person`, but nobody has written it yet. It gets the props `name` and `job`, and returns an `article` with the name in an `h2` and the job in a `p`",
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
            "It's a function like any other. What does it get, and what does it return?",
            "Seat in the reading step takes its props out of the object between the parentheses. Person returns one article with two elements in it",
            "Write a function Person with { name, job } between the parentheses. It returns an article, with name in an h2 and job in a p",
          ],
        },
        {
          kind: "quiz",
          title: "A price between quotes",
          question: "What does the page show?",
          code: {
            lang: "jsx",
            src: 'function Shipping({ price }) {\n  return <p>{price + 5}</p>\n}\n\n<Shipping price="20" />',
          },
          options: ["25", "205", "An error, because price has to be a number"],
          answer: 1,
          why: '`price="20"` is in quotes, so `price` is text and not a number. With text, `+` puts the two behind each other, so "20" + 5 is "205". To pass a number, use curly braces: `price={20}`. Then the page shows 25',
        },
        {
          kind: "write",
          title: "Pass the price of a product",
          prompt:
            "`Shelf` has a product in `tea`. Return a `Price` that shows what the tea costs, and also shows (sale) when the tea is on sale. In `Price`, the part with `?` and `:` is a short if, called the ternary operator. When `sale` is true, you get what's after the `?`, and otherwise what's after the `:`",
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
            "Price only knows the values you pass to it, and it uses its own names for them",
            "The names of the props are between the parentheses of Price, and the values are in tea. A value from a variable goes in curly braces",
            "Return a Price with amount set to tea.cost and sale set to tea.onSale, both in curly braces",
          ],
        },
        {
          kind: "write",
          title: "Show what's between the tags",
          prompt:
            "`Page` puts other elements between the opening and the closing tag of `Box`. React passes those along as a prop called `children`. Write `Box`: it returns a `section` with the `title` in an `h2`, and below that whatever is between the tags",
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
            "Box doesn't know what will be inside it. It only has to put it in the right place",
            "children is a prop like title. You get it in the same place, and you can put it on the page with curly braces",
            "Write a function Box with { title, children }. It returns a section with the h2, and then children in curly braces",
          ],
        },
        {
          kind: "quiz",
          title: "Change a prop inside a component",
          question:
            "Two components on the page get the same `user` object. `Badge` is one of them, and it changes the name to capitals before it returns. What can go wrong?",
          code: {
            lang: "jsx",
            src: "function Badge({ user }) {\n  user.name = user.name.toUpperCase()\n  return <p>{user.name}</p>\n}",
          },
          options: [
            "The other one can show capitals too, depending on which one renders first",
            "Nothing, because every component gets its own copy",
            "React stops with an error",
          ],
          answer: 0,
          why: "Both components get the same object, and no copy of it. So when `Badge` changes `user.name`, the other component gets the changed name too if it renders later. That's why you never change props. Make a new value instead: `const loud = user.name.toUpperCase()`",
        },
      ],
    },
    {
      slug: "show-or-not",
      title: "Show an element only when it's needed",
      summary: "Use &&, ? : and if to choose what's on the page",
      blocks: [
        {
          kind: "read",
          title: "Three ways to choose what's on the page",
          body: 'Some parts of a page should only show in some cases, like a note about unread mail. This is called conditional rendering, and you do it with normal JavaScript.\n\n`online ? "Online" : "Offline"` always shows one of the two. `unread > 0 && <p>…</p>` shows the `p` when the condition before `&&` is true. When it\'s false, the result is `false`, and React shows nothing for `false`, `null` and `undefined`.\n\nSo when `online` is true and `unread` is 3, the code shows Online and 3 new. When `unread` is 0, the second `p` isn\'t on the page at all.\n\nThe third way is an `if` with its own `return` higher up in the function. A function stops at the first `return` it reaches, so the rest doesn\'t run.',
          code: {
            lang: "jsx",
            src: 'function Mail({ online, unread }) {\n  return (\n    <>\n      <p>{online ? "Online" : "Offline"}</p>\n      {unread > 0 && <p>{unread} new</p>}\n    </>\n  )\n}',
          },
        },
        {
          kind: "write",
          title: "Say when a product is sold out",
          prompt:
            "Under the name of the product, show a `p` that says Sold out when `stock` is 0. When there's still something in stock, there's no `p` at all",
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
            "In one case there's an extra element, and in the other case there's nothing",
            "In the reading step, the line about unread mail does this. What's the condition here?",
            "In curly braces, write stock === 0, then &&, then the p",
          ],
        },
        {
          kind: "quiz",
          title: "An inbox without messages",
          question:
            "Nobody has written to you yet, so `messages` is an empty array. What does this component show?",
          code: {
            lang: "jsx",
            src: "function Inbox({ messages }) {\n  return <div>{messages.length && <p>You have mail</p>}</div>\n}",
          },
          options: ["Nothing", "You have mail", "0"],
          answer: 2,
          why: "When the left side of `&&` counts as false, the result is that left side. Here that's `messages.length`, which is 0. React shows nothing for `false`, but it does show numbers, so there's a 0 on the page. Write a condition that's really true or false: `messages.length > 0`",
        },
        {
          kind: "write",
          title: "Show how many reviews there are",
          prompt:
            "Return a `p` that says how many reviews there are, like 12 reviews. When `count` is 0, it says Be the first to write one",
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
            "There's always a sentence, and count decides which one",
            "A question mark and a colon choose one of two. An if with two returns works too",
            "Return a p. In its curly braces, check if count is over 0. If so, show the count and the word reviews, and after the colon write the other sentence",
          ],
        },
        {
          kind: "write",
          title: "Wait for an order that isn't there yet",
          prompt:
            "When this page opens, the order is still on its way, so `order` is `undefined`. Reading its name then gives an error, and the whole page disappears. As long as there's no `order`, return a `p` that says Loading",
          lang: "jsx",
          before: "function Order({ order }) {",
          after:
            "  return (\n    <p>\n      {order.name}: {order.total}\n    </p>\n  )\n}",
          solution: "  if (!order) return <p>Loading</p>",
          expected: "When it opens: Loading\nA second later: Ana: 40",
          app: "<Order />",
          sim: 'console.log("When it opens: " + (app.line() || "nothing"))\nawait app.draw(<Order order={{ name: "Ana", total: 40 }} />)\nconsole.log("A second later: " + (app.line() || "nothing"))',
          hints: [
            "The last lines read order.name. They may not run when there's no order",
            "A function stops at the first return it reaches. So what has to come above the return that's already there?",
            "If there's no order, return the p that says Loading",
          ],
        },
      ],
    },
    {
      slug: "press",
      title: "Run code when a button is pressed",
      summary: "Pass a function to onClick without calling it",
      blocks: [
        {
          kind: "read",
          title: "onClick gets a function to call later",
          body: "To do something when someone presses a button, you give the button a prop called `onClick`. Its value is a function. React keeps that function, and calls it each time the button is pressed. A function like this is called an event handler.\n\nIn the code, `save` prints Saved. `onClick={save}` passes the function itself, so nothing is printed until someone presses.\n\nWatch out for parentheses. `onClick={save()}` calls `save` right away, while React is still rendering the button.\n\nYou can compare it with leaving your phone number at a counter. The number is the function: you hand it over, and they call when your order is ready. With parentheses, you make the call yourself before there's anything to pick up.",
          code: {
            lang: "jsx",
            src: 'function Save() {\n  const save = () => console.log("Saved")\n  return <button onClick={save}>Save</button>\n}',
          },
        },
        {
          kind: "write",
          title: "Make a bell that rings",
          prompt:
            "Return a button that says Ring and calls `ring` every time someone presses it. Before the first press, nothing is printed",
          lang: "jsx",
          before: 'function Bell() {\n  const ring = () => console.log("Ding")',
          after: "}",
          solution: "  return <button onClick={ring}>Ring</button>",
          expected: "The page is open\nDing\nDing",
          app: "<Bell />",
          sim: 'console.log("The page is open")\nawait app.press("Ring")\nawait app.press("Ring")',
          hints: [
            "The bell has to stay quiet until the first press",
            "Pass ring itself to the button. What happens when you put parentheses behind it?",
            "Return a button with onClick set to ring in curly braces, and Ring between its tags",
          ],
        },
        {
          kind: "quiz",
          title: "A button that should print Bought",
          question: "What happens with this button?",
          code: {
            lang: "jsx",
            src: '<button onClick={console.log("Bought")}>Buy</button>',
          },
          options: [
            "It prints Bought on every press",
            "It prints Bought when the button is rendered, and a press does nothing",
            "It prints Bought on the first press only",
          ],
          answer: 1,
          why: 'React needs the value in the curly braces while it renders the button, so `console.log("Bought")` runs right then. It returns `undefined`, and that\'s what `onClick` gets, so a press has nothing to call. Put a function around it: `onClick={() => console.log("Bought")}`',
        },
        {
          kind: "quiz",
          title: "A div that looks like a button",
          question:
            "A teammate made this and styled it to look like a button. Clicking on it works. Who can't pay?",
          code: {
            lang: "jsx",
            src: "<div onClick={pay}>Pay</div>",
          },
          options: [
            "People who use a keyboard or a screen reader",
            "People on a phone",
            "Nobody, because a click works the same everywhere",
          ],
          answer: 0,
          why: "You can't get to a `div` with the Tab key, and Enter does nothing on it. A screen reader reads it as plain text, and doesn't say that you can press it. A real `button` does all of this by itself, and you can still style it the way you want",
        },
        {
          kind: "write",
          title: "Remove the right row",
          prompt:
            "Every `Row` gets the same function in `onRemove`. It needs the `id` of the row that has to go. Write the button of a row: when it's pressed, it calls `onRemove` with that `id`. It says Remove and then the `name`, so people with a screen reader can tell the buttons apart",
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
            "The button needs a function that waits for the press, and only then calls onRemove",
            "If you write onRemove(id) between the braces, it's called right away. What can you put around it so that it waits?",
            "Give onClick an arrow function without parameters, and let that one call onRemove with id",
          ],
        },
      ],
    },
    {
      slug: "state",
      title: "Remember values with state",
      summary:
        "Keep a value with useState, so the screen changes when the value does",
      blocks: [
        {
          kind: "read",
          title: "State is a value that React remembers",
          body: "React calls your function again each time it renders the component. Then the variables in the function start over. To remember something between renders, a component needs state.\n\n`useState(0)` makes a piece of state that starts at 0. It returns an array with two things: the value now, and a function to change it. `const [count, setCount]` takes them out in one line. When you call `setCount`, React keeps the new value and renders the component again.\n\nIn the code, a press calls `setCount(count + 1)`. So the first press makes `count` 1, and the button says: Pressed 1 times.\n\nIn the drawing, the duck is React, the notebook is the state, and the painting is the screen. A press changes the notebook, and then the duck paints again.",
          figure: "notebook",
          code: {
            lang: "jsx",
            src: 'import { useState } from "react"\n\nfunction Counter() {\n  const [count, setCount] = useState(0)\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Pressed {count} times\n    </button>\n  )\n}',
          },
        },
        {
          kind: "quiz",
          title: "A counter that stays at 0",
          question:
            "You press this button five times, and it still says 0. Why?",
          code: {
            lang: "jsx",
            src: "function Counter() {\n  let count = 0\n  return (\n    <button onClick={() => { count = count + 1 }}>\n      {count}\n    </button>\n  )\n}",
          },
          options: [
            "React isn't told that it has to render again",
            "count has to be a const",
            "A button can't change a variable outside its own function",
          ],
          answer: 0,
          why: "The presses do change `count`, so it's 5 now. But a normal variable doesn't make React render again, so the screen still shows the first render. And if React did render again, the function would start over with `let count = 0`. State solves both: React remembers the value, and renders when you change it",
        },
        {
          kind: "write",
          title: "Count the likes of a photo",
          prompt:
            "The button uses `likes` and `setLikes`, but they don't exist yet. Make this piece of state, starting at 0",
          lang: "jsx",
          before: `${STATE}function Photo() {`,
          after:
            "  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      Like ({likes})\n    </button>\n  )\n}",
          solution: "  const [likes, setLikes] = useState(0)",
          expected: "Open: Like (0)\nPress: Like (1)\nPress: Like (2)",
          app: "<Photo />",
          sim: 'const says = () => app.all("button").map(app.text).join()\nconsole.log("Open: " + says())\nfor (let i = 0; i < 2; i++) {\n  await app.press(app.get("button"))\n  console.log("Press: " + says())\n}',
          hints: [
            "The component has to remember the number of likes between two renders",
            "useState returns an array with two things. In the reading step, one line takes both out",
            "Write const, then likes and setLikes between square brackets, and after the equals sign useState with 0 in it",
          ],
        },
        {
          kind: "write",
          title: "Show and hide an answer",
          prompt:
            "Write the button of this question. When the answer is hidden, it says Show answer, and a press shows the answer. When the answer is on the page, it says Hide answer, and a press hides it again",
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
            "open already decides if the answer is on the page. The button has to change open, and also read it for its own text",
            "A press always turns true into false, and false into true. The text is one of two, and you've seen a short if for that",
            "Give onClick a function that calls setOpen with !open. Between the tags, use open to choose one of the two texts",
          ],
        },
        {
          kind: "quiz",
          title: "The same component twice on a page",
          question:
            "A page has two of the `Photo` component from before: `<Photo />` and `<Photo />`. You press the first one three times. What does the second one say?",
          options: [
            "Like (3), because it's the same component",
            "Like (0), because each one has its own state",
            "Like (1), because it renders once more",
          ],
          answer: 1,
          why: "React keeps state for each place on the page where a component is used, and not for the function. So the second `Photo` still has its own 0. Inside a component, React finds each piece of state by the order of the `useState` calls. That's why they go at the top, and never in an `if` or below a `return`",
        },
        {
          kind: "write",
          title: "Stop at four seats",
          prompt:
            "Write the button under the number of seats. It says Add, and each press adds one seat. When there are 4 seats, it can't be pressed anymore. A button with `disabled={true}` can't be pressed",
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
            "The button needs two things: what a press does, and when it can't be pressed",
            "disabled takes true or false, so you can give it a comparison with seats. It doesn't need state of its own",
            "Write a button with disabled set to seats >= 4, and an onClick that calls setSeats with seats + 1",
          ],
        },
      ],
    },
    {
      slug: "snapshot",
      title: "State stays the same during a render",
      summary: "Find out why a count can be one behind",
      blocks: [
        {
          kind: "read",
          title: "Each render has its own state values",
          body: "During one render, `count` is a constant. A function made in that render keeps that value, even when it runs much later. This is called a snapshot. In the drawing, the painting is a render and the snail is such a function: it still says 0 when the screen already shows 1.\n\n`setCount` doesn't change `count` in the render you're in. It asks React for a new render with the new value. So when `count` is 0, calling `setCount(count + 1)` twice asks for 1 both times, and you end up with 1.\n\nWhen the new value depends on the last one, pass a function: `setCount((c) => c + 1)`. React calls it with the newest value. That function should only work out the new value, and do nothing else.",
          figure: "snapshot",
          code: {
            lang: "jsx",
            src: "// In this render, count is 0\nsetCount(count + 1) // asks for 1\nsetCount(count + 1) // asks for 1 again\n\nsetCount((c) => c + 1) // takes the newest value, plus 1",
          },
        },
        {
          kind: "quiz",
          title: "Print the count after setting it",
          question:
            "`count` is 0, and someone presses the button that calls `onPress`. What's printed?",
          code: {
            lang: "jsx",
            src: "const onPress = () => {\n  setCount(count + 1)\n  console.log(count)\n}",
          },
          options: ["1", "undefined, because React is still rendering", "0"],
          answer: 2,
          why: "`count` is a `const` in this render, so it can't change. `setCount(count + 1)` only asks for the next render, and in that one `count` is 1. The `console.log` still belongs to this render, so it prints 0",
        },
        {
          kind: "write",
          title: "Add three with one press",
          prompt:
            "The Add 3 button calls `addOne` three times, but in the old version it only added 1. Write the inside of `addOne`, so that every call adds one, however often it's called",
          lang: "jsx",
          before: `${STATE}function Boxes() {\n  const [count, setCount] = useState(0)\n  const addOne = () => {`,
          after:
            "  }\n  const addThree = () => {\n    addOne()\n    addOne()\n    addOne()\n  }\n  return (\n    <>\n      <p>{count} in total</p>\n      <button onClick={addOne}>Add 1</button>\n      <button onClick={addThree}>Add 3</button>\n    </>\n  )\n}",
          solution: "    setCount((c) => c + 1)",
          expected: "Add 1: 1 in total\nAdd 3: 4 in total\nAdd 3: 7 in total",
          app: "<Boxes />",
          sim: 'for (const name of ["Add 1", "Add 3", "Add 3"]) {\n  await app.press(name)\n  console.log(name + ": " + app.text(app.query("p")[0]))\n}',
          hints: [
            "All three calls happen in the same render, so count has the same value in each of them",
            "The last line of the code in the reading step doesn't use count at all. Where does it get the number from?",
            "Call setCount with a small function that gets the newest value and returns one more",
          ],
        },
        {
          kind: "quiz",
          title: "A message that's sent three seconds later",
          question:
            "You're writing to Ana and press the button that calls `send`. Within three seconds, you switch to Budi with `setTo(\"Budi\")`. What's printed?",
          code: {
            lang: "jsx",
            src: 'function Chat() {\n  const [to, setTo] = useState("Ana")\n\n  const send = () => {\n    setTimeout(() => {\n      console.log("Sent to " + to)\n    }, 3000)\n  }\n  // …\n}',
          },
          options: [
            "Sent to Budi",
            "Sent to Ana",
            "First Sent to Ana, and then Sent to Budi",
          ],
          answer: 1,
          why: "This `send` was made in the render where `to` is Ana, and it keeps that value. When you switch to Budi, a new render makes a new `send`, but the timer still runs the function of the old one. Here that's what you want: the message goes to the person you were writing to",
        },
        {
          kind: "write",
          title: "Save the new count",
          prompt:
            "Every press adds one step and calls `save` with the new number. The old version always saved a number that was one too low. Write the inside of `add`",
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
            "After you call setCount, count still has the old value in this render",
            "You can work out the new number yourself. Where can you keep it, so you can use it twice?",
            "Put count + 1 in a const, and give that const to setCount and to save",
          ],
        },
      ],
    },
    {
      slug: "new-not-changed",
      title: "Change arrays and objects in state",
      summary: "Make a new array or object, so React sees the change",
      blocks: [
        {
          kind: "read",
          title: "React only sees a new array or object",
          body: "When you call `setItems`, React compares the new value with the old one. For an array or an object, it only checks if it's the same one as before. It doesn't look inside. When it's the same one, React thinks nothing changed, and doesn't show your change.\n\nIn the code, `items.push(\"Tea\")` changes the array that's already in state. So `setItems(items)` passes the same array, and the screen stays as it was.\n\n`[...items, \"Tea\"]` makes a new array with everything from the old one, plus Tea. React sees another array and renders again.\n\nSo never change an array or object that's in state. Make a copy with the change in it, and set that.",
          code: {
            lang: "jsx",
            src: 'items.push("Tea")\nsetItems(items) // the same array, so no new render\n\nsetItems([...items, "Tea"]) // a new array',
          },
        },
        {
          kind: "write",
          title: "Add a guest to the list",
          prompt:
            "Write the inside of `add`. It puts `name` at the end of `guests`, and the page shows the new name right away",
          lang: "jsx",
          before: `${STATE}function Guests() {\n  const [guests, setGuests] = useState(["Ana"])\n  const add = (name) => {`,
          after:
            '  }\n  return (\n    <>\n      <p>{guests.join(", ")}</p>\n      <button onClick={() => add("Budi")}>Budi</button>\n      <button onClick={() => add("Citra")}>Citra</button>\n    </>\n  )\n}',
          solution: "    setGuests([...guests, name])",
          expected: "Press Citra: Ana, Citra\nPress Budi: Ana, Citra, Budi",
          app: "<Guests />",
          sim: 'for (const name of ["Citra", "Budi"]) {\n  await app.press(name)\n  console.log("Press " + name + ": " + app.text(app.query("p")[0]))\n}',
          hints: [
            "push changes the old array, and React won't see that",
            "Start a new array with everything from the old one in it. What comes after that?",
            "Call setGuests with a new array: first ...guests, then name",
          ],
        },
        {
          kind: "quiz",
          title: "A sort button that does nothing",
          question:
            "`sort` puts an array in order. This button calls `sortNames` to do that with the names, but nothing changes on the screen. Why?",
          code: {
            lang: "jsx",
            src: "const sortNames = () => {\n  const sorted = names.sort()\n  setNames(sorted)\n}",
          },
          options: [
            "sort needs a function that compares two names",
            "setNames has to be called before sort",
            "sort changes names itself and returns that same array",
          ],
          answer: 2,
          why: "`sorted` is a new variable, but not a new array. `sort` changes the array you have and returns that same one, and `reverse` does this too. So React gets the array it already had. `names.toSorted()` returns a new array, and so does `[...names].sort()`",
        },
        {
          kind: "write",
          title: "Change one field of a profile",
          prompt:
            "Ana moved to another city. Write the inside of `move`: the page shows the new `city`, and the rest of `profile` stays the same",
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
            "setProfile replaces the whole object. A field you leave out is gone",
            "Start with all the fields the profile had, and then write the one that's different. When a field is there twice, the last one counts",
            "Call setProfile with a new object: ...profile first, and then city",
          ],
        },
        {
          kind: "write",
          title: "Take an item out of the cart",
          prompt:
            "Write the inside of `remove`. It gets an `id`. The item with that `id` disappears from the page, and the others stay",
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
            "You need a new array with every item except one",
            "filter keeps the items for which your function returns true. Which items do you want to keep?",
            "Call setItems with items.filter, and keep every item whose id is different from this id",
          ],
        },
        {
          kind: "write",
          title: "Tick an item and undo it",
          prompt:
            "Write the rest of `toggle`. For the item with this `id`, `done` goes from `true` to `false` or the other way around. The Undo button puts the old list back, so the old list may not change",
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
            "One item changes and the others stay the same, so the new array has the same length",
            "In map, you can return the same item, or a new object with the other value in done. If you write item.done = …, the old list changes too",
            "In map, when item.id is this id, return { ...item, done: !item.done }, and otherwise return item. Give the result to setItems",
          ],
        },
      ],
    },
    {
      slug: "fields",
      title: "Keep the text of a field in state",
      summary: "Read, check and clear what someone types",
      blocks: [
        {
          kind: "read",
          title: "A controlled field shows what's in state",
          body: "Normally the browser keeps the text of a field. In React you can keep it in state, so your code always knows what's typed. This is called a controlled input, and it needs two props.\n\n`value={city}` makes the field show what's in `city`. `onChange` gets a function that React calls each time someone types. React gives it an object about what happened, the event, here called `e`. `e.target` is the field, and `e.target.value` is its new text.\n\nSo when someone types an S, `onChange` calls `setCity(\"S\")`. React renders again, and the field shows the S. If you don't put the new text in state, the field stays as it was, because it only shows `city`.",
          code: {
            lang: "jsx",
            src: 'const [city, setCity] = useState("")\n\n<label>\n  City\n  <input\n    value={city}\n    onChange={(e) => setCity(e.target.value)}\n  />\n</label>',
          },
        },
        {
          kind: "write",
          title: "Greet someone while they type",
          prompt:
            "Write a field with the label Name that always shows what's in `name`. When someone types, `name` gets the new text, so the greeting under the field changes too",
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
            "The field shows what's in name, and calls your function when someone types",
            "The input needs two props, like in the reading step. The word Name goes in a label, with the input inside it",
            "Write a label with Name and an input in it. The input has value={name}, and an onChange that calls setName with e.target.value",
          ],
        },
        {
          kind: "quiz",
          title: "A field that stays empty",
          question:
            "Someone types their name in this field, but nothing appears. What's wrong?",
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
          why: "The field shows what's in `name`, and that stays empty, because there's no `onChange` that puts the new text in state. React also prints a warning about a `value` without an `onChange`. If you only want a first text that people can change, and don't need it in state, use `defaultValue`",
        },
        {
          kind: "write",
          title: "Say how many characters are missing",
          prompt:
            'A password needs 8 characters. Until it has them, say how many are missing, like 5 to go. Put it in a `p` with `role="status"`. A screen reader reads out what changes in there, but only when the `p` was already on the page before the change. So the `p` is always there, and it\'s empty when nothing is missing',
          lang: "jsx",
          before: `${STATE}function Password() {\n  const [text, setText] = useState("")\n  return (\n    <>\n      <label>\n        Password\n        <input\n          type="password"\n          value={text}\n          onChange={(e) => setText(e.target.value)}\n        />\n      </label>`,
          after: "    </>\n  )\n}",
          solution:
            '      <p role="status">\n        {text.length < 8 && `${8 - text.length} to go`}\n      </p>',
          expected: "0 typed: 8 to go\n3 typed: 5 to go\n8 typed: empty",
          app: "<Password />",
          sim: 'let typed = 0\nlet first\nfor (const text of ["", "abc", "defgh"]) {\n  await app.type("Password", text)\n  typed += text.length\n  const note = app.get("status")\n  first ??= note\n  console.log(typed + " typed: " + (!note ? "no p with that role" : note !== first ? "another p" : app.text(note) || "empty"))\n}',
          hints: [
            "You can work this out from text, so you don't need more state",
            "The p is always there, and only its content depends on text.length. How many are missing is a small calculation",
            'Write a p with role="status". In its curly braces, write text.length < 8, then &&, then a text with 8 - text.length and the words to go',
          ],
        },
        {
          kind: "write",
          title: "Send a form without leaving the page",
          prompt:
            "When a form is sent, the browser loads a new page, and all state is gone. `e.preventDefault()` stops that. Write the inside of `send`: stay on the page, give the text to `onAdd`, and empty the field for the next note",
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
            "Three things have to happen, and one of them stops the browser from loading a new page",
            "The field shows what's in state. So what do you have to change to empty it?",
            "Call e.preventDefault(), then onAdd with text, and then setText with an empty text",
          ],
        },
      ],
    },
    {
      slug: "keys",
      title: "Give every row in a list a key",
      summary: "Help React keep what's in a row with the right row",
      blocks: [
        {
          kind: "read",
          title: "A key tells React which row is which",
          body: "To show an array on the page, you use `map` to turn each item into an element. When the array changes, React has to match the old rows with the new ones, so that every row keeps its state, like text someone typed in it.\n\nWithout help, React matches rows by their place. When someone new is added at the top, the state of the first row ends up with the wrong person.\n\nWith a `key`, React matches rows by that value. A key has to be different for each row in the list, and stay the same for the same item. In the code it's `song.id`, from the data.\n\nIn the drawing, places on the bench are rows, the balloon is state, and a name tag is a key.",
          figure: "name-tags",
          code: {
            lang: "jsx",
            src: "<ul>\n  {songs.map((song) => (\n    <li key={song.id}>{song.title}</li>\n  ))}\n</ul>",
          },
        },
        {
          kind: "write",
          title: "Show the guests in a list",
          prompt:
            "Fill the `ul` with one `li` for every guest in `guests`, with the name in it. Two guests can have the same name, and React still has to tell their rows apart",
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
            "Every guest in the array becomes one li. You know an array method for that",
            "It's JavaScript inside JSX, so it goes in curly braces. And every li needs a value that no other guest has",
            "In curly braces, call guests.map with a function that returns an li. Set its key to guest.id, and put the name inside",
          ],
        },
        {
          kind: "quiz",
          title: "A note next to the first guest",
          question:
            "The key in this list is `index`, the place of a guest in the array. Every row has a field for a note. You type `nuts` next to Ana, who's first. Then Zul is added at the top. Where's your note now?",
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
          why: "The key says a place in the array and not a person. The row with key 0 was Ana's, and now it's Zul's. For React it's still the same row, so it keeps the field with your note, and only changes the name next to it",
        },
        {
          kind: "write",
          title: "Keep a note with its guest",
          prompt:
            "Write one row of the list: an `li` with the guest's name and a `NoteField` for that guest. `NoteField` gets the `name` as a prop. When someone is added at the top, every note has to stay with its own guest",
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
            "The note is state inside NoteField, so React has to know which NoteField belongs to which guest",
            "The key goes on the outermost element you return in map. What does every guest have that never changes?",
            "Write an li with key={guest.id}. Inside it, put guest.name in curly braces, and a NoteField with name={guest.name}",
          ],
        },
        {
          kind: "sort",
          title: "Which values make a good key",
          question:
            "Every row in these lists has state. With which keys does the state stay with the right row?",
          groups: ["Stays right", "Gets mixed up"],
          items: [
            {
              text: "The id that the database gave each order",
              group: 0,
              why: "The id belongs to one order and never changes, wherever that order is in the list",
            },
            {
              text: "The index, in a list where people can drag rows to another place",
              group: 1,
              why: "After dragging, index 0 belongs to another row, so that row takes over the state of the old one",
            },
            {
              text: "`Math.random()`, so that two rows never have the same key",
              group: 1,
              why: "Each render makes new numbers, so React doesn't recognize any row, and all of them start over with empty state",
            },
            {
              text: "The student number that a school gives each child",
              group: 0,
              why: "No other child has that number, and it doesn't change while the child is at the school",
            },
            {
              text: "The index, in a list of weekdays that never changes",
              group: 0,
              why: "Monday always has index 0. An index only goes wrong when rows are added, removed or moved",
            },
            {
              text: "The first name, in a school with 400 children",
              group: 1,
              why: "Two children can have the same first name, and then two rows have the same key",
            },
          ],
          hint: "Imagine that a row is added at the top, or that the order changes. Does every row still have its own key, the same as before?",
        },
        {
          kind: "write",
          title: "Empty the box for another person",
          prompt:
            "You type a message for Ana and switch to Budi, but Ana's message is still in the box. For React it's the same `MessageBox` in the same place, so it keeps the state. A `key` works outside a list too: when the key changes, React makes a new component with new state. Write the `MessageBox` for `person`, which gets the `name` as a prop. The text only goes away when you switch to someone else",
          lang: "jsx",
          before: `${STATE}function MessageBox({ name }) {\n  const [text, setText] = useState("")\n  return (\n    <label>\n      To {name}\n      <input\n        value={text}\n        onChange={(e) => setText(e.target.value)}\n      />\n    </label>\n  )\n}\n\nconst ana = { id: 1, name: "Ana" }\nconst budi = { id: 2, name: "Budi" }\n\nfunction Chat() {\n  const [person, setPerson] = useState(ana)\n  return (\n    <>\n      <button onClick={() => setPerson(ana)}>Ana</button>\n      <button onClick={() => setPerson(budi)}>Budi</button>`,
          after: "    </>\n  )\n}",
          solution: "      <MessageBox key={person.id} name={person.name} />",
          expected:
            "Type hi: To Ana [hi]\nThe page is drawn again: To Ana [hi]\nPress Budi: To Budi [_]",
          app: "<Chat />",
          sim: 'const box = () => app.lines().at(-1)\nawait app.type("To Ana", "hi")\nconsole.log("Type hi: " + box())\nawait app.draw(<Chat />)\nconsole.log("The page is drawn again: " + box())\nawait app.press("Budi")\nconsole.log("Press Budi: " + box())',
          hints: [
            "React has to see a different box for Budi, and not the same box with another name",
            "When should React make a new box, and when should it keep the old one? The key has to change at exactly that moment",
            "Write a MessageBox with name={person.name}, and a key that's different for every person",
          ],
        },
      ],
    },
    {
      slug: "lift-it-up",
      title: "Share state between components",
      summary: "Keep a value in the parent when two components need it",
      blocks: [
        {
          kind: "read",
          title: "Shared state goes in the parent",
          body: "State belongs to one component, and other components can't see it. When two components each keep the same value, they can become different, like two clocks in one house. So keep the value once, in the closest parent of both. This is called lifting state up.\n\nIn the code, `SizePicker` and `Price` both need the size, so `Page` keeps it. The value goes down to both as a prop.\n\n`SizePicker` also has to change the size. It can't do that itself, because the state is in `Page`. So `Page` passes `setSize` down as the prop `onChange`. When `SizePicker` calls `onChange(2)`, the state in `Page` changes. `Page` renders again, and both components get 2.",
          code: {
            lang: "jsx",
            src: "function Page() {\n  const [size, setSize] = useState(1)\n  return (\n    <>\n      <SizePicker value={size} onChange={setSize} />\n      <Price size={size} />\n    </>\n  )\n}",
          },
        },
        {
          kind: "write",
          title: "Connect a search field to its results",
          prompt:
            "`Search` and `Results` are done, but they don't know about each other. Put both in `Page`, with `Search` on top. When someone types in the field, the results have to change along with it",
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
            "Page already keeps the text in state. Both components need something from it",
            "Look at the first line of both components to see which props they get. One of them also has to tell Page when the text changes",
            "Search gets value={text} and onChange={setText}. Results gets text={text}",
          ],
        },
        {
          kind: "quiz",
          title: "State that starts with a prop",
          question:
            "The page first shows `<Price amount={10} />`. Then the parent changes it to `<Price amount={20} />`. What does the page show after that?",
          code: {
            lang: "jsx",
            src: "function Price({ amount }) {\n  const [price, setPrice] = useState(amount)\n  return <p>{price}</p>\n}",
          },
          options: ["20", "10", "10 first, and 20 one render later"],
          answer: 1,
          why: "`useState(amount)` only uses `amount` in the first render, as the start value. In later renders React returns the state it already has, so `price` stays 10. The value is now kept in two places, and they're different. Use the prop itself: `<p>{amount}</p>`",
        },
        {
          kind: "write",
          title: "Write a checkbox without its own state",
          prompt:
            'Write `Toggle`. It gets a `label` with the text, `on`, which is `true` or `false`, and the function `onChange`. It returns a checkbox with that label: an `input` with `type="checkbox"`. A checkbox has the prop `checked`, where a text field has `value`. `Toggle` has no state of its own. When it\'s pressed, it calls `onChange` with the new value, `true` or `false`',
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
            "The value comes from the parent, and the change goes back to the parent. So there's no useState in Toggle",
            "A checkbox uses checked and not value. In its event, e.target.checked is the new value. You can also work it out from on",
            'Write a label with an input in it: type="checkbox", checked={on}, and an onChange that calls the onChange from the props with !on. After the input comes the label text',
          ],
        },
        {
          kind: "sort",
          title: "Decide where each value is kept",
          question: "Where should each of these values be kept?",
          groups: ["Its own state", "In the parent"],
          items: [
            {
              text: "Whether this one menu is open. No other part of the page uses it",
              group: 0,
              why: "Only the menu itself uses this value, so nothing else has to know it",
            },
            {
              text: "The chosen color, used by the photo, the price and the button",
              group: 1,
              why: "Three components need the color, and all three have to show the same one",
            },
            {
              text: "Which of the five questions is open. Opening one closes the others",
              group: 1,
              why: "A question has to close when another one opens, so it depends on what happens in the other four",
            },
            {
              text: "The text in a comment box. The list only gets it after Send",
              group: 0,
              why: "Until someone presses Send, only the box itself needs the text",
            },
            {
              text: "The number of items in the cart, shown at the top and next to each product",
              group: 1,
              why: "The number is shown in several places, and they all have to say the same",
            },
          ],
          hint: "Which components have to read this value? Count them",
        },
        {
          kind: "essay",
          title: "Explain why two counts are different",
          question:
            "On a page with photos, the bar at the top says 3 selected, and the bar at the bottom says 2 selected. Each bar keeps its own count, and each photo tells only one of them. Explain to your teammate what goes wrong, and where the selection should be kept instead.",
          points: [
            "The same value is kept in two places, and a change only reaches one of them, so the counts become different",
            "The selection should be kept once, in the closest parent of both bars and the photos",
            "The bars get the count as a prop, and a photo changes the selection by calling a function from that parent",
          ],
          sample:
            "Both bars keep their own count, and a photo only tells one of them, so the two counts become different. Keep the selected photos once, in the component that has the photos and both bars in it. The bars get the count as a prop, and each photo gets a function that it calls when it's pressed. Then there's only one count, so both bars always show the same number.",
        },
      ],
    },
    {
      slug: "checkpoint-basic",
      title: "A packing list for a trip",
      summary: "Build a list where people add, tick and hide things",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Rina needs a packing list",
          body: "Rina flies to Lombok tomorrow morning, and she always forgets something. She wants a packing list on her phone. She has to be able to add a thing, tick it when it's in the bag, and hide everything that's already packed. Her brother uses the same list with a screen reader, so every checkbox and every field needs a name.\n\nYou build the list in parts. First you write one row with a checkbox, and then the form that adds a thing. After that you write the functions that change the list, and the list that hides what's packed. At the end you explain a bug in the list of a friend.",
        },
        {
          kind: "write",
          title: "Show one thing with a checkbox",
          prompt:
            "Write `Thing`. It gets the props `thing` and `onToggle`, and returns an `li` with a checkbox. The label of the checkbox is the `name` of the thing, and it's ticked when `packed` is `true`. `Thing` has no state of its own. When the checkbox is pressed, it calls `onToggle` with the `id` of the thing",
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
            "Two props come in: the thing, and the function to call. The state is in the component that uses Thing",
            "A checkbox gets its name from the label around it. And onToggle needs an id, so you need a function that waits for the press",
            "Write a function Thing with { thing, onToggle }. It returns an li with a label in it. In the label come an input with type, checked and onChange, and then the name",
          ],
        },
        {
          kind: "write",
          title: "Add a thing with a form",
          prompt:
            "Write the inside of `add`, which runs when the form is sent. The browser stays on the page. When `name` is empty, nothing is added. Otherwise `onAdd` is called with `name`, and the field is empty again for the next thing",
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
            "There are four things to do, and for one of them it matters that it comes first",
            "The browser also loads a new page when the field is empty. So what has to come before the check?",
            "Call e.preventDefault(), and return when name is empty. Then call onAdd with name, and make name empty",
          ],
        },
        {
          kind: "write",
          title: "Add and tick things in the list",
          prompt:
            "The state of the list is in `Packing`. Write `add` and `toggle`. `add` gets a name and puts a new thing at the end of the list, with `newId()` as its `id` and `packed` set to `false`. `toggle` gets an `id`, and switches `packed` between `true` and `false` for that thing only",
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
            "Both functions give setThings a new array. For add it's one longer, and for toggle it has the same length",
            "Use the three dots to add a thing, and map to change one. Don't change a thing that's already in the list",
            "In add, call setThings with [...things, a new object]. In toggle, call setThings with things.map, where the thing with this id becomes { ...t, packed: !t.packed }",
          ],
        },
        {
          kind: "write",
          title: "Hide what's already packed",
          prompt:
            "Write the inside of `Bag`. It returns a `ul` with a `Thing` for every thing that should show. When `hide` is `true`, things that are packed don't show. When there's nothing to show, the `ul` has one `li` that says Nothing to show",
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
            "First work out which things should show, and keep them in a const. Then turn them into elements",
            "A thing shows when hide is false, or when the thing isn't packed. The length of that array tells you if there's anything to show",
            "Make a const shown with things.filter. Return a ul with shown.map, which returns a Thing with key, thing and onToggle. After that comes the li, for when shown.length is 0",
          ],
        },
        {
          kind: "essay",
          title: "Explain why the wrong thing is ticked",
          question:
            "Rina's friend built the same list. In her version, every `Thing` keeps its own tick in state, the rows have `key={index}`, and new things are added at the top. She ticks Socks, which is at the top, and adds Hat. Now Hat is ticked and Socks isn't. Explain to her why that happens, and what she should change.",
          points: [
            "With the index as the key, React matches rows by their place, so the new first row gets the state of the old first row",
            "The key should be something that belongs to the thing itself, like its id",
          ],
          sample:
            "Your key is the place in the list. Socks had key 0 and was ticked. Now Hat is at the top and has key 0, so React gives Hat the state of that row, with the tick. Use the id of the thing as the key, because it stays the same when the thing moves. It's even better to keep packed in the list itself, next to the name, because then you can also count the packed things and hide them.",
        },
      ],
    },
  ],
})

export const react = definePath({
  slug: "react",
  title: "Learn React",
  summary: "Build web pages from components that change when people use them",
  levels: [basic, intermediate, advanced],
})
