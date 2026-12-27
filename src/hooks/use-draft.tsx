import { useLayoutEffect, useState, type RefObject } from "react"
import { ScriptOnce, useHydrated } from "@tanstack/react-router"
import {
  dropDraft,
  earlyDraft,
  readDraft,
  saveDraft,
  type Draft,
} from "@/lib/drafts"

type Options = {
  // Left out where nothing is kept, like the demo on the landing page.
  draftKey?: string
  // A step that's already right has no draft.
  done: boolean
  // Around `early`, and the step's one text field if it has one.
  root: RefObject<HTMLElement | null>
  // Puts a draft in the step after a page load.
  restore: (draft: Draft) => void
  // Shows the draft before React is here. The usual one fills the text field.
  early?: (key: string) => string
}

// Keeps what the learner types on a step until it's right. The server can't see the
// draft, so after a page load the step first renders empty like the server did, and
// `restore` fills it before the next paint. `early` has it on screen until then.
export function useDraft({
  draftKey,
  done,
  root,
  restore,
  early = earlyDraft,
}: Options) {
  const hydrated = useHydrated()
  const [first] = useState(() =>
    draftKey && hydrated && !done ? readDraft(draftKey) : null
  )

  useLayoutEffect(() => {
    if (!draftKey) return
    // Another tab can leave one behind after the answer was right in this one.
    if (done) return dropDraft(draftKey)
    if (hydrated) return
    const field = root.current?.querySelector<
      HTMLTextAreaElement | HTMLInputElement
    >("textarea, input")
    const draft = readDraft(draftKey)
    if (!field) return draft ? restore(draft) : undefined
    field.oninput = null
    field.previousElementSibling?.removeAttribute("data-early")
    // What's in the field wins, because they can type before the page is ready.
    const typed = field.value !== field.defaultValue
    const text = typed ? field.value : draft?.text
    if (text === undefined) return
    const next = { ...draft, text }
    if (text !== draft?.text) saveDraft(draftKey, next)
    restore(next)
    // Only on mount. The step is remounted when the learner moves to another one.
  }, [])

  return {
    first,
    save: (draft: Draft) => draftKey && saveDraft(draftKey, draft),
    drop: () => draftKey && dropDraft(draftKey),
    early: draftKey && <ScriptOnce>{early(draftKey)}</ScriptOnce>,
  }
}
