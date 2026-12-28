import type { ReactNode } from "react"
import { CheckIcon, CircleDashedIcon, XIcon } from "lucide-react"
import { useUi } from "@/i18n"
import { faultText } from "@/lib/fault"
import type { Grade } from "@/lib/grade-write"
import type { WriteBlock } from "@/lessons/types"
import { cn } from "@/lib/utils"

const ICONS = { yes: CheckIcon, no: XIcon, wait: CircleDashedIcon }
type State = keyof typeof ICONS

// What a step with tests shows instead of its output: every test with what it wanted,
// and when the learner writes the tests, what those made of each copy of the code. So
// they see which mistake slipped through, not only that one did.
export function TestReport({
  block,
  grade,
  solved,
}: {
  block: WriteBlock
  // The last run, or null before the first.
  grade: Grade | null
  solved: boolean
}) {
  const ui = useUi()
  const t = ui.write.tests
  const copies = block.copies ?? []
  const works = copies.filter((c) => !c.bad)
  const bad = copies.length - works.length
  const ran = grade?.status === "offline" ? null : grade
  const passed =
    !!ran &&
    !ran.error &&
    !!ran.tests?.length &&
    (block.red
      ? ran.tests.some((r) => r.fault)
      : ran.tests.every((r) => !r.fault))
  // A solved step that was opened again hasn't run yet.
  const first: State = ran ? (passed ? "yes" : "no") : solved ? "yes" : "wait"

  return (
    <div className="flex min-h-0 flex-col gap-3 font-sans text-[0.8125rem] split:overflow-y-auto">
      {/* Once all is right, what the tests caught says it all. */}
      {ran && !(ran.status === "right" && block.tests === "mine") && (
        <div aria-live="polite">
          <Head>{block.tests === "mine" ? t.yours : t.given}</Head>
          <ul className="flex flex-col gap-1.5">
            {ran.tests?.map((test, i) => (
              <Row key={i} state={test.fault ? "no" : "yes"}>
                {test.name}
                {test.fault && (
                  <span className="block font-mono code-text text-bad">
                    {faultText(ui, test.fault)}
                  </span>
                )}
              </Row>
            ))}
          </ul>
          {ran.error && (
            <p className="font-mono code-text whitespace-pre-wrap text-bad">
              {faultText(ui, ran.error)}
            </p>
          )}
          {!ran.tests?.length && !ran.error && (
            <p className="text-muted-foreground">{t.none}</p>
          )}
          {ran.logs.map((line, i) => (
            <p
              key={i}
              className="font-mono code-text [overflow-wrap:anywhere] whitespace-pre-wrap text-muted-foreground"
            >
              {line}
            </p>
          ))}
        </div>
      )}
      {block.tests === "mine" && (
        <div>
          <Head>{t.have}</Head>
          <ul className="flex flex-col gap-1.5" aria-live="polite">
            <Row state={first}>{block.red ? t.red : t.pass}</Row>
            {ran?.copies ? (
              copies.map((copy, i) => {
                const { right, late } = ran.copies![i]
                const say = copy.bad
                  ? right
                    ? t.caught
                    : t.slipped
                  : right
                    ? t.kept
                    : t.broke
                return (
                  <Row key={i} state={right ? "yes" : "no"}>
                    {say(copy.say)}
                    {late && (
                      <span className="block font-mono code-text text-bad">
                        {faultText(ui, late)}
                      </span>
                    )}
                  </Row>
                )
              })
            ) : (
              <>
                {works.length > 0 && (
                  <Row state={!ran && solved ? "yes" : "wait"}>{t.still}</Row>
                )}
                {bad > 0 && (
                  <Row state={!ran && solved ? "yes" : "wait"}>
                    {t.catch(bad)}
                  </Row>
                )}
              </>
            )}
          </ul>
        </div>
      )}
      {block.tests === "given" && !ran && (
        <p className="text-muted-foreground">{t.none}</p>
      )}
    </div>
  )
}

const Head = ({ children }: { children: ReactNode }) => (
  <p className="mb-1.5 text-xs font-medium text-muted-foreground">{children}</p>
)

function Row({ state, children }: { state: State; children: ReactNode }) {
  const t = useUi().write.tests
  const Icon = ICONS[state]
  return (
    <li className="flex gap-2">
      <Icon
        className={cn(
          "mt-0.5 size-4 shrink-0",
          state === "yes" && "text-ok",
          state === "no" && "text-bad",
          state === "wait" && "text-muted-foreground/60"
        )}
        aria-hidden="true"
      />
      <span className="sr-only">
        {state === "yes"
          ? t.passed
          : state === "no"
            ? t.failed
            : t.waiting}{" "}
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    </li>
  )
}
