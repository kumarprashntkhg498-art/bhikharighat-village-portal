'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dictionaries, type Dict } from '@/lib/i18n'
import type { Lang } from '@/lib/types'

type LangContextValue = {
  lang: Lang
  t: Dict
  setLang: (lang: Lang) => void
  /** Picks `${field}_hi` or `${field}_en` from a bilingual record. */
  pick: <T extends object>(row: T, field: string) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ initialLang, children }: { initialLang: Lang; children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`
  }, [])

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang,
      pick: (row, field) => String((row as Record<string, unknown>)[`${field}_${lang}`] ?? ''),
    }),
    [lang, setLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
