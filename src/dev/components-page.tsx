import { useEffect, useState, type ComponentType, type ReactNode } from "react"
import { useSearch } from "@tanstack/react-router"
import { ChevronDownIcon, PlusIcon } from "lucide-react"
import { BlockView } from "@/components/lesson/block-view"
import { EssayBlock } from "@/components/lesson/essay-block"
import { figures as auth } from "@/components/lesson/figures/auth"
import { figures as basics } from "@/components/lesson/figures/basics"
import { figures as jwt } from "@/components/lesson/figures/jwt"
import { figures as layoutFigures } from "@/components/lesson/figures/layout"
import { figures as pagesFigures } from "@/components/lesson/figures/pages"
import { figures as tables } from "@/components/lesson/figures/tables"
import { LessonFooter } from "@/components/lesson/focus-player"
import { Quiz } from "@/components/lesson/quiz"
import { SortBlock } from "@/components/lesson/sort-block"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { en } from "@/i18n/en"
import { buildLessons } from "@/lessons/all"
import { loadSteps, stepsOf } from "@/lessons/text"
import type { Block, SortBlock as Sort } from "@/lessons/types"
import { setLoadKit } from "@/lib/load"
import { loadKit } from "@/lib/load-kit"
import { cn } from "@/lib/utils"
import { LessonPreview } from "./lesson-preview"

// A lesson brings this along by itself.
setLoadKit(loadKit)

await loadSteps("en", "javascript", "loops")

const kindLabel = en.player.kinds
const allBlocks = buildLessons().paths.flatMap((p) =>
  p.levels.flatMap((v) => v.lessons.flatMap((l) => l.blocks))
)
const firstOfKind = Object.keys(kindLabel).flatMap((kind) => {
  // A trace step only has its run once it's built.
  const from =
    kind === "trace" ? stepsOf("en", "javascript", "loops", "js")! : allBlocks
  const block = from.find((b) => b.kind === kind)
  return block ? [block] : []
})
const quiz = allBlocks.find(
  (b): b is Extract<Block, { kind: "quiz" }> => b.kind === "quiz"
)

const essay = allBlocks.find(
  (b): b is Extract<Block, { kind: "essay" }> => b.kind === "essay"
)

const sort = allBlocks.find((b): b is Sort => b.kind === "sort")
// Long words and three groups, the most a phone has to fit.
const longSort: Sort = {
  kind: "sort",
  title: "Three groups",
  question: "Where does each one belong?",
  groups: ["Browser", "Only in the database", "Neither"],
  items: [
    {
      text: "supercalifragilisticexpialidocious@example-company.co.id",
      group: 0,
    },
    { text: "A", group: 1 },
    {
      text: "A receptionist checks the photo on your card before the lift opens for you and your two guests",
      group: 2,
    },
    { text: "Internationalization of authentication", group: 0 },
  ].map((item) => ({ ...item, why: "Look at what it knows about you" })),
  hint: "Who has to know it?",
}

// The learner's answer is right either way, so try a quick one and a slow one.
const counted: Block = {
  kind: "write",
  title: "Counted steps",
  prompt: "Print the first name that's in `names` twice",
  lang: "js",
  before: 'const names = ["ana", "budi", "eka", "budi"]',
  solution:
    "const seen = new Set()\nfor (const name of names) {\n  if (seen.has(name)) {\n    console.log(name)\n    break\n  }\n  seen.add(name)\n}",
  expected: "budi",
  work: {
    when: "1,000 names",
    data: "const names = Array.from({ length: 1000 }, (_, i) => `guest ${i}`)\nnames[999] = names[998]",
    before: "",
    expected: "guest 998",
    enough: 1000,
    most: 4000,
  },
  hints: ["One", "Two", "Three"],
}

const noop = () => {}

// Every drawing in every lesson, to see them next to each other: ?only=figures
const files = import.meta.glob<{ figures: Record<string, ComponentType> }>(
  "../components/lesson/figures/*.tsx"
)
function AllFigures() {
  const [all, setAll] = useState<[string, ComponentType][]>([])
  useEffect(() => {
    void Promise.all(Object.values(files).map((load) => load())).then(
      (loaded) =>
        setAll(loaded.flatMap(({ figures }) => Object.entries(figures)))
    )
  }, [])
  return (
    <div className="flex flex-col gap-6">
      {all.map(([name, Figure]) => (
        <div key={name} data-figure={name}>
          <p className="pb-1 font-mono text-xs text-muted-foreground">{name}</p>
          <Figure />
        </div>
      ))}
    </div>
  )
}

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "lesson-footer",
    title: "Lesson footer",
    body: (
      <div className="flex flex-col gap-4">
        <State label="Waiting" flush>
          <LessonFooter praised={false} canGo={false} onContinue={noop} />
        </State>
        <State label="Answered" flush>
          <LessonFooter praised canGo onContinue={noop} />
        </State>
        <State label="Reading" flush>
          <LessonFooter praised={false} canGo onContinue={noop} />
        </State>
        <State label="Later step" flush>
          <LessonFooter praised canGo onContinue={noop} onBack={noop} />
        </State>
      </div>
    ),
  },
  {
    id: "quiz",
    title: "Quiz",
    body: quiz && (
      <div className="flex flex-col gap-6">
        <State label="Open">
          <Quiz {...quiz} done={false} onDone={noop} />
        </State>
        <State label="Solved">
          <Quiz {...quiz} done onDone={noop} />
        </State>
      </div>
    ),
  },
  {
    id: "sort",
    title: "Sort",
    body: sort && (
      <div className="flex flex-col gap-6">
        <State label="Open">
          <SortBlock block={sort} onDone={noop} />
        </State>
        <State label="Three groups, long words">
          <SortBlock block={longSort} onDone={noop} />
        </State>
        <State label="Before the lessons, only a count">
          <SortBlock block={sort} solo onDone={noop} />
        </State>
        <State label="Solved">
          <SortBlock block={sort} done onDone={noop} />
        </State>
      </div>
    ),
  },
  {
    id: "counted",
    title: "Counted steps",
    body: (
      <BlockView
        block={counted}
        index={0}
        lessonKey="dev/counted"
        done={false}
        onDone={noop}
      />
    ),
  },
  {
    id: "essay",
    title: "Essay",
    // Made-up replies: this page has no sign-in, so the real check would refuse.
    body: essay && (
      <div className="flex flex-col gap-6">
        <State label="Check says not yet">
          <EssayBlock
            {...essay}
            check={async () => ({
              kind: "graded",
              pass: false,
              attempt: true,
              feedback:
                "You've said what to save. What happens when a customer types their password?",
            })}
            onDone={noop}
          />
        </State>
        <State label="Check passes">
          <EssayBlock
            {...essay}
            check={async () => ({
              kind: "graded",
              pass: true,
              attempt: true,
              feedback:
                "You explained how the site checks a login without keeping the password.",
            })}
            onDone={noop}
          />
        </State>
        <State label="AI is down">
          <EssayBlock
            {...essay}
            check={async () => ({ kind: "down" })}
            onDone={noop}
          />
        </State>
        <State label="Solved">
          <EssayBlock
            {...essay}
            check={async () => ({ kind: "down" })}
            done
            onDone={noop}
          />
        </State>
      </div>
    ),
  },
  {
    id: "blocks",
    title: "Lesson blocks",
    body: (
      <div className="flex flex-col gap-8">
        {firstOfKind.map((block) => (
          <State key={block.kind} label={kindLabel[block.kind]}>
            <BlockView
              block={block}
              index={0}
              lessonKey="dev"
              done={false}
              onDone={noop}
            />
          </State>
        ))}
      </div>
    ),
  },
  {
    id: "box-figure",
    title: "Box and shelf figures",
    body: (
      <div className="flex max-w-2xl flex-col gap-6">
        <basics.box />
        <basics.shelf />
      </div>
    ),
  },
  {
    id: "auth-figures",
    title: "Auth figures",
    body: (
      <div className="flex max-w-2xl flex-col gap-6">
        {Object.entries(auth).map(([name, Figure]) => (
          <Figure key={name} />
        ))}
      </div>
    ),
  },
  {
    id: "hash-table-and-jwt-figures",
    title: "Hash table and JWT figures",
    body: (
      <div className="flex max-w-2xl flex-col gap-6">
        {Object.entries({
          ...pagesFigures,
          ...layoutFigures,
          ...tables,
          ...jwt,
        }).map(([name, Figure]) => (
          <Figure key={name} />
        ))}
      </div>
    ),
  },
  {
    id: "buttons",
    title: "Button",
    body: (
      <div className="flex flex-col gap-3">
        <Row>
          {(
            [
              "default",
              "outline",
              "secondary",
              "ghost",
              "destructive",
              "link",
            ] as const
          ).map((v) => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </Row>
        <Row>
          {(["xs", "sm", "default", "lg"] as const).map((s) => (
            <Button key={s} size={s}>
              {s}
            </Button>
          ))}
          {(["icon-xs", "icon-sm", "icon", "icon-lg"] as const).map((s) => (
            <Button key={s} size={s} variant="outline" aria-label={s}>
              <PlusIcon />
            </Button>
          ))}
          <Button disabled>disabled</Button>
          <Button>
            <Spinner data-icon="inline-start" />
            loading
          </Button>
        </Row>
      </div>
    ),
  },
  {
    id: "badges",
    title: "Badge",
    body: (
      <Row>
        {(
          [
            "default",
            "secondary",
            "destructive",
            "outline",
            "ghost",
            "link",
          ] as const
        ).map((v) => (
          <Badge key={v} variant={v}>
            {v}
          </Badge>
        ))}
      </Row>
    ),
  },
  {
    id: "alerts",
    title: "Alert",
    body: (
      <div className="flex flex-col gap-3">
        <Alert>
          <AlertTitle>Default</AlertTitle>
          <AlertDescription>Short description</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertTitle>Destructive</AlertTitle>
          <AlertDescription>Short description</AlertDescription>
        </Alert>
      </div>
    ),
  },
  {
    id: "cards",
    title: "Card",
    body: (
      <Row>
        {(["default", "sm"] as const).map((size) => (
          <Card key={size} size={size} className="w-64">
            <CardHeader>
              <CardTitle>Card {size}</CardTitle>
              <CardDescription>Description</CardDescription>
            </CardHeader>
            <CardContent>Content</CardContent>
          </Card>
        ))}
      </Row>
    ),
  },
  {
    id: "inputs",
    title: "Input and Kbd",
    body: (
      <div className="flex max-w-sm flex-col gap-3">
        <Input aria-label="Empty input" placeholder="Placeholder" />
        <Input aria-label="Filled input" defaultValue="Filled" />
        <Input aria-label="Disabled input" placeholder="Disabled" disabled />
        <Row>
          <Kbd>1</Kbd>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Row>
      </div>
    ),
  },
  {
    id: "progress",
    title: "Progress",
    body: (
      <div className="flex max-w-sm flex-col gap-3">
        {[0, 33, 100].map((value) => (
          <Progress key={value} value={value} aria-label={`${value}%`} />
        ))}
      </div>
    ),
  },
  {
    id: "misc",
    title: "Avatar, Skeleton, Spinner, Separator",
    body: (
      <div className="flex flex-col gap-4">
        <Row>
          {(["sm", "default", "lg"] as const).map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback>ZK</AvatarFallback>
            </Avatar>
          ))}
          <Spinner />
        </Row>
        <Skeleton className="h-10 w-64" />
        <Separator />
      </div>
    ),
  },
  {
    id: "overlays",
    title: "Tooltip, Menu, Sheet",
    body: (
      <Row>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            Hover me
          </TooltipTrigger>
          <TooltipContent>Tooltip</TooltipContent>
        </Tooltip>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            Menu
            <ChevronDownIcon data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>First</DropdownMenuItem>
            <DropdownMenuItem>Second</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>
            Sheet
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet</SheetTitle>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </Row>
    ),
  },
]

export default function ComponentsPage() {
  const { only } = useSearch({ from: "/dev/components" })
  if (only?.includes("/")) return <LessonPreview at={only} />
  if (only === "figures") return <AllFigures />
  const shown = only ? sections.filter((s) => s.id === only) : sections

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-4 py-10">
      {!only && (
        <nav className="flex flex-wrap gap-2 text-sm">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`?only=${s.id}`}
              className="text-muted-foreground underline-offset-4 hover:underline"
            >
              {s.id}
            </a>
          ))}
        </nav>
      )}
      {shown.map((s) => (
        <section
          key={s.id}
          id={s.id}
          data-section={s.id}
          className="flex flex-col gap-4"
        >
          <h2 className="text-lg font-semibold tracking-tight">{s.title}</h2>
          {s.body}
        </section>
      ))}
    </main>
  )
}

function State({
  label,
  flush,
  children,
}: {
  label: string
  flush?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-xs text-muted-foreground">{label}</p>
      <div className={cn("overflow-hidden rounded-lg border", !flush && "p-4")}>
        {children}
      </div>
    </div>
  )
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>
}
