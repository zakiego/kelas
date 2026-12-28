import { defineLevel } from "../types"

// Takes as long as a real chart or a big list would. On the lesson's own clock, so it's
// the same on every phone.
const SLOW = {
  name: "slow.js",
  src: `// Keeps the browser busy for this many milliseconds, like a big chart would
export const slow = (ms) => {
  const end = performance.now() + ms
  while (performance.now() < end) {}
}`,
  folded: true as const,
}

// How long a press or a letter keeps people waiting, to the nearest ten.
const TIMED = `const ms = (from) => Math.round((performance.now() - from) / 10) * 10`

// Whether the server's page and the first draw in the browser said the same.
const MATCH = `console.log(app.matched() ? "They match" : "They don't match")`

export const advanced = defineLevel({
  id: "advanced",
  goal: "find out why a screen is slow, and pick the fix that costs the least",
  needs: "React Intermediate",
  lessons: [
    {
      slug: "what-a-draw-is",
      title: "What a draw costs",
      summary: "Why 500 draws can change one word",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Spot the difference",
          body: "A draw, called a render in the docs, has two halves. First React calls your components and gets a description of the page. Then it compares that with the last one, and changes only the differences on the real page. So a component that's drawn again doesn't mean the page changed. Times in this level only count your components, not the browser's own work.",
          figure: "compare",
        },
        {
          kind: "quiz",
          title: "One of five hundred",
          question:
            "A list has 500 rows. Somebody ticks one of them, and the state is in the parent of the list. What happens?",
          options: [
            "One row is drawn and changed",
            "All 500 are drawn, and all 500 are replaced on the page",
            "All 500 are drawn, and one changes on the page",
          ],
          answer: 2,
          why: "New state in a component draws everything below it. Then React compares, and finds one tick that's different. 500 small functions take about a millisecond, so often that's fine",
        },
        {
          kind: "write",
          title: "The list that starts over",
          prompt:
            "Every press on Like rebuilds the whole list on the page. Whatever people typed or selected there is gone. The rows had `key={Math.random()}`. Write the `li` for each `song`, so only the number of likes changes",
          lang: "jsx",
          before:
            'import { useState } from "react"\n\nconst songs = [\n  { id: 1, title: "Bintang" },\n  { id: 2, title: "Hujan" },\n  { id: 3, title: "Pulang" },\n]\n\nfunction Playlist() {\n  const [likes, setLikes] = useState(0)\n  return (\n    <>\n      <button onClick={() => setLikes(likes + 1)}>Like</button>\n      <p>{likes}</p>\n      <ul>\n        {songs.map((song) => (',
          after: "        ))}\n      </ul>\n    </>\n  )\n}",
          solution: "          <li key={song.id}>{song.title}</li>",
          expected:
            "[Like] · 0 · - Bintang · - Hujan · - Pulang\nPress Like, and React changes 1 thing on the page",
          app: "<Playlist />",
          sim: 'console.log(app.line())\nawait app.press("Like")\nconst n = app.changes().filter((c) => !c.startsWith("focus")).length\nconsole.log("Press Like, and React changes " + n + (n === 1 ? " thing" : " things") + " on the page")\nif (app.warnings().some((w) => w.includes("key"))) console.log("React can\'t tell the songs apart")',
          hints: [
            "React compares the new list with the old one. What tells it that a row is still the same row?",
            "A new random key says: this is somebody else. So React throws the old row away",
            "An li with key={song.id} and the title in it",
          ],
        },
        {
          kind: "quiz",
          title: "One letter and out",
          question:
            "You type one letter in this field, and the cursor jumps out of it. Why?",
          code: {
            lang: "jsx",
            src: 'function Form() {\n  const [name, setName] = useState("")\n\n  function Field() {\n    return (\n      <input\n        value={name}\n        onChange={(e) => setName(e.target.value)}\n      />\n    )\n  }\n\n  return <Field />\n}',
          },
          options: [
            "Every draw makes a new Field, so React throws the old input away",
            "The input has no key",
            "setName takes the focus away",
          ],
          answer: 0,
          why: "React also compares which component it is. This Field is a new function in every draw, so to React it's another component. Never make a component inside another one",
        },
        {
          kind: "sort",
          title: "Who asks for a draw",
          question:
            "`Card` is on the page. After which of these does React draw it again?",
          groups: ["Draws it", "Leaves it"],
          items: [
            {
              text: 'The component that writes `<Card size="s" />` gets new state',
              group: 0,
              why: "That makes a new tag for it, and React follows. Props that say the same don't stop it",
            },
            {
              text: "Somebody puts another number in a ref that it uses",
              group: 1,
              why: "React doesn't look in there, so nothing tells it to come back",
            },
            {
              text: "A context that it listens to sends another value",
              group: 0,
              why: "Everyone who listens hears about it, wherever they are",
            },
            {
              text: "It sets its state to the number that's already there",
              group: 1,
              why: "React compares the two and sees nothing to do",
            },
            {
              text: "The component that writes `<Card />` is drawn, and there are no props at all",
              group: 0,
              why: "Without props it's still a new tag, and React goes in",
            },
            {
              text: "Somebody pushes an item into the array it got as a prop",
              group: 1,
              why: "It's the same array to React, and nobody asked for anything",
            },
          ],
          hint: "Did somebody ask React for a draw, here or higher up?",
        },
      ],
    },
    {
      slug: "move-it-down",
      title: "Move the state down",
      summary: "The field that dragged a chart along",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "Only what's under it",
          body: "New state draws the component it's in, and everything under it. Nothing above it, and nothing next to it. So when typing is slow, first look at where the text lives. High up, every letter draws the whole page. In a small component around the field, it only draws the field. No tricks needed, and nothing to keep up to date later.",
        },
        {
          kind: "write",
          title: "Leave the chart alone",
          prompt:
            "The note used to be state in `Page`, so every letter drew the chart too, and that takes 200 milliseconds. Write `Note`: a field with the label Note that keeps its own text",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { useState } from "react"\nimport { slow } from "./slow.js"\n\nfunction Chart() {\n  slow(200)\n  return <p>Sales went up</p>\n}',
          after:
            "\nfunction Page() {\n  return (\n    <>\n      <Note />\n      <Chart />\n    </>\n  )\n}",
          solution:
            'function Note() {\n  const [text, setText] = useState("")\n  return (\n    <label>\n      Note\n      <input value={text} onChange={(e) => setText(e.target.value)} />\n    </label>\n  )\n}',
          expected:
            "Note [_] · Sales went up\nType hi: Note [hi] · Sales went up\nEvery letter takes 0 ms",
          app: "<Page />",
          sim: `${TIMED}\nconsole.log(app.line())\nconst from = performance.now()\nawait app.type("Note", "hi")\nconst took = ms(from) / 2\nconsole.log("Type hi: " + app.line())\nconsole.log("Every letter takes " + took + " ms")`,
          hints: [
            "Who needs to know what's typed? Only the field itself",
            "It's the name tag from Basic, in a component of its own",
            "function Note with useState for the text, and a label with an input that has value and onChange",
          ],
        },
        {
          kind: "write",
          title: "Around it, not above it",
          prompt:
            "The frame around the chart can be dark or light. The state can't move below the chart, but the chart can come in from outside. Write `Frame`: a `section` with a button that says Dark, or Light when it's dark already, and under it whatever is put between its tags. Its `className` is `dark` or `light`",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { useState } from "react"\nimport { slow } from "./slow.js"\n\nfunction Chart() {\n  slow(200)\n  return <p>Sales went up</p>\n}',
          after:
            "\nfunction Page() {\n  return (\n    <Frame>\n      <Chart />\n    </Frame>\n  )\n}",
          solution:
            'function Frame({ children }) {\n  const [dark, setDark] = useState(false)\n  return (\n    <section className={dark ? "dark" : "light"}>\n      <button onClick={() => setDark(!dark)}>\n        {dark ? "Light" : "Dark"}\n      </button>\n      {children}\n    </section>\n  )\n}',
          expected:
            "light: [Dark] · Sales went up\nPress Dark, 0 ms\ndark: [Light] · Sales went up",
          app: "<Page />",
          sim: `${TIMED}\nconst say = () => console.log((app.query("section")[0]?.className || "no section") + ": " + app.line())\nsay()\nconst from = performance.now()\nawait app.press("Dark")\nconsole.log("Press Dark, " + ms(from) + " ms")\nsay()`,
          hints: [
            "Page makes the chart and hands it over. Frame only decides where it goes",
            "What's between the tags arrives as children. Don't write Chart inside Frame",
            "function Frame({ children }) with a state for dark, a section with the class, the button, and {children}",
          ],
        },
        {
          kind: "quiz",
          title: "Why not the chart",
          question:
            "Pressing Dark draws `Frame` again, and the chart is inside it. Why isn't the chart drawn?",
          options: [
            "React sees that Chart has no props, so nothing can have changed",
            "Chart isn't written in Frame, so it isn't under it",
            "Page made that tag, and Page wasn't drawn. So it's the very same one",
          ],
          answer: 2,
          why: "children is a tag that somebody else made. When React finds the exact same one as last time, it stops there. If Frame wrote <Chart /> itself, it would make a new one in every draw",
        },
        {
          kind: "quiz",
          title: "Look before you fix",
          question:
            "The React profiler shows this for one letter. What do you look at first?",
          code: {
            lang: "text",
            src: "Typing one letter: 212 ms\n\nPage           0.2 ms\nMenu           0.4 ms   (drawn, nothing changed)\n40 x Icon      0.8 ms   (drawn, nothing changed)\nReport       210.0 ms   (drawn, nothing changed)",
          },
          options: [
            "The 40 icons, because 40 draws for nothing add up",
            "Report, because that's where the time goes",
            "Menu, because it's drawn and nothing in it changed",
          ],
          answer: 1,
          why: "Drawing something for nothing is only a problem when it's slow. Take Report out of the way and 210 of the 212 milliseconds are gone. The icons aren't worth a line of code. And measure like people feel it: a production build, on a slow phone or with the CPU slowed down. While you develop, everything is slower than it really is",
        },
      ],
    },
    {
      slug: "memo",
      title: "When memo helps",
      summary: "The memo that did nothing",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The doorman",
          body: "Sometimes a slow component has to stay below busy state. `memo` puts a doorman in front of it. He compares its props with last time, and only lets React in when one is different. But he's strict: an object, a list, a tag or a function that's made in the draw is a new one every time. The setter from `useState` never is.",
          code: {
            lang: "jsx",
            src: "const List = memo(function List({ items, onPick }) {\n  …\n})\n\n// A new function in every draw, so memo does nothing\n<List items={items} onPick={(id) => setPicked(id)} />\n\n// useCallback keeps the first one. Its list works like an effect's\nconst pick = useCallback((id) => setPicked(id), [])\n<List items={items} onPick={pick} />",
          },
        },
        {
          kind: "write",
          title: "The doorman who sees a stranger",
          prompt:
            "`Table` is slow, so somebody wrapped it in `memo`. A press on Like still draws it. Write `Page` better: the Like button with its number, and under it the `Table`, sorted by `price`. A press on Like leaves the table alone",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { memo, useMemo, useState } from "react"\nimport { slow } from "./slow.js"\n\nconst Table = memo(function Table({ options }) {\n  slow(100)\n  return <p>Sorted by {options.sort}</p>\n})\n\n// It was: const [likes, setLikes] = useState(0)\n// <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>\n// <Table options={{ sort: "price" }} />',
          solution:
            'const options = { sort: "price" }\n\nfunction Page() {\n  const [likes, setLikes] = useState(0)\n  return (\n    <>\n      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>\n      <Table options={options} />\n    </>\n  )\n}',
          expected:
            "[Like (0)] · Sorted by price\nPress Like, 0 ms\n[Like (1)] · Sorted by price",
          app: "<Page />",
          sim: `${TIMED}\nconsole.log(app.line())\nconst from = performance.now()\nawait app.press("Like (0)")\nconsole.log("Press Like, " + ms(from) + " ms")\nconsole.log(app.line())`,
          hints: [
            "The doorman sees another object every time, though it says the same",
            "Nothing in that object depends on Page. So where can it be made only once?",
            'A const options with { sort: "price" } above Page. Then Page as it was, with options={options} on the Table',
          ],
        },
        {
          kind: "write",
          title: "Don't count again",
          prompt:
            "`countWords` takes 100 milliseconds, and it runs again when somebody only presses Like. `useMemo` keeps an answer until something in its list changes: `useMemo(() => work(a), [a])`. Make `words` with it, from the `text`",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { useMemo, useState } from "react"\nimport { slow } from "./slow.js"\n\nconst countWords = (text) => {\n  slow(100)\n  return text.split(" ").length\n}\n\nfunction Story() {\n  const [text, setText] = useState("once upon a time")\n  const [likes, setLikes] = useState(0)',
          after:
            '  return (\n    <>\n      <p>{words} words</p>\n      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>\n      <button onClick={() => setText(text + " there was")}>Write on</button>\n      <button onClick={() => setText("a man and a bird had a tea")}>Start over</button>\n    </>\n  )\n}',
          solution: "  const words = useMemo(() => countWords(text), [text])",
          expected:
            "4 words\nPress Like, 0 ms: 4 words\nPress Write on, 100 ms: 6 words\nPress Start over, 100 ms: 8 words",
          app: "<Story />",
          sim: `${TIMED}\nconst words = () => app.text(app.query("p")[0])\nconsole.log(words())\nfor (const name of ["Like (0)", "Write on", "Start over"]) {\n  const from = performance.now()\n  await app.press(name)\n  console.log("Press " + name.replace(" (0)", "") + ", " + ms(from) + " ms: " + words())\n}`,
          hints: [
            "The answer only depends on one thing",
            "It has the shape of an effect: a function, and a list of what it reads. But it gives back an answer",
            "A const words with useMemo. Its function calls countWords(text), and the list has text",
          ],
        },
        {
          kind: "quiz",
          title: "Just in case",
          question:
            "A colleague wraps everything, to be safe. What does this line win?",
          code: {
            lang: "jsx",
            src: 'const full = useMemo(\n  () => first + " " + last,\n  [first, last]\n)',
          },
          options: [
            "The text isn't glued again, so every draw is a bit faster",
            "Nothing. Comparing the list costs as much as gluing two texts",
            "Components that get full as a prop are never drawn for nothing",
          ],
          answer: 1,
          why: "Every useMemo makes a function, keeps the old answer and compares its list, in every draw. That pays off for slow work, or to keep an object the same for memo. A text is compared by what it says anyway, so memo doesn't need it either",
        },
        {
          kind: "sort",
          title: "Does the doorman help",
          question:
            "`Chart` is slow and wrapped in `memo`. Its parent is drawn often. Which of these keep the chart out of it?",
          groups: ["Stays out", "Drawn anyway"],
          items: [
            {
              text: '`<Chart title="Sales" year={2026} />`',
              group: 0,
              why: "A text and a number are compared by what they say",
            },
            {
              text: "`<Chart data={rows.filter((r) => r.paid)} />`",
              group: 1,
              why: "filter makes a new list in every draw, also when it holds the same rows",
            },
            {
              text: "`<Chart data={rows} />`, and `rows` is state that didn't change",
              group: 0,
              why: "State stays the very same list until somebody sets another one",
            },
            {
              text: "`<Chart><Legend /></Chart>`",
              group: 1,
              why: "What's between the tags is a prop too, and the parent makes a new one each time",
            },
            {
              text: "`<Chart onZoom={setZoom} />`, with `setZoom` straight from `useState`",
              group: 0,
              why: "React hands you the same setter in every draw",
            },
            {
              text: "`<Chart onZoom={() => setZoom(2)} />`",
              group: 1,
              why: "An arrow in the draw is another function every time",
            },
          ],
          hint: "Is each prop the very same thing as in the last draw?",
        },
      ],
    },
    {
      slug: "compiler",
      title: "The compiler does it for you",
      summary: "What it changes about memo, and what it can't",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A colleague who never forgets",
          body: "React Compiler reads your components while the app is being built. It writes code around them that keeps every value, function and tag until something it depends on changes. So you get what `memo`, `useMemo` and `useCallback` give, without writing them. It's a separate tool that you switch on. It trusts one thing: that your components keep React's rules.",
          code: {
            lang: "jsx",
            src: "// You write\nfunction Cart({ items }) {\n  const total = sum(items)\n  return <p>{total}</p>\n}\n\n// It makes something like\nfunction Cart({ items }) {\n  const $ = _c(2)\n  if ($[0] !== items) {\n    $[1] = <p>{sum(items)}</p>\n    $[0] = items\n  }\n  return $[1]\n}",
          },
        },
        {
          kind: "sort",
          title: "Who fixes it",
          question:
            "The compiler is on. Which of these are gone, and which are still yours?",
          groups: ["It does this", "Still yours"],
          items: [
            {
              text: "A slow `Table` is drawn because its parent hands it a new arrow function each time",
              group: 0,
              why: "It keeps the function and the tag until something they use changes",
            },
            {
              text: "The page opens with 5,000 rows, and that takes a second",
              group: 1,
              why: "The first time there's nothing to keep yet. All of it has to be made",
            },
            {
              text: "A filter over 3,000 rows is written without `useMemo`, and the menu opens",
              group: 0,
              why: "It works out by itself what a value depends on, and keeps it when a component draws",
            },
            {
              text: "An effect loads the same data twice",
              group: 1,
              why: "What runs outside the draw, and when, is up to your code",
            },
            {
              text: "Every letter changes the text that a slow list has to filter by",
              group: 1,
              why: "The list really is another one now, so the work has to be done",
            },
            {
              text: "A calculation runs again though only a like was added",
              group: 0,
              why: "The answer is kept as long as its own inputs stay the same",
            },
          ],
          hint: "Is it work that was done before with the same input, or new work?",
        },
        {
          kind: "write",
          title: "Keep the rule",
          prompt:
            "This component sorts the list it got from its parent, in place. That breaks the rule that a draw changes nothing outside itself. The compiler counts on that rule, and it may not notice. You can: Newest shows the wrong song after sorting. Make `sorted`: the `songs` by `title`, without touching the list itself. `a.title.localeCompare(b.title)` compares two titles",
          lang: "jsx",
          before: "function ByTitle({ songs }) {",
          after:
            '  return <p>{sorted.map((s) => s.title).join(", ")}</p>\n}\n\nfunction Newest({ songs }) {\n  return <p>Newest: {songs[0].title}</p>\n}\n\nconst songs = [{ title: "Pulang" }, { title: "Bintang" }, { title: "Hujan" }]\n\nfunction Page() {\n  return (\n    <>\n      <ByTitle songs={songs} />\n      <Newest songs={songs} />\n    </>\n  )\n}',
          solution:
            "  const sorted = [...songs].sort((a, b) =>\n    a.title.localeCompare(b.title)\n  )",
          expected: "Bintang, Hujan, Pulang\nNewest: Pulang",
          app: "<Page />",
          sim: "console.log(app.screen())",
          hints: [
            "sort works on the list you call it on, and here that's somebody else's",
            "In Hand React a new one, two ways to sort didn't touch the old list",
            "A const sorted: copy the songs into a new list with three dots, and sort that one. Or use toSorted",
          ],
        },
        {
          kind: "quiz",
          title: "Old code, new tool",
          question:
            "Your app has 60 `useMemo` and `memo` in it, and it works. Today you switch on the compiler. What do you do with those 60?",
          options: [
            "Delete them all in one go. The compiler does the same work now",
            "Leave them for now, and write new code without them",
            "Wrap the rest too, so both of them keep the same things",
          ],
          answer: 1,
          why: "The two work together. Taking one out can change what the compiler makes of the component, for example when an effect depends on that value. And a useMemo with a wrong list makes it skip that component, so the linter's warnings are where to start",
        },
        {
          kind: "essay",
          title: "So we're done",
          question:
            "Your team switched on React Compiler. A colleague says: great, now we never have to think about slow screens again. Typing in the search of the order page still lags. Explain what the compiler did, and why this page can still be slow.",
          points: [
            "The compiler keeps values and tags while their inputs stay the same, so components aren't drawn again for nothing",
            "It can't take away work that's really new, like filtering and drawing a big list for every letter, or a first draw with a lot in it",
          ],
          sample:
            "The compiler takes care of repeated work: if nothing that a component depends on changed, it isn't drawn again. But every letter gives this list another text to filter by, so there's nothing it can reuse. All those rows really have to be drawn again. We still have to draw fewer rows, or let the typing go first and the list follow a bit later.",
        },
      ],
    },
    {
      slug: "draw-less",
      title: "Draw less of it",
      summary: "Nobody can read 5,000 rows",
      minutes: 9,
      blocks: [
        {
          kind: "read",
          title: "The window of a train",
          body: "From a train you see what's in the window, not the whole country. A phone shows about 15 rows. If your list has 5,000, React makes them all. No memo helps with that, because the first time everything is new. Make only what's in the window, which is called virtualizing, or a page of 50. On a real page the browser's own work shrinks too.",
        },
        {
          kind: "write",
          title: "Only the window",
          prompt:
            "Every `Row` takes a millisecond, and there are 1,000. Make `shown`, the 20 `orders` that start at `from`. `slice(start, end)` gives back a piece of a list, without the one at `end`",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { useState } from "react"\nimport { slow } from "./slow.js"\n\nconst orders = Array.from({ length: 1000 }, (_, i) => i + 1)\n\nfunction Row({ order }) {\n  slow(1)\n  return <li>Order {order}</li>\n}\n\nfunction Orders() {\n  const [from, setFrom] = useState(0)',
          after:
            "  return (\n    <>\n      <button onClick={() => setFrom(from + 20)}>Next 20</button>\n      <ul>\n        {shown.map((order) => (\n          <Row key={order} order={order} />\n        ))}\n      </ul>\n    </>\n  )\n}",
          solution: "  const shown = orders.slice(from, from + 20)",
          expected:
            "20 rows, from Order 1 to Order 20\nPress Next 20, 20 ms: 20 rows, from Order 21 to Order 40",
          app: "<Orders />",
          tall: true,
          sim: `${TIMED}\nconst rows = () => {\n  const all = app.query("li").map(app.text)\n  return all.length + " rows, from " + all[0] + " to " + all.at(-1)\n}\nconsole.log(rows())\nconst from = performance.now()\nawait app.press("Next 20")\nconsole.log("Press Next 20, " + ms(from) + " ms: " + rows())`,
          hints: [
            "You only need a piece of the list, and from says where it starts",
            "Where does it end, if it starts at from and is 20 long?",
            "A const shown with orders.slice from from to from + 20",
          ],
        },
        {
          kind: "quiz",
          title: "What the window breaks",
          question:
            "You only keep the rows in the page that are in view, and swap them while people scroll. The list flies now. Somebody complains anyway. Who?",
          options: [
            "Somebody who presses Ctrl F to find a name on the page",
            "Somebody who scrolls with the wheel of a mouse",
            "Somebody who opens the page for the first time",
          ],
          answer: 0,
          why: "The browser only finds what's on the page. So offer a search of your own, and tell a screen reader how many there are in total, with aria-setsize. Pages of 50 need that search too, but scrolling and focus stay normal",
        },
        {
          kind: "sort",
          title: "The cheapest one that works",
          question: "Which fix goes with which slow screen?",
          groups: ["Move state", "Draw less", "useMemo"],
          items: [
            {
              text: "Typing in a comment box draws the long article above it",
              group: 0,
              why: "Only the box needs the text, and it sits next to the article",
            },
            {
              text: "Opening the list of 8,000 customers takes two seconds",
              group: 1,
              why: "It's the first time, so there's nothing old to use again",
            },
            {
              text: "A report is calculated for 300 ms, also when only the title that's printed in it changes",
              group: 2,
              why: "It gives the same answer as before, so keep that answer",
            },
            {
              text: "Opening a small menu in the corner draws the whole page",
              group: 0,
              why: "Nothing but the menu cares whether it's open",
            },
            {
              text: "A photo page makes 2,000 pictures, and people look at ten",
              group: 1,
              why: "Nearly all of the work is for something that's never seen",
            },
          ],
          hint: "Is it new work, old work done again, or work in the wrong place?",
        },
      ],
    },
    {
      slug: "typing-first",
      title: "Let typing go first",
      summary: "A slow list next to a quick field",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "The painting can wait",
          body: "Some work is slow and has to happen. Then say what can wait. `useDeferredValue` gives you the value a bit later: first React draws with the old one, so the letter shows at once. Then it works on the list, component by component, and drops it when the next letter comes. The list needs `memo`, or the first draw is slow too.",
          figure: "first",
          code: {
            lang: "jsx",
            src: "const late = useDeferredValue(text)\n\n<input value={text} … />\n<Results text={late} /> // in memo",
          },
        },
        {
          kind: "write",
          title: "The letter first",
          prompt:
            "`Results` takes 200 milliseconds and is wrapped in `memo`. Make `late`, so the letters show at once and the results follow",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { memo, useDeferredValue, useState } from "react"\nimport { slow } from "./slow.js"\n\nconst Result = ({ text, n }) => {\n  slow(2)\n  return <li>{text} {n}</li>\n}\nconst numbers = Array.from({ length: 100 }, (_, i) => i + 1)\n\nconst Results = memo(function Results({ text }) {\n  return (\n    <ul>\n      {numbers.map((n) => (\n        <Result key={n} text={text} n={n} />\n      ))}\n    </ul>\n  )\n})\n\nfunction Search() {\n  const [text, setText] = useState("te")',
          after:
            "  return (\n    <>\n      <label>\n        Search\n        <input value={text} onChange={(e) => setText(e.target.value)} />\n      </label>\n      <Results text={late} />\n    </>\n  )\n}",
          solution: "  const late = useDeferredValue(text)",
          expected:
            "Type a\nThe field says tea after 0 ms, the list says te 1\nThe field says tea after 200 ms, the list says tea 1",
          app: "<Search />",
          tall: true,
          sim: `${TIMED}\nconsole.log("Type a")\nconst from = performance.now()\napp.watch(() => console.log("The field says " + app.value("Search") + " after " + ms(from) + " ms, the list says " + app.text(app.query("li")[0])))\napp.letter("Search", "a")\nawait app.settle()`,
          hints: [
            "The field and the list want the same text, but not at the same moment",
            "It gets the text, and gives back the same text a little later",
            "A const late with useDeferredValue(text)",
          ],
        },
        {
          kind: "quiz",
          title: "Faster or not",
          question:
            "With the deferred value the page feels quick. How long does it take until the new list is there?",
          options: [
            "Shorter, because React does it in the background",
            "Half as long, because two things happen at once",
            "Just as long, or a little longer",
          ],
          answer: 2,
          why: "There's still one thread and the same work. React only cuts it into pieces and lets people go first. If the list itself is too slow, draw less of it. And React can only pause between components: one that takes 200 ms by itself still blocks",
        },
        {
          kind: "write",
          title: "Changed my mind",
          prompt:
            "Photos takes 300 milliseconds. Whoever presses it by accident has to wait before Contact reacts. `useTransition` gives you whether something is still going on, and a function to start with. It takes a function, `startTransition(() => { … })`, and what you set in there isn't urgent. Write the inside of `open`, so another press always gets through",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { useState, useTransition } from "react"\nimport { slow } from "./slow.js"\n\nconst Photo = ({ n }) => {\n  slow(3)\n  return <li>Photo {n}</li>\n}\nconst numbers = Array.from({ length: 100 }, (_, i) => i + 1)\n\nfunction Tabs() {\n  const [tab, setTab] = useState("Home")\n  const [busy, startTransition] = useTransition()\n  const open = (next) => {',
          after:
            '  }\n  return (\n    <>\n      <button onClick={() => open("Photos")}>Photos</button>\n      <button onClick={() => open("Contact")}>Contact</button>\n      <h2>{tab}</h2>\n      <p role="status">{busy && "Loading"}</p>\n      {tab === "Photos" && (\n        <ul>\n          {numbers.map((n) => (\n            <Photo key={n} n={n} />\n          ))}\n        </ul>\n      )}\n    </>\n  )\n}',
          solution: "    startTransition(() => {\n      setTab(next)\n    })",
          expected:
            "Press Photos: Home, Loading\nPress Contact a moment later\nContact comes right away",
          app: "<Tabs />",
          sim: `${TIMED}\nconst from = performance.now()\nconst top = () => app.text(app.get("heading"))\nlet first = true, done = false\napp.watch(() => {\n  if (first) console.log("Press Photos: " + top() + (app.text(app.get("status")) ? ", Loading" : ""))\n  first = false\n  if (top() === "Contact" && !done) {\n    done = true\n    console.log("Contact comes " + (ms(from) < 100 ? "right away" : ms(from) - 50 + " ms later"))\n  }\n})\nsetTimeout(() => {\n  console.log("Press Contact a moment later")\n  app.now.press("Contact")\n}, 50)\napp.now.press("Photos")\nawait app.wait(1000)`,
          hints: [
            "Setting the tab is what starts the slow work. Say that it can wait",
            "useTransition gave you a function. It takes a function, and everything set in there may be interrupted",
            "Call startTransition with a function in it that calls setTab(next)",
          ],
        },
        {
          kind: "quiz",
          title: "The field in slow motion",
          question:
            "Somebody puts this around the text of the field itself. What do people notice when they type quickly?",
          code: {
            lang: "jsx",
            src: "onChange={(e) => {\n  const next = e.target.value\n  startTransition(() => setText(next))\n}}",
          },
          options: [
            "The letters lag behind or drop out",
            "Nothing, because it's only one letter",
            "The list gets quicker",
          ],
          answer: 0,
          why: "Now the letter itself can wait, and a field that you hold with value has to follow at once. Set the text the normal way, and defer what comes from it",
        },
      ],
    },
    {
      slug: "suspense",
      title: "Wait in the right place",
      summary: "One slow part that hid the whole page",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "A sign on one door",
          body: "When one room is being cleaned, you hang a sign on that door, and the hotel stays open. `Suspense` is that sign. A component inside it can wait for a promise with `use`, and until then people see the `fallback`. Never make the promise in the draw that waits for it: every try would make a new one. Make it on a press, or outside.",
          code: {
            lang: "jsx",
            src: "<Suspense fallback={<p>Loading</p>}>\n  <Reviews promise={reviews} />\n</Suspense>\n\nfunction Reviews({ promise }) {\n  const list = use(promise) // waits here\n  return <p>{list.length} reviews</p>\n}",
          },
        },
        {
          kind: "write",
          title: "Only the reviews",
          prompt:
            "The reviews take a second, and the price is there at once. Write the reviews part, so people can read the price while the reviews say Loading reviews",
          lang: "jsx",
          loose: true,
          before:
            'import { Suspense, use, useState } from "react"\n\nconst reviews = new Promise((done) => {\n  setTimeout(() => done(["Nice", "Too hot"]), 1000)\n})\n\nfunction Reviews({ promise }) {\n  return <p>{use(promise).join(", ")}</p>\n}\n\nfunction Page() {\n  const [count, setCount] = useState(1)\n  return (\n    <>\n      <h2>Tea</h2>\n      <button onClick={() => setCount(count + 1)}>More</button>\n      <p>Price: {count * 8}</p>',
          after: "    </>\n  )\n}",
          solution:
            "      <Suspense fallback={<p>Loading reviews</p>}>\n        <Reviews promise={reviews} />\n      </Suspense>",
          expected:
            "At once: Tea · [More] · Price: 8 · Loading reviews\nAfter a second: Tea · [More] · Price: 8 · Nice, Too hot\nPress More: Tea · [More] · Price: 16 · Nice, Too hot",
          app: "<Page />",
          sim: 'console.log("At once: " + (app.line() || "nothing"))\nawait app.wait(1400)\nconsole.log("After a second: " + (app.line() || "nothing"))\nawait app.press("More")\nconsole.log("Press More: " + app.line())',
          hints: [
            "Without a sign anywhere, the whole page waits for the slowest part",
            "The sign goes around what waits, and nothing else. It also has to know what to show meanwhile",
            "A Suspense with fallback={<p>Loading reviews</p>}, and in it Reviews with promise={reviews}",
          ],
        },
        {
          kind: "write",
          title: "Ask for both at once",
          prompt:
            "Opening a person took two seconds: first the name, and only when that was there, the photos. Write the inside of `open`. It calls `loadName` and `loadPhotos` right on the press, and puts both promises in `person`, as `name` and `photos`",
          lang: "jsx",
          loose: true,
          files: [
            {
              name: "api.js",
              src: 'const after = (answer) =>\n  new Promise((done) => setTimeout(() => done(answer), 1000))\n\nexport const loadName = (id) => after("Person " + id)\nexport const loadPhotos = (id) => after(id + 1 + " photos")',
              folded: true,
            },
          ],
          before:
            'import { Suspense, use, useState } from "react"\nimport { loadName, loadPhotos } from "./api.js"\n\nconst Show = ({ promise }) => <p>{use(promise)}</p>\n\nfunction People() {\n  const [person, setPerson] = useState(null)\n  const open = (id) => {',
          after:
            "  }\n  return (\n    <>\n      <button onClick={() => open(3)}>Open 3</button>\n      {person && (\n        <Suspense fallback={<p>Loading</p>}>\n          <Show promise={person.name} />\n          <Show promise={person.photos} />\n        </Suspense>\n      )}\n    </>\n  )\n}",
          solution:
            "    setPerson({ name: loadName(id), photos: loadPhotos(id) })",
          expected:
            "Press Open 3: [Open 3] · Loading\nThere after 1 second: [Open 3] · Person 3 · 4 photos",
          app: "<People />",
          sim: 'await app.press("Open 3")\nconsole.log("Press Open 3: " + app.line())\nlet n = 0\nwhile (app.has("Loading") && n < 5) {\n  await app.wait(n ? 1000 : 1100)\n  n++\n}\nconsole.log("There after " + n + (n === 1 ? " second: " : " seconds: ") + app.line())',
          hints: [
            "Both can be on their way at the same time, as long as nobody waits in between",
            "Calling the function starts it and gives you the promise. Show does the waiting, so you don't need await",
            "setPerson with an object: name is loadName(id), and photos is loadPhotos(id)",
          ],
        },
        {
          kind: "quiz",
          title: "The page that blinked",
          question:
            "A page shows person 3. Pressing Next loads person 4 inside the same `Suspense`. You know both parts now: `Suspense` shows its fallback, and a transition says the new page may take its time. What do people see while 4 loads, with a normal `setPerson`? And with one in a transition?",
          options: [
            "Loading both times, because Suspense always shows it",
            "Person 3 both times",
            "Loading with the normal one, and person 3 until 4 is ready with the transition",
          ],
          answer: 2,
          why: "In a transition, React doesn't hide what's already on the page. (A Suspense that's new on the page still shows its fallback.) Use its first value to show that something is going on, like making the old page a bit paler",
        },
        {
          kind: "quiz",
          title: "The last class you'll meet",
          question:
            "This is still the only way to catch an error in a draw, and there's no hook for it. The reviews can't be loaded. What do people see?",
          code: {
            lang: "jsx",
            src: "class Catch extends Component {\n  state = { failed: false }\n  static getDerivedStateFromError() {\n    return { failed: true }\n  }\n  render() {\n    return this.state.failed\n      ? this.props.instead\n      : this.props.children\n  }\n}\n\n<h2>Tea</h2>\n<Catch instead={<p>No reviews right now</p>}>\n  <Suspense fallback={<p>Loading</p>}>\n    <Reviews promise={reviews} />\n  </Suspense>\n</Catch>",
          },
          options: [
            "An empty page, because one error stops everything",
            "Tea, and under it No reviews right now",
            "Tea, and under it Loading forever",
          ],
          answer: 1,
          why: "A failed promise in use is an error in the draw. It goes up until something catches it, and only that part is replaced. Without a Catch, React takes the whole page away. Most apps use a ready-made one, like react-error-boundary",
        },
      ],
    },
    {
      slug: "hydration",
      title: "Drawn twice",
      summary: "The page that says Good morning and then changes its mind",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "The same play, twice",
          body: "Many apps draw a page twice. The server draws it first and sends HTML, so people can read right away. Then React starts in the browser, draws it again and connects its functions to what's there. That's hydration, and it only works when both say exactly the same. But the server doesn't know your time, your screen or what your browser saved.",
          figure: "drawn-twice",
        },
        {
          kind: "sort",
          title: "Same on both sides",
          question:
            "Which of these say the same on the server and in the first draw in the browser?",
          groups: ["The same", "Can differ"],
          items: [
            {
              text: "The price that came along with the page as a prop",
              group: 0,
              why: "The browser gets that very number from the server",
            },
            {
              text: "`new Date().toLocaleTimeString()`",
              group: 1,
              why: "Another moment, and often another time zone and language",
            },
            {
              text: '`localStorage.getItem("theme")`',
              group: 1,
              why: "It's in one person's browser, and the server never sees it",
            },
            {
              text: "The number of items in a list from the props",
              group: 0,
              why: "It follows from data that both of them have",
            },
            {
              text: "`Math.random()`, for the id of a field",
              group: 1,
              why: "Two throws of the dice, one on each side",
            },
            {
              text: "`window.innerWidth > 800 ? <Table /> : <Cards />`",
              group: 1,
              why: "The server has no window. CSS can decide this instead",
            },
          ],
          hint: "Could a server far away know this, exactly?",
        },
        {
          kind: "write",
          title: "The theme they picked",
          prompt:
            "The server can't know the theme that's saved in `localStorage`, so it draws light. Reading it in `useState` makes the first draw in the browser say dark, and the two don't match. `useSyncExternalStore` is made for this. It takes three functions: how to hear about changes (nobody tells here, so `() => () => {}`), what it is in the browser, and what the server says. Make `theme` with it, so both start with light",
          lang: "jsx",
          ssr: 'localStorage.setItem("theme", "dark")',
          before:
            'import { useEffect, useState, useSyncExternalStore } from "react"\n\nfunction Page() {',
          after: "  return <p>The theme is {theme}</p>\n}",
          solution:
            '  const theme = useSyncExternalStore(\n    () => () => {},\n    () => localStorage.getItem("theme") ?? "light",\n    () => "light"\n  )',
          expected:
            "From the server: The theme is light\nThey match\nA moment later: The theme is dark",
          app: "<Page />",
          sim: `console.log("From the server: " + app.first)\n${MATCH}\nconsole.log("A moment later: " + app.line())`,
          cases: [
            {
              when: "nothing was saved",
              ssr: "",
              expected:
                "From the server: The theme is light\nThey match\nA moment later: The theme is light",
            },
          ],
          hints: [
            "The server has no localStorage at all, so the first draw may not ask for it",
            "React uses the third function on the server and for the first draw in the browser, and the second one right after. An effect that sets state works too, with one more draw",
            'useSyncExternalStore with () => () => {}, then a function that gives back localStorage.getItem("theme") ?? "light", then one that gives back "light"',
          ],
        },
        {
          kind: "write",
          title: "An id for the label",
          prompt:
            "The label needs the `id` of the field. `Math.random()` gives another one on the server, and a fixed one clashes when the field is on the page twice. `useId` gives one that's the same on both sides and different for every component. Write `Field`: a `label` with the `text`, and next to it an `input`",
          lang: "jsx",
          ssr: "",
          before: 'import { useId } from "react"',
          after:
            '\nfunction Page() {\n  return (\n    <>\n      <Field text="From" />\n      <Field text="To" />\n    </>\n  )\n}',
          solution:
            "function Field({ text }) {\n  const id = useId()\n  return (\n    <>\n      <label htmlFor={id}>{text}</label>\n      <input id={id} />\n    </>\n  )\n}",
          expected:
            "They match\nA field called From\nA field called To\nEvery id is used once",
          app: "<Page />",
          sim: `${MATCH}\nfor (const name of ["From", "To"]) console.log((app.get("textbox", name) ? "A field called " : "No field called ") + name)\nconst ids = app.query("input").map((n) => n.id)\nconsole.log(ids.length === 2 && ids.every(Boolean) && ids[0] !== ids[1] ? "Every id is used once" : "The ids clash")`,
          hints: [
            "Both tags need the same id, and every Field needs another one",
            "Call useId like any hook, at the top. In JSX, the for of a label is called htmlFor",
            "const id = useId(). Then a label with htmlFor={id} and the text, and an input with id={id}",
          ],
        },
        {
          kind: "quiz",
          title: "When they differ",
          question:
            "The server sent Good morning, and the first draw in the browser says Good evening. What does React do on the live site?",
          options: [
            "It keeps Good morning until somebody presses something",
            "The page stays empty and shows an error",
            "It throws that part of the server's page away and draws it again",
          ],
          answer: 2,
          why: "Up to the nearest Suspense, everything is made again. People see it jump, and you lose the head start. If only an attribute differs, like a class, React doesn't even repair it. While you develop, the console says what differed. On the live site you only hear about it when you log it, with onRecoverableError",
        },
      ],
    },
    {
      slug: "server-components",
      title: "Server or browser",
      summary: "Components that never reach the browser",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "The kitchen and the table",
          body: 'Some work stays in the kitchen, and you only get the plate. In frameworks like Next.js, a server component does that. It runs only on the server, near the database, and its code stays there. But a plate can\'t react. Whatever has state, an effect or a press is a client component: its file starts with `"use client"`, or is imported by one that does.',
          code: {
            lang: "jsx",
            src: '// page.jsx: stays on the server\nexport default async function Page() {\n  const orders = await db.orders.all()\n  return orders.map((o) => <Order key={o.id} order={o} />)\n}\n\n// like-button.jsx: goes to the browser too\n"use client"\nexport function LikeButton() {\n  const [liked, setLiked] = useState(false)\n  …\n}',
          },
        },
        {
          kind: "sort",
          title: "Kitchen or table",
          question: "Where does each of these belong?",
          groups: ["Stays on the server", "Goes to the browser"],
          items: [
            {
              text: "An article that's read from the database and never changes on the page",
              group: 0,
              why: "People only need the result, and it can sit right next to the data",
            },
            {
              text: "A field that shows how many letters are left",
              group: 1,
              why: "It has to react to every letter, and that takes state",
            },
            {
              text: "Turning Markdown into tags, with a library of 200 KB",
              group: 0,
              why: "Then nobody has to download those 200 KB",
            },
            {
              text: "A menu that closes when you press Escape",
              group: 1,
              why: "It listens to the keyboard of the person who's looking",
            },
            {
              text: "A price list that needs a secret key to be read",
              group: 0,
              why: "What's sent to people can be read by people, so the secret stays home",
            },
            {
              text: "A map you can drag",
              group: 1,
              why: "It moves under somebody's finger, many times a second",
            },
          ],
          hint: "Does it have to react to a person, or is the result enough?",
        },
        {
          kind: "quiz",
          title: "What use client means",
          question:
            'A file starts with `"use client"`. Where do its components run?',
          options: [
            "On the server for the first HTML, and in the browser",
            "Only in the browser, never on the server",
            "Only after somebody presses something",
          ],
          answer: 0,
          why: "The name fools many people. It says from here on the code also goes to the browser. The first HTML is still drawn on the server, so everything about matching from the last lesson counts here",
        },
        {
          kind: "quiz",
          title: "Handing over the menu",
          question:
            "A server component gives this to a client component. What goes wrong?",
          code: {
            lang: "jsx",
            src: '// page.jsx, on the server\n<LikeButton\n  song={song}\n  onLike={() => console.log("liked")}\n/>',
          },
          options: [
            "Nothing, props are props",
            "song can't be an object",
            "The function can't be sent over the network",
          ],
          answer: 2,
          why: 'The props travel from the server to the browser, so they have to be data: text, numbers, dates, lists, plain objects, also promises and tags. All of song goes along, so only hand over what the browser may see. Put the function in the client component. A server function, marked with "use server", can go along. It stays on the server, and the browser gets an address to call it. Anybody can call that address, so the function itself has to check who\'s asking',
        },
        {
          kind: "essay",
          title: "The button is hidden",
          question:
            "A teammate made this for the admin page. She says it's safe, because only admins see the Delete button. What's wrong, and what has to change?",
          code: {
            lang: "jsx",
            src: '"use server"\n\nexport async function deleteUser(id) {\n  await db.users.delete(id)\n}\n\n// In the page\n{user.isAdmin && <DeleteButton action={deleteUser} />}',
          },
          points: [
            "A server function has an address that anybody can send a request to, also without the button, so hiding the button protects nothing",
            "The function itself has to check who's calling and whether that person may do this, and not trust the id it gets",
          ],
          sample:
            "\"use server\" turns this function into an address on our server. Anybody can send a request to it with any id, whether they see the button or not. So the check has to be inside deleteUser: find out from the session who's calling, stop if that's not an admin, and also check the id. Hiding the button is only nice for people who can't use it anyway.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "The slow dashboard",
      summary: "Three complaints and three different causes",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "It's slow",
          body: "A shop has a dashboard with a chart, a list of orders and a notes field. The people who use it all day send you three complaints: the notes field stutters, liking something freezes the page, and searching the orders is like typing through mud. You have the code and a clock. Find what each one costs, and pick the fix that changes the least.",
        },
        {
          kind: "sort",
          title: "What the clock says",
          question:
            "This is what the profiler shows for each complaint. What's the fix that changes the least?",
          code: {
            lang: "text",
            src: "A letter in the notes: 151 ms\n  Dashboard   0 ms   (new state: the notes)\n  Chart     150 ms   (drawn, nothing changed)\n\nA like: 201 ms\n  Dashboard   0 ms   (new state: the likes)\n  Orders    200 ms   (in memo, two props are new)\n\nA letter in the search: 201 ms\n  Orders      0 ms   (new state: the search)\n  100 x Row 200 ms   (every row shows another text)",
          },
          groups: ["Move state", "Same props", "Let it wait"],
          items: [
            {
              text: "The notes. Only one small field uses that text",
              group: 0,
              why: "Nothing else has to hear about it, so it doesn't have to live that high",
            },
            {
              text: "The likes. The slow part has a doorman already",
              group: 1,
              why: "He's there, but he sees two strangers each time. Give him the ones he knows",
            },
            {
              text: "The search. Every letter really gives another list",
              group: 2,
              why: "There's nothing old to use again. But the letter doesn't have to stand in line behind it",
            },
            {
              text: "A menu that opens and draws a slow map next to it. Only the menu knows it's open",
              group: 0,
              why: "One component cares, and the map isn't under it anymore after this",
            },
            {
              text: 'A big table in `memo` that gets `columns={["name", "price"]}`',
              group: 1,
              why: "That list is made again in every draw, though it says the same",
            },
          ],
          hint: "Is the work for nothing, or new? And if it's for nothing, is there a doorman already?",
        },
        {
          kind: "write",
          title: "The notes field stutters",
          prompt:
            "Every letter in the notes draws the chart too, 150 milliseconds each. Fix it with what's missing here, and leave `Chart` and `Dashboard` as they are",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { useState } from "react"\nimport { slow } from "./slow.js"\n\nfunction Chart() {\n  slow(150)\n  return <p>Sales: 412</p>\n}',
          after:
            "\nfunction Dashboard() {\n  return (\n    <>\n      <Chart />\n      <Notes />\n    </>\n  )\n}",
          solution:
            'function Notes() {\n  const [text, setText] = useState("")\n  return (\n    <label>\n      Notes\n      <input value={text} onChange={(e) => setText(e.target.value)} />\n    </label>\n  )\n}',
          expected:
            "Sales: 412 · Notes [_]\nType ok: Sales: 412 · Notes [ok]\nEvery letter takes 0 ms",
          app: "<Dashboard />",
          sim: `${TIMED}\nconsole.log(app.line())\nconst from = performance.now()\nawait app.type("Notes", "ok")\nconst took = ms(from) / 2\nconsole.log("Type ok: " + app.line())\nconsole.log("Every letter takes " + took + " ms")`,
          hints: [
            "Who has to know the text of the notes?",
            "State only draws the component it's in, and what's below",
            "function Notes with its own state, and a label called Notes with an input that's held by that state",
          ],
        },
        {
          kind: "write",
          title: "Liking freezes the page",
          prompt:
            "`Orders` is wrapped in `memo`, and every like still draws it, 200 milliseconds. Write the two consts, `paid` and `open`, so `Orders` only draws when the orders do. `paid` are the orders with `paid` true, and `open` prints `open` and the id with `console.log`",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { memo, useCallback, useMemo, useState } from "react"\nimport { slow } from "./slow.js"\n\nconst Orders = memo(function Orders({ orders, onOpen }) {\n  slow(200)\n  return orders.map((o) => (\n    <button key={o.id} onClick={() => onOpen(o.id)}>\n      Order {o.id}\n    </button>\n  ))\n})\n\nfunction Dashboard() {\n  const [likes, setLikes] = useState(0)\n  const [orders, setOrders] = useState([\n    { id: 1, paid: true },\n    { id: 2, paid: false },\n  ])',
          after:
            "  const pay = () => setOrders(orders.map((o) => ({ ...o, paid: true })))\n  return (\n    <>\n      <button onClick={() => setLikes(likes + 1)}>Like ({likes})</button>\n      <button onClick={pay}>Everybody paid</button>\n      <Orders orders={paid} onOpen={open} />\n    </>\n  )\n}",
          solution:
            '  const paid = useMemo(() => orders.filter((o) => o.paid), [orders])\n  const open = useCallback((id) => console.log("open " + id), [])',
          expected:
            "[Like (0)] [Everybody paid] [Order 1]\nPress Like, 0 ms\nopen 1\nPress Everybody paid, 200 ms\n[Like (1)] [Everybody paid] [Order 1] [Order 2]",
          app: "<Dashboard />",
          sim: `${TIMED}\nconsole.log(app.line())\nlet from = performance.now()\nawait app.press("Like (0)")\nconsole.log("Press Like, " + ms(from) + " ms")\nawait app.press("Order 1")\nfrom = performance.now()\nawait app.press("Everybody paid")\nconsole.log("Press Everybody paid, " + ms(from) + " ms")\nconsole.log(app.line())`,
          hints: [
            "The doorman compares two props. Which of them are the same thing as in the last draw?",
            "filter makes a new list, and an arrow is a new function. One hook keeps an answer, another keeps a function",
            "paid is useMemo with the filter, and orders in its list. open is useCallback with the arrow, and an empty list",
          ],
        },
        {
          kind: "write",
          title: "Typing through mud",
          prompt:
            "`Rows` takes 200 milliseconds and is wrapped in `memo`. Write the rest: a `const` for the text that may be late, and what `Orders` gives back. That's a field called Search, and the `Rows`. The letters come first",
          lang: "jsx",
          loose: true,
          files: [SLOW],
          before:
            'import { memo, useDeferredValue, useState } from "react"\nimport { slow } from "./slow.js"\n\nconst Row = ({ text, n }) => {\n  slow(2)\n  return <li>{text} {n}</li>\n}\nconst numbers = Array.from({ length: 100 }, (_, i) => i + 1)\nconst Rows = memo(function Rows({ text }) {\n  return (\n    <ul>\n      {numbers.map((n) => (\n        <Row key={n} text={text} n={n} />\n      ))}\n    </ul>\n  )\n})\n\nfunction Orders() {\n  const [text, setText] = useState("ord")',
          after: "}",
          solution:
            "  const late = useDeferredValue(text)\n  return (\n    <>\n      <label>\n        Search\n        <input value={text} onChange={(e) => setText(e.target.value)} />\n      </label>\n      <Rows text={late} />\n    </>\n  )",
          expected:
            "Type e\nThe field says orde after 0 ms, the list says ord 1\nThe field says orde after 200 ms, the list says orde 1",
          app: "<Orders />",
          tall: true,
          sim: `${TIMED}\nif (!app.all(["textbox", "searchbox"], "Search").length) __fail("noField", "Search")\nconsole.log("Type e")\nconst from = performance.now()\napp.watch(() => console.log("The field says " + app.value("Search") + " after " + ms(from) + " ms, the list says " + app.text(app.query("li")[0])))\napp.letter("Search", "e")\nawait app.settle()`,
          hints: [
            "There are two versions of the text. Which one is for whom?",
            "The field may never wait. The list may",
            "const late with useDeferredValue(text). Then a label called Search with an input that has value={text}, and Rows with text={late}",
          ],
        },
        {
          kind: "essay",
          title: "Memo on everything",
          question:
            "A colleague looks at your three fixes and says: why so complicated? Just wrap every component in memo and every value in useMemo. Use at least two of the three complaints to explain why that isn't the answer.",
          points: [
            "memo only helps when every prop is the same as last time, so with a new list or function in every draw it does nothing, like with the likes",
            "It can't help with work that's really new, like the list for every new letter in the search",
            "A memo around the chart would work for the notes, but moving the state fixes it without anything to keep right later",
          ],
          sample:
            "Orders already had memo, and it did nothing, because it got a new list and a new function every time. So wrapping everything isn't enough, you have to know why the props change. In the search every letter gives another list, and memo can't keep something that's new. There only the order helps: letters first, list later. For the notes a memo around the chart would do. But the state was just in the wrong place, and moving it fixes every slow thing next to it, also the next one somebody adds. Every memo is a list to compare in every draw, and one new prop is enough to break it.",
        },
      ],
    },
  ],
})
