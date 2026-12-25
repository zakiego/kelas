import type { Path } from "../types"

export const uiSdk: Path = {
  slug: "ui-sdk",
  title: "Learn ui-sdk",
  summary: "Build accessible UI from behaviors you style yourself",
  lang: "React",
  lessons: [
    {
      slug: "intro",
      title: "What ui-sdk is",
      summary: "Behaviors first, styles yours",
      minutes: 3,
      blocks: [
        {
          kind: "read",
          title: "Behavior without a look",
          body: "A ui-sdk component is like a car with the engine running but no paint. It handles keyboard, focus, selection, closing and the ARIA they need, and it renders no styles, so the look is yours.",
          code: { lang: "bash", src: "npm install @ui-sdk/react @ui-sdk/core" },
        },
        {
          kind: "quiz",
          title: "Check yourself",
          question: "What does a ui-sdk component give you?",
          options: [
            "Behavior and ARIA, no styles",
            "A finished theme",
            "Only TypeScript types",
          ],
          answer: 0,
          why: "It ships the behavior. The look is yours",
        },
        {
          kind: "quiz",
          title: "Imports",
          question: "Where do you import Select from?",
          options: [
            "@ui-sdk/react",
            "@ui-sdk/react/select",
            "@ui-sdk/core/internal/select",
          ],
          answer: 1,
          why: "Each component has its own entry. Never import internal paths",
        },
      ],
    },
    {
      slug: "compose",
      title: "Compose a component",
      summary: "Roots, parts, render and onValueChange",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Roots and parts",
          body: "A component is a root plus parts, like a lamp with a base, a bulb and a switch you put together. Start with `defaultValue`, or control it with `value` and `onValueChange`. Swap a part's element with `render`, never an `as` prop.",
          code: {
            lang: "tsx",
            src: 'import { Input } from "@ui-sdk/react/input"\n\nfunction Website() {\n  const [url, setUrl] = useState("")\n  return <Input value={url} onValueChange={setUrl} aria-label="Website" />\n}',
          },
        },
        {
          kind: "write",
          title: "Control an input",
          prompt:
            "Return an Input that shows `query` and keeps it up to date while someone types. Screen readers should call it Search",
          lang: "tsx",
          before:
            'import { useState } from "react"\nimport { Input } from "@ui-sdk/react/input"\n\nfunction SearchBox() {\n  const [query, setQuery] = useState("")',
          after: "}",
          solution:
            '  return (\n    <Input value={query} onValueChange={setQuery} aria-label="Search" />\n  )',
          expected:
            "Screen readers say Search\nType shoes: the box shows shoes, query is shoes",
          sim: 'const ui = __ui(SearchBox)\nconsole.log(`Screen readers say ${ui.name("Input")}`)\nui.type("Input", "shoes")\nconsole.log(`Type shoes: the box shows ${ui.value("Input") || "nothing"}, query is ${ui.state() || "empty"}`)',
          hints: [
            "query has to go into the input, and every change has to come back out to query",
            "You need three props: what it shows, what to call when it changes, and a name",
            "Pass query as value, setQuery as onValueChange, and the name as aria-label",
          ],
        },
        {
          kind: "quiz",
          title: "Change the element",
          question: "You want a Button to render as a link. What do you use?",
          code: {
            lang: "tsx",
            src: 'import { Button } from "@ui-sdk/react/button"',
          },
          options: ["An as prop", "Wrap it in <a>", "The render prop"],
          answer: 2,
          why: 'render swaps the element and keeps the behavior: render={<a href="/docs" />}',
        },
      ],
    },
    {
      slug: "control",
      title: "Default or controlled",
      summary: "Let it keep its state, or keep it yourself",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Set it and forget it",
          body: "`defaultChecked` is like setting an alarm clock once and letting it run. The switch starts there and keeps its own state after that.",
          code: {
            lang: "tsx",
            src: 'import { Switch, SwitchThumb } from "@ui-sdk/react/switch"\n\n<label>\n  Airplane mode\n  <Switch defaultChecked>\n    <SwitchThumb />\n  </Switch>\n</label>',
          },
        },
        {
          kind: "read",
          title: "Hold the wheel",
          body: "Passing `checked` is like holding the steering wheel yourself. The switch asks to change through `onCheckedChange`, and only your state decides what it shows.",
          code: {
            lang: "tsx",
            src: "const [on, setOn] = useState(false)\n\n<Switch checked={on} onCheckedChange={setOn}>\n  <SwitchThumb />\n</Switch>",
          },
        },
        {
          kind: "write",
          title: "Hold the switch",
          prompt:
            "Return a Switch, with its thumb inside, that always matches `on` and changes it when pressed",
          lang: "tsx",
          before:
            'import { useState } from "react"\nimport { Switch, SwitchThumb } from "@ui-sdk/react/switch"\n\nfunction Alerts() {\n  const [on, setOn] = useState(true)',
          after: "}",
          solution:
            "  return (\n    <Switch checked={on} onCheckedChange={setOn}>\n      <SwitchThumb />\n    </Switch>\n  )",
          expected:
            "Press 1: the switch is off, on is false\nPress 2: the switch is on, on is true",
          sim: 'const ui = __ui(Alerts)\nif (!ui.has("SwitchThumb")) throw new Error("The switch has no thumb inside")\nfor (const n of [1, 2]) {\n  ui.click("Switch")\n  console.log(`Press ${n}: the switch is ${ui.checked("Switch") ? "on" : "off"}, on is ${ui.state()}`)\n}',
          hints: [
            "on decides what the switch shows, so the switch can't keep its own state",
            "It has to be told its value, and it has to ask you when someone presses it",
            "Pass on as checked and setOn as onCheckedChange. SwitchThumb goes between the tags",
          ],
        },
        {
          kind: "quiz",
          title: "Stuck switch",
          question:
            "You pass checked={false} and never update it. What happens when someone clicks?",
          options: ["It turns on anyway", "It stays off", "It throws an error"],
          answer: 1,
          why: "The switch only asks. Your value is what it shows, so it stays off",
        },
      ],
    },
    {
      slug: "dialog",
      title: "Open a dialog",
      summary: "Trigger, content, and closing for free",
      minutes: 5,
      blocks: [
        {
          kind: "read",
          title: "A room with one door",
          body: "A dialog works like a fitting room: you step in, the shop waits outside, and you leave through the same door. `DialogTrigger` opens it, `DialogContent` holds it, and `DialogTitle` names it.",
          code: {
            lang: "tsx",
            src: 'import {\n  Dialog,\n  DialogClose,\n  DialogContent,\n  DialogTitle,\n  DialogTrigger,\n} from "@ui-sdk/react/dialog"\n\n<Dialog>\n  <DialogTrigger>Share</DialogTrigger>\n  <DialogContent>\n    <DialogTitle>Share link</DialogTitle>\n    <DialogClose>Done</DialogClose>\n  </DialogContent>\n</Dialog>',
          },
        },
        {
          kind: "quiz",
          title: "Leaving the room",
          question:
            "Someone presses Escape to close the dialog. Where does focus go?",
          options: [
            "To the top of the page",
            "Nowhere, it's lost",
            "Back to the trigger",
          ],
          answer: 2,
          why: "Focus returns to the button that opened it, so keyboard users don't lose their place",
        },
        {
          kind: "write",
          title: "Control a dialog",
          prompt:
            "Write the opening Dialog tag, so `open` decides if it shows, and the trigger and Escape can still change `open`",
          lang: "tsx",
          before:
            'import { useState } from "react"\nimport { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog"\n\nfunction Share() {\n  const [open, setOpen] = useState(false)\n  return (',
          after:
            "      <DialogTrigger>Share</DialogTrigger>\n      <DialogContent>\n        <DialogTitle>Share link</DialogTitle>\n      </DialogContent>\n    </Dialog>\n  )\n}",
          solution: "    <Dialog open={open} onOpenChange={setOpen}>",
          expected: "Press Share: open is true\nPress Escape: open is false",
          sim: 'const ui = __ui(Share)\nfor (const [press, next] of [["Share", true], ["Escape", false]]) {\n  ui.openChange(next)\n  if (!ui.follows("Dialog", "open")) throw new Error("The dialog ignores open")\n  console.log(`Press ${press}: open is ${ui.state()}`)\n}',
          hints: [
            "This is the same deal as the switch: you hold the state, and the dialog asks to change it",
            "A switch has checked and onCheckedChange. A dialog's value is called open, so what's its callback?",
            "Give Dialog two props: open, and a callback named like onCheckedChange but for open",
          ],
        },
        {
          kind: "quiz",
          title: "Why did it close",
          question:
            "onOpenChange gets (open, details). Which details.reason means Escape closed it?",
          options: ["escape-key", "close-press", "outside-press"],
          answer: 0,
          why: "close-press is a Close part, outside-press is a click outside",
        },
      ],
    },
    {
      slug: "style",
      title: "Style from state",
      summary: "Read the data attributes it sets",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "The sign on the door",
          body: "A shop flips its sign between Open and Closed, and you read the sign. A ui-sdk part does the same with attributes like `data-open` or `data-checked`, and your CSS reads them.",
          code: {
            lang: "tsx",
            src: '<Switch className="bg-gray-300 data-checked:bg-green-600">\n  <SwitchThumb />\n</Switch>',
          },
        },
        {
          kind: "write",
          title: "Style the open state",
          prompt:
            "Return a DialogTrigger that says Share. It has the class `bg-white`, and `bg-gray-100` while its dialog is open",
          lang: "tsx",
          before:
            'import { DialogTrigger } from "@ui-sdk/react/dialog"\n\nfunction ShareButton() {',
          after: "}",
          solution:
            '  return (\n    <DialogTrigger className="bg-white data-open:bg-gray-100">\n      Share\n    </DialogTrigger>\n  )',
          expected:
            "Share, dialog closed: bg-white\nShare, dialog open: bg-gray-100",
          sim: 'const ui = __ui(ShareButton)\nconst text = ui.text("DialogTrigger") || "No text"\nconsole.log(`${text}, dialog closed: ${ui.background("DialogTrigger", false)}`)\nconsole.log(`${text}, dialog open: ${ui.background("DialogTrigger", true)}`)',
          hints: [
            "You don't need state for this. The part already carries a sign that says it's open",
            "The switch in the reading step used data-checked: before a class. A dialog's sign has another word",
            "One className with two classes: bg-white, and bg-gray-100 with data-open: in front",
          ],
        },
        {
          kind: "quiz",
          title: "Find the part",
          question:
            "Every part has a stable attribute you can select in CSS. Which one?",
          options: ["Its generated id", "data-slot", "Its inline style"],
          answer: 1,
          why: "data-slot names the part, like dialog-content. Generated ids can change",
        },
      ],
    },
    {
      slug: "names",
      title: "Name every control",
      summary: "Labels and keys you get for free",
      minutes: 4,
      blocks: [
        {
          kind: "read",
          title: "Labels on the switches",
          body: "A wall of light switches with no labels is a guessing game. Screen readers and agents find controls by name, so give each one a label: `FieldLabel` inside a `Field`, or `aria-label` when there's no visible text.",
          code: {
            lang: "tsx",
            src: 'import { Field, FieldLabel } from "@ui-sdk/react/field"\nimport { Input } from "@ui-sdk/react/input"\n\n<Field>\n  <FieldLabel>Username</FieldLabel>\n  <Input name="username" />\n</Field>',
          },
        },
        {
          kind: "write",
          title: "Name an icon button",
          prompt:
            "Return a DialogClose that shows only the XIcon. A screen reader should call it Close",
          lang: "tsx",
          before:
            'import { XIcon } from "lucide-react"\nimport { DialogClose } from "@ui-sdk/react/dialog"\n\nfunction CloseButton() {',
          after: "}",
          solution:
            '  return (\n    <DialogClose aria-label="Close">\n      <XIcon aria-hidden="true" />\n    </DialogClose>\n  )',
          expected: "On screen: X icon\nScreen readers say Close",
          sim: 'const ui = __ui(CloseButton)\nconsole.log(`On screen: ${ui.text("DialogClose") || "nothing"}`)\nconsole.log(`Screen readers say ${ui.name("DialogClose")}`)',
          hints: [
            "An icon has no words in it, so a screen reader has nothing to read out",
            "The reading step names two ways to label a control. Which one works without visible text?",
            "Put the XIcon inside DialogClose, and give DialogClose an aria-label",
          ],
        },
        {
          kind: "quiz",
          title: "Keys for free",
          question: "A Switch has focus. Which key turns it on or off?",
          options: ["Space", "Tab", "Escape"],
          answer: 0,
          why: "Space toggles it. You don't write that handler, ui-sdk does",
        },
      ],
    },
  ],
}
