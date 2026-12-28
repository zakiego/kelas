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
  goal: "find out why a screen is slow, and choose the fix that changes the least",
  needs: "React Intermediate",
  lessons: [
    {
      slug: "what-a-draw-is",
      title: "What happens in a render",
      summary: "See which components run, and what changes on the page",
      blocks: [
        {
          kind: "read",
          title: "React only changes what's different",
          body: "When state changes, React works in two steps. First it renders: it calls your components, and compares what they return with what they returned last time. Then it changes only the differences on the real page. That second step is called the commit.\n\nSo when a component renders again, the page doesn't have to change. If 100 components run and only one text is different, React only replaces that text.\n\nIn the drawing, the sketch is what the components return now, and the painting is the page. Both apples are in the sketch, but only the second one is new.\n\nThe times in this level only count your components. The work of the browser itself comes on top of that.",
          figure: "compare",
        },
        {
          kind: "quiz",
          title: "Tick one row in a list of 500",
          question:
            "A list has 500 rows, and which rows are ticked is state in the parent of the list. Someone ticks one row. What happens?",
          options: [
            "One row renders, and it changes on the page",
            "All 500 rows render, and all 500 are replaced on the page",
            "All 500 rows render, and one changes on the page",
          ],
          answer: 2,
          why: "When state changes, React renders that component and everything below it, so all 500 rows. Then it compares the result with the last one, and finds one tick that's different. Calling 500 small functions takes about a millisecond, so often this isn't a problem",
        },
        {
          kind: "write",
          title: "Stop a list from being rebuilt",
          prompt:
            "After every press on Like, React builds the whole list again, and anything people typed or selected in it is gone. That's because the rows had `key={Math.random()}`. Write the `li` for one `song`, with the title in it, so that only the number of likes changes on the page",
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
            "React compares the new list with the old one. How does it know that a row is still the same row?",
            "With a new random key, React thinks it's another row, so it throws the old one away. Which value stays the same for each song?",
            "Write an li with key={song.id} and the title in it",
          ],
        },
        {
          kind: "quiz",
          title: "A field that loses the cursor",
          question:
            "You type one letter in this field, and the cursor is gone from it. Why?",
          code: {
            lang: "jsx",
            src: 'function Form() {\n  const [name, setName] = useState("")\n\n  function Field() {\n    return (\n      <input\n        value={name}\n        onChange={(e) => setName(e.target.value)}\n      />\n    )\n  }\n\n  return <Field />\n}',
          },
          options: [
            "Every render makes a new Field, so React throws the old input away",
            "The input has no key",
            "setName takes the focus away",
          ],
          answer: 0,
          why: "`Field` is made inside `Form`, so each render of `Form` makes a new `Field` function. React compares which component it is, and thinks this is a different one. It removes the old input, with the cursor in it, and puts a new one on the page. So never define a component inside another one",
        },
        {
          kind: "sort",
          title: "What makes a component render again",
          question:
            "`Card` is on the page. After which of these does React render `Card` again?",
          groups: ["Renders again", "Doesn't render"],
          items: [
            {
              text: 'The parent, which has `<Card size="s" />` in it, gets new state',
              group: 0,
              why: "New state in a parent also reaches everything below it, even when the props are the same as before",
            },
            {
              text: "A press puts another number in a ref that `Card` uses",
              group: 1,
              why: "React doesn't notice when a ref changes, so nothing happens on the page",
            },
            {
              text: "A context that `Card` reads gets another value",
              group: 0,
              why: "React updates every component that reads the context, wherever it is on the page",
            },
            {
              text: "`Card` sets its state to the number it already has",
              group: 1,
              why: "React compares the new state with the old one, and sees that nothing changed",
            },
            {
              text: "The parent gets new state, and writes `<Card />` without any props",
              group: 0,
              why: "It doesn't matter that there are no props. The parent runs, so its children run too",
            },
            {
              text: "A press pushes an item into the array that `Card` got as a prop",
              group: 1,
              why: "The array itself changed, but no set function was called, so React doesn't know about it",
            },
          ],
          hint: "Did state or a context change, in Card itself or in a component above it?",
        },
      ],
    },
    {
      slug: "move-it-down",
      title: "Move state to where it's used",
      summary: "Make typing quick by keeping state in a smaller component",
      blocks: [
        {
          kind: "read",
          title: "State renders its component and everything below",
          body: "When state changes, React renders the component that has the state, and every component below it. Components above it or next to it don't render.\n\nSo when typing in a field is slow, first look where its text is kept. Say it's in `Page`, and `Page` also has a chart that takes 200 milliseconds. Then every letter renders the chart too, and people wait 200 milliseconds for each letter.\n\nMove the state into a small component that has only the field. Now a letter renders just that component, and the chart next to it stays as it is. This is often called moving state down. You don't need a special hook for it, and there's nothing extra to keep up to date.",
        },
        {
          kind: "write",
          title: "Type a note without rendering the chart",
          prompt:
            "The text of the note used to be state in `Page`, so every letter also rendered `Chart`. Here `slow(200)` keeps the browser busy for 200 milliseconds, like a real chart would. Write `Note`: a field with the label Note that keeps its own text, so typing in it doesn't render the chart",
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
            "Which component needs to know what's typed? Only the one with the field",
            "It's a controlled field like in React Basic, with its state in a component of its own",
            "Write a function Note with useState for the text. It returns a label with an input in it, and the input has value and onChange",
          ],
        },
        {
          kind: "write",
          title: "A frame around a slow chart",
          prompt:
            "The frame around a chart can be dark or light. The frame goes around the chart, so its state can't move to a component next to it. But the chart can come in through `children`. Write `Frame`: a `section` with the `className` `light` or `dark`, starting with light. In it is a button that says Dark, or Light when it's dark already, and under that whatever is between its tags. A press switches the two",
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
            "Page writes the chart and passes it to Frame. Frame only decides where it goes",
            "What's between the tags comes in as children. So don't write Chart inside Frame",
            "Write a function Frame({ children }) with a state for dark. It returns a section with the class, the button, and {children}",
          ],
        },
        {
          kind: "quiz",
          title: "Why the chart doesn't render",
          question:
            "A press on Dark renders `Frame` again, and the chart is inside it. Why doesn't `Chart` render?",
          options: [
            "React sees that Chart has no props, so nothing can have changed",
            "Chart is only shown inside Frame, and React never renders children again",
            "Page wrote <Chart />, and Page didn't render, so Frame gets the same element",
          ],
          answer: 2,
          why: "`<Chart />` makes an element, a small object that says what to render. `Page` made it and passed it on as `children`. `Page` didn't render again, so `Frame` still has the very same element, and then React skips it. If `Frame` wrote `<Chart />` itself, each render would make a new element, and the chart would render every time",
        },
        {
          kind: "quiz",
          title: "Choose what to fix first",
          question:
            "The React Profiler measures how long each component takes to render. This is what it shows after typing one letter. What do you look at first?",
          table: {
            caption: "Time to render after typing one letter, 211 ms in total",
            head: ["Component", "Time", "What's new in it"],
            rows: [
              ["Page", "0.2 ms", "The typed letter"],
              ["Menu", "0.4 ms", "Nothing"],
              ["40 icons together", "0.8 ms", "Nothing"],
              ["Report", "210.0 ms", "Nothing"],
            ],
          },
          options: [
            "The 40 icons, because 40 renders for nothing add up",
            "Report, because it takes nearly all of the time",
            "Menu, because it renders and nothing in it changed",
          ],
          answer: 1,
          why: "Without `Report`, 210 of the 211 milliseconds are gone. Rendering for nothing is only a problem when it's slow, and all 40 icons together take less than a millisecond, so leave them alone. Measure it the way people use it: with a production build, on a slow phone or with the CPU slowed down in the browser. While you're developing, React is slower than on the live site",
        },
      ],
    },
    {
      slug: "memo",
      title: "When memo helps",
      summary: "Skip a slow component when its props didn't change",
      blocks: [
        {
          kind: "read",
          title: "memo skips a component when its props are the same",
          body: "Sometimes a slow component has to stay below state that changes often. Then wrap it in `memo`. When its parent renders, React compares each prop with the one from last time. If all of them are the same, React skips the component.\n\nA text or a number is compared by its value. An object, array, function or element has to be the very same one. If you make it while rendering, it's new each time, so `memo` has no effect. In the code, that happens with the first `onPick`.\n\n`useCallback` keeps a function between renders, until something in its array changes. So `pick` stays the same, and `List` is skipped. The set function from `useState` is always the same too.",
          code: {
            lang: "jsx",
            src: "const List = memo(function List({ items, onPick }) {\n  …\n})\n\n// A new function in every render, so memo has no effect\n<List items={items} onPick={(id) => setPicked(id)} />\n\n// useCallback keeps the function. The array works like in an effect\nconst pick = useCallback((id) => setPicked(id), [])\n<List items={items} onPick={pick} />",
          },
        },
        {
          kind: "write",
          title: "Make memo work for a table",
          prompt:
            "`Table` is slow, so someone wrapped it in `memo`. But every press on Like still renders it. The old code is in the comments. Write a better version of `Page`: a button that says Like with the number of likes, and under it the `Table`, sorted by `price`. A press on Like may not render the table",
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
            "In the old version, the prop options was a new object in every render, even though its content was the same",
            "Nothing in that object depends on state or props. So where can you make it, so that it's made only once?",
            'Above Page, make a const options with { sort: "price" }. Write Page like before, with options={options} on the Table',
          ],
        },
        {
          kind: "write",
          title: "Keep the result of a slow calculation",
          prompt:
            "`countWords` takes 100 milliseconds, and now it also runs when someone only presses Like. `useMemo` keeps the result of a calculation, until something in its array changes. You write it like this: `useMemo(() => work(a), [a])`. Make `words` with it: the number of words in `text`",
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
            "Which value decides how many words there are? The result only has to be calculated again when that value changes",
            "useMemo looks like an effect: a function, and an array with what it reads. But it returns the result of the function",
            "Make a const words with useMemo. Its function calls countWords(text), and the array has text in it",
          ],
        },
        {
          kind: "quiz",
          title: "useMemo around two short texts",
          question:
            "A colleague puts `useMemo` around everything, to be safe. What does it do for speed here?",
          code: {
            lang: "jsx",
            src: 'const full = useMemo(\n  () => first + " " + last,\n  [first, last]\n)',
          },
          options: [
            "The two texts aren't joined again, so every render is a bit faster",
            "Nothing, because comparing the array takes about as much work as joining two texts",
            "Components that get full as a prop never render for nothing anymore",
          ],
          answer: 1,
          why: "In every render, `useMemo` makes a function and compares the values in its array, and it keeps the old result in memory. For joining two short texts, that's no gain. It's worth it for slow work, or to keep an object the same for `memo`. A text is compared by its value, so `memo` already works with a normal `const full`",
        },
        {
          kind: "sort",
          title: "Which props make memo skip a chart",
          question:
            "`Chart` is slow and wrapped in `memo`. Its parent renders often. With which of these does React skip the chart?",
          groups: ["Chart is skipped", "Chart renders"],
          items: [
            {
              text: '`<Chart title="Sales" year={2026} />`',
              group: 0,
              why: "React compares a text and a number by their value, and both stay the same",
            },
            {
              text: "`<Chart data={rows.filter((r) => r.paid)} />`",
              group: 1,
              why: "filter makes a new array in every render, even when the same rows are in it",
            },
            {
              text: "`<Chart data={rows} />`, where `rows` is state that didn't change",
              group: 0,
              why: "State is the same array in every render, until someone sets a new one",
            },
            {
              text: "`<Chart><Legend /></Chart>`",
              group: 1,
              why: "What's between the tags is a prop too, called children. The parent makes a new Legend element each time",
            },
            {
              text: "`<Chart onZoom={setZoom} />`, where `setZoom` comes from `useState`",
              group: 0,
              why: "React gives you the same set function in every render",
            },
            {
              text: "`<Chart onZoom={() => setZoom(2)} />`",
              group: 1,
              why: "Writing an arrow function here makes a new function in every render",
            },
          ],
          hint: "Go through the props. Is each one the same value, or the very same object or function, as in the last render?",
        },
      ],
    },
    {
      slug: "compiler",
      title: "What the React Compiler does",
      summary: "Know which slow screens it fixes, and which it can't",
      blocks: [
        {
          kind: "read",
          title: "The compiler writes the memo code for you",
          body: "The React Compiler is a tool that you switch on in your build. It reads your components and adds code that keeps values, functions and elements between renders. So you get the effect of `memo`, `useMemo` and `useCallback` without writing them.\n\nThe code shows roughly what it makes. `_c(2)` gives an array with two places, `$`, that React keeps between renders. The `if` checks if `items` is another array than last time. Only then the sum is calculated again. The new `p` is kept in `$[1]`, and the `items` it was made from in `$[0]`. Otherwise the function returns the old `p`, and React skips it.\n\nThis only works when your components follow the rules of React, for example that rendering doesn't change props.",
          code: {
            lang: "jsx",
            src: "// You write\nfunction Cart({ items }) {\n  const total = sum(items)\n  return <p>{total}</p>\n}\n\n// The compiler makes something like\nfunction Cart({ items }) {\n  const $ = _c(2)\n  if ($[0] !== items) {\n    $[1] = <p>{sum(items)}</p>\n    $[0] = items\n  }\n  return $[1]\n}",
          },
        },
        {
          kind: "sort",
          title: "Which problems the compiler solves",
          question:
            "You switch on the React Compiler. Which of these problems are gone, and which do you still have?",
          groups: ["Gone", "Still there"],
          items: [
            {
              text: "A slow `Table` renders because its parent makes a new arrow function for it each time",
              group: 0,
              why: "The compiler keeps the function and the element, until something they use changes",
            },
            {
              text: "The page opens with 5,000 rows, and that takes a second",
              group: 1,
              why: "In the first render nothing is kept yet, so all 5,000 rows have to be made",
            },
            {
              text: "Opening a menu runs a filter over 3,000 rows again, because nobody wrote `useMemo`",
              group: 0,
              why: "The compiler sees what the filter depends on, and keeps the result while that stays the same",
            },
            {
              text: "An effect loads the same data twice",
              group: 1,
              why: "The compiler only keeps the results of rendering. When an effect runs depends on your code",
            },
            {
              text: "A slow list is filtered by a text, and that text changes at every letter",
              group: 1,
              why: "Each letter gives a different list, so there's no old result to use again",
            },
            {
              text: "A slow calculation runs again when someone only adds a like",
              group: 0,
              why: "The likes aren't part of the calculation, so its old result can be used again",
            },
          ],
          hint: "Was this work done before with the same input, or is it new?",
        },
        {
          kind: "write",
          title: "Sort songs without changing the prop",
          prompt:
            "The old version of `ByTitle` sorted the array it got as a prop, so it changed the array of its parent. That breaks a rule of React: rendering may not change anything outside the component. The compiler relies on that rule, and it may not warn you. Here you can see the damage, because `Newest` showed the wrong song.\n\nMake `sorted`: the `songs` in the order of their `title`, while `songs` itself stays as it was. `a.title.localeCompare(b.title)` tells `sort` which of two titles comes first",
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
            "sort changes the array you call it on, and this one belongs to the parent",
            "In React Basic you saw two ways to sort that leave the old array alone",
            "Make a const sorted. Copy songs into a new array with three dots, and sort that one with a function that gets a and b. You can also use toSorted",
          ],
        },
        {
          kind: "quiz",
          title: "Old memo code and the new compiler",
          question:
            "Your app works, and it has 60 `useMemo` and `memo` in it. Today you switch on the React Compiler. What do you do with those 60?",
          options: [
            "Delete them all at once, because the compiler does the same work now",
            "Leave them for now, and write new code without them",
            "Add them everywhere else too, so both keep the same things",
          ],
          answer: 1,
          why: "The compiler works together with the old code, so nothing breaks if you leave it. Removing one can change what the compiler makes, for example when an effect depends on that value. So take them out one by one, and test. When a `useMemo` has a wrong array, the compiler skips that whole component. That's why you start with the warnings of the linter",
        },
        {
          kind: "essay",
          title: "Explain why a page is still slow",
          question:
            "Your team switched on the React Compiler. A colleague says that you never have to think about slow screens again. But typing in the search field of the order page still lags. Explain what the compiler does, and why this page can still be slow.",
          points: [
            "The compiler keeps values and elements while their inputs stay the same, so components don't render again for nothing",
            "It can't take away work that's really new, like filtering and rendering a big list for every letter, or a first render with a lot in it",
          ],
          sample:
            "The compiler saves work that would be repeated. If nothing that a component uses has changed, it isn't rendered again. But in this search, every letter gives the list another text to filter by. So the result is different each time, and there's nothing to use again. All those rows really have to be rendered. To make it faster, we can render fewer rows, or show the letters first and let the list follow a bit later.",
        },
      ],
    },
    {
      slug: "draw-less",
      title: "Render fewer rows",
      summary: "Make a long list quick by showing only a part of it",
      blocks: [
        {
          kind: "read",
          title: "Render only the rows people can see",
          body: "A phone shows about 15 rows at a time. If your list has 5,000 rows, React still renders all of them, and the browser has to put them all on the page. `memo` doesn't help when the list opens, because in the first render every row is new.\n\nThere are two ways to render fewer. With pagination, you show for example 50 rows, and a button for the next 50. With virtualization, you render only the rows in view, and replace them while people scroll. Usually a library does that for you.\n\nIt's like looking out of a train window. You only see the part of the country that's in the window, and that part changes while the train moves.",
        },
        {
          kind: "write",
          title: "Show 20 orders at a time",
          prompt:
            "`orders` has the numbers 1 to 1,000, and rendering one `Row` takes a millisecond. Make `shown`: the 20 items of `orders` that start at index `from`. `slice(start, end)` returns a part of an array, from index `start` up to `end`, but without the item at `end` itself",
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
            "You need a part of the array, and from is the index where it starts",
            "At which index does the part end, when it starts at from and has 20 items?",
            "Make a const shown with orders.slice(from, from + 20)",
          ],
        },
        {
          kind: "quiz",
          title: "Who has trouble with a virtualized list",
          question:
            "You virtualized a long list, so only the rows in view are on the page. It's quick now, but someone complains. Who?",
          options: [
            "Someone who presses Ctrl F to find a name on the page",
            "Someone who scrolls with a mouse wheel",
            "Someone who opens the page for the first time",
          ],
          answer: 0,
          why: "Ctrl F only searches what's on the page, and most of the rows aren't there. So add a search field of your own. A screen reader also counts only the rows on the page, so tell it the total with `aria-setsize`. With pages of 50 you need a search field too, but scrolling and focus work as usual",
        },
        {
          kind: "sort",
          title: "Choose the right fix for a slow screen",
          question: "Which fix fits each of these slow screens?",
          groups: ["Move state", "Render less", "useMemo"],
          items: [
            {
              text: "Typing in a comment box also renders the long article above it",
              group: 0,
              why: "Only the comment box uses the text, so the article doesn't have to be below it",
            },
            {
              text: "Opening the list of 8,000 customers takes two seconds",
              group: 1,
              why: "The list opens for the first time, so there's no old result to use again. There are just too many rows",
            },
            {
              text: "A report calculates for 300 ms, even when only the title above the numbers changes",
              group: 2,
              why: "The numbers are the same as before, so the old result of the calculation can be kept",
            },
            {
              text: "Opening a small menu in the corner renders the whole page",
              group: 0,
              why: "Only the menu has to know that it's open, but now that's kept at the top of the page",
            },
            {
              text: "A photo page makes 2,000 pictures, and people look at ten",
              group: 1,
              why: "Nearly all of the work is for pictures that nobody sees",
            },
          ],
          hint: "Is the work in the wrong place, is there too much of it, or is the same work done twice?",
        },
      ],
    },
    {
      slug: "typing-first",
      title: "Let slow updates wait",
      summary: "Keep a field quick when the list next to it is slow",
      blocks: [
        {
          kind: "read",
          title: "useDeferredValue lets a slow part follow later",
          body: "Sometimes a slow list really has to render again for every letter. Then the letters shouldn't have to wait for it.\n\n`useDeferredValue(text)` returns the same text, but a bit later. When someone types, React first renders with the old value in `late`. So the field shows the letter right away, and `Results` still gets the old text. Because `Results` is in `memo` and its prop didn't change, React skips it. Without `memo`, that first render would be slow too.\n\nAfter that, React renders in the background with the new text. If another letter comes in the meantime, it drops that work and starts again. In the drawing, the small sign is the field, and the big wall is the list.",
          figure: "first",
          code: {
            lang: "jsx",
            src: "const late = useDeferredValue(text)\n\n<input value={text} … />\n<Results text={late} /> // wrapped in memo",
          },
        },
        {
          kind: "write",
          title: "Show letters before the results",
          prompt:
            "`Results` shows 100 lines for the text, takes 200 milliseconds to render and is wrapped in `memo`. Make `late`, the value that `Results` gets. A typed letter has to show in the field right away, and the results may follow later",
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
            "The field needs the newest text at once. Which hook gives you a value that may be a bit behind?",
            "The hook gets the text, and returns the same text a little later",
            "Make a const late with useDeferredValue(text)",
          ],
        },
        {
          kind: "quiz",
          title: "How long the new list takes",
          question:
            "With `useDeferredValue`, the field reacts right away. How long does it take now until the new list is on the screen?",
          options: [
            "Shorter, because React works on it in the background",
            "Half as long, because two things happen at the same time",
            "Just as long as before, or a little longer",
          ],
          answer: 2,
          why: "It's the same amount of work, and the browser still does one thing at a time. React only does it in small parts, and lets typing go first in between. If the list itself takes too long, render fewer rows. React can only pause between two components, so a single component that takes 200 milliseconds still blocks the field",
        },
        {
          kind: "write",
          title: "Switch tabs while a slow tab opens",
          prompt:
            "Opening the Photos tab takes 300 milliseconds, and until it's there, a press on Contact doesn't react. `useTransition` returns an array with two things: whether a transition is still going on, here `busy`, and a function, here `startTransition`. You use it like this: `startTransition(() => { … })`. State that you set in that function isn't urgent, so React can interrupt the rendering for something else.\n\nWrite the inside of `open`, which opens the tab `next`, so another press always works right away",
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
            "Setting the tab starts the slow rendering. So that's what React has to be able to interrupt",
            "You give startTransition a function. Everything you set in that function may wait",
            "Call startTransition with a function that calls setTab(next)",
          ],
        },
        {
          kind: "quiz",
          title: "A transition around the field's own text",
          question:
            "Someone sets the text of the field itself in a transition. What do people notice when they type quickly?",
          code: {
            lang: "jsx",
            src: "onChange={(e) => {\n  const next = e.target.value\n  startTransition(() => setText(next))\n}}",
          },
          options: [
            "Letters show up late or go missing",
            "Nothing, because it's only one letter",
            "The list renders faster",
          ],
          answer: 0,
          why: "A controlled field shows what's in state. Now setting that state may wait, so the field can't show the letter right away. Set the text of a field with a normal `setText`. Use `useDeferredValue` or a transition only for the slow part that depends on it",
        },
      ],
    },
    {
      slug: "suspense",
      title: "Show a fallback while a part loads",
      summary: "Use Suspense so one slow part doesn't hold up the page",
      blocks: [
        {
          kind: "read",
          title: "Suspense waits for one part of the page",
          body: "Often one part of a page loads slowly, like the reviews of a product. With `Suspense`, only that part waits, and people can already use the rest.\n\nIn the code, `Reviews` gets a promise and reads it with `use(promise)`. As long as the promise isn't done, React shows the `fallback` of the nearest `Suspense` around it, here Loading. When the promise is done, React renders `Reviews` again, and `use` returns the list. When the promise fails, `use` throws an error.\n\nDon't make the promise in the component that waits for it. React calls that component again when the promise is done, so it would make a new promise and wait again, without end. Make it in an event handler, or outside the component.",
          code: {
            lang: "jsx",
            src: "<Suspense fallback={<p>Loading</p>}>\n  <Reviews promise={reviews} />\n</Suspense>\n\nfunction Reviews({ promise }) {\n  const list = use(promise) // waits here\n  return <p>{list.length} reviews</p>\n}",
          },
        },
        {
          kind: "write",
          title: "Show the price before the reviews",
          prompt:
            "The price is there right away, but the promise `reviews` takes a second. Write the part of the page with the reviews: the `Reviews` component gets the promise, and while it's loading there's a `p` that says Loading reviews. The rest of the page has to show right away",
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
            "Without a Suspense, the whole page waits for the slowest part",
            "Put Suspense only around the part that waits. It needs a prop with what to show in the meantime",
            "Write a Suspense with fallback={<p>Loading reviews</p>}, and inside it Reviews with promise={reviews}",
          ],
        },
        {
          kind: "write",
          title: "Load a name and photos at the same time",
          prompt:
            "Opening a person used to take two seconds, because the photos only started loading when the name was there. Each of them takes one second. Write the inside of `open`, so both load at the same time. `loadName(id)` and `loadPhotos(id)` return a promise. Put both promises in `person`: an object with the fields `name` and `photos`",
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
            "Both can load at the same time, as long as your code doesn't wait for the first before it starts the second",
            "Calling the function starts loading and gives you the promise. The component Show waits for it, so you don't need await",
            "Call setPerson with an object, where name is loadName(id) and photos is loadPhotos(id)",
          ],
        },
        {
          kind: "quiz",
          title: "Load the next person in a transition",
          question:
            "A page shows person 3. A press on Next loads person 4 inside the same `Suspense`. What do people see while person 4 is loading, with a normal `setPerson`? And what when `setPerson` is inside `startTransition`?",
          options: [
            "Loading in both cases, because Suspense always shows its fallback",
            "Person 3 in both cases",
            "Loading with the normal one. With the transition, person 3 until 4 is ready",
          ],
          answer: 2,
          why: "In a transition, React keeps what's already on the page until the new part is ready. (A `Suspense` that wasn't on the page before still shows its fallback.) So people don't see the page disappear for a moment. The first value from `useTransition` tells you that it's still loading, and you can use it to make the old page a bit lighter",
        },
        {
          kind: "quiz",
          title: "Catch an error while rendering",
          question:
            "React has no hook that catches an error during rendering. For that you still need a class component like `Catch`, called an error boundary. Here the promise `reviews` fails. What do people see?",
          code: {
            lang: "jsx",
            src: "class Catch extends Component {\n  state = { failed: false }\n  static getDerivedStateFromError() {\n    return { failed: true }\n  }\n  render() {\n    return this.state.failed\n      ? this.props.instead\n      : this.props.children\n  }\n}\n\n<h2>Tea</h2>\n<Catch instead={<p>No reviews right now</p>}>\n  <Suspense fallback={<p>Loading</p>}>\n    <Reviews promise={reviews} />\n  </Suspense>\n</Catch>",
          },
          options: [
            "An empty page, because one error stops everything",
            "Tea, and below it No reviews right now",
            "Tea, and below it Loading, which never goes away",
          ],
          answer: 1,
          why: "When the promise fails, `use` throws an error in `Reviews`. The error goes up until it reaches an error boundary. There `getDerivedStateFromError` sets `failed` to `true`, so `Catch` shows `instead`, and the rest of the page stays. Without an error boundary, React removes the whole page. Most apps use a ready-made one, like react-error-boundary",
        },
      ],
    },
    {
      slug: "hydration",
      title: "Hydrate a page from the server",
      summary: "Make the server and the browser render the same thing",
      blocks: [
        {
          kind: "read",
          title: "Hydration connects React to HTML from the server",
          body: "Many apps render a page twice. First the server renders it to HTML and sends that, so people can start reading before the JavaScript is there. Then React starts in the browser, renders the same page, and connects your event handlers to the HTML that's already on the screen. This is called hydration.\n\nIt only works when the first render in the browser gives exactly the same result as the server. If it doesn't, you have a hydration mismatch. That happens easily, because the server doesn't know the time where the visitor is, the size of their screen, or what's saved in their browser.\n\nIn the drawing, the framed painting is the HTML from the server, and the duck's sheet is the first render in the browser.",
          figure: "drawn-twice",
        },
        {
          kind: "sort",
          title: "What can differ between server and browser",
          question:
            "The server renders each of these, and then the browser does. Which ones always give the same result in the first render?",
          groups: ["Always the same", "Can be different"],
          items: [
            {
              text: "The price that the page gets as a prop from the server",
              group: 0,
              why: "The server sends this number along with the page, so the browser uses the same one",
            },
            {
              text: "`new Date().toLocaleTimeString()`",
              group: 1,
              why: "The browser renders at a later moment, and often in another time zone and language",
            },
            {
              text: '`localStorage.getItem("theme")`',
              group: 1,
              why: "This is saved in the browser of one visitor, and the server can't read it",
            },
            {
              text: "The number of items in an array from the props",
              group: 0,
              why: "Both have the same array, so they count the same number of items",
            },
            {
              text: "`Math.random()`, for the id of a field",
              group: 1,
              why: "The server and the browser each make their own random number",
            },
            {
              text: "`window.innerWidth > 800 ? <Table /> : <Cards />`",
              group: 1,
              why: "The server has no window, so it can't know the width. You can use CSS for this instead",
            },
          ],
          hint: "Does the server have everything it needs to work this out exactly?",
        },
        {
          kind: "write",
          title: "Show a theme that's saved in the browser",
          prompt:
            "The theme is saved in `localStorage`, which the server can't read. So the server renders light. If you read `localStorage` in `useState`, the first render in the browser already says dark, and that's a mismatch. `useSyncExternalStore` solves this. It gets three functions. The first tells React about changes. Nothing does that here, so use `() => () => {}`, a function that returns an empty function. The second returns the value in the browser, and the third returns the value for the server.\n\nMake `theme` with it. When nothing is saved, the theme is light",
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
            "The server has no localStorage, so the third function has to return a value without reading it",
            "React uses the third function on the server and for the first render in the browser. Right after that it uses the second one. An effect that sets state works too, with one more render",
            'Call useSyncExternalStore with () => () => {}, then a function that returns localStorage.getItem("theme") ?? "light", and then one that returns "light"',
          ],
        },
        {
          kind: "write",
          title: "Give a label and its field the same id",
          prompt:
            "Here the `label` stands next to the `input`, so it needs the `id` of that field. `Math.random()` gives a different id on the server and in the browser. A fixed id is there twice when the page has two fields. `useId()` returns an id that's the same on the server and in the browser, and different for every component. Write `Field`: a `label` with the `text`, and next to it an `input` that belongs to it",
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
            "The label and the input need the same id, and every Field needs an id of its own",
            "Call useId at the top, like any hook. In JSX, the attribute for of a label is written as htmlFor",
            "Make a const id with useId(). Return a label with htmlFor={id} and the text in it, and an input with id={id}",
          ],
        },
        {
          kind: "quiz",
          title: "What React does with a mismatch",
          question:
            "The server sent Good morning, but the first render in the browser gives Good evening. What does React do on the live site?",
          options: [
            "It keeps Good morning until someone presses something",
            "The page stays empty and shows an error",
            "It throws that part of the server's HTML away and renders it again",
          ],
          answer: 2,
          why: "React renders everything again, up to the nearest `Suspense` around the difference. People see the page change, and the page is ready later than when both had matched. When only an attribute is different, like a class, React doesn't repair it at all. While you're developing, the console says what's different. On the live site you only find out when you log it yourself, with `onRecoverableError`",
        },
      ],
    },
    {
      slug: "server-components",
      title: "Server components and client components",
      summary:
        "Decide which code goes to the browser, and keep secrets on the server",
      blocks: [
        {
          kind: "read",
          title: "A server component only runs on the server",
          body: "In frameworks like Next.js, a component runs only on the server, unless you say otherwise. That's a server component. It can read the database directly, and its code never goes to the browser. People only get the result. In the code, `Page` waits for the orders and returns an `Order` for each of them.\n\nA server component can't use state, effects or event handlers, because those need the browser. For that you write a client component. Its file starts with `\"use client\"`, or is imported by a file that does. `LikeButton` has state, so it has to be one.\n\nYou can compare it with a restaurant. The cooking stays in the kitchen, and only the plate comes to your table.",
          code: {
            lang: "jsx",
            src: '// page.jsx: stays on the server\nexport default async function Page() {\n  const orders = await db.orders.all()\n  return orders.map((o) => <Order key={o.id} order={o} />)\n}\n\n// like-button.jsx: goes to the browser too\n"use client"\nexport function LikeButton() {\n  const [liked, setLiked] = useState(false)\n  …\n}',
          },
        },
        {
          kind: "sort",
          title: "Choose which code goes to the browser",
          question: "Where does the code for each of these belong?",
          groups: ["Stays on the server", "Goes to the browser"],
          items: [
            {
              text: "An article from the database that never changes on the page",
              group: 0,
              why: "People only need the finished text, and the database is right there",
            },
            {
              text: "A field that shows how many characters are left",
              group: 1,
              why: "The number changes at every letter, so this needs state and an event handler",
            },
            {
              text: "Turning Markdown into HTML with a library of 200 KB",
              group: 0,
              why: "People only need the finished HTML, so nobody has to download the 200 KB",
            },
            {
              text: "A menu that closes when someone presses Escape",
              group: 1,
              why: "It has to react to the keyboard of the visitor, and that takes an event handler",
            },
            {
              text: "Reading a price list with a secret key",
              group: 0,
              why: "Visitors can read all the code that's sent to them, so the key would no longer be secret",
            },
            {
              text: "A map that people can drag",
              group: 1,
              why: "The map moves along with a finger or a mouse, so it needs event handlers",
            },
          ],
          hint: "Does it have to react to what the visitor does, or is a finished result enough?",
        },
        {
          kind: "quiz",
          title: "Where a client component runs",
          question:
            'A file starts with `"use client"`. Where do the components in it run?',
          options: [
            "On the server for the first HTML, and in the browser",
            "Only in the browser, never on the server",
            "Only in the browser, after someone presses something",
          ],
          answer: 0,
          why: 'The name is confusing. `"use client"` means that this code also goes to the browser. The server still renders these components for the first HTML, and then the browser hydrates them. So a hydration mismatch can happen here too, for example with `localStorage`',
        },
        {
          kind: "quiz",
          title: "Pass props from the server to the browser",
          question:
            "`Page` is a server component, and `LikeButton` is a client component. What goes wrong with these props?",
          code: {
            lang: "jsx",
            src: '// page.jsx, on the server\n<LikeButton\n  song={song}\n  onLike={() => console.log("liked")}\n/>',
          },
          options: [
            "Nothing, because props work the same everywhere",
            "song can't be an object",
            "The function can't be sent to the browser",
          ],
          answer: 2,
          why: "These props are sent from the server to the browser, so they have to be data: text, numbers, dates, arrays and plain objects, and also promises and elements. A normal function can't be sent, so write it in the client component. All of `song` is sent, so only pass what the visitor may see. A server function, marked with `\"use server\"`, can be passed. It stays on the server, and the browser gets an address to call it. Anyone can call that address, so the function itself has to check who's asking",
        },
        {
          kind: "essay",
          title: "Explain why a hidden button isn't safe",
          question:
            "A teammate made this for the admin page. They say it's safe, because only admins see the Delete button. What's wrong, and what has to change?",
          code: {
            lang: "jsx",
            src: '"use server"\n\nexport async function deleteUser(id) {\n  await db.users.delete(id)\n}\n\n// page.jsx\n{user.isAdmin && <DeleteButton action={deleteUser} />}',
          },
          points: [
            "A server function has an address that anyone can send a request to, even without the button, so hiding the button protects nothing",
            "The function itself has to check who's calling and if that person may do this, and it can't trust the id it gets",
          ],
          sample:
            "\"use server\" gives this function an address on our server. Anyone can send a request to that address with any id, even if they never see the button. So the check has to be inside deleteUser. It has to look up in the session who's calling, stop when that person isn't an admin, and check the id too. Hiding the button is still fine, because other people can't use it anyway, but it doesn't protect anything.",
        },
      ],
    },
    {
      slug: "checkpoint-advanced",
      title: "A slow dashboard for a shop",
      summary: "Find out why three things are slow, and fix each one",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "People complain about a slow dashboard",
          body: "A shop has a dashboard with a chart, a list of orders and a field for notes. The people who use it all day send you three complaints. Typing in the notes stutters. After a press on Like, the page freezes for a moment. And when they search the orders, the letters show up late.\n\nYou have the code, and the times that the React Profiler measured. First you look at those times and choose a fix for each complaint, the one that changes the least. Then you make the three fixes yourself. At the end you explain to a colleague why `memo` around everything wouldn't have solved it.",
        },
        {
          kind: "sort",
          title: "Read the times and choose a fix",
          question:
            "The table shows what the React Profiler measured for the three complaints. Two more slow screens are among the cards. Which fix changes the least for each one?",
          table: {
            caption: "Time to render each component, for the three complaints",
            head: [
              "What someone does",
              "Component",
              "Time",
              "What's new in it",
            ],
            rows: [
              [
                "Types a letter in the notes",
                "Dashboard",
                "0 ms",
                "Its state, the notes",
              ],
              ["Types a letter in the notes", "Chart", "150 ms", "Nothing"],
              ["Presses Like", "Dashboard", "0 ms", "Its state, the likes"],
              ["Presses Like", "Orders, in memo", "200 ms", "Two of its props"],
              [
                "Types a letter in the search",
                "Orders",
                "0 ms",
                "Its state, the search",
              ],
              [
                "Types a letter in the search",
                "100 rows together",
                "200 ms",
                "The text in every row",
              ],
            ],
          },
          groups: ["Move state", "Keep props the same", "Let it wait"],
          items: [
            {
              text: "Typing in the notes. Only one small field uses that text",
              group: 0,
              why: "The chart doesn't use the notes, so they don't have to be kept in a component above it",
            },
            {
              text: "Pressing Like. The slow component is already in `memo`",
              group: 1,
              why: "memo has no effect, because Orders gets a new array and a new function in every render",
            },
            {
              text: "Typing in the search. Every letter gives a different list",
              group: 2,
              why: "All rows really change, so there's no old result to use. But the letter can show before the list is ready",
            },
            {
              text: "Opening a menu also renders a slow map. Only the menu has to know that it's open",
              group: 0,
              why: "The map doesn't use this value, so it can be kept in a small component around the menu",
            },
            {
              text: 'A big table in `memo` that gets `columns={["name", "price"]}`',
              group: 1,
              why: "The array is made again in every render, so memo sees a different one each time",
            },
          ],
          hint: "Did anything really change for the slow part? If not, is it already in memo, or is it only below a value it doesn't use?",
        },
        {
          kind: "write",
          title: "Fix the notes field",
          prompt:
            "The text of the notes was state in `Dashboard`, so every letter also rendered `Chart`, which takes 150 milliseconds. `Dashboard` now uses a component `Notes` that doesn't exist yet. Write it: a field with the label Notes that shows what's typed. Typing in it may not render the chart, and `Chart` and `Dashboard` stay as they are",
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
            "Which component has to know the text of the notes?",
            "When state changes, only the component with that state and the ones below it render",
            "Write a function Notes with its own state for the text. It returns a label with the word Notes and an input with value and onChange",
          ],
        },
        {
          kind: "write",
          title: "Fix the freeze after a like",
          prompt:
            "`Orders` is in `memo`, but every press on Like still renders it, and that takes 200 milliseconds. Write the two consts it gets as props, `paid` and `open`, so `Orders` only renders when the orders change. `paid` has the orders from `orders` where `paid` is `true`. `open` is a function that gets an `id` and prints it with `console.log`, like open 1",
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
            "memo compares both props with the ones from the last render. What would make each of them new every time?",
            "filter makes a new array, and an arrow function is a new function. There's a hook that keeps a result, and one that keeps a function",
            "Make paid with useMemo around the filter, with orders in its array. Make open with useCallback around the arrow function, with an empty array",
          ],
        },
        {
          kind: "write",
          title: "Fix the slow search",
          prompt:
            "`Rows` takes 200 milliseconds to render and is in `memo`. Write the rest of `Orders`: a field with the label Search that shows `text`, and below it the `Rows` for that text. A typed letter has to show in the field right away, and the rows may follow later",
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
            "You need two versions of the text: the newest one, and one that may be a bit behind. Which one goes where?",
            "The field needs the newest text right away. The rows can wait",
            "Make a const late with useDeferredValue(text). Return a label called Search with an input that has value={text} and onChange, and Rows with text={late}",
          ],
        },
        {
          kind: "essay",
          title: "Explain why memo everywhere isn't enough",
          question:
            "A colleague looks at your three fixes and thinks they're too complicated. They want to wrap every component in `memo` and every value in `useMemo` instead. Use at least two of the three complaints to explain why that isn't the answer.",
          points: [
            "memo only helps when every prop is the same as last time. With a new array or function in every render it has no effect, like with the likes",
            "memo can't help with work that's really new, like the list for every new letter in the search",
            "For the notes, memo around the chart would work, but moving the state fixes it without anything to keep right later",
          ],
          sample:
            "Orders was already in memo, and it had no effect, because it got a new array and a new function in every render. So you have to know why the props change. In the search, every letter gives another list, and memo can't keep a result that's new each time. There it helps to show the letter first and the list later. For the notes, memo around the chart would work. But only the field needs that text, so moving the state is simpler, and it also helps the next slow component that someone puts there. Every memo and useMemo also has to compare values in every render, and one new prop is enough to make it useless.",
        },
      ],
    },
  ],
})
