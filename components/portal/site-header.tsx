'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { cn } from '@/lib/utils'
import type { Lang } from '@/lib/types'

const NAV_KEYS = ['complaint', 'library', 'gallery', 'schemes', 'status', 'helpline', 'team'] as const

export function SiteHeader() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#top" className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-lg font-extrabold text-primary-foreground"
          >
            {lang === 'hi' ? 'भि' : 'B'}
          </span>
          <span className="truncate font-heading text-base font-bold leading-tight text-foreground md:text-lg">
            {t.title}
          </span>
        </a>

        <nav aria-label={t.menu} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle lang={lang} setLang={setLang} label={t.langLabel} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex size-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{t.menu}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t.menu} className="border-t border-border lg:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-4 py-3">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
                >
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function LangToggle({ lang, setLang, label }: { lang: Lang; setLang: (l: Lang) => void; label: string }) {
  const options: { value: Lang; label: string }[] = [
    { value: 'hi', label: 'हिंदी' },
    { value: 'en', label: 'English' },
  ]
  return (
    <div role="group" aria-label={label} className="flex rounded-full border border-border bg-muted p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={cn(
            'rounded-full px-3 py-1 text-sm font-semibold transition-colors',
            lang === o.value ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang } from '@/components/lang-provider'
import { cn } from '@/lib/utils'
import type { Lang } from '@/lib/types'

const NAV_KEYS = ['complaint', 'library', 'gallery', 'schemes', 'status', 'helpline', 'team'] as const

export function SiteHeader({ logoUrl }: { logoUrl?: string | null }) {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt={t.title}
              className="size-10 shrink-0 rounded-lg border border-border object-cover shadow-sm"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary font-heading text-lg font-extrabold text-primary-foreground"
            >
              {lang === 'hi' ? 'भि' : 'B'}
            </span>
          )}
          <span className="truncate font-heading text-base font-bold leading-tight text-foreground md:text-lg">
            {t.title}
          </span>
        </a>

        <nav aria-label={t.menu} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle lang={lang} setLang={setLang} label={t.langLabel} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex size-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{t.menu}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t.menu} className="border-t border-border lg:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-4 py-3">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
                >
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function LangToggle({ lang, setLang, label }: { lang: Lang; setLang: (l: Lang) => void; label: string }) {
  const options: { value: Lang; label: string }[] = [
    { value: 'hi', label: 'हिंदी' },
    { value: 'en', label: 'English' },
  ]
  return (
    <div role="group" aria-label={label} className="flex rounded-full border border-border bg-muted p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={cn(
            'rounded-full px-3 py-1 text-sm font-semibold transition-colors',
            lang === o.value ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

