import { useEffect, useMemo, useRef, useState } from "react"
import { SquareIcon, Volume2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLang, useWords } from "@/i18n"
import { readAloud, type Heard } from "@/lib/page-reader"
import { cn } from "@/lib/utils"
import { words, type PageWords } from "./page-words"

const MARK = "data-kelas-heard"

// Pages here are in English unless they say something else.
const PAGE_LANG = "en"

const voices = () =>
  typeof speechSynthesis === "undefined" ? [] : speechSynthesis.getVoices()
// Only a voice that's on the device. Some browsers send the words to a server for the
// others, and what somebody types here stays here.
const voiceFor = (lang: string) =>
  voices().find(
    (v) => v.localService && v.lang.toLowerCase().startsWith(lang.toLowerCase())
  )

// What it is, what it's called, and what else there is to know.
function inWords(t: PageWords, line: Heard) {
  const { roles, facts, level, items } = t
  const { role, name, file, value } = line
  return {
    what:
      role === "heading"
        ? level(line.level ?? 2)
        : role === "list" && line.count !== undefined
          ? items(line.count)
          : (roles[role] ?? ""),
    name: name || file || "",
    after: [value, ...(line.facts ?? []).map((f) => facts[f])]
      .filter(Boolean)
      .join(", "),
  }
}

// What a screen reader says about the learner's page, in words and out loud.
export function PageHeard({
  // The frame's document, in a new object every time there's another page in it.
  shown,
  // Says the page's name first, for a step about the whole file.
  named,
}: {
  shown?: { doc: Document }
  named?: boolean
}) {
  const t = useWords(words)
  const lang = useLang()
  const lines = useMemo(() => {
    if (!shown) return []
    const { body, title } = shown.doc
    const all = readAloud(body)
    // Without a name, browsers fall back on the address.
    return named
      ? [{ el: body, role: "page", name: title || "index.html" }, ...all]
      : all
  }, [shown, named])
  const [at, setAt] = useState(-1)
  const list = useRef<HTMLOListElement>(null)
  const run = useRef(0)
  const [canSpeak, setCanSpeak] = useState(false)
  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return
    // Some browsers only have the list a moment later.
    const look = () => setCanSpeak(voices().some((v) => v.localService))
    look()
    speechSynthesis.addEventListener("voiceschanged", look)
    return () => speechSynthesis.removeEventListener("voiceschanged", look)
  }, [])

  const stop = () => {
    run.current++
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel()
    setAt(-1)
  }
  // Another page, or another step: what it was saying isn't true anymore.
  useEffect(() => stop, [lines])

  useEffect(() => {
    const el = lines.at(at)?.el
    if (at < 0 || !el || lines[at].role === "page") return
    el.setAttribute(MARK, "")
    const win = el.ownerDocument.defaultView
    const { top, bottom } = el.getBoundingClientRect()
    if (win && (top < 0 || bottom > win.innerHeight))
      win.scrollBy({ top: top - 40 })
    const row = list.current?.children[at] as HTMLElement | undefined
    if (row && list.current) list.current.scrollTop = row.offsetTop - 40
    return () => {
      el.removeAttribute(MARK)
    }
  }, [at, lines])

  const say = (text: string, to: string) =>
    new Promise<void>((done) => {
      const voice = voiceFor(to)
      if (!text || !voice) return done()
      const spoken = new SpeechSynthesisUtterance(text)
      spoken.voice = voice
      spoken.lang = voice.lang
      spoken.onend = spoken.onerror = () => done()
      speechSynthesis.speak(spoken)
    })

  const listen = async () => {
    stop()
    const mine = run.current
    for (const [i, line] of lines.entries()) {
      if (run.current !== mine) return
      setAt(i)
      const { what, name, after } = inWords(t, line)
      await say(what, lang)
      if (run.current === mine) await say(name, line.lang ?? PAGE_LANG)
      if (run.current === mine) await say(after, lang)
    }
    if (run.current === mine) setAt(-1)
  }

  return (
    <div className="font-sans">
      <div className="mb-1 flex min-h-7 items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground">
          {t.screenReader}
        </p>
        {canSpeak && lines.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="-mr-2 h-7 px-2 text-xs"
            onClick={at < 0 ? listen : stop}
          >
            {at < 0 ? (
              <Volume2Icon data-icon="inline-start" />
            ) : (
              <SquareIcon data-icon="inline-start" />
            )}
            {at < 0 ? t.listen : t.stop}
          </Button>
        )}
      </div>
      {/* The same height with nothing in it, so the first word doesn't move the page. */}
      <ol
        ref={list}
        className="relative h-32 overflow-y-auto text-[0.8438rem] leading-6"
      >
        {lines.map((line, i) => (
          <Line key={i} line={line} on={i === at} />
        ))}
        {!lines.length && (
          <li className="text-muted-foreground">{t.silence}</li>
        )}
      </ol>
    </div>
  )
}

function Line({ line, on }: { line: Heard; on: boolean }) {
  const { what, name, after } = inWords(useWords(words), line)
  return (
    <li
      className={cn(
        "-mx-1 rounded px-1 [overflow-wrap:anywhere]",
        on && "bg-ok/15"
      )}
    >
      {what && <span className="text-muted-foreground">{what}</span>}
      {what && name && <span className="text-muted-foreground">, </span>}
      {name}
      {after && <span className="text-muted-foreground">, {after}</span>}
    </li>
  )
}
