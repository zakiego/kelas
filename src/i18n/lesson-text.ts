import type {
  Block,
  LevelId,
  Path,
  PythonVersion,
  TextTable,
} from "@/lessons/types"

// The words of a lesson, without its code. The types below read the English path,
// so a translation with a missing step, option, hint or case doesn't typecheck.

// One string for every item of a list.
type Each<T> = { -readonly [K in keyof T]: string }

type WriteText<TBlock> = {
  title: string
  prompt: string
  hints: [string, string, string]
} & (TBlock extends { cases: infer C } ? { cases: Each<C> } : unknown) &
  (TBlock extends { types: { probes: infer P } }
    ? { probes: Each<P> }
    : unknown) &
  (TBlock extends { types: { again: infer A } }
    ? { again: Each<A> }
    : unknown) &
  (TBlock extends { needs: object } ? { needs: string } : unknown) &
  // Only for an sql step with comments in its `sim`. The lesson check asks for them.
  (TBlock extends { sim: string; lang: "sql" }
    ? { outcomes?: string[] }
    : unknown) &
  // Finishes "Dengan", like "1.000 nama".
  (TBlock extends { work: object } ? { work: string } : unknown) &
  (TBlock extends { copies: infer C } ? { copies: Each<C> } : unknown) &
  // What's wrong with the page, one for every check of an html step.
  (TBlock extends { look: { checks: infer C } }
    ? { checks: Each<C> }
    : unknown) &
  // The same for a project in Git.
  (TBlock extends { goal: infer G } ? { goal: Each<G> } : unknown) &
  (TBlock extends { visual: { axes: unknown } }
    ? { axes: [x: string, y: string] }
    : unknown) &
  (TBlock extends { visual: { kinds: infer K } }
    ? { kinds: Each<K> }
    : unknown) &
  (TBlock extends { visual: { rows: infer R; cols: infer C } }
    ? { rows: Each<R>; cols: Each<C> }
    : unknown)

// The numbers in it have to be the same ones, only written the way people there do.
type TableText<TBlock> = TBlock extends {
  table: { head: infer H; rows: infer R }
}
  ? {
      table: {
        caption: string
        head: Each<H>
        rows: { -readonly [K in keyof R]: Each<R[K]> }
      }
    }
  : unknown

// Code keeps its own words, so only its hint and its reason are translated.
type OrderText<TBlock, TPieces> = {
  title: string
  prompt: string
  hint: string
  why: string
} & (TBlock extends { run: object }
  ? unknown
  : {
      pieces: {
        -readonly [K in keyof TPieces]: TPieces[K] extends { early: string }
          ? { text: string; early: string }
          : { text: string }
      }
    }) &
  // What goes wrong with every command. Empty for the ones that never do.
  (TBlock extends { run: { lang: "git" }; pieces: infer P }
    ? { early: Each<P> }
    : unknown) &
  (TBlock extends { actors: infer A } ? { actors: Each<A> } : unknown) &
  (TBlock extends { extra: infer X }
    ? { extra: { -readonly [K in keyof X]: { text?: string; why: string } } }
    : unknown)

type BlockText<TBlock> = TableText<TBlock> & StepText<TBlock>
type StepText<TBlock> = TBlock extends { kind: "write" }
  ? WriteText<TBlock>
  : TBlock extends { kind: "read" }
    ? // `code` is only for a snippet with words in it, like comments.
      { title: string; body: string; code?: string; python?: string }
    : TBlock extends { kind: "quiz"; options: infer O }
      ? {
          title: string
          question: string
          options: Each<O>
          why: string
          code?: string
        }
      : TBlock extends { kind: "sort"; groups: infer G; items: infer I }
        ? {
            title: string
            question: string
            groups: Each<G>
            items: { -readonly [K in keyof I]: { text: string; why: string } }
            hint: string
            code?: string
          }
        : TBlock extends { kind: "order"; pieces: infer P }
          ? OrderText<TBlock, P>
          : TBlock extends { kind: "trace"; asks: infer A }
            ? { title: string; prompt: string; asks: Each<A> }
            : TBlock extends { kind: "load" }
              ? {
                  title: string
                  prompt: string
                  hints: [string, string, string]
                }
              : TBlock extends { kind: "essay" }
                ? // The key points stay in English. Only the grader reads them, so an
                  // answer is checked the same way in every language.
                  {
                    title: string
                    question: string
                    sample: string
                    code?: string
                  }
                : { title: string }

type LessonText<TLesson> = TLesson extends { blocks: infer B }
  ? {
      title: string
      summary: string
      blocks: { -readonly [K in keyof B]: BlockText<B[K]> }
    }
  : never

type LevelText<TLevel> = { goal: string } & (TLevel extends { needs: string }
  ? { needs: string }
  : unknown)

// The lessons aren't grouped by level here, so moving one doesn't touch the
// translation.
export type PathText<TPath extends Path> = {
  title: string
  summary: string
  levels: {
    [L in TPath["levels"][number] as L["id"]]: LevelText<L>
  }
  lessons: {
    [
      L in TPath["levels"][number]["lessons"][number] as L["slug"]
    ]: LessonText<L>
  }
}

type AnyTracks = readonly { slug: string; stages: unknown }[]
export type TrackTexts<TTracks extends AnyTracks> = {
  [T in TTracks[number] as T["slug"]]: {
    title: string
    summary: string
    stages: Each<T["stages"]>
  }
}

type AnyBlockText = {
  title: string
  body?: string
  prompt?: string
  question?: string
  why?: string
  sample?: string
  table?: TextTable
  code?: string
  python?: string
  options?: string[]
  groups?: string[]
  items?: { text: string; why: string }[]
  hint?: string
  hints?: [string, string, string]
  cases?: string[]
  probes?: string[]
  again?: string[]
  needs?: string
  outcomes?: string[]
  work?: string
  copies?: string[]
  checks?: string[]
  asks?: string[]
  actors?: string[]
  pieces?: { text: string; early?: string }[]
  early?: string[]
  extra?: { text?: string; why: string }[]
  goal?: string[]
  axes?: [x: string, y: string]
  rows?: string[]
  cols?: string[]
  kinds?: [zero: string, one: string] | [zero: string, one: string, two: string]
}
export type AnyPathText = Omit<PathText<Path>, "levels" | "lessons"> & {
  levels: Partial<Record<LevelId, { goal: string; needs?: string }>>
  lessons: Record<
    string,
    { title: string; summary: string; blocks: AnyBlockText[] }
  >
}

// Other words for the comments in given code, by their English.
export type Comments = Record<string, string | undefined>

const COMMENT = /(^|\s)(\/\/|#|--) (.*)$/gm

const inWords = (src: string, comments: Comments) =>
  src.replace(COMMENT, (line, space: string, sign: string, said: string) =>
    comments[said] ? `${space}${sign} ${comments[said]}` : line
  )

// Every piece of code the learner gets with a step, with its comments in their language.
function commented<
  T extends Omit<PythonVersion, "solution" | "expected" | "cases"> & {
    files?: { name: string; src: string }[]
    cases?: {
      before?: string
      after?: string
      files?: { name: string; src: string }[]
    }[]
  },
>(given: T, comments: Comments): T {
  const say = (src?: string) => src && inWords(src, comments)
  const files = (all?: { name: string; src: string }[]) =>
    all?.map((f) => ({ ...f, src: inWords(f.src, comments) }))
  const out = { ...given }
  if (given.before) out.before = say(given.before)
  if (given.after) out.after = say(given.after)
  if (given.fold) out.fold = say(given.fold)
  if (given.files) out.files = files(given.files)
  if (given.cases)
    out.cases = given.cases.map((c) => ({
      ...c,
      ...(c.before && { before: say(c.before) }),
      ...(c.after && { after: say(c.after) }),
      ...(c.files && { files: files(c.files) }),
    }))
  return out
}

// Puts translated words on a block. Everything that decides an answer (code,
// expected output, answer index, checks) comes from the English block.
function translateBlock(
  block: Block,
  text: AnyBlockText,
  comments: Comments
): Block {
  const {
    cases,
    probes,
    again,
    needs,
    work,
    copies,
    axes,
    kinds,
    rows,
    cols,
    code,
    python,
    items,
    checks,
    asks,
    pieces,
    early,
    extra,
    goal,
    ...words
  } = text
  const out = {
    ...(block.kind === "write" ? commented(block, comments) : block),
    ...words,
  } as Block
  if (out.kind === "write" && "python" in out && out.python)
    out.python = commented(out.python, comments)
  if (out.kind === "write" && out.lang === "html") {
    if (checks)
      out.look = {
        ...out.look,
        checks: out.look.checks.map((c, i) => ({ ...c, say: checks[i] })),
      }
  } else if (out.kind === "write" && out.lang === "git") {
    if (goal) out.goal = out.goal.map((g, i) => ({ ...g, say: goal[i] }))
  } else if (out.kind === "write") {
    if (out.cases && cases)
      out.cases = out.cases.map((c, i) => ({ ...c, when: cases[i] }))
    if (out.types?.probes && probes)
      out.types = {
        ...out.types,
        probes: out.types.probes.map((p, i) => ({ ...p, say: probes[i] })),
      }
    if (out.types?.again && again)
      out.types = {
        ...out.types,
        again: out.types.again.map((a, i) => ({ ...a, say: again[i] })),
      }
    if (out.needs && needs) out.needs = { ...out.needs, say: needs }
    if (out.work && work) out.work = { ...out.work, when: work }
    if (out.copies && copies)
      out.copies = out.copies.map((c, i) => ({ ...c, say: copies[i] }))
    if (out.visual?.kind === "plot" && axes)
      out.visual = { ...out.visual, axes, ...(kinds && { kinds }) }
    if (out.visual?.kind === "grid" && rows && cols)
      out.visual = { ...out.visual, rows, cols }
  }
  if (out.kind === "trace" && asks)
    out.asks = out.asks.map((a, i) => ({ ...a, why: asks[i] }))
  if (out.kind === "order") {
    if (pieces) out.pieces = out.pieces.map((p, i) => ({ ...p, ...pieces[i] }))
    if (early)
      out.pieces = out.pieces.map((p, i) => ({
        ...p,
        early: early[i] || undefined,
      }))
    if (extra) out.extra = out.extra?.map((e, i) => ({ ...e, ...extra[i] }))
  }
  if (out.kind === "sort" && items)
    out.items = out.items.map((item, i) => ({ ...item, ...items[i] }))
  if ("code" in out && out.code && code) out.code = { ...out.code, src: code }
  if (out.kind === "read" && out.python && python)
    out.python = { ...out.python, src: python }
  return out
}

export function translatePath(
  path: Path,
  text: AnyPathText,
  comments: Comments = {}
): Path {
  return {
    ...path,
    title: text.title,
    summary: text.summary,
    levels: path.levels.map((level) => ({
      ...level,
      ...text.levels[level.id],
      lessons: level.lessons.map((lesson) => {
        const { title, summary, blocks } = text.lessons[lesson.slug]
        return {
          ...lesson,
          title,
          summary,
          blocks: lesson.blocks.map((b, i) =>
            translateBlock(b, blocks[i], comments)
          ),
        }
      }),
    })),
  }
}
