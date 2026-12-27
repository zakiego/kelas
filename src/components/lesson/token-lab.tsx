import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useDraft } from "@/hooks/use-draft"
import { useUi } from "@/i18n"
import { recover } from "@/lib/release"
import { loadTokens } from "@/lib/tokens/list"
import { piecesOf, type TokenList } from "@/lib/tokens/pieces"
import { cn } from "@/lib/utils"
import type { Kept } from "./kept"

type Props = {
  pieces: number
  draftKey?: string
  done?: boolean
  kept?: Kept
  onKeep?: (kept: Kept) => void
  onDone: () => void
}

const ONE_WORD = /^[\p{L}\p{M}]+$/u
// A space gets a dot, and a piece that's only part of a letter has nothing to show.
const shown = (text: string) =>
  text.replace(/\s/g, "·").replace(/\uFFFD+/g, "…")

// Text on real blocks from a real list, one per token, with its number below.
export function TokenLab({
  pieces: goal,
  draftKey,
  done = false,
  kept,
  onKeep,
  onDone,
}: Props) {
  const t = useUi().tokenLab
  const root = useRef<HTMLDivElement>(null)
  const [list, setList] = useState<TokenList>()
  const [failed, setFailed] = useState(false)
  const draft = useDraft({
    draftKey,
    done,
    root,
    restore: ({ text }) => setValue(text),
  })
  const [value, setValue] = useState(kept?.text ?? draft.first?.text ?? "")
  const [found, setFound] = useState(done)

  const pieces = useMemo(
    () => (list ? piecesOf(value, list) : []),
    [value, list]
  )
  const reached = ONE_WORD.test(value.trim()) && pieces.length >= goal

  // The list not loading is the app's own failure, so it only says so and offers to
  // try again. A reload is only for when a release took the file away.
  const load = (pressed = false) =>
    loadTokens().then(
      (loaded) => {
        setFailed(false)
        setList(loaded)
      },
      () => {
        setFailed(true)
        if (pressed) void recover({ onlyIfNew: true })
      }
    )
  useEffect(() => void load(), [])

  // Also when the list lands after they typed.
  useEffect(() => {
    if (!reached || found) return
    setFound(true)
    draft.drop()
    onDone()
  }, [reached, found])

  const onChange = (text: string) => {
    setValue(text)
    onKeep?.({ text })
    if (!found) draft.save({ text })
  }

  return (
    <div ref={root} className="flex flex-col gap-4">
      <p
        className={cn(
          "flex items-center gap-2 font-medium",
          reached && "text-ok"
        )}
        aria-live="polite"
      >
        <span
          className={cn(
            "size-1.5 shrink-0 rounded-full bg-brand",
            reached && "bg-ok"
          )}
          aria-hidden="true"
        />
        {reached ? t.found : t.find(goal)}
      </p>
      <Input
        aria-label={t.input}
        value={value}
        placeholder={t.placeholder}
        onValueChange={onChange}
        maxLength={40}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className="h-11 font-mono"
      />
      {draft.early}
      {failed ? (
        <div className="flex min-h-32 flex-col items-start gap-3">
          <p className="text-[0.8125rem] text-bad" aria-live="polite">
            {t.failed}
          </p>
          <Button variant="outline" onClick={() => load(true)}>
            {t.again}
          </Button>
        </div>
      ) : (
        <div className="flex min-h-32 flex-col gap-3">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {pieces.length ? t.count(pieces.length) : t.ideas}
          </p>
          {pieces.length > 0 && (
            <>
              <div
                role="img"
                aria-label={t.label(
                  pieces.map((p) => `${shown(p.text)} ${p.id}`).join(", ")
                )}
                className="flex flex-wrap gap-1.5 font-mono"
              >
                {pieces.map((p, i) => (
                  <span
                    key={`${i}-${p.id}`}
                    className={cn(
                      "flex min-w-11 animate-in flex-col items-center rounded-lg border bg-card px-2.5 py-1.5 duration-200 fade-in motion-reduce:animate-none",
                      reached && "border-ok/40 bg-ok-soft"
                    )}
                  >
                    <span className="text-base font-medium whitespace-pre">
                      {shown(p.text)}
                    </span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {p.id}
                    </span>
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">{t.space}</p>
            </>
          )}
        </div>
      )}
      <p className="text-xs text-muted-foreground">{t.source}</p>
    </div>
  )
}
