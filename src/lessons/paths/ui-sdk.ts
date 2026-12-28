import { definePath } from "../types"

export const uiSdk = definePath({
  slug: "ui-sdk",
  title: "React components with ui-sdk",
  summary:
    "Build dialogs, switches and forms that work with a keyboard and a screen reader, in your own style",
  levels: [
    {
      id: "basic",
      goal: "build a settings dialog that people can use with only a keyboard or a screen reader",
      needs: "React components and state",
      lessons: [
        {
          slug: "intro",
          title: "What ui-sdk gives you",
          summary: "Get components with behavior, and add the styles yourself",
          blocks: [
            {
              kind: "read",
              title: "ui-sdk components have behavior but no styles",
              body: "ui-sdk is a library of components, like switches, dialogs and menus. They come with their behavior: they react to the keyboard, move the focus, and open and close. They also set ARIA, attributes that tell a screen reader what something is, for example that a switch is on. They have no styles, so you decide how they look. Libraries like this are called headless.\n\nThat saves work, because otherwise you'd have to write and test that behavior for every control yourself.\n\nThe command below installs two packages: `@ui-sdk/react` with the React components, and `@ui-sdk/core` with the behavior they're built on. You import each component from its own address, for example `@ui-sdk/react/select`.",
              code: {
                lang: "bash",
                src: "npm install @ui-sdk/react @ui-sdk/core",
              },
            },
            {
              kind: "quiz",
              title: "A switch without any CSS",
              question:
                "You put a Switch from ui-sdk on a page and don't write any CSS. What do you get?",
              options: [
                "A switch that works with a keyboard and a screen reader, but has no design",
                "A switch in the default theme of ui-sdk",
                "Only the TypeScript types, and you write the switch yourself",
              ],
              answer: 0,
              why: "The behavior and the ARIA are in the component, so the switch works right away. There's no default theme, because ui-sdk leaves all styles to you. So the next step is to write the CSS",
            },
            {
              kind: "quiz",
              title: "Import a dialog",
              question:
                "You want to use Dialog in a React app. Where do you import it from?",
              options: [
                "@ui-sdk/react",
                "@ui-sdk/react/dialog",
                "@ui-sdk/core/internal/dialog",
              ],
              answer: 1,
              why: "Every component has its own address: `@ui-sdk/react/` and then its name. `@ui-sdk/react` on its own has nothing to import. A path with `internal` in it isn't meant for apps, so it can change or disappear with any update",
            },
          ],
        },
        {
          slug: "compose",
          title: "Build a component from parts",
          summary: "Pass a value in, get changes back and choose the element",
          blocks: [
            {
              kind: "read",
              title: "Parts, values and elements",
              body: "Many ui-sdk components are made of parts that you put inside each other. The outer part is called the root. For example, `Dialog` is a root, and `DialogTitle` is a part inside it. A simple component like `Input` has only one part.\n\nWith `defaultValue` you only choose the first value, and the component remembers the changes. With `value` you pass a value from your own state, and `onValueChange` gets every new value. In the code below, the input shows `url`, and `setUrl` saves what someone types. `aria-label` is the name a screen reader says.\n\nEvery part becomes an HTML element on the page. With the `render` prop you can choose another element.",
              code: {
                lang: "tsx",
                src: 'import { Input } from "@ui-sdk/react/input"\n\nfunction Website() {\n  const [url, setUrl] = useState("")\n  return <Input value={url} onValueChange={setUrl} aria-label="Website" />\n}',
              },
            },
            {
              kind: "write",
              title: "Connect an input to your state",
              prompt:
                "Return an `Input` that always shows `query`. When someone types, `query` has to change along with it. A screen reader should call the input Search",
              lang: "tsx",
              before:
                'import { useState } from "react"\nimport { Input } from "@ui-sdk/react/input"\n\nfunction SearchBox() {\n  const [query, setQuery] = useState("")',
              after: "}",
              solution:
                '  return (\n    <Input value={query} onValueChange={setQuery} aria-label="Search" />\n  )',
              expected:
                "Screen readers say Search\nType shoes: the box shows shoes, query is shoes",
              app: "<SearchBox />",
              sim: 'const box = app.part("Input")\nconsole.log(`Screen readers say ${app.name(box) || "no name"}`)\nawait app.type(box, "shoes")\nconsole.log(`Type shoes: the box shows ${app.part("Input").value || "nothing"}, query is ${app.state() || "empty"}`)\nawait app.setState("tea")\nif (app.part("Input").value !== "tea") __fail("ignoresState", "Input", "query")',
              hints: [
                "The input has to show the state, and the state has to hear about every change",
                "The Input in the reading step has three props: for what it shows, for what happens on a change, and for its name",
                "Pass query as value, setQuery as onValueChange, and the name as aria-label",
              ],
            },
            {
              kind: "quiz",
              title: "A button that should be a link",
              question:
                "A Button should take people to `/docs`, so on the page it has to be a link. How do you do that?",
              code: {
                lang: "tsx",
                src: 'import { Button } from "@ui-sdk/react/button"',
              },
              options: [
                'With the prop `as="a"`',
                "Put the Button inside an `<a>`",
                "With the `render` prop",
              ],
              answer: 2,
              why: "`render={<a href=\"/docs\" />}` makes the part an `<a>` instead of a `<button>`, and the part keeps its own behavior. Other libraries often use `as`, but ui-sdk doesn't have that prop. With an `<a>` around the Button, one control is inside another, and HTML doesn't allow that",
            },
          ],
        },
        {
          slug: "control",
          title: "Who keeps the state of a switch",
          summary: "Choose between an uncontrolled and a controlled component",
          blocks: [
            {
              kind: "read",
              title: "An uncontrolled switch keeps its own state",
              body: "A switch is on or off, and something has to remember which. If you leave that to the switch, it's called uncontrolled. You only say how it starts.\n\nIn the code below, `defaultChecked` means that the switch starts on. When someone presses it, it turns itself off and remembers that. You don't write any state for it.\n\n`SwitchThumb` is the round piece that moves. The `label` around the switch gives it its name, Airplane mode. Use this when no other part of your page needs to know if the switch is on.",
              code: {
                lang: "tsx",
                src: 'import { Switch, SwitchThumb } from "@ui-sdk/react/switch"\n\n<label>\n  Airplane mode\n  <Switch defaultChecked>\n    <SwitchThumb />\n  </Switch>\n</label>',
              },
            },
            {
              kind: "read",
              title: "A controlled switch shows your state",
              body: "Sometimes the rest of the page needs to know if the switch is on, for example to save it. Then you keep the state yourself and pass it in. This is called controlled.\n\n`checked={on}` tells the switch what to show. When someone presses it, the switch doesn't change itself. It calls `onCheckedChange` with the new value, `true` or `false`. In the code below that's `setOn`, so `on` changes, React renders again, and the switch shows the new value.\n\nYou need both props. `checked` decides what people see, and without `onCheckedChange` nothing changes your state.",
              code: {
                lang: "tsx",
                src: "const [on, setOn] = useState(false)\n\n<Switch checked={on} onCheckedChange={setOn}>\n  <SwitchThumb />\n</Switch>",
              },
            },
            {
              kind: "write",
              title: "Connect a switch to your state",
              prompt:
                "Return a `Switch` with a `SwitchThumb` inside it. The switch always shows the value of `on`, and pressing it changes `on`",
              lang: "tsx",
              before:
                'import { useState } from "react"\nimport { Switch, SwitchThumb } from "@ui-sdk/react/switch"\n\nfunction Alerts() {\n  const [on, setOn] = useState(true)',
              after: "}",
              solution:
                "  return (\n    <Switch checked={on} onCheckedChange={setOn}>\n      <SwitchThumb />\n    </Switch>\n  )",
              expected:
                "Press 1: the switch is off, on is false\nPress 2: the switch is on, on is true",
              app: "<Alerts />",
              sim: 'app.part("Switch")\nif (!app.hasPart("SwitchThumb")) __fail("noThumb")\nconst is = () => app.ticked(app.part("Switch"))\nconst was = is()\nawait app.setState(!app.state())\nif (is() === was) __fail("ignoresState", "Switch", "on")\nawait app.setState(!app.state())\nfor (const n of [1, 2]) {\n  await app.press(app.part("Switch"))\n  console.log(`Press ${n}: the switch is ${app.ticked(app.part("Switch")) ? "on" : "off"}, on is ${app.state()}`)\n}',
              hints: [
                "The state is already there, in on. So the switch shouldn't keep a state of its own",
                "You need one prop for what the switch shows, and one for what happens when someone presses it",
                "Pass on as checked and setOn as onCheckedChange. SwitchThumb goes between the tags",
              ],
            },
            {
              kind: "quiz",
              title: "A switch with a fixed value",
              question:
                "You write `checked={false}` on a Switch and nothing changes that value. What happens when someone presses it?",
              options: [
                "It turns on, because it was pressed",
                "It stays off",
                "React shows an error, and the switch disappears",
              ],
              answer: 1,
              why: "With `checked`, the switch shows your value and doesn't change itself. Your value is always `false`, so it stays off. If you only want it to start off, leave `checked` out, and the switch keeps its own state",
            },
          ],
        },
        {
          slug: "dialog",
          title: "Open and close a dialog",
          summary: "Use the parts of a dialog and keep its state yourself",
          blocks: [
            {
              kind: "read",
              title: "What a dialog does by itself",
              body: "A dialog is a small window on top of the page. `DialogTrigger` is the button that opens it, `DialogContent` is the window, `DialogTitle` is the name a screen reader says, and `DialogClose` is a button that closes it.\n\nWhile it's open, the Tab key stays inside the dialog. People can close it with Escape or by pressing outside it. After that the focus goes back to the trigger, so someone with a keyboard can go on where they were.\n\n`Dialog` keeps its own state, like an uncontrolled switch. It also has `onOpenChange`, which gets the new value and `details`. In `details.reason` you find why it changed, for example `trigger-press` when someone pressed the trigger.",
              code: {
                lang: "tsx",
                src: 'import {\n  Dialog,\n  DialogClose,\n  DialogContent,\n  DialogTitle,\n  DialogTrigger,\n} from "@ui-sdk/react/dialog"\n\n<Dialog>\n  <DialogTrigger>Share</DialogTrigger>\n  <DialogContent>\n    <DialogTitle>Share link</DialogTitle>\n    <DialogClose>Done</DialogClose>\n  </DialogContent>\n</Dialog>',
              },
            },
            {
              kind: "quiz",
              title: "The focus after Escape",
              question:
                "Someone uses only the keyboard. The tenth button on the page opens a dialog, and they close it with Escape. Then they press Tab. Where does that take them?",
              options: [
                "To the first link on the page",
                "Nowhere, because the focus is lost",
                "To the eleventh button",
              ],
              answer: 2,
              why: "When the dialog closes, the focus goes back to its trigger, the tenth button. The next Tab goes on from there. Without that, they'd often have to start at the top of the page and press Tab ten times again",
            },
            {
              kind: "write",
              title: "Connect a dialog to your state",
              prompt:
                "Write the opening tag of `Dialog`. The dialog is open when `open` is true, and closed when it's false. When someone presses the trigger or Escape, `open` has to change too",
              lang: "tsx",
              before:
                'import { useState } from "react"\nimport { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog"\n\nfunction Share() {\n  const [open, setOpen] = useState(false)\n  return (',
              after:
                "      <DialogTrigger>Share</DialogTrigger>\n      <DialogContent>\n        <DialogTitle>Share link</DialogTitle>\n      </DialogContent>\n    </Dialog>\n  )\n}",
              solution: "    <Dialog open={open} onOpenChange={setOpen}>",
              expected:
                "Press Share: open is true\nPress Escape: open is false",
              app: "<Share />",
              sim: 'const shows = () => app.hasPart("DialogContent")\nfor (const next of [true, false]) {\n  await app.setState(next)\n  if (shows() !== next) __fail("ignoresOpen")\n}\nawait app.press("Share")\nconsole.log(`Press Share: open is ${app.state()}`)\nawait app.key("Escape")\nconsole.log(`Press Escape: open is ${app.state()}`)',
              hints: [
                "It works like the controlled switch: you keep the state, and the component calls a function when it should change",
                "A switch has checked and onCheckedChange. Here the value is called open. What did the reading step call the function that gets the new value?",
                "Give Dialog two props. The prop open gets the state, and onOpenChange gets the function that changes it",
              ],
            },
            {
              kind: "quiz",
              title: "Find out why a dialog closed",
              question:
                'A form is in a dialog. You want to ask "Discard your changes?" only when someone closes it with Escape. Which value of `details.reason` do you look for?',
              options: ["`escape-key`", "`close-press`", "`outside-press`"],
              answer: 0,
              why: "`escape-key` means that the dialog closed because of the Escape key. You get `close-press` when someone presses a `DialogClose`, and `outside-press` when they press outside the dialog",
            },
          ],
        },
        {
          slug: "style",
          title: "Style a component by its state",
          summary: "Use the attributes that ui-sdk puts on every part",
          blocks: [
            {
              kind: "read",
              title: "Attributes show the state of a part",
              body: "ui-sdk puts attributes on the elements it makes. `data-slot` has the name of the part, like `switch`. Others are only there in a certain state: a switch that's on has `data-checked`, and the parts of an open dialog have `data-open`. Your CSS can select those attributes, so you don't need extra state for styling.\n\nThe classes below are from Tailwind, where each class is one small piece of CSS. `bg-gray-300` makes the background gray. With `data-checked:` in front, a class only counts when the element has that attribute, so the switch turns green when it's on.\n\nIn React you write `className` instead of `class`.",
              code: {
                lang: "tsx",
                src: '<Switch className="bg-gray-300 data-checked:bg-green-600">\n  <SwitchThumb />\n</Switch>',
              },
            },
            {
              kind: "write",
              title: "Another color while the dialog is open",
              prompt:
                "Return a `DialogTrigger` with the text Share. Its background is `bg-white`, and it changes to `bg-gray-100` as long as the dialog is open. Use only classes, without any state",
              lang: "tsx",
              before:
                'import { DialogTrigger } from "@ui-sdk/react/dialog"\n\nfunction ShareButton() {',
              after: "}",
              solution:
                '  return (\n    <DialogTrigger className="bg-white data-open:bg-gray-100">\n      Share\n    </DialogTrigger>\n  )',
              expected:
                "Share, dialog closed: bg-white\nShare, dialog open: bg-gray-100",
              app: "<Dialog><ShareButton /><DialogContent><DialogTitle>Share link</DialogTitle></DialogContent></Dialog>",
              uses: 'import { Dialog, DialogContent, DialogTitle } from "@ui-sdk/react/dialog"',
              sim: 'const button = app.part("DialogTrigger")\nconst text = app.text(button) || "No text"\nconsole.log(`${text}, dialog closed: ${app.background(button)}`)\nawait app.press(button)\nconsole.log(`${text}, dialog open: ${app.background(button)}`)',
              hints: [
                "The trigger already has an attribute that says the dialog is open. You only have to use it in a class",
                "In the reading step, data-checked: is in front of a class. Which attribute do the parts of an open dialog have?",
                "Write one className with two classes: bg-white, and bg-gray-100 with data-open: in front of it",
              ],
            },
            {
              kind: "quiz",
              title: "One CSS rule for every dialog",
              question:
                "You want one rule in a CSS file that styles the content of every dialog in your app. What do you select it by?",
              options: [
                "The `id` that ui-sdk generates for it",
                "Its `data-slot`",
                "Its inline `style`",
              ],
              answer: 1,
              why: '`data-slot` has the name of the part, so `[data-slot="dialog-content"]` selects the content of every dialog. The square brackets select elements by an attribute. A generated `id` is different for each dialog and can change',
            },
          ],
        },
        {
          slug: "names",
          title: "Give every control a name",
          summary: "Add a label that a screen reader can say",
          blocks: [
            {
              kind: "read",
              title: "Screen readers find a control by its name",
              body: "A control is something people use, like an input, a button or a switch. A screen reader says its name, so without one someone hears only text field or button. AI agents that operate a page use that name too.\n\nThere are two ways to add it. When the name is visible on the page, put a `FieldLabel` and the control together in a `Field`. ui-sdk connects the two, so you don't need `for` and `id`. When there's no visible text, for example on a button with only an icon, use `aria-label`.\n\nIn the code below, the input is called Username. You only add the name. ui-sdk already handles the keys, like Tab to reach a control and Space to press a button or a switch.",
              code: {
                lang: "tsx",
                src: 'import { Field, FieldLabel } from "@ui-sdk/react/field"\nimport { Input } from "@ui-sdk/react/input"\n\n<Field>\n  <FieldLabel>Username</FieldLabel>\n  <Input name="username" />\n</Field>',
              },
            },
            {
              kind: "write",
              title: "Name a button with only an icon",
              prompt:
                "Return a `DialogClose` that shows only the `XIcon`, without any text on the screen. A screen reader should call the button Close",
              lang: "tsx",
              before:
                'import { XIcon } from "lucide-react"\nimport { DialogClose } from "@ui-sdk/react/dialog"\n\nfunction CloseButton() {',
              after: "}",
              solution:
                '  return (\n    <DialogClose aria-label="Close">\n      <XIcon aria-hidden="true" />\n    </DialogClose>\n  )',
              expected: "On screen: X icon\nScreen readers say Close",
              app: "<Dialog defaultOpen><DialogContent><DialogTitle>Share link</DialogTitle><CloseButton /></DialogContent></Dialog>",
              uses: 'import { Dialog, DialogContent, DialogTitle } from "@ui-sdk/react/dialog"',
              sim: 'const button = app.part("DialogClose")\nconsole.log(`On screen: ${app.looks(button) || "nothing"}`)\nconsole.log(`Screen readers say ${app.name(button) || "no name"}`)',
              hints: [
                "A screen reader can't read an icon, so the name has to come from somewhere else",
                "The reading step has two ways to name a control. Which one is for a control without visible text?",
                "Put the XIcon between the tags of DialogClose, and give DialogClose an aria-label with the name",
              ],
            },
            {
              kind: "quiz",
              title: "Use a switch with the keyboard",
              question:
                "Someone without a mouse has reached a Switch, so it has the focus. Which key turns it on or off?",
              options: ["Space", "Tab", "Escape"],
              answer: 0,
              why: "Space presses the control that has the focus, so the switch turns on or off. Tab moves the focus to the next control, and Escape closes something, like a dialog. ui-sdk handles these keys, so you don't write code for them",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Build a settings dialog",
          summary:
            "Make a dialog that works without a mouse and without seeing the screen",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "What the settings dialog needs",
              body: "An app that sends emails has no settings yet, so people can't turn the emails off. The team wants a dialog for that. A button with the text Settings opens it, a switch turns the emails on or off, and a button with only an icon closes it.\n\nSome people who use the app only have a keyboard. Others are blind and use a screen reader. The dialog has to work for all of them.\n\nIn this checkpoint you make the switch, then the dialog with its trigger, and then the title and the close button. At the end you explain to a teammate why you didn't use a div.",
            },
            {
              kind: "write",
              title: "Make the email switch",
              prompt:
                "Return a `Switch` with a `SwitchThumb` inside it. The switch always shows the value of `on`, and pressing it changes `on`. There's no text next to it, but a screen reader should call it Email me",
              lang: "tsx",
              before:
                'import { useState } from "react"\nimport { Switch, SwitchThumb } from "@ui-sdk/react/switch"\n\nfunction EmailSwitch() {\n  const [on, setOn] = useState(false)',
              after: "}",
              solution:
                '  return (\n    <Switch checked={on} onCheckedChange={setOn} aria-label="Email me">\n      <SwitchThumb />\n    </Switch>\n  )',
              expected:
                "Screen readers say Email me\nPress 1: the switch is on, on is true\nPress 2: the switch is off, on is false",
              app: "<EmailSwitch />",
              sim: 'const button = app.part("Switch")\nif (!app.hasPart("SwitchThumb")) __fail("noThumb")\nconsole.log(`Screen readers say ${app.name(button) || "no name"}`)\nconst is = () => app.ticked(app.part("Switch"))\nconst was = is()\nawait app.setState(!app.state())\nif (is() === was) __fail("ignoresState", "Switch", "on")\nawait app.setState(!app.state())\nfor (const n of [1, 2]) {\n  await app.press(app.part("Switch"))\n  console.log(`Press ${n}: the switch is ${app.ticked(app.part("Switch")) ? "on" : "off"}, on is ${app.state()}`)\n}',
              hints: [
                "The switch needs to know what to show, what to do when it's pressed, and what it's called",
                "The state is already there, so this is a controlled switch. There's no visible text, so where does the name go?",
                "Give Switch checked, onCheckedChange and aria-label, and put SwitchThumb between its tags",
              ],
            },
            {
              kind: "write",
              title: "Open the dialog with a button",
              prompt:
                "Write the opening tag of `Dialog` and the `DialogTrigger` inside it. The dialog is open when `open` is true, and the trigger and Escape have to change `open`. The trigger has the text Settings. Its background is `bg-white`, and `bg-gray-100` as long as the dialog is open",
              lang: "tsx",
              before:
                'import { useState } from "react"\nimport { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog"\n\nfunction Settings() {\n  const [open, setOpen] = useState(false)\n  return (',
              after:
                "      <DialogContent>\n        <DialogTitle>Settings</DialogTitle>\n      </DialogContent>\n    </Dialog>\n  )\n}",
              solution:
                '    <Dialog open={open} onOpenChange={setOpen}>\n      <DialogTrigger className="bg-white data-open:bg-gray-100">\n        Settings\n      </DialogTrigger>',
              expected:
                "Press Settings: open is true\nPress Escape: open is false\nClosed: bg-white\nOpen: bg-gray-100",
              app: "<Settings />",
              sim: 'const shows = () => app.hasPart("DialogContent")\nfor (const next of [true, false]) {\n  await app.setState(next)\n  if (shows() !== next) __fail("ignoresOpen")\n}\nconst button = app.part("DialogTrigger")\nawait app.press(button)\nconsole.log(`Press ${app.text(button) || "nothing"}: open is ${app.state()}`)\nconst opened = app.background(button)\nawait app.key("Escape")\nconsole.log(`Press Escape: open is ${app.state()}`)\nconsole.log(`Closed: ${app.background(button)}`)\nconsole.log(`Open: ${opened}`)',
              hints: [
                "You write two tags: Dialog, which gets the state, and inside it the button people press",
                "Dialog needs its value and a function for changes, like a controlled switch. For the color, use the attribute that an open dialog puts on its trigger",
                "Give Dialog the props open and onOpenChange. Give DialogTrigger one className with bg-white and data-open:bg-gray-100",
              ],
            },
            {
              kind: "write",
              title: "Add the title and the close button",
              prompt:
                "Write the two parts inside `DialogContent`. First comes the title, with the text Settings. After that comes a button that closes the dialog and shows only the `XIcon`. A screen reader should call that button Close settings",
              lang: "tsx",
              before:
                'import { XIcon } from "lucide-react"\nimport { Dialog, DialogClose, DialogContent, DialogTitle } from "@ui-sdk/react/dialog"\n\nfunction Settings() {\n  return (\n    <Dialog defaultOpen>\n      <DialogContent>',
              after: "      </DialogContent>\n    </Dialog>\n  )\n}",
              solution:
                '        <DialogTitle>Settings</DialogTitle>\n        <DialogClose aria-label="Close settings">\n          <XIcon aria-hidden="true" />\n        </DialogClose>',
              expected:
                "The dialog is called Settings\nOn screen: X icon\nScreen readers say Close settings",
              app: "<Settings />",
              sim: 'const button = app.part("DialogClose")\nconsole.log(`The dialog is called ${app.text(app.part("DialogTitle")) || "nothing"}`)\nconsole.log(`On screen: ${app.looks(button) || "nothing"}`)\nconsole.log(`Screen readers say ${app.name(button) || "no name"}`)',
              hints: [
                "You need two parts, one after the other. You can find their names in the import at the top",
                "The title has text in it. The button only has an icon, so how does a screen reader get its name?",
                "Put Settings between the tags of DialogTitle. Give DialogClose an aria-label, and put the XIcon inside it",
              ],
            },
            {
              kind: "essay",
              title: "Explain why a div isn't enough",
              question:
                "A teammate wants to replace the Switch with a div that has a click handler, because it looks exactly the same. Explain who can't use the settings anymore, and what the Switch did for them.",
              points: [
                "People who use a keyboard can't reach it or turn it on, because a plain div gets no focus and doesn't react to Space",
                "A screen reader doesn't say that it's a switch, or whether it's on or off",
              ],
              sample:
                "People who only use a keyboard can't use it anymore. A div doesn't get the focus when they press Tab, and pressing Space does nothing. People with a screen reader don't hear that it's a switch, and not if it's on or off. The Switch does all of that by itself. With a div we'd have to build and test it ourselves.",
            },
          ],
        },
      ],
    },
  ],
})
