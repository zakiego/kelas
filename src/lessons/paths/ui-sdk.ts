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
          kind: "fill",
          title: "Control an input",
          prompt: "Fill the callback that receives the new value",
          lang: "tsx",
          before: "<Input\n  value={url}\n  ",
          after: '={setUrl}\n  aria-label="Website"\n/>',
          answers: ["onValueChange"],
          hint: "It starts with on and ends with Change",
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
          kind: "fill",
          title: "Wire the callback",
          prompt: "Fill the prop that tells you the switch wants to change",
          lang: "tsx",
          before: "<Switch\n  checked={on}\n  ",
          after: "={setOn}\n>\n  <SwitchThumb />\n</Switch>",
          answers: ["onCheckedChange"],
          hint: "It's on + Checked + Change",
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
          kind: "fill",
          title: "Control it",
          prompt:
            "Fill the callback that runs when the dialog wants to open or close",
          lang: "tsx",
          before:
            "const [open, setOpen] = useState(false)\n\n<Dialog open={open} ",
          after: "={setOpen}>",
          answers: ["onOpenChange"],
          hint: "Same pattern as onCheckedChange, but for open",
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
          kind: "fill",
          title: "Color the open trigger",
          prompt: "Make the trigger darker while its dialog is open",
          lang: "tsx",
          before: '<DialogTrigger className="bg-white data-',
          after: ':bg-gray-100">\n  Share\n</DialogTrigger>',
          answers: ["open"],
          hint: "A dialog's state attributes are data-open and data-closed",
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
          kind: "fill",
          title: "Name an icon button",
          prompt: "This close button shows only an icon. Give it a name",
          lang: "tsx",
          before: "<DialogClose ",
          after: '="Close">\n  <XIcon aria-hidden="true" />\n</DialogClose>',
          answers: ["aria-label"],
          hint: "The attribute starts with aria-",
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
