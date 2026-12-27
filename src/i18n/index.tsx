import { createContext, useCallback, useContext, type ReactNode } from "react"
import { rootRouteId, useRouter } from "@tanstack/react-router"
import { buildCatalog, english, type Catalog } from "@/lessons"
import { en, type Ui } from "./en"
import { readLang, saveLang, type Lang } from "./lang"
import { recover } from "@/lib/release"

type Pack = { ui: Ui; lessons: Catalog }

// English is the base every lesson is built from, so it's always here. Other
// languages load when someone uses them.
const packs: Record<Lang, Pack | undefined> = {
  en: { ui: en, lessons: english },
  id: undefined,
}

export async function loadLang(lang: Lang) {
  if (packs[lang]) return
  const { ui, lessons } = await import("./id")
  packs.id = { ui, lessons: buildCatalog(lessons) }
}

// Every page loads its language before it renders, so this only falls back to
// English when that download failed.
const pack = (lang: Lang) => packs[lang] ?? packs.en!

export const uiIn = (lang: Lang) => pack(lang).ui
export const lessonsIn = (lang: Lang) => pack(lang).lessons

// Route heads and loaders get the language from the root route's context.
export async function langContext() {
  const lang = readLang()
  await loadLang(lang).catch(() => {})
  return { lang }
}

const LangContext = createContext<Lang>("en")

export function LangProvider({
  lang,
  children,
}: {
  lang: Lang
  children: ReactNode
}) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
export const useUi = () => uiIn(useLang())
export const useLessons = () => lessonsIn(useLang())

// Saves the choice and shows it. Only the root route reruns, so nothing remounts
// and a half-typed answer stays where it is.
export function useSetLang() {
  const router = useRouter()
  return useCallback(
    async (lang: Lang) => {
      try {
        await loadLang(lang)
      } catch (err) {
        // A reload gets the words when only this page's copy can't.
        if (await recover({ onReload: () => saveLang(lang) })) return
        throw err
      }
      saveLang(lang)
      await router.invalidate({ filter: (m) => m.routeId === rootRouteId })
    },
    [router]
  )
}
