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
          body: "ui-sdk handles keyboard navigation, focus, selection, dismissal and the ARIA they need. Its components render no styles, so you bring the look.",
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
            "@ui-sdk/react/select",
            "@ui-sdk/react",
            "@ui-sdk/core/internal/select",
          ],
          answer: 0,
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
          body: "Every component is a root plus parts. Start with `defaultValue`, or control it with `value` and `onValueChange`. Swap a part's element with `render`, never an `as` prop.",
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
          options: ["The render prop", "An as prop", "Wrap it in <a>"],
          answer: 0,
          why: "render swaps the element and keeps the behavior",
        },
      ],
    },
  ],
}
